# Week 13 · Lecture A script: Physical architecture layer: server-based, client-based and client-server, cloud and IoT

STATUS: deck-based
WORDS: 8306
RUNTIME: 60:47

## SEGMENT 1 [cold-open]: Where does the thing actually live?
### Scene 1  ·  00:00 to 01:08  ·  68 sec  ·  ~164 words
VISUAL: [slide] Title card, then a photo placeholder of a front-desk tablet at the Harbor studio showing a spinning wheel and a line of members behind it.
MOTION: Title builds in on "Pulse Fitness"; the spinning wheel pulses on "Wi-Fi drops"; a small map of four studio pins appears on "four studios".
AVATAR: Full-screen presenter for the first two sentences, then picture-in-picture bottom-right. Warm, a little wry.
CAPTION NOTES: Spell "Pulse Fitness", "Harbor", "Renee Okafor" and "Northside" exactly. Expand PBMS as Pulse Booking and Membership System on first use.
NARRATION: The steering group is nearly done with the Pulse Booking and Membership System, which everyone calls P B M S. The class model is signed off. The booking state machine is signed off. The screens have wireframes. Then Renee Okafor, the owner, asks a question that none of those models answers. Where is this thing actually going to live? Do I have to buy servers? Do I put one in every studio? What happens at Harbor when the Wi-Fi drops on a Saturday morning, with a line of members at the desk? And what happens when Northside opens in about ten months? She is not asking about features. She is asking about machines, networks and money. That is the physical architecture layer, and today is the lecture where you learn to answer her. By the end, you will be able to say where every piece of the software runs, why it runs there, what it costs, and how to draw it on one page.
TRANSITION: Dissolve.

## SEGMENT 2 [objectives]: What you will be able to do
### Scene 2  ·  01:08 to 02:05  ·  57 sec  ·  ~137 words
VISUAL: [slide] Five objectives appear one at a time on a clean card, each with a small icon: four stacked blocks, a balance scale, a cloud, a four-part table, a three-dimensional box.
MOTION: Each objective builds in on its number; the icons pop in on "four functions", "cloud" and "deployment diagram".
AVATAR: Picture-in-picture bottom-right, steady and encouraging.
CAPTION NOTES: Say "I A A S" and "S A A S" as letters on first mention in the content, not here.
NARRATION: By the end of this lecture you should be able to do five things. One, name the four software functions and the three hardware components, and say which machine runs each function in a server-based, client-based, two-tier, three-tier and n-tier design. Two, compare the three architecture families on cost, ease of development, interface, security and growth, and recommend one for a Pulse situation with reasons. Three, explain how cloud, the Internet of Things and green information technology change the decision, including the risks. Four, sort nonfunctional requirements into their four families, and write a hardware and software specification with a weighted selection. And five, draw a deployment diagram that uses nodes, artifacts, components, interfaces and labeled paths correctly. Everything today uses Pulse Fitness, so by the end you will have a recommendation you could defend to Renee.
TRANSITION: Cut.

## SEGMENT 3 [content]: Four functions, three components, one decision
### Scene 3  ·  02:05 to 03:06  ·  62 sec  ·  ~149 words
VISUAL: [diagram-build] Four stacked blocks build from the bottom: data storage, data access logic, application logic, presentation logic, each with a Pulse example caption.
MOTION: Blocks stack up on "data storage", "data access" and "application logic"; the top block lights on "presentation logic"; the example captions slide in beside each.
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "capacityChecked" exactly. Say "S Q L" as letters and expand it as Structured Query Language on first use.
NARRATION: Start with a plain fact. Whatever your software does, it does four things. First, data storage. It keeps data safe and brings it back when asked. Second, data access logic. That is the code that asks for the data, usually as a database query written in S Q L, which stands for Structured Query Language, and turns the answer into something the program can use. Third, application logic. That is the business rule from your analysis models. For Pulse, it is the rule that a booking becomes Confirmed when seats are available and Waitlisted when the class is full. In your state machine that is the capacityChecked event with its two guards. Fourth, presentation logic. That is what the person sees and touches, the screens you designed last time. Storage, access, rules, screens. Every system does all four. The architecture question is only this: which machine does each one.
TRANSITION: Dissolve.

### Scene 4  ·  03:06 to 04:04  ·  58 sec  ·  ~139 words
VISUAL: [side-by-side] Left: three hardware icons labeled client computers, servers and network, each with a Pulse example. Right: the four function blocks, with question marks over which hardware holds each.
MOTION: The three icons appear on "client computers", "servers" and "network"; the question marks pulse on "which machine"; a line links one block to one icon on "allocate".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Expand LAN as local area network on first use. Say "L A N".
NARRATION: Now the other half of the picture, the hardware. There are three kinds of components. Client computers are the devices people touch. At Pulse that is the front-desk tablet, a manager's laptop and a member's phone. Servers are larger shared computers that store software and data for anyone who has permission. And the network joins them, whether that is a wired local area network, a L A N, the studio Wi-Fi, or the open Internet. So the design task has a clean statement. Take the four functions and allocate each one to a machine. Sometimes that is one machine, sometimes three. The allocation changes how fast the system feels, how much it costs, how well it grows, and what happens when something breaks. That is why this is a decision and not a diagram you draw at the end.
TRANSITION: Dissolve.

### Scene 5  ·  04:04 to 05:07  ·  63 sec  ·  ~153 words
VISUAL: [slide] Two columns: Layers, listing the five layers from Lecture eight A as a stack; Tiers, showing three machines in a row. A line labeled design versus deployment separates the idea from the placement.
MOTION: The five layers stack on "five layers"; three machine boxes slide in on "tiers"; the dividing line draws on "design versus deployment".
AVATAR: Picture-in-picture bottom-right, careful and clear.
CAPTION NOTES: Say "lecture eight A". Spell "physical architecture layer" exactly.
NARRATION: A quick warning about two words that students mix up. Back in lecture eight A we sorted classes into five layers, and one of those was the physical architecture layer. Layers organize the design. They tell you which classes deal with screens, which deal with storage, which hold business rules. Tiers are about deployment. A tier is a machine, or a group of machines, that runs one part of the application, separated from the others by a network link. You can have a program with three layers that runs on one laptop. That is three layers and one tier. Today is about tiers, and about where the lines between machines fall. Every line between two machines is a network crossing, and every network crossing costs time, can fail, and can be listened to. Keep that sentence in your head, because the whole lecture is a way of deciding where to put those lines.
TRANSITION: Dissolve.

### Scene 6  ·  05:07 to 06:10  ·  63 sec  ·  ~152 words
VISUAL: [diagram-build] The architectures diagram, w13a-architectures, builds row by row, with only the column headers and the first row visible, then the other rows appear greyed.
MOTION: Column headers fade in on "four columns"; the first row appears on "server-based"; the remaining rows slide in greyed on "five rows".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "client-server" with a hyphen.
NARRATION: Here is the map we will use all lecture. Four columns for the four functions, from presentation on the left to data storage on the right. Five rows, one for each architecture. In every row, coloured boxes show which machine runs which columns. Server-based is a single box spanning everything. Client-based is one wide box on the left and a small one on the right. Then the client-server family, two-tier, three-tier and n-tier, where the boxes get narrower and more numerous. Look at how the boundaries move. Slide a boundary left and logic moves to the client. Slide it right and logic moves to the server. Where the boundary falls decides what has to travel over the network. We will fill in each row, and each row will have a Pulse story attached to it. Remember where the boundaries are, because that is what the exam and Renee will both ask about.
TRANSITION: Dissolve.

### Scene 7  ·  06:10 to 06:29  ·  19 sec  ·  ~46 words
VISUAL: [slide] Three-line recap card: "Four functions: storage, access, rules, screens. Three components: clients, servers, network. Architecture means allocating functions to machines."
MOTION: Lines build on "four functions", "three components" and "allocating".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
ROLE: recap
NARRATION: Quick recap. Every system has four functions: storage, data access, application rules and presentation. The hardware has three components: clients, servers and the network. And architecture is the act of allocating each function to a machine, knowing that each line between machines is a network crossing.
TRANSITION: Dissolve.

## SEGMENT 4 [content]: Server-based and client-based architectures
### Scene 8  ·  06:29 to 07:24  ·  55 sec  ·  ~133 words
VISUAL: [diagram-build] The server-based row of the architectures diagram grows to full size: a terminal on the left, a wide host server box on the right, with arrows labeled keystrokes and screen text.
MOTION: The host box widens on "all four"; the keystroke arrow draws on "keystrokes"; the screen arrow draws on "screen text".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "mainframe" plainly. Spell "server-based" with a hyphen.
NARRATION: The oldest design is server-based. One big server, historically a mainframe, performs all four functions. The client is a terminal. Think of it as a screen and a keyboard and nothing else. When you press a key, the keystroke travels to the server. The server runs the rule, reads the data, builds the screen and sends back the text. That is all that crosses the network, keystrokes in and screen text out. This sounds primitive, but it has genuine strengths. Everything is in one place, so security, backup and updates are all central. The terminals are cheap and interchangeable. If one breaks, you plug in another and nothing is lost, because nothing lived there. The model is simple, and simple things are often reliable. Many large organizations still run important systems this way.
TRANSITION: Dissolve.

