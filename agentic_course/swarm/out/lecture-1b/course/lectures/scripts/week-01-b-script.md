# Week 01 · Lecture B script: Fundamentals: technology, systems and information systems

STATUS: deck-based
WORDS: 7767
RUNTIME: 57:34

## SEGMENT 1 [cold-open]: Two screens, one member
### Scene 1  ·  00:00 to 00:50  ·  50 sec  ·  ~121 words
VISUAL: [whiteboard] A whiteboard titled "Pulse Fitness". Two screen outlines sit side by side, one labeled FitBill and one labeled ClassSpot, with a front-desk associate sketched between them and a member's name appearing in both.
MOTION: The name is written into the first screen on "types the member's name"; the same name is written again in the second screen on "again"; two digits in the second copy turn red on "transposes two digits".
AVATAR: Full-screen presenter for the first sentence, then voice-only over the whiteboard. Warm and conversational.
CAPTION NOTES: Spell "FitBill" and "ClassSpot" exactly. Expand nothing yet; the Pulse Booking and Membership System is introduced in a later scene.
NARRATION: Picture a new member signing up at the Riverside front desk. The associate opens FitBill, the billing tool, and types the name, phone number and plan. Then she opens ClassSpot, the booking tool, and types the same name and the same phone number again, because the two tools have never exchanged a single record. On a busy afternoon she transposes two digits in one of them. Nothing crashes. Nothing looks wrong. But Pulse Fitness now holds two slightly different versions of one person, and nobody will notice until that member turns up for a class the booking tool says they never booked. Nobody in this story was careless. The associate followed the process. The tools did what they were built for.
TRANSITION: Cut.

### Scene 2  ·  00:50 to 01:35  ·  45 sec  ·  ~109 words
VISUAL: [slide] Title card "Fundamentals: technology, systems and information systems", with a single question beneath it: "Is what Pulse has today a system?"
MOTION: The title builds in on "the hour"; the question fades in on "a system"; five small icons appear in a row on "one at a time".
AVATAR: Picture-in-picture bottom-right, direct and curious.
CAPTION NOTES: Spell "Pulse Fitness". Show the question on screen as written in the VISUAL field.
NARRATION: So here is the question for the hour. Is what Pulse has today a system? Three tools, four studios, one front desk. It has parts, and they all deal with the same members. By the end of this lecture you will be able to answer that precisely, and the answer may surprise you. To get there we need a small set of ideas: what a technology is, what a system is, where a system stops, what flows through it, and how people fit in. They look simple, yet analysts make or lose projects on them. Let's build them one at a time, with Pulse Fitness as our test case.
TRANSITION: Dissolve.

## SEGMENT 2 [objectives]: What you will be able to do
### Scene 3  ·  01:35 to 02:27  ·  52 sec  ·  ~126 words
VISUAL: [slide] Five objective cards appear one at a time, each with a short label: Form and function, Block diagram, Seven characteristics, Three views, Integration.
MOTION: Cards build in on "First", "Second", "Third", "Fourth" and "fifth".
AVATAR: Picture-in-picture bottom-right, calm and organized.
CAPTION NOTES: Spell "socio-technical". Keep the five labels from the VISUAL field on screen.
NARRATION: By the end of this lecture you should be able to do five things. First, tell a technology's form from its function, and restate a Pulse Fitness need as a function that several forms could satisfy. Second, draw the block diagram of a system, with its function, boundary, environment and elements, and label each input and output as matter, energy or information. Third, explain seven characteristics of technological systems, each with a Pulse example. Fourth, look at an information system through the technological, social and socio-technical views, and say why analysts work from the third. And fifth, describe technology integration as two jobs: linking technologies to each other, and fitting technology into an organization. None of this needs programming. It needs careful definitions and honest examples.
TRANSITION: Push.

## SEGMENT 3 [content]: Technology: form and function
### Scene 4  ·  02:27 to 03:23  ·  56 sec  ·  ~135 words
VISUAL: [slide] Title "What is a technology?" with a single definition line, and the words "to a purpose" highlighted.
MOTION: The definition builds on "scientific knowledge"; the highlight lands on "to a purpose"; a treadmill icon and a booking-app icon slide in on "treadmill" and "booking app".
AVATAR: Picture-in-picture bottom-right, thoughtful.
CAPTION NOTES: Spell "treadmill" and "ClassSpot". Source line on screen: Krupczak, 2024.
NARRATION: Let's start with the word technology, because people use it loosely. In this course, technology is the application of scientific knowledge to a purpose, and what it produces alters the physical world that people live in. Hold on to the phrase to a purpose. Nobody builds a technology for no reason. A treadmill exists because people want to run or walk at a controlled pace indoors. A booking app exists because people want to claim a seat in a class without phoning the front desk. The purpose is what turns a pile of parts into a technology. That has a consequence for analysts. When you meet any technology, you can ask what problem it was made to solve, and that question turns out to be more useful than almost any question about how it works.
TRANSITION: Dissolve.

### Scene 5  ·  03:23 to 04:24  ·  60 sec  ·  ~146 words
VISUAL: [side-by-side] Left column "Form" with a treadmill's parts listed: steel frame, rubber belt, electric motor, control console. Right column "Function" with one sentence: let a member sustain cardio effort at a chosen intensity.
MOTION: Form items appear one by one on "materials", "shape" and "parts"; the function sentence draws in on "what the object does".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "Riverside" and "cardio". Label the columns Form and Function.
NARRATION: Two words let us separate the thing from its purpose. Form describes what an object physically is. Its materials, its shape, its parts, its measurable characteristics. Function describes what the object does, or can do, when it acts on other objects and on its surroundings. Take the treadmill on the Riverside cardio floor. Its form is a steel frame, a rubber belt, an electric motor and a control console. Its function is to let a member sustain cardio effort at an intensity the member chooses. Notice that you cannot read the function off the form with any certainty, and you cannot read the form off the function at all. Function is also a statement of the problem being solved. If you can say what a technology does, you have already said what problem it was built to address, and that is exactly what an analyst needs.
TRANSITION: Dissolve.

### Scene 6  ·  04:24 to 05:21  ·  58 sec  ·  ~139 words
VISUAL: [diagram-build] The diagram w01b-form-function.svg, top half only. The function box appears first, then four form boxes fan out beneath it with their one-line properties.
MOTION: The function box draws on "the function"; the four forms appear on "paper roster", "tablet", "check-in console" and "kiosk"; the property notes fade in on "its own properties".
AVATAR: Picture-in-picture bottom-right, explaining with open hands.
CAPTION NOTES: Spell "Wi-Fi". Show the function as "Record who is in the class". Before the Pulse forms appear, flash a small inset with the cardio example: treadmill, spin bike, rowing machine.
NARRATION: Here is the idea that makes the distinction worth learning. A specific function can usually be achieved by several different forms. Think of cardio effort at a chosen intensity. A treadmill, a spin bike and a rowing machine all deliver it, with different materials, different footprints and different costs. Now build the same idea at the front desk. The function is to record who is in the class. The forms are a paper roster, a tablet with a class list, a check-in console and a self-service kiosk. Each form has its own properties. Paper needs no power and is easy to lose. A tablet is portable but depends on the studio's Wi-Fi. A console is fast but fixed in place. A kiosk frees the desk but needs hardware. A technologist's skill is connecting form with function in both directions.
TRANSITION: Dissolve.

### Scene 7  ·  05:21 to 06:19  ·  58 sec  ·  ~140 words
VISUAL: [whiteboard] A manager's speech bubble reads "We need a tablet at the front desk." An arrow from the bubble is labeled "form". A second arrow digs underneath it to a hidden note labeled "function".
MOTION: The bubble appears on "we need a tablet"; the word "form" stamps on "It is a form"; the hidden note is revealed on "Behind it sits a function".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "form follows function". The note under the bubble reads "Record who is in the class so the instructor and the front desk agree".
NARRATION: Now the mistake this prevents. Imagine a studio manager says, we need a tablet at the front desk. That sounds like a requirement. It is not. It is a form. Behind it sits a function, perhaps record who is in the class so the instructor and the front desk agree. Once you write the function down, you can compare options honestly, including options the manager never thought of. Skip that step, and you lock in a form before anyone has looked at the problem. There is a design maxim that says form follows function. Decide what the thing must do, and let that steer what it looks like. Real design is messier, because cost, space and power push back. But as a habit for analysts, the maxim is excellent. When someone hands you a solution, ask what function it serves.
TRANSITION: Dissolve.

### Scene 8  ·  06:19 to 07:11  ·  52 sec  ·  ~126 words
VISUAL: [slide] Bottom half of w01b-form-function.svg: one form, a tablet at the desk, fans out to three functions. Beside it, two value cards: "Speed and a freed-up desk" and "A friendly exchange with the associate".
MOTION: The three functions appear on "attendance", "schedule" and "look up a member"; the two value cards slide in on "pull against each other".
AVATAR: Picture-in-picture bottom-right, reflective.
CAPTION NOTES: Spell "kiosk". Make clear that the value cards are an example of conflicting values, not a case-packet fact.
NARRATION: The relationship also runs the other way. One form can serve many functions. A single tablet at the desk might record attendance, show today's schedule and look up a member. When that happens, trade-offs appear, because a tablet that is perfect for check-in may be clumsy as a schedule display. One more point about technology. It creates value, and sometimes the values pull against each other. A self-service kiosk speeds up check-in and frees the desk, which the studio manager likes. It also removes a friendly exchange with the associate, which some long-standing members like very much. A careful analyst writes down both values, because a technology that wins on one and loses on the other will meet resistance from whoever is on the losing side.
TRANSITION: Dissolve.

### Scene 9  ·  07:11 to 07:32  ·  21 sec  ·  ~51 words
ROLE: recap
VISUAL: [slide] Recap card: "Form is what it is. Function is what it does. Ask for the function first."
MOTION: The three lines tick on "form", "function" and "first".
AVATAR: Picture-in-picture bottom-right, brisk smile.
CAPTION NOTES: Keep the recap card on screen for the full recap.
NARRATION: Quick recap. Technology is knowledge applied to a purpose. Form is what it is made of. Function is what it does. One function can have many forms, and one form can serve many functions. So when someone hands you a solution, ask what function it serves, and write that down first.
TRANSITION: Push.

## SEGMENT 4 [content]: Systems, boundaries, inputs and outputs
### Scene 10  ·  07:32 to 08:29  ·  57 sec  ·  ~137 words
VISUAL: [side-by-side] Left, a drawer of loose parts labeled "A collection". Right, the same parts wired together on a treadmill outline labeled "A system".
MOTION: Connecting lines draw between the right-hand parts on "interactions"; the left drawer stays still on "only a collection".
AVATAR: Picture-in-picture bottom-right, confident.
CAPTION NOTES: Spell "interactions". The test question stays on screen: "Do the parts actually interact?"
NARRATION: On to systems. A system is a set of parts whose interactions make them behave as one whole. The key word is interactions. A treadmill is a system. A class is a system, with an instructor, members, a room and a schedule. Now take the parts away from each other so they no longer affect one another, and what remains is only a collection. A drawer of loose parts is a collection. So is a shelf of unrelated software. Interactions create a system's dynamics, meaning how it behaves over time, and the exchanges between a system and the world around it are how you recognize it as a thing at all. Remember this test, because we will apply it to Pulse's three tools later. Do the parts actually interact, or do they just sit near each other?
TRANSITION: Dissolve.

### Scene 11  ·  08:29 to 09:29  ·  60 sec  ·  ~144 words
VISUAL: [diagram-build] Three concentric rectangles drawn one at a time around class booking: first "booking software", then "plus the front desk", then "the whole studio", each with a question label.
MOTION: The inner boundary draws on "booking software only"; the second boundary expands on "front desk and the check-in console"; the third expands on "the whole studio".
AVATAR: Picture-in-picture bottom-right, explaining.
CAPTION NOTES: Spell "environment" and "boundary". Questions on screen: What must the software do? How fast can a Saturday queue be served? Why do members stay or leave?
NARRATION: To talk about a system, you have to say where it stops. That edge is the system boundary, an imagined enclosure that separates the system from everything else, which we call the environment. Sometimes the boundary is a physical wall, like the casing of a treadmill. Often it is not. The boundary around a booking system is not a wall or a cable. It is a decision about what you will analyze and design, and what you will treat as given. Here are three boundaries for class booking at Pulse. Draw it around the booking software only, and you ask what the software must do. Add the front desk and the check-in console, and you ask how fast a Saturday queue can be served. Add the whole studio, and you ask why members stay or leave. None is wrong. Each answers a different question.
TRANSITION: Dissolve.

### Scene 12  ·  09:29 to 10:24  ·  56 sec  ·  ~135 words
VISUAL: [whiteboard] The running Pulse Fitness whiteboard. A box labeled P B M S sits in the middle. A dashed arrow runs to a box outside it labeled "Payment gateway" with the caption "depends on, does not build".
MOTION: The question mark appears over the box edge on "name everything that crosses it"; the gateway box lands outside on "another company's system"; the dashed arrow draws on "exchanges information".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Expand P B M S as Pulse Booking and Membership System in the caption on first use. Spell "payment gateway".
NARRATION: How do you know your boundary is a good one? Try this test. Can you name everything that crosses it? If you cannot say what enters and what leaves, you have not drawn a boundary yet, you have only drawn a box. Beginners often leave out things that feel inconvenient, such as the payment gateway or the instructors. Don't. The environment is not empty. It holds people, organizations and other systems, and your boundary defines how you deal with them. The payment gateway is another company's system. It sits in the environment of the Pulse Booking and Membership System, or P B M S for short, and P B M S exchanges information with it across the boundary. Outside does not mean unimportant. It means something you depend on but do not build or control.
TRANSITION: Dissolve.

### Scene 13  ·  10:24 to 11:25  ·  60 sec  ·  ~146 words
VISUAL: [flow-animation] Class booking as a box. A request and a capacity figure flow in from the left, a "capacity check" element inside lights up, then a confirmation and a roster flow out on the right.
MOTION: Inputs slide in on "request" and "capacity figure"; the inner element glows on "compares them"; outputs slide out on "confirmation" and "roster".
AVATAR: Picture-in-picture bottom-right, brisk.
CAPTION NOTES: Spell "verb and a noun". Show three example functions at the end: Reserve a class place, Record equipment condition, Move a belt at a set speed.
NARRATION: What crosses the boundary are inputs and outputs. A system receives inputs from the environment, transforms them through the interaction of its elements over some period of time, and delivers outputs back to the environment. That transformation is what a system is for. Watch the class booking system. A member's request comes in, and a manager's capacity figure comes in. Inside, the capacity check compares them. A confirmation goes out, and an instructor's roster goes out. Notice that you find inputs and outputs by looking at the boundary, not the middle of the picture. And here is a good discipline. State the function of any system as a verb and a noun. Reserve a class place. Record equipment condition. Move a belt at a set speed. If you cannot say it in a few words, you probably do not yet know what the system is for.
TRANSITION: Dissolve.

### Scene 14  ·  11:25 to 12:19  ·  54 sec  ·  ~131 words
VISUAL: [flow-animation] A single booking request is followed through the class booking box as a glowing dot. It enters, waits at the capacity check, branches to either "confirmed" or "waitlist", and leaves as a message. A clock in the corner advances.
MOTION: The dot enters on "A request arrives"; it pauses on "takes time"; the branch lights on "seat or no seat".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "transformation". The clock is only an indicator that transformation takes time.
NARRATION: A quick walk through one request will make this concrete. A request arrives at the boundary. That is an input crossing from the environment. Inside, it meets the capacity check, which asks one question: are there seats left? That question takes time, even if only a moment, and the answer decides the output. Seat available, and a confirmation leaves. No seat, and a waitlist place leaves instead. Notice three things. The transformation happened inside, through the interaction of two elements, the booking records and the capacity check. The result crossed the boundary as an output. And the output depends on the state of the system when the request arrived. The same request, a minute later, might get a different answer. That dependence on time is what we will call dynamics shortly.
TRANSITION: Dissolve.

### Scene 15  ·  12:19 to 13:12  ·  53 sec  ·  ~128 words
VISUAL: [slide] Two small block diagrams. Left, an open system with arrows crossing a dashed boundary. Right, a closed system with a solid heavy boundary and red crosses on the arrows.
MOTION: The open diagram's arrows cross on "open"; the red crosses stamp on "closed"; a note slides in on "finer lines".
AVATAR: Picture-in-picture bottom-right, a slight smile for the warning.
CAPTION NOTES: Spell "idealization". The note reads: In physics, closed and isolated are different. Here: open means flows cross, closed means none do.
NARRATION: One last distinction. An open system interacts with its environment, so things cross its boundary. A closed system does not interact with its environment at all. In practice, every technological system you will meet is open. Every one needs energy or information from outside, and every one delivers something to someone. A truly closed system is an idealization, handy when you want to study the inner workings and temporarily ignore the surroundings. A quick warning. Physics and chemistry courses draw finer lines, with terms like closed and isolated. In this course, open means flows cross the boundary, and closed means none do. We will use that distinction in a moment, in the interactive diagram builder, where one switch will show you what a closed boundary costs a system.
TRANSITION: Dissolve.

### Scene 16  ·  13:12 to 13:38  ·  26 sec  ·  ~64 words
ROLE: recap
VISUAL: [slide] Recap card: "System = interacting parts. Boundary = a choice. Inputs and outputs cross it. Function = verb + noun."
MOTION: The four lines tick on "interacting", "choice", "cross" and "verb".
AVATAR: Picture-in-picture bottom-right, brisk smile.
CAPTION NOTES: Keep the recap card on screen for the full recap.
NARRATION: Recap. A system is parts that interact. Its boundary is a choice you make, and you should be able to name everything that crosses it. What crosses are inputs and outputs. And the function of the system fits in a verb and a noun. Open systems let flows cross. Closed ones do not, which is why closed is a model and not a machine.
TRANSITION: Push.

## SEGMENT 5 [content]: Technological systems: matter, energy and information
### Scene 17  ·  13:38 to 14:36  ·  58 sec  ·  ~139 words
VISUAL: [slide] Title "Technological system" with the definition, and four small icons: a treadmill, a check-in console, a studio sound system, and a dashed outline labeled P B M S.
MOTION: Icons appear on "treadmill", "check-in console" and "sound system"; the dashed P B M S outline draws on "a line on a diagram".
AVATAR: Picture-in-picture bottom-right, confident.
CAPTION NOTES: Spell "technological". Say P B M S as the letters P, B, M, S. Source line on screen: Krupczak, 2024.
NARRATION: Now we narrow from systems in general to technological systems. A technological system is a group of elements that interact and are arranged to serve one or more declared purposes. The definition is deliberately wide. A single device can be one. So can an assembly of devices, a factory, or a structure. And it does not matter whether it is digital. The treadmill is a technological system. So is the check-in console, the studio's sound system, and the Pulse Booking and Membership System. Remember what we said about boundaries. A technological system's boundary describes how the technology deals with its environment and with other systems, and it often has no physical edge at all. The boundary of P B M S is a line on a diagram, drawn by an analyst, and it is just as real for that.
TRANSITION: Dissolve.