### Scene 9  ·  07:24 to 08:23  ·  59 sec  ·  ~142 words
VISUAL: [chart] A line chart with users on the horizontal axis and response time on the vertical axis, showing a flat line that bends sharply upward after a threshold, labeled the host is the limit.
MOTION: The line draws left to right on "more users"; it bends upward on "response time"; a red marker lands on the bend on "single point of failure".
AVATAR: Picture-in-picture bottom-right, thoughtful.
CAPTION NOTES: The chart is conceptual, with no real numbers. Say so in the caption.
NARRATION: The weaknesses come from exactly the same fact. Everything is in one place, so everything is also a bottleneck. Every user's work lands on one machine. As demand grows, response time grows, and at some point it bends sharply upward. The network and the host become the limits. The screens are plain, because the host is sending text, not rich graphics. And the host is a single point of failure, so if it stops, everyone stops. It is also expensive to scale, because the answer to more load is a bigger and costlier host. Now, a caution about examples. People often call the web server-based, because the server does the work. But a modern web system usually separates a web server, an application server and a database, and that is n-tier. What the two share is that the client does very little.
TRANSITION: Dissolve.

### Scene 10  ·  08:23 to 09:21  ·  58 sec  ·  ~141 words
VISUAL: [whiteboard] The running Pulse whiteboard begins: a head-office host in the center, four studio terminals around it, one thin line labeled shared link.
MOTION: The host box draws on "head office"; four terminals appear on "four studios"; the shared link thickens on "one link".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "Pulse Fitness". This whiteboard keeps growing through the lecture.
NARRATION: Let's try it on Pulse. Imagine a head-office host, and a text terminal at each front desk. Control would be excellent. One place to patch, one place to back up, one place to protect. But look at what Pulse actually needs. Four studios would share one host and one link. If the link hiccups, check-in stops everywhere at once. Members would never get a modern booking screen on their phones, because phones are clients that expect rich screens. And when Northside opens, the host has to carry a fifth studio. So the design buys control and pays for it with plain screens, one point of failure and slow growth. For a boutique chain whose members vote with their feet when the experience gets worse, that is a hard trade. Server-based is not wrong in general. It is wrong for this system.
TRANSITION: Dissolve.

### Scene 11  ·  09:21 to 10:24  ·  63 sec  ·  ~152 words
VISUAL: [diagram-build] The client-based row grows to full size: a wide client box spanning three function columns and a small file server box on the right with a stack of files.
MOTION: The client box widens on "presentation, application and data access"; the file server box appears on "only stores files"; a document icon slides across on "the whole file".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "client-based" with a hyphen.
NARRATION: Now flip the whole thing around. In a client-based architecture, the clients are ordinary desktop machines joined by a local area network, and the server is one more computer whose only job is to keep files. The client software handles the screens, the business rules and the building of data requests. The server does one job, data storage. Shared document folders and small desktop databases opened over a network share work this way. The appeal is obvious. It is cheap, easy to build, and the screens can be as rich as the client allows. The trouble is the phrase only stores files. A file server does not understand the file. It cannot answer which row belongs to member two. So when the client wants one row, the server sends the whole file, or a big block of it, and the client does the searching. That is the network cost of client-based design.
TRANSITION: Dissolve.

### Scene 12  ·  10:24 to 11:25  ·  61 sec  ·  ~148 words
VISUAL: [chart] A simple bar comparison of traffic per day for one studio: a tall bar labeled whole file, about six hundred fifty megabytes, and a barely visible bar labeled one row, about three hundred sixty kilobytes. A caption reads illustrative assumptions.
MOTION: The tall bar rises on "six hundred fifty megabytes"; the tiny bar appears on "three hundred sixty kilobytes"; a multiplication badge pops in on "eighteen hundred times".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Label all numbers as illustrative assumptions. Say "megabytes" and "kilobytes" in full.
NARRATION: Put numbers on it, and label them as assumptions. Nine thousand member rows at about two hundred bytes each is roughly one point eight megabytes. If every check-in at a studio loads that file and saves it again, that is three point six megabytes a check-in. Multiply by one hundred eighty weekday check-ins, and you move about six hundred fifty megabytes a day to deliver one hundred eighty small facts. Now compare asking a database for one row. Say two kilobytes for the question and the answer. That is about three hundred sixty kilobytes for the day. The whole-file way moves roughly eighteen hundred times more data. One studio might survive that today. But the traffic grows with every member and every user, and it is the wrong shape of work. The size is not the worst part, though. The worst part is what the server cannot do.
TRANSITION: Dissolve.

### Scene 13  ·  11:25 to 12:27  ·  62 sec  ·  ~149 words
VISUAL: [flow-animation] Two client icons each pull the same file, edit different rows, and write it back in turn. The second write overwrites the first, and a booking disappears with a red flash.
MOTION: Both clients pull the file on "same moment"; the first write lands on "first save"; the second write overwrites it on "silently overwrites".
AVATAR: Picture-in-picture bottom-right, serious.
CAPTION NOTES: Spell "overwrites" clearly.
NARRATION: A file server cannot enforce a rule, because it does not know the rules exist. So picture two associates who open the shared booking file within the same second, because a popular class has one seat left. Both clients load a copy. Both see one seat free. Both apply the seat rule on their own machines, and both book it. The first one saves. The second one saves a moment later, and the second save silently overwrites the first. One member walks in with a booking that no longer exists. There was no error. Nothing crashed. Every client also holds every record, so one lost PC is a data breach. Pulse already has a tiny version of this. The equipment spreadsheet, if it sits on a shared drive, is a client-based system. It works only because one coordinator edits it. Add a second editor and you will lose rows.
TRANSITION: Dissolve.

### Scene 14  ·  12:27 to 12:50  ·  24 sec  ·  ~57 words
VISUAL: [slide] Recap card: "Server-based: everything central, plain screens, one bottleneck. Client-based: rich and cheap, but whole files cross the network and no rule can be enforced."
MOTION: Left line builds on "server-based"; right line builds on "client-based"; a pair of scales appears on "trade".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
ROLE: recap
NARRATION: Recap. Server-based puts everything on the host. It is easy to control and hard to scale. Client-based puts almost everything on the client and leaves the server to store files. It is cheap and rich, but whole files cross the network and nobody can enforce a rule. Both are trade-offs, and neither fits Pulse as a whole.
TRANSITION: Dissolve.

## SEGMENT 5 [content]: Client-server: two-tier, three-tier and n-tier
### Scene 15  ·  12:50 to 13:47  ·  56 sec  ·  ~136 words
VISUAL: [side-by-side] Left: the client-based row with a file server and the label whole file. Right: the two-tier row with a database server and the label one row. A badge in the middle reads not the same thing.
MOTION: The left file icon slides across on "whole file"; the right single-row icon slides on "only the matching rows"; the badge pops in on "not the same thing".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "two-tier" and "client-based" with hyphens.
NARRATION: Now the middle, the client-server family, and it needs a correction first. A popular shorthand calls a client that runs screens and rules, with a server that runs the data, client-based, and says it is the most common design today. Both parts are wrong. That layout is two-tier client-server. It is not client-based, because in client-based the server only stores files, and here the server does real work. It receives a database request and returns only the matching rows. And two-tier is not the most common design today. Three-tier and n-tier, and cloud hosting of those tiers, are. So hold two definitions. Client-based means the server stores files and nothing else. Two-tier means the server answers database requests. That one change, the server understanding the request, is what turns the whole-file problem into a one-row answer.
TRANSITION: Dissolve.

### Scene 16  ·  13:47 to 14:50  ·  63 sec  ·  ~152 words
VISUAL: [flow-animation] The two-tier row animates a booking: the client sends a small query labeled seat count, the database server returns one row labeled nineteen of twenty, then the client sends an insert.
MOTION: The query arrow draws on "one question"; the single row returns on "nineteen of twenty"; a lock icon appears on the database box on "one transaction".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "nineteen of twenty". Spell "transaction" clearly.
NARRATION: Walk the booking through two-tier. The associate taps Book on Tuesday six p m Cycling at Uptown. The client program sends the database server a small question: how many seats are taken for this class? One row comes back. Nineteen of twenty. The client applies the business rule on its own machine. A seat is free, the member's tier allows the class. Then it sends an insert for the booking. Because the database server sees both the check and the write, it can do them inside one transaction, which means that both happen together or neither does. So when two associates try the last seat at the same instant, the database lets one succeed and tells the other the class is full. That is the seat race from the client-based story, fixed by a server that understands requests. This is why relational databases and two-tier designs became so popular for business systems.
TRANSITION: Dissolve.