### Scene 18  ·  14:36 to 15:32  ·  56 sec  ·  ~136 words
VISUAL: [diagram-build] The diagram w01b-block-model.svg built in stages: dashed environment, solid boundary, input arrows, three elements with interaction arrows, the function title, output arrows, and finally the dashed feedback arrow along the bottom.
MOTION: The boundary draws on "a solid box"; input arrows enter on "arrows entering from the left"; elements connect on "the elements interact"; the feedback arrow sweeps on "output back to input".
AVATAR: Picture-in-picture bottom-right, tracing the diagram with a gesture.
CAPTION NOTES: Spell "block diagram model". Call the title "Function: verb plus noun". Note that this is an informal block diagram, not UML.
NARRATION: The standard picture of a technological system is the block diagram model, and you will draw it several times this semester. Build it with me. First, the boundary, a solid box, sitting inside a dashed outline that stands for the environment. Second, arrows entering from the left. Those are inputs. Third, three elements inside the box, connected by arrows, because the elements interact. Fourth, the function, written at the top as a verb and a noun. Fifth, arrows leaving on the right. Those are outputs. Finally, a dashed arrow underneath, running from output back to input through the environment. That loop reminds us that outputs often change the next input. A runner sees the pace on the display and adjusts the speed. Read the picture left to right, and you have the story of the system.
TRANSITION: Dissolve.

### Scene 19  ·  15:32 to 16:24  ·  52 sec  ·  ~126 words
VISUAL: [side-by-side] Three columns: Matter, Energy, Information, each with a one-line description and a treadmill example: belt lubricant, electricity and belt motion, speed setting and pace display.
MOTION: Columns appear on "Matter", "Energy" and "Information"; the treadmill examples pop in on "lubricant", "electricity" and "speed".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "kinetic", "thermal" and "lubricant". Show energy forms: electrical, kinetic, potential, thermal.
NARRATION: What exactly flows along those arrows? Technological systems handle three classes of things, and telling them apart is one of the most practical skills in this lecture. Matter is material, solid, liquid or gas, with properties like mass, color and shape. Energy is the ability to do work, and it comes in forms such as electrical, kinetic, potential and thermal. Information is patterns that carry meaning, signals and data. Take the treadmill. Lubricant added to the belt at a service visit is matter. Electricity into the motor is energy, and belt motion out is energy too. The speed a member selects is information, and the pace shown on the display is information. Three classes, and a good block diagram uses the right one for every arrow.
TRANSITION: Dissolve.

### Scene 20  ·  16:24 to 17:20  ·  55 sec  ·  ~134 words
VISUAL: [flow-animation] Electricity enters the treadmill box and splits into three outgoing streams labeled "belt motion", "heat" and "noise". Below it, a booking record is copied into two boxes, both labeled with the same record.
MOTION: The electricity stream splits on "belt motion, and also"; the two record copies appear on "a copy of a booking record"; one copy turns a different color on "quietly disagree".
AVATAR: Picture-in-picture bottom-right, curious.
CAPTION NOTES: Spell "conserved". On-screen note: Matter and energy are conserved. Information can be copied.
NARRATION: Two details matter here. First, matter and energy are conserved. Whatever comes into a technological system has to leave, be stored or be transformed. Follow the electricity into the treadmill. It does not vanish. It comes out as belt motion, and also as heat in the motor and noise in the room. That is why a careful diagram lists by-products. Heat and noise are outputs, even though nobody asked for them. Second, information behaves differently. If I give you a copy of a booking record, I still have mine. Information can be copied, stored, lost or distorted, and passing it on does not use it up. That difference is why information systems are so powerful, and also why they fail in odd ways, for example when two copies of a member record quietly disagree.
TRANSITION: Dissolve.

### Scene 21  ·  17:20 to 18:15  ·  55 sec  ·  ~133 words
VISUAL: [slide] A treadmill with a thin line from the speed setting to the motor, labeled "information steers energy". Beside it, two boundary options for a check-in tablet: "software only" and "includes the tablet".
MOTION: The steering line draws on "it also controls"; the two boundary options appear on "software only" and "includes the tablet"; a battery icon lights on "battery charge".
AVATAR: Picture-in-picture bottom-right, thoughtful.
CAPTION NOTES: Spell "hosting provider". The caption reads: Information is the steering; matter and energy are the muscle.
NARRATION: Information has a second job beyond being something we process. It also controls. A speed setting does not move the belt, but it decides how the energy gets used. In most technological systems, information is the steering, and matter and energy are the muscle. Now think about a software system. The flows you draw are nearly all information, even though the computers that host the software use electricity and take up space. Do you draw that? It depends on the boundary again. If your boundary is the software, the electricity belongs to the hosting provider's boundary, and you leave it outside. If your boundary includes the tablet at the front desk, battery charge becomes an energy input. There is no single right answer. There is only a boundary you chose and can explain.
TRANSITION: Dissolve.

### Scene 22  ·  18:15 to 19:11  ·  56 sec  ·  ~135 words
VISUAL: [screen-recording] The system-builder widget on the lecture page. The presenter selects Treadmill, places Electricity as Input with flow Energy, then Speed setting as Input with flow Information, presses Check, then switches to Equipment tracking and closes the boundary.
MOTION: The diagram redraws on "watch the diagram redraw"; a green row appears on "press Check"; red crosses appear on the arrows on "closes the boundary".
AVATAR: Voice-only over the recording.
CAPTION NOTES: Name the widget "system builder". Spell "Outside". Cursor highlight on each button as it is mentioned.
NARRATION: Time to try it. On the lecture page there is an interactive element called the system builder. Here it is on screen. You pick one of three Pulse systems, the treadmill, class booking, or equipment tracking. Each item needs a place. Click Input, Element, Output or Outside. For inputs and outputs, a menu appears so you can choose matter, energy or information. Watch the diagram redraw as I place the electricity and the speed setting. Now press Check, and every row explains itself. Then try the switch that closes the boundary. The arrows turn dashed and get a red cross at the boundary, and the explanation says what the system loses. For equipment tracking, notice the trick. The treadmills and bikes themselves are outside. The records are the system. Try it before you move on.
TRANSITION: Dissolve.

### Scene 23  ·  19:11 to 19:36  ·  25 sec  ·  ~61 words
ROLE: recap
VISUAL: [slide] Recap card: "Technological system. Block diagram. Matter, energy, information. Conserved, except information."
MOTION: The four lines tick on "block diagram", "three classes", "conserved" and "copied".
AVATAR: Picture-in-picture bottom-right, brisk smile.
CAPTION NOTES: Keep the recap card on screen for the full recap.
NARRATION: Recap. A technological system is interacting elements serving a purpose, drawn as a block diagram with a boundary. Three classes of things flow across it: matter, energy and information. Matter and energy are conserved, so list the by-products. Information can be copied and can be lost. And the boundary decides what you draw, even for something as small as a battery.
TRANSITION: Push.

## SEGMENT 6 [pause]: Place five items on the check-in console diagram
### Scene 24  ·  19:36 to 22:01  ·  145 sec  ·  ~61 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] A card titled "Your turn" listing five items beside four boxes labeled Input, Element, Output and Environment, plus a ticking countdown ring.
MOTION: The five items appear on "five items"; the countdown ring starts on "Pause the video".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Display the five items exactly as written in the QUESTION field. Keep the countdown visible.
PAUSE: 120
QUESTION: The PBMS check-in console runs on a tablet at the front desk. Place each item as Input, Element, Output or Environment, and give a flow type for inputs and outputs: (A) the member's name, typed or scanned. (B) the member's booking record. (C) the confirmation shown on the screen. (D) the front-desk associate. (E) the tablet's battery charge. Which item is easiest to misplace, and why?
REVEAL: A is an Input, and it is information. B is an Element: stored and used inside the boundary. C is an Output, and it is information. D is Environment: a person who supplies input and receives output. E is energy, but it is an input only if the tablet is inside your boundary. D is the easiest to misplace because the system seems useless without the associate; E depends entirely on where the boundary was drawn.
NARRATION: Pause the video and try this. Imagine the check-in console at a Pulse front desk. Place five items: the member's name, the booking record, the confirmation on the screen, the associate, and the tablet's battery charge. Decide input, element, output or environment, and give a flow type where one applies. Take two minutes, and decide which item is easiest to misplace.
TRANSITION: Cut.

### Scene 25  ·  22:01 to 23:02  ·  61 sec  ·  ~147 words
VISUAL: [diagram-build] The block diagram for the check-in console redrawn with the five items dropping into place one by one. The associate lands in the environment strip with a highlight; the battery lands twice, once inside a wider boundary and once outside a narrower one.
MOTION: Item A drops in as an input on "arrives from outside"; item D lands in the environment with a highlight on "tricky one"; the battery duplicates across two boundaries on "depends on whether you drew the tablet inside".
AVATAR: Picture-in-picture bottom-right, relaxed and clear.
CAPTION NOTES: Spell "environment". Show the two boundaries labeled "software only" and "includes the tablet".
NARRATION: Here is how it sorts. The member's name arrives from outside, so it is an input, and it is information. The booking record is stored inside the system and used by it, so it is an element. The confirmation on the screen leaves for the person at the desk, so it is an output, and it is information. The associate is the tricky one. It feels like part of the system, because the system is useless without them. But in this boundary the associate is a person who supplies input and receives output, so the associate sits in the environment. The battery charge is energy, but whether it crosses the boundary depends on whether you drew the tablet inside. Two of the five answers depended on the boundary. That is the real lesson. Before you classify anything, decide where the boundary is, and say it out loud.
TRANSITION: Dissolve.

## SEGMENT 7 [content]: System characteristics
### Scene 26  ·  23:02 to 23:53  ·  51 sec  ·  ~123 words
VISUAL: [slide] A list of seven items building one at a time: Emergence and evolution, Hierarchy, Dynamics, Feedback, Nonlinearity, Component autonomy, Failure. Three are marked with a star: emergence, feedback, nonlinearity.
MOTION: Items appear on "Emergence", "Hierarchy", "Dynamics" and "Feedback"; stars land on "emergence, feedback and nonlinearity".
AVATAR: Picture-in-picture bottom-right, brisk.
CAPTION NOTES: Spell "nonlinearity" and "autonomy". Show the list in the order given.
NARRATION: Technological systems share a set of characteristics, and they explain a puzzling fact. You can understand every part of a system and still be surprised when it runs. There are seven characteristics to know. Emergence and evolution. Hierarchy. Dynamics. Feedback. Nonlinearity. Component autonomy. And failure. Each one is a way that a system as a whole behaves differently from a list of its parts. We will take them in a sensible order, grounding each in Pulse Fitness, and spending longer on the three that catch beginners out, which are emergence, feedback and nonlinearity. As we go, ask a practical question of each one. If this were true of the booking system, what would it look like, and what would I do about it?
TRANSITION: Dissolve.

### Scene 27  ·  23:53 to 24:50  ·  58 sec  ·  ~139 words
VISUAL: [whiteboard] The running Pulse Fitness whiteboard. Three symptom sticky notes on the left: "members double-book", "classes silently overfill", "about 150 complaints a month". Three tool boxes on the right with a question mark in the gaps between them.
MOTION: The sticky notes drop in on "double-book", "overfill" and "complaints"; the question marks pulse in the gaps on "in the gaps".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "emergence". The complaint figure is an estimate from the case packet; show "about 150".
NARRATION: Start with emergence. The behavior of a system arises from the interaction of its parts, so it can include effects that no part contains and nobody planned. Look at the Pulse problem list. Members double-book. Popular classes silently overfill. The front desk fields about a hundred and fifty complaints a month. If you go looking for the faulty component, you will not find one. Double-booking is not a bug in a single tool. It shows up in the gaps, because ClassSpot has no cross-studio visibility and the three tools share no records. That is emergence. It has a practical consequence. Polishing one tool will not cure a problem that lives between tools. Evolution is the companion idea. Systems change over time, and a system that was fine with one studio can behave very differently with four, or with five.
TRANSITION: Dissolve.

### Scene 28  ·  24:50 to 25:49  ·  59 sec  ·  ~142 words
VISUAL: [diagram-build] The diagram w01b-system-hierarchy.svg built from the outside in: Pulse Fitness, then PBMS, then the five parts, then class booking opened up to show capacity check, waitlist and notifications, then the environment boxes on the right.
MOTION: Boxes nest on "level one", "level two" and "level three"; the waitlist highlights on "a small system of its own"; the environment boxes appear on "outside the organization".
AVATAR: Picture-in-picture bottom-right, tracing the nesting with a gesture.
CAPTION NOTES: Spell "hierarchy". Expand P B M S as Pulse Booking and Membership System on the first box.
NARRATION: Next, hierarchy. Every system can be viewed as a set of subsystems, and every system can be a component of a larger one. Build it with me, from the outside in. Level one is Pulse Fitness, the organization. Inside it, level two, is the Pulse Booking and Membership System. P B M S has five parts: membership, class booking, the check-in console, equipment tracking and reporting. Zoom into class booking, level three, and you find a capacity check, a waitlist and notifications. The waitlist, at level four, is a small system of its own. Outside the organization sit the payment gateway, members' phones, and ClassSpot until its tier ends. At every level you can ask the same four questions. What is the function? What is inside? What crosses the boundary? What is outside? That repeated pattern is why this vocabulary pays off.
TRANSITION: Dissolve.

### Scene 29  ·  25:49 to 26:48  ·  58 sec  ·  ~141 words
VISUAL: [flow-animation] A loop diagram: "class is full" goes to "member joins waitlist", a cancellation arrives, "seat opens", "next in line confirmed", and an arrow returns to "class is full". A small gauge beside it reads "no-show rate".
MOTION: The loop draws on "Follow the waitlist"; the cancellation arrow enters on "a cancellation arrives"; a second, red loop appears on "Feedback can also reinforce".
AVATAR: Picture-in-picture bottom-right, explaining with a circling hand gesture.
CAPTION NOTES: Spell "dynamics" and "feedback". The figures about two hundred fifty and about one hundred eighty are per studio per day from the case packet. The twelve percent is the case packet's estimate.
NARRATION: Now dynamics and feedback. Dynamics simply means the system operates over time, turning inputs into outputs as it runs. Pulse check-ins run at about two hundred fifty a day per studio on weekends, against about one hundred eighty on weekdays, so the same system lives under different loads. Feedback is when a result loops back to influence later behavior. Follow the waitlist. The output, class is full, gives a member a place in line. Later, a cancellation arrives as an input, a seat opens, and the next person in line is confirmed. That loop steers the class back toward full. Pulse's current tool has no real waitlist, so the loop is missing, and the roughly twelve percent no-show rate is partly the result. Feedback can also reinforce. Bad experiences can cause cancellations, which can mean less money to fix the experience.
TRANSITION: Dissolve.

### Scene 30  ·  26:48 to 27:42  ·  54 sec  ·  ~131 words
VISUAL: [chart] A step chart. The horizontal axis is booking number from one to twenty-five, the vertical axis is "kind of result". A flat line labeled "confirmation" runs through twenty, then steps up to "waitlist place" at twenty-one.
MOTION: The flat line draws on "each produce the same kind of result"; the step appears on "Booking twenty-one"; a shaded band appears near the right on "once many members arrive".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "nonlinearity" and "capacity". Label the axes "Booking number" and "Kind of result". The chart is an illustration, not data.
NARRATION: Nonlinearity means output does not change in proportion to input. Picture a class with a capacity of twenty. Bookings one through twenty each produce the same kind of result, a confirmation. Booking twenty-one produces something different in kind, a place on the waitlist. One extra input, and the output flips. The same shape appears elsewhere. A check-in console that feels instant at one hundred eighty check-ins a day may slow sharply once many members arrive in the same ten minutes before a class. Why does this matter to an analyst? Because averages hide cliffs. If you test a system only at typical loads, you will miss the edge where the behavior changes. Ask for the peak, ask for the limit, and ask what the system does when the limit is exceeded.
TRANSITION: Dissolve.

### Scene 31  ·  27:42 to 28:36  ·  54 sec  ·  ~130 words
VISUAL: [side-by-side] Left, "Component autonomy": the payment gateway and an instructor, each in a box with their own small gear icon. Right, "Failure": the check-in console with a Wi-Fi symbol crossed out and an arrow to "records unreachable".
MOTION: The two autonomous boxes appear on "their own rules"; the Wi-Fi symbol crosses out on "Wi-Fi dropping"; a dependency list builds on "for each dependency".
AVATAR: Picture-in-picture bottom-right, serious.
CAPTION NOTES: Spell "autonomy" and "Wi-Fi". The note from the case packet: studio networks were not built with a business-critical system in mind.
NARRATION: The last two. Component autonomy means components have their own internal structure, their own modes of operation, and dependencies on other systems. The payment gateway follows its own rules and its own schedule. Instructors act on their own judgment about their regulars. You do not fully control either one. Failure follows from this. A system fails because of how its internal parts interact, and because of forces in its environment. Picture a studio's Wi-Fi dropping on a busy Saturday. Nothing inside the check-in console is broken, yet the console cannot reach its records. The case packet warns that studio networks were not built with a business-critical system in mind, so this is not a far-fetched example. Design for failure early. Ask, for each dependency, what happens when it goes away.
TRANSITION: Dissolve.

### Scene 32  ·  28:36 to 28:54  ·  19 sec  ·  ~45 words
ROLE: recap
VISUAL: [slide] Recap card with the seven characteristics in two rows, three starred.
MOTION: The stars light up on "emergence", "feedback" and "nonlinearity".
AVATAR: Picture-in-picture bottom-right, brisk smile.
CAPTION NOTES: Keep the recap card on screen for the full recap.
NARRATION: Recap. Seven characteristics. Emergence, behavior that lives in the gaps. Hierarchy, systems inside systems. Dynamics, behavior over time. Feedback, results that loop back. Nonlinearity, cliffs that averages hide. Component autonomy, parts you do not fully control. And failure, which comes from both inside and outside.
TRANSITION: Push.

## SEGMENT 8 [content]: Systems thinking
### Scene 33  ·  28:54 to 29:45  ·  51 sec  ·  ~123 words
VISUAL: [slide] Title "Systems thinking" with three verbs in a row: understand, predict, modify. Below them, a list of six core concepts that builds one at a time.
MOTION: The verbs appear on "understand", "predict" and "modify"; the six concepts build on "Elements", "Interconnections", "Function or purpose", "Environment or context", "Input and output" and "boundary".
AVATAR: Picture-in-picture bottom-right, thoughtful.
CAPTION NOTES: Spell "Arnold and Wade". Source line on screen: Arnold and Wade, 2015.
NARRATION: Everything so far has been vocabulary. Systems thinking is what you do with it. It is a way of thinking about systems or, more broadly, of seeing and understanding the world and what happens in it. Arnold and Wade, in a twenty fifteen paper that defines it, describe a set of analytic skills for identifying and understanding systems, predicting how they behave, and working out modifications that produce a desired effect. Three verbs: understand, predict, modify. For this course the practical content is six core concepts, and you have met every one of them already. Elements. Interconnections. Function or purpose. Environment or context. Input and output. And boundary. Systems thinking is the habit of asking about all six before you start proposing solutions.
TRANSITION: Dissolve.