### Scene 17  ·  14:50 to 15:54  ·  64 sec  ·  ~155 words
VISUAL: [diagram-build] The two-tier row with the client box expanded to show a copy of the application logic, and four client boxes stacked each carrying their own copy, with a red badge on each labeled update me.
MOTION: Four client copies stack up on "every client"; the red badges appear one at a time on "update me"; a key icon appears on each on "credentials".
AVATAR: Picture-in-picture bottom-right, careful.
CAPTION NOTES: Say "thick client" and spell it out.
NARRATION: So what is wrong with two-tier? The rules. The client in two-tier is a thick client. It runs the screens and the business logic. That means the logic is installed on every client. If Pulse changes how Elite priority on the waitlist works, that change has to reach every desk computer. Miss one machine and it enforces the old rule. The clients also hold the database credentials, so every desk PC is a place where a password could leak. And every client opens its own connection to the database, so the database spends effort on connections as well as queries. None of this is fatal for a small team on a trusted network. It fits a modest number of users. But picture Pulse. Tablets and phones need a second program. A fifth studio means more installs and more connections. The cost shows up as the system grows, which is exactly what Pulse expects to do.
TRANSITION: Dissolve.

### Scene 18  ·  15:54 to 16:54  ·  60 sec  ·  ~145 words
VISUAL: [diagram-build] The three-tier row builds: a thin client labeled browser, an application server in the middle labeled business rules, and a database server on the right, with two network links labeled one and two.
MOTION: The thin client appears on "presentation only"; the application server slides in on "business rules"; the two links draw on "two crossings".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "three-tier" and "application server" exactly.
NARRATION: Three-tier fixes this by pulling the rules out of the client. The client runs presentation only, so it can be a thin client, very often just a web browser. A separate application server runs the application logic. A database server runs data access and storage. The rules now live in one place, and a rule change is made once. The clients never touch the database, so credentials and queries stay in a protected zone. Each tier can be scaled, patched and secured on its own. And a mix of devices becomes easy, because a tablet, a phone and a laptop all talk to the same application server. Notice the structure on the picture. Two network crossings instead of one. That is the price, and we will come back to it. First, let's follow one request all the way through, because the widget makes it concrete.
TRANSITION: Dissolve.

### Scene 19  ·  16:54 to 17:55  ·  61 sec  ·  ~148 words
VISUAL: [screen-recording] The tier-explorer widget on the Tiers tab with Three-tier selected. The presenter clicks Start the booking request and steps through six steps, with the arrow moving between the client, application server and database server.
MOTION: The first arrow draws on "one request"; the highlight moves to the database column on "read the seat count"; the rule step lights on "the rule is applied".
AVATAR: Voice-only over the screen recording.
CAPTION NOTES: Name the widget tier-explorer. Say "H T T P" as letters.
NARRATION: In the tier-explorer widget, choose three-tier and press Start. Step one. The browser sends one H T T P request: book this session for this member. It holds no rules. Step two. The application server asks the database server for the seat count. Step three. The database answers, nineteen of twenty. Step four. The application server applies the rule and decides the booking becomes Confirmed. Step five. It writes the booking. Only this tier holds the database credentials. Step six. It returns the result, and the browser shows a Confirmed screen. Count the crossings. Request in, query out, answer back, write out, result back. Every one of those is a place where delay, failure and eavesdropping can happen. That is what you pay for central rules. Click the function buttons too. Click Application logic, and the grid shows the rule sitting on one machine, not on every tablet.
TRANSITION: Dissolve.

### Scene 20  ·  17:55 to 18:58  ·  62 sec  ·  ~151 words
VISUAL: [diagram-build] The n-tier row builds: the client, then the application tier splits into a web server and an application server stacked vertically, then the database server.
MOTION: The application tier splits in two on "split the middle"; a payment adapter box appears on "payment gateway adapter"; the extra hops are numbered on "more hops".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "n-tier" with a hyphen. Say "web server" and "application server".
NARRATION: N-tier simply means more than three sets of machines. The usual move is to split the middle. A web server handles web-facing work, such as sessions and building pages. One or more application servers run the business services, such as booking or equipment tracking, and a database server sits behind them. At Pulse that could mean a web tier for the member app and the manager dashboard, a booking service, an equipment service, an adapter that talks to the payment gateway, and one database. You get finer scaling, because the booking service can grow without the equipment service, and finer security. You pay with complexity, cost and more hops, and every added hop is one more thing to fail and one more place for delay. A good rule is to choose n-tier when load or the number of independent services justifies it. Do not choose it just because it sounds modern.
TRANSITION: Dissolve.

### Scene 21  ·  18:58 to 20:00  ·  62 sec  ·  ~151 words
VISUAL: [side-by-side] The comparison table, three columns and six rows, on the left. On the right, the tier-explorer Compare tab with six sliders and three bars, the PBMS preset selected.
MOTION: Table rows highlight one at a time on "six characteristics"; the sliders move on "how much it matters"; the green bar settles on "client-server".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "tier-explorer". Label the ratings as tendencies, not measurements.
NARRATION: The textbook compares the three families on six characteristics, and the table is on the page. Cost of infrastructure, cost of development, ease of development, interface capability, control and security, and scalability. Read it as trade-offs, not a ranking. Client-based is cheap and quick to build, and hard to control. Server-based is controllable, with plain screens and poor growth. Client-server costs more to develop but gives a rich interface, reasonable control and the best growth. Which characteristic wins is a requirements question. In the widget's Compare tab, six sliders let you say how much each one matters. Load the one-desk prototype preset, and client-based wins, because cheap and fast to build dominates. Now load the P B M S preset, and client-server wins. Neither family got better. The weights changed. That is why you state the requirements before you pick the architecture, and why you can show a sponsor the reasoning.
TRANSITION: Dissolve.

### Scene 22  ·  20:00 to 20:19  ·  19 sec  ·  ~47 words
VISUAL: [slide] Recap card: "Two-tier: thick client, server answers queries. Three-tier: thin client, rules on an application server. N-tier: split the middle further. Choose by requirements."
MOTION: Lines build on "two-tier", "three-tier" and "n-tier".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
ROLE: recap
NARRATION: Recap. Two-tier has a thick client and a server that answers queries. Three-tier adds an application server that holds the rules, so the client can be thin. N-tier splits the middle further. Each step adds control and growth, and costs hops and complexity. Pick by the requirements.
TRANSITION: Dissolve.

## SEGMENT 6 [pause]: Pause and try: name the architecture
### Scene 23  ·  20:19 to 22:10  ·  111 sec  ·  ~50 words  ·  includes 90 sec silent pause
VISUAL: [pause-card] A card with four short descriptions labeled one to four, and a countdown ring.
MOTION: The four descriptions appear one at a time on "four descriptions"; the ring fills across the pause on "ninety seconds".
AVATAR: Voice-only, then silent.
CAPTION NOTES: Say each architecture name clearly.
NARRATION: Pause the video and try this. Four Pulse systems are described on screen. For each one, name the architecture. Server-based, client-based, two-tier, three-tier or n-tier. Then say which function is the one that has to be updated on every machine when a rule changes, if any. You have ninety seconds.
PAUSE: 90
QUESTION: Name the architecture. (1) Each studio PC runs a booking program that holds the rules and sends SQL requests to a central database server. (2) A phone browser sends a request to an application server that holds the rules and queries a database server. (3) The equipment spreadsheet sits on a shared drive and every coordinator PC opens the whole file. (4) A text terminal at the front desk shows screens that a head-office host builds.
REVEAL: (1) Two-tier client-server: the rules are copied to every PC, so a rule change touches all of them. (2) Three-tier client-server: the rules sit on one application server. (3) Client-based: the file server only stores the file. (4) Server-based: the host runs all four functions.
TRANSITION: Dissolve.

### Scene 24  ·  22:10 to 23:12  ·  62 sec  ·  ~149 words
VISUAL: [side-by-side] Left: the four descriptions with architecture tags appearing. Right: the architectures diagram, with the matching row lighting up for each answer.
MOTION: Each tag lands on "two-tier", "three-tier", "client-based" and "server-based"; the matching row lights up with it.
AVATAR: Picture-in-picture bottom-right, approving.
CAPTION NOTES: Say each architecture name clearly.
NARRATION: Here is how that comes apart. Description one is two-tier. The program on each PC holds the rules and sends S Q L to a database server that answers. Because the rules live in the client, a rule change touches every PC. Description two is three-tier. A browser is a thin client, the application server holds the rules, and the database server stores the data. The rule is updated once. Description three is client-based. The shared drive only stores the file, so the whole file travels, and there is no server-side rule. Description four is server-based. The terminal shows what the host sends, and the host runs all four functions. If you hesitated between one and three, ask one question. Does the server answer a request, or does it hand over a file? Answering requests means client-server. Handing over files means client-based. That one question sorts most of these.
TRANSITION: Dissolve.

## SEGMENT 7 [content]: Cloud, the Internet of Things and green IT
### Scene 25  ·  23:12 to 24:09  ·  57 sec  ·  ~138 words
VISUAL: [diagram-build] The three-tier row, with the application and database tiers lifted into a cloud outline above the studios, and the clients left on the ground in four studio pins.
MOTION: The tiers lift into the cloud on "rented machines"; a meter icon appears on "pay for what you use"; the studio pins stay put on "clients stay in the studios".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "Northside". Say "build, buy or outsource".
NARRATION: Now the cloud. Cloud computing treats computing as a utility. You rent machines, platforms or whole applications from a provider over the network, you pay for what you use, and you can resize on demand. For architecture, the helpful way to see it is this. The cloud is not a fourth architecture. It is the newest place to run the same client-server tiers. The web, application and database tiers run on a provider's equipment, and the clients stay in the studios. The cloud also makes outsourcing the running of servers easy, which connects back to the build, buy or outsource decision from lecture eight B. Instead of buying and racking servers in four studios, Pulse could rent capacity. That matters when your budget is a fixed one-time number and the hosting bill sits in a separate operating line.
TRANSITION: Dissolve.

### Scene 26  ·  24:09 to 25:18  ·  69 sec  ·  ~167 words
VISUAL: [diagram-build] The w13a-cloud-stack diagram builds column by column: on-premises with every cell blue, then I A A S with the bottom three cells turning plain, then P A A S, then S A A S.
MOTION: The on-premises column fills on "you manage everything"; the bottom cells flip on "virtual machines"; the whole SaaS column flips on "finished application".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Expand IaaS, PaaS and SaaS on first use. Say each as letters, "I A A S", "P A A S", "S A A S".
NARRATION: There are three service models, and they differ by how much you manage. In infrastructure as a service, or I A A S, you rent virtual machines, storage and networking. You install and patch the operating system, the runtime and your application. In platform as a service, P A A S, the provider also runs the operating system and the runtime. You deploy your application and manage your data. In software as a service, S A A S, you get a finished application over the network. You configure it, you own your data, and the provider runs everything else. A correction to a common slip. I A A S does not mean the provider supplies all of an organization's information technology. It supplies the infrastructure. You still run the rest. Pulse's current booking tool behaves like S A A S from where Pulse sits, a vendor runs it and Pulse subscribes, although the case does not say how it is hosted, so treat that as an assumption.
TRANSITION: Dissolve.

### Scene 27  ·  25:18 to 26:20  ·  62 sec  ·  ~149 words
VISUAL: [side-by-side] Left: three small cloud icons labeled public, private and hybrid, with a link between private and public. Right: three risk cards labeled uneven performance, vendor dependence and shared security.
MOTION: Clouds appear on "public", "private" and "hybrid"; the link draws on "bursts of load"; the risk cards flip in on "vendor dependence".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "lock-in" with the phrase "vendor dependence".
NARRATION: Cloud also comes in deployment models. A public cloud is shared infrastructure rented from a provider. A private cloud is dedicated to one organization, run by it or for it. A hybrid cloud combines the two, for example sensitive data in the private part and bursts of load in the public part. The gains are elasticity, meaning capacity grows and shrinks quickly with demand, and scalability. Both suit a chain that plans to add Northside. Now the risks, which belong in the same breath. Performance varies with the provider, the region and the neighbors sharing a resource. Vendor dependence, often called lock-in, means moving away later costs time and money. And security is shared. The provider protects the building, the hardware and the platform. You protect your configuration, your accounts and your data. A storage bucket you leave public is a breach the provider will not fix for you.
TRANSITION: Dissolve.

### Scene 28  ·  26:20 to 27:20  ·  60 sec  ·  ~145 words
VISUAL: [side-by-side] Left: a phone, a tablet and a laptop labeled general computing devices. Right: a treadmill, a wristband and a door sensor labeled specialized devices, with the word background underneath.
MOTION: Left devices appear on "phones and tablets"; right devices fade in on "in the background"; three question badges appear on "privacy", "connection" and "affordances".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Expand IoT as Internet of Things on first use. Spell "affordances".
NARRATION: Next, the Internet of Things, or I O T. These are objects with computing capacity built in, and there are two approaches worth separating. In the first, general-purpose devices, phones and tablets, are the clients. They are already in your design. A member's phone and the front-desk tablet are I O T devices in this sense. In the second approach, specialized devices do one job quietly in the background, sensors, wearables, smart-home devices, city infrastructure. Some authors call these enchanted objects, because they blend in. Three issues come with the second kind. Privacy, because a device that senses a person reports on that person. Connection, because many small devices have to join a network, and some relay for each other in a mesh. And affordances. An affordance is something a technology lets people do. A constraint is something it prevents. Good design looks at both.
TRANSITION: Dissolve.

### Scene 29  ·  27:20 to 28:19  ·  60 sec  ·  ~144 words
VISUAL: [flow-animation] Equipment icons at a studio send small dots toward a studio gateway box, which merges them into a few summary packets that travel on toward a cloud outline. A label reads hypothetical, outside the case.
MOTION: Dots stream from the machines on "every ten seconds"; the gateway merges them on "summarize and forward"; three summary packets leave on "only what the cloud needs".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "hypothetical" clearly. Spell "fog" as in the fog idea from lecture eleven A.
NARRATION: At Pulse, I O T is hypothetical, so let's label it that way. Suppose treadmills and bikes reported their usage every ten seconds. With about thirty-five major machines per studio, four studios and eight thousand six hundred forty readings a day each, that is roughly one point two million readings a day. These are illustrative numbers, not case facts. That is a different architecture problem from bookings. Sending every reading to a distant data center would waste the network. So a small gateway at each studio could summarize the readings and forward only what the cloud needs. That is the fog idea from lecture eleven A. The privacy question here is easy, because equipment is not a person. It would get much harder if members wore sensors, because then the readings describe people, and who sees them becomes a requirement and not an afterthought.
TRANSITION: Dissolve.

### Scene 30  ·  28:19 to 29:21  ·  62 sec  ·  ~149 words
VISUAL: [slide] A card titled green IT with five tiles: electronic waste, efficient data centers, electricity grids, IT that supports sustainability, paperless office. Below, a Pulse strip: paper binder retired, longer-lived tablets, right-sized servers, take-back plan.
MOTION: The five tiles flip on "five topics"; the Pulse strip slides in on "paper binder"; a check appears on each on "take-back plan".
AVATAR: Picture-in-picture bottom-right, practical.
CAPTION NOTES: Say "green I T". Spell "e-waste" with a hyphen.
NARRATION: One more topic, and it is a real architecture topic. Green information technology covers anything that reduces the environmental impact of technology, and anything technology does to reduce impact elsewhere. Typical topics are electronic waste, energy-efficient data centers, smart electricity grids, technology used for sustainability, and paperless offices. Architecture matters because it decides how many machines run, how long they last and where they sit. Cloud can help, because a large shared data center can run servers at higher utilization than a closet in each studio. But it does not do so automatically, so ask providers for their energy reporting instead of assuming. For Pulse, the levers are modest and real. Retire the paper equipment binder. Buy tablets that last and can be repaired. Size servers for the load, not the maximum. Switch off idle test environments. And put a recycling plan for old devices in the conversion plan.
TRANSITION: Dissolve.

### Scene 31  ·  29:21 to 29:45  ·  24 sec  ·  ~59 words
VISUAL: [slide] Recap card: "Cloud: same tiers, rented machines. I A A S, P A A S, S A A S: you manage less as you move right. Risks: performance, lock-in, shared security. I O T: devices, privacy, affordances. Green I T: fewer, longer-lived machines."
MOTION: Lines build on "same tiers", "you manage less" and "green".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say the abbreviations as letters.
ROLE: recap
NARRATION: Recap. Cloud runs the same tiers on rented machines. Moving from I A A S to P A A S to S A A S, you manage less and control less. The risks are uneven performance, lock-in and shared security. I O T adds devices, privacy and the question of affordances. Green I T asks for fewer, longer-lived machines.
TRANSITION: Dissolve.

## SEGMENT 8 [content]: Nonfunctional requirements that shape the architecture
### Scene 32  ·  29:45 to 30:52  ·  67 sec  ·  ~162 words
VISUAL: [diagram-build] A funnel diagram: four family boxes on the left feeding into one box on the right labeled architecture, software and hardware design. Each family has a Pulse sticky note.
MOTION: The four families slide in on "four families"; arrows converge on "flows from"; the output box fills on "software and hardware design".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "nonfunctional requirements". Say "illustrative targets".
NARRATION: Here is the part that makes the earlier choices principled. The physical architecture flows from the nonfunctional requirements, the statements about how well the system must behave. The textbook sorts them in four families. Operational, performance, security, and cultural and political. The outcome is an architecture, plus software and hardware design. Before we go through the families, one honesty note. The Pulse case packet gives context, like check-in volumes, unreliable studio Wi-Fi, a hard deadline, a fixed budget and a fifth studio. It does not give targets. So the targets you will hear now are illustrative, proposals an analyst would bring to the sponsor to confirm. I will use the course's shared N F R numbers, the same ones you met in weeks four and five, so that next lecture we can pick up the full list of ten and turn each one into an architecture decision. Today we touch seven of them, plus one extra requirement that has no number here.
TRANSITION: Dissolve.

### Scene 33  ·  30:52 to 31:58  ·  66 sec  ·  ~159 words
VISUAL: [slide] A four-row table: technical environment, system integration, portability, maintainability, each with its Pulse example, including the N F R zero two row.
MOTION: Rows build one at a time on "technical environment", "integration", "portability" and "maintainability".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "N F R zero two". Spell "maintainability".
NARRATION: Operational requirements describe the environment the system works in and the change it must absorb. Four types. Technical environment: special hardware, software or networks the business demands. For Pulse, PBMS works in a browser on tablets and phones, over studio Wi-Fi. System integration: how far it must work with other systems. PBMS calls the existing payment gateway through its interface, and passes billing changes to the separate billing tool. Portability: whether it must run in other environments. It should work on the common phone and tablet operating systems, not only one. Maintainability: the business change it must adapt to. N F R zero two says a fifth studio is added by configuration and device setup only, with no change to the application code or the data model. Notice how that last one speaks directly to architecture. If a studio is a row in a table, Northside is an insert. If a studio is a server, Northside is a project.
TRANSITION: Dissolve.