### Scene 34  ·  29:45 to 30:36  ·  50 sec  ·  ~122 words
VISUAL: [diagram-build] A six-row table fills in for class booking: the concept in the left column and the Pulse answer in the right column. A small block diagram on the right assembles as each row lands.
MOTION: Rows fill on "Elements", "Interconnections", "Function", "Environment", "Inputs and outputs" and "Boundary".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "interconnections". Table content as in the lecture page: elements are booking records, capacity check, waitlist and notifier.
NARRATION: Here are the six, applied to class booking. Elements: booking records, a capacity check, a waitlist and a notifier. Interconnections: the capacity check reads the booking records, and a cancellation triggers the waitlist. Function: reserve a class place for a member. Environment: members, instructors, managers, the payment gateway and the studio's Wi-Fi. Inputs and outputs: in go requests, cancellations and capacity, and out come confirmations, waitlist places and rosters. Boundary: around the software that holds bookings and the waitlist. Notice how quickly the list becomes a one-page sketch of the system. And notice what it leaves out. It does not mention a screen, a database brand or a programming language. Systems thinking comes before technology choices, and that order is the point.
TRANSITION: Dissolve.

### Scene 35  ·  30:36 to 31:27  ·  51 sec  ·  ~124 words
VISUAL: [side-by-side] Left, "Linear thinking": one arrow from "double-booking" to "careless associate" with the remedy "warn or retrain". Right, "Systems thinking": a web linking two tools, a missing check, and a part-time associate, with the remedy "one shared member record".
MOTION: The single arrow draws on "one cause and one culprit"; the web builds on "Two tools hold the same information"; the remedy lands on "one shared member record".
AVATAR: Picture-in-picture bottom-right, a quiet but firm tone.
CAPTION NOTES: Spell "linear thinking". Make clear that the associate is not blamed in the right-hand picture.
NARRATION: Here is how the habit changes your questions. Linear thinking looks for one cause and one culprit. Members are double-booked because the associate typed carelessly. The remedy it suggests is a warning, or retraining. Systems thinking asks what in the arrangement makes such errors likely. Two tools hold the same information. Nothing checks one against the other. And the only link between them is a part-time associate in a high-turnover job. The remedy it suggests is a redesign, one shared member record, so the error stops being possible instead of merely being discouraged. Same facts, two very different conclusions. The first ends with a conversation with an individual. The second ends with a better system. Analysts are paid for the second kind of answer.
TRANSITION: Dissolve.

### Scene 36  ·  31:27 to 32:22  ·  55 sec  ·  ~133 words
VISUAL: [whiteboard] The running Pulse Fitness whiteboard. Three columns: Analysis, Design, Development. Under Design, a ripple diagram: a box "faster confirmations" with arrows to "instructors see fuller rooms" and "front desk fields more waitlist questions".
MOTION: The columns appear on "In analysis", "In design" and "in development"; the ripple arrows draw on "Who receives the extra load".
AVATAR: Picture-in-picture bottom-right, practical.
CAPTION NOTES: Spell "ripple". The two questions to show at the end: What else is connected to this? What will this change cause somewhere else?
NARRATION: Why does this matter at each stage of the work? In analysis, systems thinking makes you describe the whole before you split it up: purpose first, then elements, then connections. In design, it shows where a change will ripple. Suppose P B M S confirms bookings faster. Who receives the extra load? The instructors, who see fuller rooms? The front desk, which now fields more waitlist questions? And in development, it reminds you that the system you deliver is more than the sum of the modules you tested, which is emergence again. You will lean on this habit in every later week, from requirements to testing. A good working rule is to ask two questions of any proposed change. What else is connected to this? And what will this change cause somewhere else?
TRANSITION: Dissolve.

### Scene 37  ·  32:22 to 33:20  ·  58 sec  ·  ~141 words
VISUAL: [whiteboard] The running Pulse Fitness whiteboard. A new box labeled "Northside, opens in about ten months" appears beside the four studios. Arrows run from it to a single shared "member record" and, in a faded second version, to a tangle of pairwise links.
MOTION: The Northside box lands on "a fifth studio"; the tangle of links draws on "link it to each tool separately"; the shared record glows on "one shared record".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "Northside". The ten month figure is the case packet's estimate. Label the tangle "Pair by pair" and the shared record "One record".
NARRATION: Let's see the habit work on a real Pulse decision. The case packet says a fifth studio, Northside, is planned to open in roughly ten months. A linear thinker asks, how do we add Northside to the booking tool? Then to the billing tool? Then to the equipment list? Three separate small jobs, each sensible on its own. A systems thinker draws the whole picture first. What is the function? Where does a new studio cross the boundary? What does each tool assume about how many studios there are? Quickly it becomes clear that the real question is whether the data model and architecture can take a fifth studio, and a sixth, without being redesigned. That is exactly the hard constraint in the case packet. Notice that the systems question found it, and the piece by piece question never would have.
TRANSITION: Dissolve.

### Scene 38  ·  33:20 to 33:41  ·  21 sec  ·  ~50 words
ROLE: recap
VISUAL: [slide] Recap card: "Systems thinking: understand, predict, modify. Six concepts. Look for the web, not the culprit."
MOTION: The three verbs tick on "understand", "predict" and "modify"; the last line fades in on "web".
AVATAR: Picture-in-picture bottom-right, brisk smile.
CAPTION NOTES: Keep the recap card on screen for the full recap.
NARRATION: Recap. Systems thinking means understanding a system, predicting how it behaves, and working out how to change it. It rests on six concepts: elements, interconnections, purpose, environment, inputs and outputs, and boundary. When something goes wrong, look for the web that makes the error likely, not for a single culprit.
TRANSITION: Push.

## SEGMENT 9 [content]: Three views of an information system
### Scene 39  ·  33:41 to 34:28  ·  47 sec  ·  ~114 words
VISUAL: [slide] Title "What is an information system?" with three lens icons labeled Technological, Social and Socio-technical. Source line: Boell and Cecez-Kecmanovic, 2015.
MOTION: The three lenses slide in on "three lenses"; a blur effect applies to part of each lens on "leaves others blurry".
AVATAR: Picture-in-picture bottom-right, curious.
CAPTION NOTES: Spell "Boell and Cecez-Kecmanovic". Spell "socio-technical" with the hyphen on screen.
NARRATION: Now we apply all of this to the thing the course is about, the information system. People define an information system in different ways, and the definition you adopt decides what you will look at. Boell and Cecez-Kecmanovic, in a paper that asks exactly this question, compare several ways of defining it. This lecture uses three of the views they discuss: technological, social and socio-technical. Think of them as three lenses. Each one brings certain things into focus and leaves others blurry. An analyst who owns only one lens will keep missing things. And Pulse Fitness, with its mix of software, part-time staff and loyal instructors, is a good case for trying all three.
TRANSITION: Dissolve.

### Scene 40  ·  34:28 to 35:22  ·  53 sec  ·  ~129 words
VISUAL: [diagram-build] The left box of w01b-three-views.svg appears with its header and four lines: servers, network and database; booking and membership software; front-desk tablets and kiosks; link to the payment gateway. Question at the bottom: Does it work?
MOTION: The box draws on "technological view"; the four lines appear on "servers", "software", "tablets and kiosks" and "gateway"; the question fades in on "does it work".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "decision-support". Expand P B M S as Pulse Booking and Membership System only if the caption was not already shown.
NARRATION: The technological view treats an information system as the computing hardware and software, together with manual procedures, analytical and decision-support models, and a database. Its emphasis falls on information technology built into organizations. For P B M S, this is the list of servers, software, tablets and kiosks, and the link to the payment gateway. Build the left box of the diagram with me. The question this lens asks is, does it work? Does the booking software enforce capacity? Does the interface to the gateway process a renewal? Those are real questions, and a project that fails them fails badly. But notice how much this lens leaves out. It cannot tell you whether anyone will use the system, or what they will do when it gets in their way.
TRANSITION: Dissolve.

### Scene 41  ·  35:22 to 36:12  ·  50 sec  ·  ~122 words
VISUAL: [diagram-build] The right box of w01b-three-views.svg appears: associates with fast turnover, instructors with personal followings, members and their expectations, managers and their routines. Question: Do people use it?
MOTION: The box draws on "social view"; the four groups appear on "associates", "instructors", "members" and "managers"; the question fades in on "do people use it".
AVATAR: Picture-in-picture bottom-right, empathetic.
CAPTION NOTES: Spell "followings". Say "information technology embedded in it" naturally; do not show the full quotation on screen.
NARRATION: The social view starts from the opposite end. It treats an information system as a social system that happens to have information technology embedded in it. The argument is that technology now touches so much of organizational life that nobody can design a dependable, effective system with a large technology component while ignoring its social character. Build the right box. At Pulse, that means front-desk associates with high turnover, instructors with personal followings, members with habits and expectations, and managers with routines. The question this lens asks is, do people use it, and how? Instructors who worry that a new system will disrupt their regulars are not a technical detail. They are part of the system, and they can decide its fate.
TRANSITION: Dissolve.