### Scene 34  ·  31:58 to 33:15  ·  77 sec  ·  ~185 words
VISUAL: [chart] A horizontal bar showing a thirty-day month of forty-three thousand two hundred minutes with a thin sliver marked forty-three point two minutes. Below it, a tiny ladder: ninety-nine percent, ninety-nine point five, ninety-nine point nine, with minutes allowed beside each and ninety-nine point nine highlighted.
MOTION: The sliver appears on "forty-three point two minutes"; the ladder rungs appear on "each extra nine"; the cost arrow rises on "raises the cost".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "ninety-nine point nine percent". Label all targets as illustrative.
NARRATION: Performance requirements say how fast, how much and how reliably. Speed: N F R zero one proposes that check-in takes five seconds or less, from search to confirmation, for ninety-five percent of members at peak. Capacity: the total and peak load. About two hundred fifty check-ins on a weekend day at one studio, about nine thousand members, and a fifth studio on the way. Availability and reliability: N F R zero five says check-in keeps working for at least four hours with the studio's internet link down, and N F R zero four asks for ninety-nine point nine percent availability each month, excluding announced maintenance in the small hours. Do the arithmetic. A thirty-day month has forty-three thousand two hundred minutes, and a tenth of a percent of that is forty-three point two minutes of allowed downtime. Ninety-nine percent would allow four hundred thirty-two. Ninety-nine point five would allow two hundred sixteen, three hours and thirty-six minutes. Each extra nine cuts the allowance by a factor of ten and raises the cost. So asking which nine the sponsor really needs is a fair analyst question.
TRANSITION: Dissolve.

### Scene 35  ·  33:15 to 34:38  ·  84 sec  ·  ~202 words
VISUAL: [slide] A four-row table: system value estimate, access control, encryption and authentication, virus and spam control, with Pulse examples. The first row has a blank cell reading sponsor supplies the number.
MOTION: Rows build on "system value", "access control", "encryption" and "virus control"; the blank cell pulses on "the case gives none".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "N F R zero seven" and "N F R zero eight". Spell "authentication".
NARRATION: Security requirements protect the system and its data. First, a system value estimate. What is the system and its data worth, so protection can match it? The classic form is the cost of an hour of outage. The case packet gives no such number for Pulse, so this is a gap, and the analyst has to ask the sponsor for it. Second, access control: who can reach what. That is N F R zero seven. The front desk sees today's bookings for its own studio, managers see their own studio's reports, and corporate sees all studios. Instructors seeing only their own class lists is another requirement, and it has no number here. Third, encryption and authentication: what is encrypted where, and who must prove who they are. N F R zero eight says all traffic is encrypted in transit and no card numbers are stored, because the payment gateway handles cards and PBMS keeps only a token. One more requirement, with no number here: a lost tablet exposes at most that day's roster, and the roster is encrypted on the device. Fourth, virus and spam control. For example, files uploaded to the system, like instructor photos, are scanned before they are stored.
TRANSITION: Dissolve.

### Scene 36  ·  34:38 to 35:42  ·  63 sec  ·  ~153 words
VISUAL: [side-by-side] Left: a table with customization, legal and unwritten norms and a Pulse example for each. Right: a photo placeholder of an instructor chatting with regulars before a class, labeled political.
MOTION: Table rows build on "customization", "legal" and "unwritten norms"; the instructor photo fades in on "instructors"; a small N F R ten badge appears on "thirty-minute training session".
AVATAR: Picture-in-picture bottom-right, warm.
CAPTION NOTES: Say "N F R ten". Spell "customization".
NARRATION: Cultural and political requirements state what the people and the law require. Customization and optionality: what local users may change. A studio manager can add a class type without waiting for a developer. Legal requirements: the laws, regulations and contracts the system must obey. For Pulse, the contract with the payment gateway and the rules on member data limit what PBMS may store. The textbook adds other items to this family, such as language and unwritten norms, so check the course textbook for the full list. One Pulse example is N F R ten. A new associate checks in unaided after one thirty-minute training session, because front-desk staff turn over often. And the political side matters. Instructors are attached to the app they use today and worry about their regulars. A design that keeps familiar behaviors will be adopted more easily than a clever one that does not. People are creatures of habit.
TRANSITION: Dissolve.

### Scene 37  ·  35:42 to 36:46  ·  64 sec  ·  ~155 words
VISUAL: [whiteboard] The running Pulse whiteboard gains a column of seven numbered N F R sticky notes, plus one unnumbered note, beside the three-tier diagram, with a thin arrow from each note to the tier it most affects.
MOTION: Seven notes drop in on "seven requirements"; arrows draw to the tablet on "no connection at all"; a small clock reads four per minute on "four a minute".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "four a minute". Expand N F R as nonfunctional requirement on first use in the lecture, already done.
NARRATION: Now read those requirements as questions put to the architecture. N F R zero one and zero five ask what happens between a tap and an answer. How many network hops, and what still works with no connection at all. N F R zero seven, together with the lost-tablet requirement, asks what data lives on a device that can walk out of the door. N F R zero two asks whether a studio is data or structure. And notice what is missing. Raw load. Even if all two hundred fifty weekend check-ins at one studio landed inside a single hour, that is about four a minute, which any modern server handles easily. Pulse is small in load and demanding in quality. That is typical of business systems. It is why the nonfunctional requirements, not the transaction count, drive this architecture, and why a sponsor who asks about big machines may really be asking about reliability.
TRANSITION: Dissolve.

### Scene 38  ·  36:46 to 37:04  ·  19 sec  ·  ~45 words
VISUAL: [slide] Recap card: "Four families: operational, performance, security, cultural and political. Targets are measurable and illustrative. Each requirement is a question to the architecture."
MOTION: Lines build on "four families", "measurable" and "question".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
ROLE: recap
NARRATION: Recap. Requirements come in four families: operational, performance, security, and cultural and political. A usable target is measurable. Pulse's are illustrative until the sponsor confirms them. And each requirement is a question the architecture has to answer, about hops, offline behavior, stored data and growth.
TRANSITION: Dissolve.

## SEGMENT 9 [pause]: Pause and try: which family?
### Scene 39  ·  37:04 to 39:21  ·  137 sec  ·  ~40 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] A card with four requirements and four family names to match, and a countdown ring.
MOTION: The four requirements appear one at a time on "four requirements"; the ring fills across the pause on "one hundred twenty seconds".
AVATAR: Voice-only, then silent.
CAPTION NOTES: Say each family name clearly.
NARRATION: Pause the video and try this. Four requirements are on screen. For each one, name the family: operational, performance, security, or cultural and political. Then say what type within that family it is, if you can. You have two minutes.
PAUSE: 120
QUESTION: Name the family and the type. (1) PBMS must run on the phone and tablet operating systems in common use. (2) A weekend day brings about 250 check-ins at one studio. (3) Instructors may see only the rosters of their own classes. (4) A studio manager can add a class type without a developer.
REVEAL: (1) Operational, portability. (2) Performance, capacity. (3) Security, access control. (4) Cultural and political, customization and optionality.
TRANSITION: Dissolve.

### Scene 40  ·  39:21 to 40:23  ·  62 sec  ·  ~149 words
VISUAL: [side-by-side] Left: the four requirements. Right: the four family boxes, with each requirement sliding into its box and showing its type label.
MOTION: Each requirement slides into its box on "portability", "capacity", "access control" and "customization"; a check lands on each.
AVATAR: Picture-in-picture bottom-right, approving.
CAPTION NOTES: Spell each type name exactly.
NARRATION: Here is how that sorts. Requirement one is operational, and the type is portability. The question is whether the system must work in more than one environment, and here it must. Requirement two is performance, and the type is capacity. Two hundred fifty check-ins is a peak load, a number of users and a volume of work. Requirement three is security, and the type is access control. It limits who can reach which data. Requirement four is cultural and political, and the type is customization and optionality, because it says what local users may change. If you wavered on requirement three, you are not alone. Access rules can also feel political. The test is what the requirement does. It restricts access to data, which is a security control, so it belongs in security. One requirement can occasionally touch two families. The label matters less than writing the target down.
TRANSITION: Dissolve.