### Scene 42  ·  36:12 to 37:03  ·  51 sec  ·  ~123 words
VISUAL: [diagram-build] Arrows run from both boxes down into the wide third box of w01b-three-views.svg, labeled Socio-technical view. Inside it: "Saturday check-in speed depends on console design and on training".
MOTION: The two arrows draw on "Draw the arrows from both boxes"; the third box fills on "Saturday check-in queue"; the word "emergence" appears on "emergence from earlier".
AVATAR: Picture-in-picture bottom-right, a clear explanatory tone.
CAPTION NOTES: Spell "socio-technical". The word emergence on screen links back to Segment 7.
NARRATION: The socio-technical view says an information system emerges when the technological and social sides interact, and it studies both perspectives together. Draw the arrows from both boxes down into the third. Here is the Saturday check-in queue as an example. How fast it moves depends on how well the console is designed, which is technological. It also depends on how well the associate was trained, and how far a member trusts what the screen says, which are social. Neither side alone explains the queue. Only the interaction does. That is why the socio-technical view is not a third thing added to the first two. It is what appears when they meet, and it is why the word emergence from earlier applies here too.
TRANSITION: Dissolve.

### Scene 43  ·  37:03 to 37:53  ·  50 sec  ·  ~122 words
VISUAL: [side-by-side] Left, "Technological view alone": a green checklist beside an empty room. Right, "Social view alone": a full room beside a blank checklist. Center, a small badge: "Socio-technical".
MOTION: The left side shows a checkmark on "pass every test"; the right side shows a question mark on "no mechanism"; the center badge pops on "both sides".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "conceptualizing". The honest note about further views should be spoken plainly, not shown on screen.
NARRATION: Why do analysts work from the socio-technical view? Because each of the others fails alone. The technological view alone produces systems that pass every test and sit unused. The social view alone produces good intentions with no mechanism to carry them out. A console that is technically sound but that a new associate cannot learn in a single shift has failed, and the case packet says plainly that both of those risks are real at Pulse. One honest note. The authors also discuss further ways of conceptualizing an information system. We keep to three because together they cover the two sides an analyst must manage, and the point where they meet. If you read the paper, you will see the wider discussion.
TRANSITION: Dissolve.

### Scene 44  ·  37:53 to 38:14  ·  21 sec  ·  ~50 words
ROLE: recap
VISUAL: [slide] Recap card: "Technological: does it work? Social: do people use it? Socio-technical: what happens when they meet?"
MOTION: The three questions appear on "technological", "social" and "meet".
AVATAR: Picture-in-picture bottom-right, brisk smile.
CAPTION NOTES: Keep the recap card on screen for the full recap.
NARRATION: Recap. Three lenses on an information system. The technological view asks whether it works. The social view asks whether people use it. The socio-technical view asks what happens when the two meet, and that is the view analysts work from, because an information system lives where technology and people interact.
TRANSITION: Push.

## SEGMENT 10 [pause]: Sort four Pulse statements into the three views
### Scene 45  ·  38:14 to 40:43  ·  149 sec  ·  ~69 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] A card titled "Your turn" with four Pulse statements and three boxes labeled Technological, Social and Socio-technical, plus a ticking countdown ring.
MOTION: The four statements appear on "four Pulse statements"; the countdown ring starts on "Pause the video".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Display the four statements exactly as written in the QUESTION field. Keep the countdown visible.
PAUSE: 120
QUESTION: Sort these four Pulse statements into the technological, social or socio-technical view. (A) The database holds one record per member. (B) Instructors worry a new system will disrupt their regulars. (C) Associates skip optional fields when the queue is long, so records come out incomplete. (D) The tablets reach the booking records over the studio's Wi-Fi. Which statement is easiest to misfile, and why?
REVEAL: A is technological: it describes how the records are stored. B is social: it concerns people's worries and loyalties. D is technological: it describes how the parts connect. C is socio-technical: associates' behavior is a response to the form's design and the queue, and the result is a technical fact, incomplete records. C is easiest to misfile as social because it describes what staff do.
NARRATION: Pause the video and try this. Sort four Pulse statements into the technological, social or socio-technical view. A: the database holds one record per member. B: instructors worry a new system will disrupt their regulars. C: associates skip optional fields when the queue is long, so records come out incomplete. D: the tablets reach the booking records over the studio's Wi-Fi. Which is easiest to misfile? Take two minutes.
TRANSITION: Cut.

### Scene 46  ·  40:43 to 41:38  ·  56 sec  ·  ~135 words
VISUAL: [diagram-build] The three-views diagram with the four statements dropping into place. A and D land in the left box, B lands in the right box, and C drops into the wide bottom box with a highlight.
MOTION: A and D drop left on "how the records are stored" and "how the parts connect"; B drops right on "worries and loyalties"; C lands at the bottom with a highlight on "responding to the design".
AVATAR: Picture-in-picture bottom-right, relaxed and clear.
CAPTION NOTES: Spell "socio-technical". Show the fix for C on screen: Redesign the form so the important fields are quick to fill.
NARRATION: Here is how it sorts. A is technological. It describes how the records are stored. B is social. It is about people's worries and loyalties, not about any feature of the technology. D is technological. It describes how the parts connect. C is the tricky one. It is about what associates do, so it is tempting to file it as social. But the behavior is a response to the design, a form with optional fields and a queue that rewards speed, and the result is a technical fact, incomplete records. Behavior and design are interacting, so C is socio-technical. Notice the fix it points to. Telling associates to be more careful treats it as a social problem. Redesigning the form so the important fields are quick to fill treats it as the interaction it is.
TRANSITION: Dissolve.

## SEGMENT 11 [content]: What technology integration means
### Scene 47  ·  41:38 to 42:26  ·  47 sec  ·  ~114 words
VISUAL: [slide] Title "Integration" with two columns: "Integrating separate technologies" and "Integrating technology with the organization". Below, three Pulse tools: ClassSpot, FitBill, a paper binder.
MOTION: The two columns appear on "The first" and "The second"; a warning icon lands under each on "forget the second" and "forget the first".
AVATAR: Picture-in-picture bottom-right, direct.
CAPTION NOTES: Spell "ClassSpot" and "FitBill". Keep the two column headings on screen throughout the segment.
NARRATION: We finish with a word you will hear constantly: integration. Pulse Fitness has booking in ClassSpot, billing in FitBill and equipment records on paper, and the obvious wish is that they be integrated. Analysts have to keep two meanings apart. The first is integrating separate technologies, making them work together. The second is integrating technology with the organization, fitting it into the people, roles, processes and habits that will use it. Projects that mean the first and forget the second produce systems that are connected to each other and ignored by everyone else. Projects that mean the second and forget the first produce happy staff doing manual re-entry. Let's look at each in turn.
TRANSITION: Dissolve.

### Scene 48  ·  42:26 to 43:21  ·  55 sec  ·  ~133 words
VISUAL: [side-by-side] Three stacked layers on the left labeled Presentation, Application and Data. On the right, three rows describing integration at each layer, with the Pulse illustration for each.
MOTION: The layers stack on "presentation layer", "application layer" and "data layer"; the right-hand rows appear on "a person sees both tools", "defined interface" and "same stored records".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Expand A P I as application programming interface on first use. Say "A P I" as the three letters. Note: layers are treated properly in later lectures.
NARRATION: Start with integrating technologies. It happens at different layers. A typical software system has a presentation layer, which is what people see and touch, an application layer, which holds the rules, and a data layer, which holds the stored records. Later lectures treat these layers properly. For now, the point is that you can integrate at any of them, and the layer you pick decides what you get. At the presentation layer, a person sees both tools and moves information between them. No technical work, but slow and fragile. At the application layer, one tool calls another through a defined interface, called an A P I, short for application programming interface. And at the data layer, tools share the same stored records, which is the cleanest result and the most work to design.
TRANSITION: Dissolve.

### Scene 49  ·  43:21 to 44:10  ·  49 sec  ·  ~119 words
VISUAL: [whiteboard] The running Pulse Fitness whiteboard. ClassSpot and FitBill boxes with a stick figure between them, arrows both ways labeled "typing, twice". The figure is labeled "the only connector". Three red tags: slow, fragile, error-prone.
MOTION: The typing arrows draw on "keys the same member details"; the three red tags stamp on "Slow", "Fragile" and "Error-prone".
AVATAR: Picture-in-picture bottom-right, emphatic but friendly.
CAPTION NOTES: Spell "presentation layer". Note on screen: re-entry in two systems is from the case packet.
NARRATION: Now see what this says about Pulse. Today an associate keys the same member details into ClassSpot and FitBill. That is integration. It is simply integration at the presentation layer, with a human as the connector. This is the sharpest way to describe Pulse's problem. The tools are integrated, but through the slowest and most fragile layer there is. Slow, because a person types everything twice. Fragile, because the connector is a part-time associate in a role with high turnover, and every departure takes some process knowledge with it. Error-prone, because typing twice means two chances to mistype. When the case packet says the front desk re-enters data in two systems, this is the technical meaning of that sentence.
TRANSITION: Dissolve.

### Scene 50  ·  44:10 to 45:05  ·  55 sec  ·  ~134 words
VISUAL: [chart] A simple bar chart of possible pairwise links for three, four and five tools: three, six and ten. A formula strip above reads "n times n minus one, over two".
MOTION: Bars grow on "Three tools", "Four" and "Five"; the formula strip fades in on "n times n minus one".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Label the chart "Illustration, not case data". Say "n times n minus one, divided by two" in full.
NARRATION: Integration is also a counting problem. If you link tools pair by pair, the number of possible links among n tools is n times n minus one, divided by two. Three tools give three possible pairs. Four tools give six. Five tools give ten. Now, that is an illustration, not a figure from the case, but the shape is real. Each new tool adds links faster than it adds tools. Patching Pulse's tools together one pair at a time might fix today's three and then fall apart when a fourth system or a fifth studio arrives. That is part of why the case packet asks for one system that can reach a fifth and eventually a sixth studio without a redesign. Sharing one stored record scales better than a growing web of pairwise links.
TRANSITION: Dissolve.

### Scene 51  ·  45:05 to 45:59  ·  53 sec  ·  ~129 words
VISUAL: [timeline] A short horizontal timeline of the final two months of the case schedule: "phased conversion, studio by studio" ending at the fixed ClassSpot date. Above it, three pills: Simple training, Regulars protected, No lost bookings.
MOTION: The timeline draws on "phased or run in parallel"; the three pills drop in on "training", "regulars" and "go-live".
AVATAR: Picture-in-picture bottom-right, practical.
CAPTION NOTES: Spell "go-live". Label the timeline "Illustrative" and show the fixed date as "Month 8".
NARRATION: The second meaning is fitting technology into the organization, and it is about people, not wires. A new system changes who does what, how long tasks take, what counts as a good day, and who feels in control. Pulse's case packet is full of this. The front desk turns over often, so training has to be simple and repeatable. Instructors built personal followings on the old app, so the new system must not disrupt their regulars. Active bookings must survive go-live, so conversion has to be phased or run in parallel, studio by studio, and not flipped in a single step. None of those is a technical specification. All of them decide whether the technology is integrated or merely installed. Plan both from the first week of a project.
TRANSITION: Dissolve.

### Scene 52  ·  45:59 to 46:55  ·  56 sec  ·  ~136 words
VISUAL: [side-by-side] Two columns comparing "Link tool to tool through an interface" and "Share one stored record". Rows: records held, who keeps them in step, what happens when a tool changes.
MOTION: Rows appear on "records held", "keeps them in step" and "when a tool changes"; a warning mark lands on the left column on "can still disagree".
AVATAR: Picture-in-picture bottom-right, weighing the options.
CAPTION NOTES: Spell "interface". Make clear this is a trade-off discussion, not a recommendation; the build, buy or outsource choice is a later lecture.
NARRATION: Notice that none of the three layers is simply better. They are trade-offs. Linking tools through an interface is often quicker to arrange, and each tool keeps working as it did. But each tool still keeps its own copy of the member, so the copies can still disagree, and someone has to keep the interface working when either tool changes. Sharing one stored record removes the disagreement, because there is only one copy. The price is more design work up front, and the work of moving existing records into the shared store. Which is right for Pulse? That depends on cost, time and risk, and it is part of the design strategy decision, which comes much later. For now, just remember that the question is never whether to integrate. It is where, and at what price.
TRANSITION: Dissolve.

### Scene 53  ·  46:55 to 47:16  ·  21 sec  ·  ~50 words
ROLE: recap
VISUAL: [slide] Recap card: "Integration has two meanings: link the technologies, fit them to the organization. Do both."
MOTION: The two meanings tick on "link" and "fit".
AVATAR: Picture-in-picture bottom-right, brisk smile.
CAPTION NOTES: Keep the recap card on screen for the full recap.
NARRATION: Recap. Integration means two things. Linking technologies, which can happen at the presentation, application or data layer. And fitting technology into the organization, through training, roles and a careful conversion. Pulse is integrated today, but through a person's hands. A system is only really integrated when both meanings are done.
TRANSITION: Push.

## SEGMENT 12 [example]: Pulse Fitness worked example: is today's toolset a system?
### Scene 54  ·  47:16 to 48:10  ·  54 sec  ·  ~131 words
VISUAL: [slide] Title "Worked example: is Pulse's toolset a system?" with six numbered steps waiting on the left. Steps one and two light up: state the function, list the elements.
MOTION: The six steps appear on "six steps"; step one lights on "keep a member's details, bookings and payments consistent"; five element cards slide in on "Five elements".
AVATAR: Picture-in-picture bottom-right, focused.
CAPTION NOTES: Spell "ClassSpot", "FitBill" and "coordinator". Say that every fact comes from the case packet and assumptions are labeled.
NARRATION: Let's use everything on one question. Is what Pulse Fitness runs today a system? We will test the three tools against the ideas from this lecture, using only facts from the case packet. Where I add an assumption, I will say so. Step one is the function. Written as a verb and a noun, the job the three tools share is, keep a member's details, bookings and payments consistent. That is what the business needs from them, even though no single tool does it. Step two is the elements. ClassSpot for booking. FitBill for billing. The paper binder and spreadsheet for equipment records. The front-desk associate who uses the first two. And the equipment coordinator who keeps the third. Five elements, one function. Now the question is whether those elements interact.
TRANSITION: Dissolve.

### Scene 55  ·  48:10 to 48:58  ·  48 sec  ·  ~117 words
VISUAL: [diagram-build] A table fills in row by row: ClassSpot and FitBill, ClassSpot and the binder, FitBill and the binder, associate and the tools. The last column shows the flow, and most rows read "none".
MOTION: Row one fills on "ClassSpot and FitBill"; rows two and three show "none" on "No interaction"; the associate row fills on "typing and reading".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "interaction". The flow for row one reads "Information, carried by hand".
NARRATION: Step three: check each pair. ClassSpot and FitBill. Does one send anything to the other? No. The case says none of the three tools talk to each other. The associate re-enters the same member details in both, so the only interaction is information, carried by hand. ClassSpot and the equipment binder. No interaction. FitBill and the equipment binder. No interaction. The associate interacts with ClassSpot and FitBill by typing and reading, and the coordinator interacts with the binder in the same way. Fill in the table and a pattern jumps out. There are three tools and almost no arrows between them. Remember our definition. Parts that do not interact are a collection. So what is the verdict?
TRANSITION: Dissolve.

### Scene 56  ·  48:58 to 49:49  ·  51 sec  ·  ~123 words
VISUAL: [whiteboard] The running Pulse Fitness whiteboard. A stamp reading "A collection, not a system" lands over the three tools. Three symptom notes sit between the tools: double-booking, silent overfilling, no company-wide equipment view.
MOTION: The stamp lands on "a collection, not a system"; the three symptom notes slide into the gaps on "Double-booking", "silently overfilling" and "no company-wide view".
AVATAR: Picture-in-picture bottom-right, confident.
CAPTION NOTES: Spell "emergent". Note on screen: the part-time staff fact is from the case packet.
NARRATION: The verdict is that the three tools are a collection, not a system. The only interactions run through a person, and a person is a slow, error-prone and high-turnover link. The case packet says front-desk staff are mostly part-time college students. And look at the symptoms. Double-booking. Popular classes silently overfilling. No company-wide view of equipment. Each one is emergent. It appears between the tools, not inside any of them, which is why you cannot find the culprit by inspecting one tool. This is a strong result. It tells the sponsor that the problem is not too little software. Pulse already has three tools. The problem is that they do not interact, and the people in the gaps are carrying the whole load.
TRANSITION: Dissolve.

### Scene 57  ·  49:49 to 50:48  ·  59 sec  ·  ~143 words
VISUAL: [slide] A two-column card. Left, "From the case packet": four facts with a green tick. Right, "Not in the case packet": two items with an amber flag, namely how check-in works today and exactly how the three tools are used day to day.
MOTION: The four facts tick on "three tools", "re-enter", "part-time" and "no company-wide view"; the amber flags appear on "the packet does not say".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "assumption". Say plainly that the case packet leaves these two details open.
NARRATION: Before we go on, a note about honesty. Everything in this example came from the case packet, and that is deliberate. The packet tells us there are three tools, that they do not talk to each other, that the front desk re-enters member information in two of them, and that front-desk staff are mostly part-time students. It does not tell us exactly how check-in works today, or how the tools are used hour by hour. So I have not described those. If I had, I would have invented a fact, and a diagram built on an invented fact looks just as confident as one built on a real fact. In a real project, those gaps would be the first questions for the interviews you will learn in the requirements lectures. Good analysts mark what they do not know, instead of filling it in.
TRANSITION: Dissolve.

### Scene 58  ·  50:48 to 51:38  ·  50 sec  ·  ~121 words
VISUAL: [diagram-build] The diagram w01b-system-hierarchy.svg, level two highlighted. The five PBMS capabilities light up one at a time, the payment gateway stays outside the boundary with a dashed link, and a short list of crossing flows appears on the left.
MOTION: The five parts light on "membership management", "class booking", "the check-in console", "equipment tracking" and "reporting"; the gateway link draws on "integrates with it"; the flow list appears on "Nearly all of it is information".
AVATAR: Picture-in-picture bottom-right, tracing the boundary with a gesture.
CAPTION NOTES: Spell "reporting". Expand P B M S on screen. Note the hosting boundary in small text: electricity and hardware.
NARRATION: Step four: draw the boundary for the fix. P B M S sits inside, with its five capabilities: membership management, class booking, the check-in console, equipment tracking and reporting. The payment gateway stays outside, because the packet says Pulse keeps its existing gateway and P B M S integrates with it. Members, instructors and managers are in the environment. Now list what crosses the boundary. Nearly all of it is information. Requests, cancellations, capacity figures, confirmations, rosters, equipment reports. Electricity and hardware are real, but they belong to the hosting boundary, not this one. Look back at the hierarchy diagram. The same picture applies at every level, and at this level it matches the scope the case packet already gave us.
TRANSITION: Dissolve.

### Scene 59  ·  51:38 to 52:27  ·  48 sec  ·  ~117 words
VISUAL: [side-by-side] Left, the three views applied to P B M S in three short rows. Right, three characteristics with their Pulse question: Emergence, Feedback, Failure.
MOTION: The three view rows appear on "Technological", "Social" and "Socio-technical"; the characteristics appear on "Emergence", "Feedback" and "Failure".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "socio-technical". Show each characteristic with a one-line question for the requirements work.
NARRATION: Step five: apply the three views. Technological: one shared member record, interfaces to the gateway, tablets and kiosks. Social: associates who must learn it in a single shift, instructors who must trust it with their regulars, members who will cancel if their experience gets worse. Socio-technical: the Saturday check-in speed, which depends on both. Then pick characteristics. Emergence, because the benefits will appear between components, such as cross-studio visibility that no single module offers. Feedback, because a real waitlist closes the loop that is missing today. Failure, because the studios' basic networks mean the design should say what happens when a connection drops. Each of these turns into a question the requirements work will have to answer.
TRANSITION: Dissolve.