## SEGMENT 10 [content]: Specifying and selecting hardware and software
### Scene 41  ·  40:23 to 41:18  ·  55 sec  ·  ~134 words
VISUAL: [diagram-build] The w13a-spec-selection diagram builds its four-step flow from left to right, with the Pulse examples dropping in under the first three steps.
MOTION: Step boxes appear one after another on "define the software", "list the hardware" and "minimum requirements"; the Pulse notes drop in under each; the fourth box highlights on "evaluate".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "pbms-app" and "checkin-console" exactly as file names.
NARRATION: Once the architecture is chosen, you write it down in a form that vendors can price. There are four steps. First, decide which software runs on each part. For P B M S, three artifacts: the check-in console, the application package and the database schema. Second, list the hardware needed to support that software. Tablets, a router at each studio, an application server and a database server. Third, describe the minimum requirements for each piece of hardware. Memory, storage, processor, network, operating system and any special software. Fourth, evaluate vendor proposals against the specification. A point that is easy to miss. The organization needs a metric for each step, written before the vendors reply. If you decide how to judge after you read the proposals, you will end up judging the most persuasive one.
TRANSITION: Dissolve.

### Scene 42  ·  41:18 to 42:20  ·  62 sec  ·  ~150 words
VISUAL: [slide] A specification table with four rows: front-desk tablet, manager laptop, application server, database server, each with minimum values. Beside it, a red strike-through over three impossible example values with the label check the market.
MOTION: Table rows build on "front-desk tablet", "manager laptop" and "database server"; the red strike-throughs draw on "does not exist".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "Intel Core i five", "sixteen gigabytes" and "five hundred twelve gigabytes". Label every size as an illustrative assumption.
NARRATION: A specification only helps if every value in it exists on the market. Realistic examples are an Intel Core i five or i seven processor, sixteen gigabytes of memory and a five hundred twelve gigabyte solid-state drive for a manager's laptop. If a spec asks for a processor that does not exist, or for hundreds of gigabytes of memory in a tablet, the vendor knows nobody checked, and every quote that follows is meaningless. For the Pulse front-desk tablet, an illustrative minimum is a mainstream tablet with four gigabytes of memory, sixty-four gigabytes of storage, and device encryption turned on, because of the lost-tablet requirement, the one with no number here. The application server starts at two virtual processors and eight gigabytes per instance. The database server starts at four virtual processors and sixteen gigabytes, with encrypted solid-state storage. These are assumptions to confirm by load testing and vendor quotes.
TRANSITION: Dissolve.

### Scene 43  ·  42:20 to 43:18  ·  58 sec  ·  ~140 words
VISUAL: [side-by-side] Left: the seven selection factors as a vertical list. Right: for each factor, a Pulse example appears as a sticky note as the factor is mentioned.
MOTION: Factors highlight one at a time on "functions and features", "legacy" and "cost of ownership"; the sticky notes appear beside them; a totals bar grows on "beyond the purchase price".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "ClassSpot" and "FitBill" exactly.
NARRATION: Choosing among proposals is a multi-criteria decision, so name the criteria first. There are seven. Functions and features: does it do what the spec requires. Performance: how fast it runs under realistic load. Legacy databases and systems: how well it works with what you keep. Pulse has booking history in ClassSpot and billing in FitBill that must be converted, so a product that cannot read them costs real migration money. Hardware and operating system strategy: does it fit the organization's plan, for instance a preference for one vendor's equipment. Cost of ownership: everything beyond the purchase price, which is license increments, annual maintenance, training and staff time. Political preferences: people resist change, so a product that changes fewer habits is easier to introduce. And vendor performance, because a vendor's record and prospects can differ from the product it sells today.
TRANSITION: Dissolve.

### Scene 44  ·  43:18 to 44:21  ·  63 sec  ·  ~153 words
VISUAL: [chart] The weighted scorecard for two tablet candidates: seven rows with weights and scores, and two total bars at the bottom, three point one five and three point seven five.
MOTION: Weights fill on "weights sum to one hundred"; the cost-of-ownership row highlights on "largest weight"; the totals bars grow on "three point seven five".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "candidate A" and "candidate B". Label all values illustrative.
NARRATION: A weighted scorecard keeps the discussion honest. Weights add to one hundred and each score runs from one to five. Here are illustrative values for two front-desk tablets. Cost of ownership carries the biggest weight, twenty-five. Candidate A scores two there, because it is cheap to buy but costs more to support. Candidate B scores four. Multiply each weight by its score and add. For A that is eighty plus sixty plus forty-five plus thirty plus fifty plus twenty plus thirty, which is three hundred fifteen, or three point one five. For B it is sixty, sixty, sixty, forty, one hundred, fifteen and forty, which is three hundred seventy-five, or three point seven five. B wins, even though A is cheaper on the invoice and better on features. The point is that the sponsor can change a weight and watch the result move. That is more defensible than a preference stated without evidence.
TRANSITION: Dissolve.

### Scene 45  ·  44:21 to 44:39  ·  17 sec  ·  ~42 words
VISUAL: [slide] Recap card: "Four steps: software, hardware, minimums, evaluate. Real values only. Seven factors. Weighted score, with cost of ownership counted fully."
MOTION: Lines build on "four steps", "real values" and "seven factors".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
ROLE: recap
NARRATION: Recap. Specification runs in four steps: software, hardware, minimum requirements, then evaluation. Every value must exist on the market. Judge proposals on seven factors, and use a weighted score so that cost of ownership is counted fully, not just the purchase price.
TRANSITION: Dissolve.

## SEGMENT 11 [content]: Deployment diagrams
### Scene 46  ·  44:39 to 45:38  ·  59 sec  ·  ~143 words
VISUAL: [slide] Title card, then a five-item list of what a deployment diagram helps with: devices and networks needed, enough resources per part, dependencies, performance, a record of decisions.
MOTION: The title builds on "deployment diagram"; list items appear on "devices and networks", "enough resources" and "dependencies".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Expand U M L as Unified Modeling Language on first use.
NARRATION: Now we put the allocation on paper. A deployment diagram is a U M L diagram, that is Unified Modeling Language, of the physical side of the system. It shows the hardware, the software placed on it, and the network paths between them. Why draw it? It helps you decide which devices and networks you actually need. It shows whether each part of the software has enough memory and processing power to run well. It exposes dependencies between parts, and between parts and hardware, and it points to places where the system can be made faster. In short, it is the picture of the architecture decision. A class diagram says what the system knows. A sequence diagram says how objects talk. The deployment diagram says what is installed where. Five elements make up the notation, and the figure on the page shows them.
TRANSITION: Dissolve.

### Scene 47  ·  45:38 to 46:39  ·  61 sec  ·  ~148 words
VISUAL: [diagram-build] From the w13a-deployment-notation diagram, the top row builds: a node box, then an execution environment drawn inside it, then an artifact rectangle inside that.
MOTION: The node box appears on "three-dimensional box"; the inner box appears on "execution environment"; the artifact rectangle drops in on "a file that is deployed".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "execution environment" and "artifact".
NARRATION: First, the node. A node is a physical or computational resource that runs software, drawn as a three-dimensional box. A node marked as a device is hardware, like a tablet or a server. A node marked as an execution environment is a software platform hosted on another node. A web browser is one. So is an application runtime, and so is a database management system. Second, the artifact. An artifact is a physical file that is used or produced when you build and deploy: an executable, a library, a configuration file, a schema script. It is a rectangle marked with the word artifact. Nesting an artifact inside a node says it is deployed there. A dashed deploy arrow says the same thing when the drawing has no room to nest. So the tablet is a device, the browser is an execution environment, and checkin-console is the artifact inside.
TRANSITION: Dissolve.

### Scene 48  ·  46:39 to 47:38  ·  59 sec  ·  ~143 words
VISUAL: [diagram-build] The component box with two tabs appears, then a lollipop on its edge, then a socket on another component, then a dashed arrow from an artifact to the component labeled manifest.
MOTION: The component appears on "two small tabs"; the lollipop draws on "provided interface"; the manifest arrow draws on "manifests the component".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "BookingService" and "manifest" exactly.
NARRATION: Third, the component. A component is a modular, replaceable software part that hides its inside and offers interfaces. It is drawn as a rectangle with two small tabs. BookingService is a component. Fourth, the interface, a contract that lists operations a component provides or requires. A provided interface is a circle on a short line, called a lollipop. A required one is a half circle, called a socket. A web service interface and a database interface are typical examples. Here is the confusion to avoid. Components belong mainly on component diagrams. On a deployment diagram you rarely park a component on a node. Instead, you show the artifact that packages it, the file you actually install, and join it to the component with a dashed arrow marked manifest. The artifact is what goes on the machine. The component is the idea it carries.
TRANSITION: Dissolve.

### Scene 49  ·  47:38 to 48:39  ·  60 sec  ·  ~146 words
VISUAL: [side-by-side] Left: a solid line between two nodes labeled HTTPS with 1..* on one end. Right: a dashed arrow between two elements, with the caption dependency, not a network link.
MOTION: The solid line draws on "communication path"; the label appears on "protocol"; the dashed line draws on "dependency".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "H T T P S" as letters; expand as Hypertext Transfer Protocol Secure on first use.
NARRATION: Fifth, the communication path. It is a line between two nodes. Label it with the protocol or medium it uses. H T T P S, Hypertext Transfer Protocol Secure, S Q L, or Wi-Fi. The label does real work. Wi-Fi tells a reviewer that this link is local, shared and the least reliable in the chain, so ask what happens when it drops. H T T P S says the traffic crosses the public Internet encrypted, so ask who renews the certificates. A bare line asks none of those questions. Add a multiplicity where several instances exist. One star on the tablet end means a studio may have several tablets. One more detail. Dashed lines in these diagrams mean dependencies or deployment relationships. They do not mean a network link. A solid line between nodes is a path. A dashed arrow is a relationship between elements.
TRANSITION: Dissolve.

### Scene 50  ·  48:39 to 49:42  ·  63 sec  ·  ~153 words
VISUAL: [timeline] A seven-step horizontal timeline: identify components, understand relationships, gather requirements, draw nodes and components, connect, add details, document, with a small icon on each.
MOTION: Steps appear left to right on "identify components", "gather requirements" and "document"; a bracket spans steps four to six on "draw it twice".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell each step name exactly.
NARRATION: How do you start? Seven steps make a good first pass. One, identify the components, listing the software parts and the hardware devices. Two, understand the relationships, deciding which parts talk to which. Three, gather requirements, collecting hardware, network and special rules from your nonfunctional requirements. Four, draw nodes and components. Sketch roughly first and redraw cleanly. Five, connect nodes and components with lines and arrows. Six, add details. Label everything, and add specifications and protocols. Seven, document the decisions and assumptions behind the drawing. Step three is the one students skip, and it is the one that makes the drawing a design and not a doodle. Without requirements, you are drawing what feels right. With them, each box and each line has a reason you can point at. Next lecture turns this seven-step pass into a full workshop, with a boundary between what Pulse runs and what others run, and failure walkthroughs.
TRANSITION: Dissolve.

### Scene 51  ·  49:42 to 50:40  ·  58 sec  ·  ~139 words
VISUAL: [flow-animation] The Pulse fragment from the notation diagram: a tap on the tablet sends a pulse along the HTTPS path to the application server and the SQL path to the database server, then returns along the same path. The BookingService component lights up below the server.
MOTION: The pulse leaves the tablet on "a tap"; it reaches the database server on "S Q L"; the component lights on "manifests".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "pbms-app", "BookingService" and "PaymentGatewayClient".
NARRATION: Read the Pulse fragment on the page. The front-desk tablet is a device. Inside it, a web browser is an execution environment, and inside that sits the checkin-console artifact. A path labeled H T T P S joins the tablet to the application server, with one star on the tablet end. The server runs an application runtime holding pbms-app, which manifests the BookingService component. A path labeled S Q L joins the server to the database server, whose database management system holds the schema. Look at what is absent. The tablet never talks to the database. The application server sits between them. And the physical architecture classes from lecture eight A, like PaymentGatewayClient and NotificationGateway, end up inside the pbms-app artifact, while the gateways themselves are nodes someone else runs. That is the bridge from class design to deployment.
TRANSITION: Dissolve.

### Scene 52  ·  50:40 to 50:57  ·  17 sec  ·  ~42 words
VISUAL: [slide] Recap card: "Node, artifact, component, interface, communication path. Label every path. Artifacts go on nodes. Seven steps, starting with requirements."
MOTION: Lines build on "five elements", "label every path" and "seven steps".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
ROLE: recap
NARRATION: Recap. Five elements: node, artifact, component, interface and communication path. Artifacts sit on nodes, and a component appears through the artifact that manifests it. Label every path with a protocol. And draw in seven steps, starting from the requirements, not the shapes.
TRANSITION: Dissolve.

## SEGMENT 12 [example]: Pulse Fitness worked example: where does PBMS live?
### Scene 53  ·  50:57 to 52:03  ·  66 sec  ·  ~159 words
VISUAL: [whiteboard] The running Pulse whiteboard shows Renee's question on the left, then the four functions of one booking request written in a column: screens, seat rule, queries, tables.
MOTION: Renee's question appears on "where will it live"; the four functions write in on "screens, seat rule, queries and tables"; a star marks the seat rule on "capacityChecked".
AVATAR: Picture-in-picture bottom-right, focused.
CAPTION NOTES: Spell "Renee Okafor", "capacityChecked", "Requested", "Confirmed" and "Waitlisted" exactly.
NARRATION: Time to answer Renee. You are the systems analyst, and the question is open, because corporate has not yet decided whether to build, buy or outsource. The architecture applies whichever mix comes out of that decision. Step one is to allocate the four functions for one real request, a member booking a class. Presentation is the booking screens on the phone and the check-in console on the tablet. Application logic is the seat rule and the tier rule, which move a booking from Requested to Confirmed or Waitlisted when the capacity is checked. Data access is the code that reads the class session and writes the booking. Data storage is the tables. Now every candidate design is just a different answer to one question. Which machine holds each of those four? Keep that question in front of you for the next five minutes, because every step of this example is the same question asked again with one more constraint.
TRANSITION: Dissolve.

### Scene 54  ·  52:03 to 53:03  ·  60 sec  ·  ~145 words
VISUAL: [side-by-side] Three columns: client-based, two-tier, three-tier. Under each, a verdict line, with a red cross, an amber triangle and a green check.
MOTION: The client-based verdict lands on "two associates can book the last seat"; the two-tier verdict lands on "a second program"; the three-tier verdict lands on "adds Northside as a record".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "Northside". Label verdicts as reasoning, not measurements.
NARRATION: Step two is to test three designs against what we know. A client-based design, with a shared booking file opened by every front-desk PC, fails at once. Two associates can book the last seat of a twenty-seat class, because the file server cannot enforce the rule, and four studios would share one file. A two-tier design, with a booking program on each desk PC and a central database, fixes the seat race. The database sees the check and the write together. But the rules now sit on every PC, tablets and phones need a second program, and every new studio means more installs and more connections. A three-tier design, browsers talking to one application server and one database server, keeps the rules in one place, serves tablets and phones with the same code, and adds Northside as a new studio record, not a new system.
TRANSITION: Dissolve.

### Scene 55  ·  53:03 to 54:11  ·  69 sec  ·  ~166 words
VISUAL: [whiteboard] The whiteboard adds a cloud outline around the application and database tiers, four studio pins outside it, and a small box on the tablet labeled today's roster, encrypted.
MOTION: The cloud outline draws on "rented machines"; the roster box appears on "local copy of today's roster"; a padlock appears on it on "encrypted".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "N F R zero five" and "N F R zero seven". Spell "fog".
NARRATION: Step three adds the constraints. The deadline is eight months and does not move. The one-time budget is three hundred ten thousand dollars, and hosting sits in the separate operating line. Buying and racking servers in four studios eats schedule and capital. Hosting the application and database tiers in the cloud, as rented virtual machines or a managed platform, avoids that, and it scales to Northside by adding data. Then the weak studio Wi-Fi. The case warns that the networks were not built for a business-critical system. N F R zero five says check-in must keep working for four hours with the link down. So the tablet keeps a local copy of today's roster, which is the fog idea from lecture eleven A. And that copy strains N F R zero seven, because roster data now sits on a device that could be lost. So the tablet holds only today's bookings for its own studio, and it is encrypted. One decision, one cost, one compensating decision.
TRANSITION: Dissolve.

### Scene 56  ·  54:11 to 55:12  ·  60 sec  ·  ~146 words
VISUAL: [chart] The allocation table: four rows for presentation, application logic, data access and data storage, with columns for node and artifact. Beside it, the finished deployment fragment from the notation diagram.
MOTION: Rows fill in on "presentation", "application logic" and "data storage"; the diagram fragment slides in on "deployment fragment"; the artifact labels light up on "pbms-app".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "checkin-console", "pbms-app" and "schema".
NARRATION: Step four records the result. Presentation runs on the front-desk tablet, the member's phone and the manager's laptop, all in a browser, and the artifacts are the check-in console, the booking page and the manager dashboard. Application logic runs on the application server in the cloud, in the pbms-app artifact. Data access runs on the application server, which sends S Q L to the database server, so the repository code lives in the same artifact. Data storage runs on the database server, a managed relational database, with the schema and the data. Put it next to the deployment fragment, and every box on the drawing has a row in the table and a reason from a requirement. Specifications go to the hosting partner and to any vendor bidding in the build-or-buy process, with the illustrative sizes we listed, to be confirmed by load testing and quotes.
TRANSITION: Dissolve.

### Scene 57  ·  55:12 to 56:15  ·  63 sec  ·  ~152 words
VISUAL: [slide] A card titled what the sponsor accepts, with three lines: more build effort than a spreadsheet, more hops than a local program, a dependence on the provider and a connection beyond offline check-in. A second card titled gaps in the case lists three items.
MOTION: Cost lines build on "more build effort", "more hops" and "dependence"; the gaps card slides in on "gaps in the case".
AVATAR: Picture-in-picture bottom-right, candid.
CAPTION NOTES: Spell "ClassSpot". Say "illustrative" where numbers are not case facts.
NARRATION: Step five is to state the cost, plainly, next to the diagram. This design buys control, growth and one place to change rules. It costs more build effort than a spreadsheet, more network hops than a local program, and a dependence on the hosting provider and on a connection for anything beyond checking in members who already booked. Walk-ins and payments wait for the link. The sponsor can accept those knowingly, and that is the difference between a decision and a surprise. And name the gaps in the case. It does not say how ClassSpot is hosted, so we assumed a vendor-run subscription. It gives no cost per hour of an outage, so the system value estimate has to come from Renee. And the build, buy or outsource choice is still open, so this architecture is the target any option must fit. Say those three things out loud in the steering meeting.
TRANSITION: Dissolve.