### Scene 60  ·  52:27 to 53:23  ·  56 sec  ·  ~136 words
VISUAL: [slide] Two columns: "Technical integration" and "Organizational integration", each with two items, and a result box at the bottom: "A collection becomes a system only if it is integrated both ways."
MOTION: Technical items appear on "shared member record" and "interface to the gateway"; organizational items appear on "simple training" and "phased conversion"; the result box fades in on "So here is the result".
AVATAR: Picture-in-picture bottom-right, calm and conclusive.
CAPTION NOTES: Say the budget as three hundred ten thousand dollars. The ceiling and the eight month date are from the case packet.
NARRATION: Step six: name the integration work. Technical: replace the presentation layer link, a person's hands, with a shared member record and an interface to the gateway. Organizational: simple training for a fast-turnover front desk, and a phased conversion so that no active booking is lost. The packet's one-time budget ceiling of three hundred ten thousand dollars, and its fixed eight month date, limit how much of this can be done. So here is the result. Pulse's problem is not that it lacks software. It has three tools that interact only through people. P B M S is worth building because it can turn a collection into a system, and it will succeed only if it is integrated with the organization as well as with other technologies. That one paragraph used almost every idea from the hour.
TRANSITION: Dissolve.

## SEGMENT 13 [mistakes]: Common mistakes
### Scene 61  ·  53:23 to 54:14  ·  51 sec  ·  ~123 words
VISUAL: [slide] Two cards. Card one: "System does not mean computer program", with a treadmill, a binder and a front desk. Card two: "A form is not a function", with "We need an app" crossed out and "Let members claim a seat and see their place in line" written beneath.
MOTION: Card one appears on "First"; card two appears on "Second"; the crossed-out phrase strikes through on "Those are forms".
AVATAR: Picture-in-picture bottom-right, a wry tone.
CAPTION NOTES: Spell "synonym". Show each mistake as a short heading.
NARRATION: Five mistakes to avoid. First, treating system as a synonym for computer program. A treadmill, a paper binder, a front desk and a studio are all systems. Software is one kind of element, not the definition. If you say the system when you mean the software, you will draw the boundary too small and miss the people and the paper. Second, describing a form and calling it a function. We need an app. Put a tablet at the desk. Those are forms. Write the function, let members claim a seat and see their place in line, and then compare forms. A good test is to ask, could something very different do this same job? If the answer is yes, you have a function.
TRANSITION: Dissolve.

### Scene 62  ·  54:14 to 55:02  ·  48 sec  ·  ~117 words
VISUAL: [side-by-side] Left, a boundary drawn with the gateway and instructors missing, marked with a red question mark. Right, a "collection" of three boxes with no arrows and a stick figure holding them together.
MOTION: The red question mark appears on "nobody can defend"; the stick figure appears on "a person is the only link".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "boundary". Show the two mistake headings: Indefensible boundary, Collection called a system.
NARRATION: Third, drawing a boundary nobody can defend. If you cannot name what enters and leaves, or you leave out the gateway or the instructors because they are inconvenient, the diagram will mislead. Put what you depend on but do not build in the environment, and say so. Fourth, calling a collection a system. Three tools in one building do not form a system until they interact. Look for interactions between elements, and notice when a person is the only link. That one is easy to miss, because a busy front desk makes the tools look connected. The people are doing the connecting, and they are doing it at the cost of speed, accuracy and their own patience.
TRANSITION: Dissolve.

### Scene 63  ·  55:02 to 55:51  ·  49 sec  ·  ~118 words
VISUAL: [slide] A four-item self-check card: function as verb and noun, name every crossing flow with its type, dependencies placed in the environment, who has to change what they do.
MOTION: The four checks tick on "verb and a noun", "matter, energy or information", "do not control" and "who has to change".
AVATAR: Picture-in-picture bottom-right, encouraging.
CAPTION NOTES: Spell "socio-technical". Keep the four checks on screen to the end of the scene.
NARRATION: Fifth, forgetting the social side. A technically perfect console that part-time associates cannot learn in a shift, or that instructors refuse to use, has failed. Keep the socio-technical view in mind from the first week. Here is a thirty-second self-check you can run on any diagram you draw this term. Can I state the function as a verb and a noun? Can I name everything that crosses the boundary, and say whether each thing is matter, energy or information? Have I put the things I depend on but do not control in the environment? And have I asked who has to change what they do? If you can answer those four, you are ahead of most first drafts.
TRANSITION: Dissolve.

## SEGMENT 14 [summary]: Summary and what comes next
### Scene 64  ·  55:51 to 56:45  ·  53 sec  ·  ~129 words
VISUAL: [slide] A summary card in four rows: Technology and systems, Characteristics and systems thinking, Three views, Integration. Each row has one line.
MOTION: Rows build on "Technology", "A system", "Systems thinking" and "Integration".
AVATAR: Picture-in-picture bottom-right, warm and unhurried.
CAPTION NOTES: Spell "socio-technical". Keep the four rows on screen for the full scene.
NARRATION: Let's pull it together. Technology is knowledge applied to a purpose. Its function is what it does, its form is what it is made of, and one function can be met by many forms, so analysts name the function first. A system is parts whose interactions make them behave as one whole, and parts that do not interact are only a collection. A chosen boundary separates it from its environment, and what crosses is inputs and outputs of matter, energy or information. Seven characteristics explain surprising behavior. Systems thinking asks six questions before solutions. An information system has technological, social and socio-technical views, and analysts work from the third. And integration means linking technologies and fitting them to the organization. Pulse today is a collection joined by people's hands.
TRANSITION: Dissolve.

### Scene 65  ·  56:45 to 57:34  ·  49 sec  ·  ~119 words
VISUAL: [avatar-only] Presenter full screen with a lower-third reading "Next: Lecture 2A, Technology and society, diffusion, TOE and the hype cycle". A small inset shows a dashed system boundary with arrows crossing it.
MOTION: The lower-third slides in on "Lecture two A"; the inset boundary appears on "environment".
AVATAR: Full-screen presenter, warm and forward-looking.
CAPTION NOTES: Spell "Gartner" and "hype cycle". Expand T O E as technology, organization, environment on first use.
NARRATION: Next time, in Lecture two A, we widen the lens from one system to the world around it. You have just learned that every system has an environment. Now you will see how technologies spread through that environment, why two organizations facing the same technology can make opposite decisions, and why the framework called T O E, technology, organization, environment, echoes the boundary and context ideas from today. You will also meet the Gartner hype cycle and place a Pulse Fitness technology on it. Before then, read Chapter one of the course textbook and the Krupczak selection, start Lab zero if you have not, and try the system builder on all three systems. See you in the next lecture.
TRANSITION: Cut.

## ON-SCREEN TEXT INVENTORY
- Title card: "Fundamentals: technology, systems and information systems", with the question "Is what Pulse has today a system?"
- Five objective cards: Form and function, Block diagram, Seven characteristics, Three views, Integration.
- Definition cards for technology (form and function), system, system boundary, technological system, systems thinking, information system and technology integration.
- The block diagram labels: Environment, System boundary, Function (verb plus noun), Matter in and out, Energy in and out, Information in and out, Feedback.
- The seven characteristics: Emergence and evolution, Hierarchy, Dynamics, Feedback, Nonlinearity, Component autonomy, Failure.
- The six systems thinking concepts: Elements, Interconnections, Function or purpose, Environment or context, Input and output, Boundary.
- The three views and their questions: Does it work? Do people use it? What happens when they meet?
- Pause cards with the full QUESTION text for both pauses, and the REVEAL text afterwards.
- The pairwise-links illustration: three tools, three pairs; four tools, six pairs; five tools, ten pairs, labeled "Illustration, not case data".
- The four-question self-check from the common-mistakes segment.
- Source lines: Krupczak (2024); Arnold and Wade (2015); Boell and Cecez-Kecmanovic (2015).

## ASSETS NEEDED
- Export the four diagrams from the site: w01b-form-function.svg, w01b-block-model.svg, w01b-system-hierarchy.svg and w01b-three-views.svg, for the diagram-build scenes.
- Screen-record the system-builder widget: choose Treadmill and place two items, press Check, switch to Equipment tracking, show Show the model answer, and close the boundary to show the red crosses.
- Redraw the running Pulse Fitness whiteboard as a layered graphic with three tool boxes, the associate stick figure, the symptom notes and the PBMS box, for the whiteboard scenes.
- Build the flow animations: the class booking input and output flow, the electricity split into belt motion, heat and noise, and the waitlist feedback loop.
- B-roll ideas: a treadmill on a cardio floor, a front-desk tablet, a paper roster on a clipboard, a printed equipment binder, a studio schedule board.
- Create the step chart for booking twenty-one and the bar chart for pairwise links, both labeled as illustrations.

## CHAPTER LIST
- 00:00 Cold open: Two screens, one member
- 01:35 What you will be able to do
- 02:27 Technology: form and function
- 07:32 Systems, boundaries, inputs and outputs
- 13:38 Technological systems: matter, energy and information
- 19:36 Pause and try: Place five items on the check-in console diagram
- 23:02 System characteristics
- 28:54 Systems thinking
- 33:41 Three views of an information system
- 38:14 Pause and try: Sort four Pulse statements into the three views
- 41:38 What technology integration means
- 47:16 Pulse Fitness worked example: is today's toolset a system?
- 53:23 Common mistakes
- 55:51 Summary and what comes next