## SEGMENT 13 [mistakes]: Common mistakes
### Scene 58  ·  56:15 to 57:04  ·  50 sec  ·  ~120 words
VISUAL: [side-by-side] Left: a wrong label reading client-based on a two-tier drawing, with a correction arrow. Right: a three-tier drawing for a one-desk prototype with a question mark.
MOTION: The wrong label strikes through on "client-based"; the corrected label appears on "two-tier"; the question mark pulses on "justify the tier count".
AVATAR: Picture-in-picture bottom-right, frank.
CAPTION NOTES: Spell "client-based" and "two-tier".
NARRATION: Five mistakes worth avoiding. The first is calling any two-box layout client-based. If the server answers database requests, it is two-tier client-server. Client-based means the server only stores files. The second is treating three-tier as always better. Each tier adds machines, hops and failure points. A one-desk prototype can sensibly be two-tier or even client-based. Justify the tier count with requirements, as you did in the weighted comparison, not with fashion. If a classmate tells you three-tier is just correct, ask them which requirement it serves. The honest answers are rules in one place, thin clients, separate scaling and protected credentials. If none of those matters to the system in front of you, the extra tier is cost without benefit.
TRANSITION: Dissolve.

### Scene 59  ·  57:04 to 58:03  ·  58 sec  ·  ~141 words
VISUAL: [slide] A card with two myths crossed out: "I A A S is all my IT" and "a processor with a number nobody sells". Beside each, the correction.
MOTION: Myth one strikes through on "all of an organization's IT"; myth two strikes through on "does not exist"; the corrections slide in beneath them.
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "I A A S" as letters. Say "Intel Core i five or i seven".
NARRATION: Third, reading the cloud service models as one thing. I A A S rents infrastructure and leaves you the operating system and everything above it. S A A S leaves you configuration and your data. Choosing a model is choosing how much you manage and how much control you give up, and the cloud never provides your availability for you. Whether you run two instances and a standby is still your decision. Fourth, writing a specification with values nobody checked. A processor, a memory size or a disk that does not exist makes every vendor quote meaningless. Check each value against the market. Real examples are an Intel Core i five or i seven, sixteen gigabytes of memory, a five hundred twelve gigabyte solid-state drive. If you cannot find a product with the number in your spec, the number is wrong.
TRANSITION: Dissolve.

### Scene 60  ·  58:03 to 58:59  ·  56 sec  ·  ~136 words
VISUAL: [diagram-build] A deployment drawing with a class named BookingService drawn as a node box, struck through, and the fixed version beside it: an artifact on a node with a manifest arrow to a component.
MOTION: The wrong node box strikes through on "class in a node box"; the artifact and component appear on "artifact that manifests it"; the manifest arrow draws on "dashed arrow".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "BookingService" and "manifest".
NARRATION: Fifth, putting a class, or a whole system, in a node box. A node is hardware or a platform. A class is not a node, and neither is BookingService. Artifacts go inside nodes, and a component appears through the artifact that manifests it, joined with a dashed manifest arrow. A related slip is drawing one box called Server that holds the web, the application and the database together. Separate them, because the failure, the patching and the security of each differ. Here is a habit that catches all five. Before you hand in any architecture, pick one box and one line, and say out loud which requirement put them there. If you cannot, you have found a drawing that is a doodle and not a decision. Then go back to the requirements, and fix the doodle.
TRANSITION: Dissolve.

## SEGMENT 14 [summary]: Summary and what comes next
### Scene 61  ·  58:59 to 59:55  ·  56 sec  ·  ~135 words
VISUAL: [slide] A summary card with six lines: four functions and allocation, five architectures, cloud and I O T and green I T, four requirement families, specification and selection, deployment diagram.
MOTION: Lines build one at a time on "four functions", "five architectures", "four requirement families" and "deployment diagram".
AVATAR: Full-screen presenter, steady and encouraging.
CAPTION NOTES: Say "I O T" and "green I T" as letters.
NARRATION: Let's pull it together. The physical architecture layer assigns the four software functions, storage, data access, application logic and presentation, to hardware, and the choice flows from the nonfunctional requirements. Server-based puts everything on the host. Client-based puts almost everything on the client and leaves the server to store files. Client-server splits the work in two, three or more tiers, and three-tier and n-tier are the mainstream. The trade-offs are cost, ease, interface, control and growth. Cloud adds service and deployment models with elasticity as the gain and performance, lock-in and shared security as the risks. I O T and green I T add devices, privacy and environmental cost. Requirements come in four families. Specification and selection turn the choice into numbers vendors can price. And the deployment diagram shows it all on one page.
TRANSITION: Dissolve.

### Scene 62  ·  59:55 to 60:47  ·  52 sec  ·  ~126 words
VISUAL: [slide] Preview card for lecture thirteen B, titled deployment diagram workshop, showing a half-built deployment diagram, a trace matrix and a small decision log. Badges read the same seven requirements.
MOTION: The diagram builds on "deployment diagram workshop"; the matrix fades in on "trace matrix"; the log appears on "decision log".
AVATAR: Picture-in-picture bottom-right, encouraging.
CAPTION NOTES: Say "lecture thirteen B". Say "nonfunctional requirements to architecture decisions".
NARRATION: Next time is lecture thirteen B, the deployment diagram workshop and the mapping from nonfunctional requirements to architecture decisions. You will turn each requirement into a measurable target, map it to a decision with its price, and record what each decision serves and what it strains. Then you will build the full P B M S deployment diagram in stages, test it against failure scenarios such as a Wi-Fi outage or a lost tablet, and learn six drawing errors that reviewers see again and again. Bring today's notation, the four requirement families, and the cost you named in the activity. And before then, try the tier-explorer widget again with your own weights. Pick a Pulse feature, set the sliders, and see if the winner surprises you.
TRANSITION: Dissolve.

## ON-SCREEN TEXT INVENTORY
- Title card: "Physical architecture layer: server-based, client-based and client-server, cloud and IoT", Week 13 Lecture A
- The four software functions with Pulse examples: data storage, data access logic, application logic with the capacityChecked rule, presentation logic
- The three hardware components: client computers, servers, network; layers versus tiers
- The five architecture rows: server-based, client-based, two-tier, three-tier, n-tier, with what crosses the network for each
- Illustrative traffic figures: nine thousand rows at about two hundred bytes, one point eight megabytes, about six hundred fifty megabytes versus three hundred sixty kilobytes a day
- The six-characteristic comparison table and the tier-explorer Compare tab presets
- Cloud: I A A S, P A A S, S A A S grid; public, private, hybrid; risks of performance, vendor dependence and shared security
- I O T: two approaches, three issues; green I T topics and the Pulse levers
- The four requirement families with seven of the ten shared NFR numbers (NFR-01, 02, 04, 05, 07, 08 and 10, illustrative) plus one unnumbered requirement and the availability arithmetic: forty-three thousand two hundred minutes, two hundred sixteen minutes
- Specification steps, realistic values (Intel Core i5 or i7), seven selection factors and the weighted score of 3.15 versus 3.75
- Deployment notation: node, device, execution environment, artifact, component, interface, communication path, manifest
- Pause cards: name the architecture, and which family
- Closing preview: Lecture 13B deployment diagram workshop and nonfunctional requirements to architecture decisions

## ASSETS NEEDED
- Export the four diagrams from the site: w13a-architectures.svg, w13a-cloud-stack.svg, w13a-spec-selection.svg and w13a-deployment-notation.svg
- Screen-record the tier-explorer widget: the Tiers tab with Three-tier selected (Start, then each Next step, then click Application logic), the Server-based and Client-based request steps, and the Compare tab with the one-desk prototype preset and then the PBMS preset
- Build the running Pulse Fitness whiteboard: head-office host and four terminals, then the cloud outline with the encrypted roster, then the seven requirement notes, then the finished deployment fragment
- Animated flows: the seat race on a shared file, the two-tier booking query, the equipment readings merged by a gateway, and the tap crossing the deployment diagram
- Charts: the conceptual response-time curve, the whole-file versus one-row traffic bars, the 43-minute downtime sliver and the weighted scorecard totals
- B-roll or illustrations: a front-desk tablet with a spinning wheel and a line of members, an instructor greeting regulars before class, a paper equipment binder

## CHAPTER LIST
- 00:00 Cold open: Where does the thing actually live?
- 01:08 What you will be able to do
- 02:05 Four functions, three components, one decision
- 06:29 Server-based and client-based architectures
- 12:50 Client-server: two-tier, three-tier and n-tier
- 20:19 Pause and try: name the architecture
- 23:12 Cloud, the Internet of Things and green IT
- 29:45 Nonfunctional requirements that shape the architecture
- 37:04 Pause and try: which family?
- 40:23 Specifying and selecting hardware and software
- 44:39 Deployment diagrams
- 50:57 Pulse Fitness worked example: where does PBMS live?
- 56:15 Common mistakes
- 58:59 Summary and what comes next

