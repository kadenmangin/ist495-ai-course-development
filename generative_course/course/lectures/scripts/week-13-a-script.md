# Week 13 · Lecture A script: Physical architecture layer: server-based, client-based and client-server, cloud and IoT

STATUS: deck-based
WORDS: 8461
RUNTIME: 61:51

## SEGMENT 1 [cold-open]: Where will it actually live?
### Scene 1  ·  00:00 to 01:00  ·  60 sec  ·  ~144 words
VISUAL: [slide] Title card, then a photo placeholder of a steering-group meeting table with a laptop open, then a speech bubble reading "Do I have to buy servers?"
MOTION: Title builds in on "Pulse Fitness"; the speech bubble pops in on "Do I have to buy servers"; a small price tag reading eighteen thousand dollars appears on "front-desk hardware".
AVATAR: Full-screen presenter for the first two sentences, then picture-in-picture bottom-right. Warm and direct.
CAPTION NOTES: Spell "Pulse Fitness" and "Okafor" exactly. Say "lecture thirteen A". Expand PBMS as Pulse Booking and Membership System.
NARRATION: The steering group is meeting about the Pulse Booking and Membership System, which everyone calls PBMS. The analysis models are done. The class diagram is signed off, the booking state machine is signed off, and the screens have wireframes. Then Renee Okafor, the owner, asks the question that none of those models answers. Where is this thing actually going to live? Do I have to buy servers? Do I put one in every studio? What happens at Harbor when the Wi-Fi drops, and what happens when we open Northside in about ten months? She is not asking about features. She is asking about machines, networks and money, with a hard deadline eight months away and a one-time budget of three hundred ten thousand dollars. Answering her is the job of the physical architecture layer, and it is today's lecture. This is lecture thirteen A.
TRANSITION: Dissolve.

## SEGMENT 2 [objectives]: What you will be able to do
### Scene 2  ·  01:00 to 02:02  ·  63 sec  ·  ~152 words
VISUAL: [slide] Five objectives appear one at a time on a clean card, each with a small icon: four stacked boxes, a scale, a cloud, a pencil on a spec sheet, a node box.
MOTION: Each objective builds in on its number; the cloud icon pops in on "cloud"; the node box pops in on "deployment diagram".
AVATAR: Picture-in-picture bottom-right, steady and encouraging.
CAPTION NOTES: Say "I o T" first as Internet of Things. Say "UML" as U, M, L.
NARRATION: By the end of this lecture you should be able to do five things. One, name the four jobs every application does and the three kinds of hardware, and place each job on a machine in server-based, client-based, two-tier, three-tier and n-tier designs. Two, compare those architectures on cost, development effort, interface, security and scalability, and choose one for a described system. Three, explain cloud computing, the Internet of Things and green information technology, with one benefit and one risk of each for Pulse Fitness. Four, write operational, performance, security and cultural requirements that are measurable, and say what each does to the architecture. And five, read and draw a deployment diagram in the Unified Modeling Language. Assignment five asks you to recommend a physical architecture and defend it against case constraints, so this lecture is the toolkit for that answer, and lecture thirteen B is the workshop where you use it.
TRANSITION: Cut.

## SEGMENT 3 [content]: The layer, the four functions and the three kinds of hardware
### Scene 3  ·  02:02 to 03:02  ·  60 sec  ·  ~145 words
VISUAL: [diagram-build] A stack of the design layers from earlier weeks builds from the top: human-computer interaction, problem domain, data management, then a new box at the bottom labeled physical architecture with a question mark that turns into a computer icon.
MOTION: The layers stack up on "design layers"; the bottom box highlights on "which machines"; three outputs slide out of it on "specification".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Say "physical architecture layer". Expand "UML" later.
NARRATION: You have already designed three layers. The problem domain layer says what the system is. The data management layer says how data persists. The human-computer interaction layer says how people use it. The physical architecture layer says where all of that runs. Formally, its job is to decide which parts of the application software are assigned to which hardware. That job produces three outputs. An architecture design, which is the pattern, like three-tier. A hardware and software specification, which says what each machine must have. And a deployment diagram, which draws the result so that other people can argue with it. A good way to think of it is a floor plan. The class diagram describes the rooms and what each is for. The physical architecture decides which building they go in, how thick the walls are and where the doors to the street are.
TRANSITION: Dissolve.

### Scene 4  ·  03:02 to 04:05  ·  62 sec  ·  ~150 words
VISUAL: [side-by-side] Left: "Functional requirements: what the system does" with a booking icon. Right: "Nonfunctional requirements: how well, where and under what limits" with four labeled badges, operational, performance, security, cultural and political.
MOTION: The left card builds on "what the system does"; the four badges drop in one by one on "operational", "performance", "security" and "cultural".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "nonfunctional" as non-functional. Say "cultural and political" as one group.
NARRATION: Where does the answer come from? Not from taste, and not from whatever the vendor sells. It comes mainly from the nonfunctional requirements. Functional requirements say what the system does, such as let a member cancel a booking. Nonfunctional requirements say how well, where and under what limits it must do it. Four groups matter for this layer. Operational requirements describe the environment the system must work in. Performance requirements say how fast, how many and how often available. Security requirements say who may do what and how well it is protected. And cultural and political requirements capture local customs, laws and the power relationships inside the organization. We will look at each group properly later, once we know what choices exist. For now, remember this. You can have a perfect class diagram and still fail on a Saturday morning, because nobody asked what happens when the network is slow.
TRANSITION: Push.

### Scene 5  ·  04:05 to 04:59  ·  54 sec  ·  ~131 words
VISUAL: [slide] A four-row card: showing the user, applying rules, reaching data, keeping data, each with a small icon and a Pulse Fitness example line.
MOTION: Rows build one at a time on "presentation", "application logic", "data access" and "storage"; the booking example highlights on "session eight twelve".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "presentation logic" and "data access logic". Say "S Q L" as Structured Query Language on first use.
NARRATION: Now the raw material. Every application, from a spreadsheet to PBMS, does four jobs. Presentation logic shows information to the user and takes their input. On the member app, it is the class list and the Book button. Application logic applies the business rules from your analysis models. Does her membership allow this class, are seats left, who is next on the waitlist. Data access logic reaches stored data on request, usually with Structured Query Language, or SQL. Count the confirmed and checked in bookings for session eight twelve. Insert a new booking. And data storage keeps the data durably, with backups, so that a crash does not erase last Tuesday. Memorize these four. The whole lecture is one question asked four times. On which machine does each of these run?
TRANSITION: Dissolve.

### Scene 6  ·  04:59 to 05:55  ·  56 sec  ·  ~136 words
VISUAL: [side-by-side] Three hardware cards: client computers with a phone, tablet and laptop; servers with a rack; network with a wired line, a Wi-Fi symbol and a mobile signal.
MOTION: The cards build on "client computers", "servers" and "network"; the Wi-Fi symbol wobbles on "not built for a business-critical system".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "client computers" and "servers" plainly.
NARRATION: Hardware comes in three kinds. Client computers are what people touch to get input and output. Desktops, laptops, tablets and phones. Servers are larger or shared computers that store software and data and answer requests from many clients. And the network is what connects them, which varies enormously, from a wired gigabit link in a server room, to a studio's Wi-Fi, to a member's phone on mobile data. Read the case packet carefully on this point. It says Wi-Fi exists at every studio, but it was not built with a business-critical system in mind. Architecture decisions should not assume enterprise-grade connectivity. That one sentence is going to decide several things for us before the lecture is over. Keep it in your head. The weakest link in the network is part of the design, not an afterthought.
TRANSITION: Dissolve.

### Scene 7  ·  05:55 to 06:53  ·  58 sec  ·  ~140 words
VISUAL: [whiteboard] The running Pulse Fitness whiteboard begins. Four function boxes in a row across the top, and under them three empty lanes labeled member phone, front-desk tablet, cloud. A sticky note on the tablet lane reads "Wi-Fi not built for this".
MOTION: The function boxes appear on "four functions"; the lanes draw on "three places"; the sticky note pastes on "weakest link".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "Pulse Fitness". Say "front-desk tablet".
NARRATION: Let's start a whiteboard that will grow for the rest of the lecture. Across the top, our four functions. Down the side, the places a function could run for Pulse. A member's phone, which Pulse does not own, cannot update and cannot trust. A front-desk tablet, which Pulse buys, but which sits behind a weak Wi-Fi link. And a server somewhere that Pulse controls, in a studio back room or in a provider's data center. Now we can phrase today's problem exactly. Fill in the grid. For each function, pick a column. Server-based, client-based and client-server are just three different ways to fill it in, and each has a different effect on cost, on how quickly rules change, on what travels over the network, and on what survives when the network does not. Let's see them, starting with the oldest.
TRANSITION: Dissolve.

### Scene 8  ·  06:53 to 07:17  ·  24 sec  ·  ~59 words
VISUAL: [slide] Recap card: "Layer: which software on which hardware. Outputs: architecture, specification, deployment diagram. Four functions. Three hardware kinds."
MOTION: Lines build on "which software", "four functions" and "three hardware kinds".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
ROLE: recap
NARRATION: Recap. The physical architecture layer assigns software to hardware and produces an architecture, a specification and a deployment diagram. It is driven by nonfunctional requirements. Every application has four functions, presentation, application logic, data access and storage, and three kinds of hardware, clients, servers and the network. Architectures are just different ways to place the four on the three.
TRANSITION: Dissolve.

## SEGMENT 4 [content]: Server-based and client-based architectures
### Scene 9  ·  07:17 to 08:24  ·  67 sec  ·  ~162 words
VISUAL: [flow-animation] One terminal on the left, one large server box on the right containing all four functions. A keystroke packet travels right, a finished screen packet travels left.
MOTION: The packet moves right on "keystroke"; the server box lights all four functions on "does everything"; the screen packet returns on "finished screen".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "server-based" with a hyphen pause. Say "mainframe".
NARRATION: The first architecture is server-based. The server performs all four functions. The client is a terminal, a screen and a keyboard with no logic at all. When a user presses a key, only the keystroke travels to the server, and what comes back is a finished screen. The server might be a mainframe, or any central computer, and a web site that builds every page on the server is a modern cousin. Look at what this gives you. Simplicity. One place to secure, one place to back up, and one place to change a rule, so a change is made once and everyone has it. It works very well when demand is modest. Now look at what it costs. Every user makes the server do all the work, so response time degrades as demand grows, and the only way to scale is to buy a bigger server. It is also a single point of failure, and every tap needs a live connection.
TRANSITION: Dissolve.

### Scene 10  ·  08:24 to 09:22  ·  57 sec  ·  ~138 words
VISUAL: [side-by-side] Left: a pretend Pulse where the whole system is one box in the Riverside back room, with four studio icons connected by lines. Right: a flat line graph of response time rising as members are added.
MOTION: The four studio lines draw on "every studio"; the graph climbs on "response time"; the box flashes red on "single point of failure".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "single point of failure".
NARRATION: Imagine Pulse built PBMS this way. One big machine in a back room at Riverside, with every studio connected to it. At the start it might be fine. About nine thousand members, a few hundred check-ins a day. But think about what has been concentrated in that box. Every screen for every member, every rule, every query. Add a fifth studio and the only lever is a bigger machine, which gets expensive quickly. And when the Riverside power fails, or the link to Harbor does, that studio has nothing. Not a slow system, no system. The case packet says growth is blocked on a design that scales to a fifth and sixth location. Server-based has real uses, where central control matters more than anything else. For Pulse, scalability is a requirement, and this architecture is weak at it.
TRANSITION: Push.

### Scene 11  ·  09:22 to 10:16  ·  55 sec  ·  ~132 words
VISUAL: [flow-animation] A client computer holding three function boxes, presentation, application logic and data access, on the left; a file server holding only storage on the right. A whole file icon labeled bookings.dat slides from right to left, then back.
MOTION: The three function boxes light on "the client does the thinking"; the file slides left on "the entire bookings file"; it returns on "the changed file".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "client-based". Say "file server".
NARRATION: When desktop computers became cheap, designers flipped the pattern. In a client-based architecture, the client computers do the screens, the rules and the reaching for data. The server has exactly one job, storing files, so it is called a file server. Here is the catch. The file server does not understand the data. It cannot run a query. So when a client needs to know how many seats are left in session eight twelve, it asks for the entire bookings file. All of it travels across the network. The client counts, and if it adds a booking, it sends the changed file back. Notice that the network traffic grows with the size of the file, not the size of the question. A question that needs one number can move the whole file.
TRANSITION: Dissolve.

### Scene 12  ·  10:16 to 11:13  ·  57 sec  ·  ~138 words
VISUAL: [flow-animation] Two client computers both pull the same bookings file with nineteen of twenty seats taken. Each adds a booking and sends it back. The second upload overwrites the first and the file shows twenty bookings instead of twenty-one.
MOTION: Both clients pull on "at the same moment"; both uploads fire on "send it back"; the counter shows a wrong total on "one of them is lost".
AVATAR: Picture-in-picture bottom-right, a little concerned.
CAPTION NOTES: Say "nineteen of twenty".
NARRATION: Now watch what happens with two users. Priya and Marcus both open the cycling class on Saturday at the same moment. Nineteen of twenty seats are taken. Each client downloads the file, each sees one seat free, each adds a booking, and each sends its copy back. The second upload overwrites the first. Depending on who wins, one booking is lost or the class holds twenty-one people, and nobody has been told. You can fix this by locking the file while someone uses it, but then everyone else waits, which makes the system slow just when it is busiest. There is a second cost. The rules live in the software on every client. To change a rule, you must install a new version on every computer, and any computer that misses the update quietly applies the old rule.
TRANSITION: Dissolve.

### Scene 13  ·  11:13 to 12:07  ·  53 sec  ·  ~129 words
VISUAL: [side-by-side] Left card: "Where client-based fits: one coordinator, one spreadsheet, a few hundred rows" with a small green check. Right card: "Where it fails: nine thousand members, four studios, concurrent booking" with a red cross.
MOTION: The green check lands on "perfectly good"; the red cross lands on "wrong answer".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "one coordinator". Spell "Eastgate" if shown.
NARRATION: Does that make client-based a bad idea? No. It makes it a tool with a range. A shared spreadsheet on a network drive is client-based, and for one equipment coordinator at one studio, tracking a few hundred items, it is a perfectly good answer. The data is small, there is one user at a time, and nothing terrible happens if two people occasionally disagree. The problem arrives when the number of users and the size of the data grow, or when the data has rules that must hold under concurrent use, like a seat limit. For nine thousand members across four studios, with a booking that must never be double-given, it is the wrong answer. The skill is matching the architecture to the load, the rules and the risk.
TRANSITION: Dissolve.

### Scene 14  ·  12:07 to 12:57  ·  50 sec  ·  ~121 words
VISUAL: [slide] A warning card: "Two-tier is client-server, not client-based." A small diagram shows a database server answering queries, circled in green, next to a file server shipping files, circled in red.
MOTION: The warning builds on "common mislabel"; the green circle draws on "answers a query"; the red circle draws on "only ships files".
AVATAR: Picture-in-picture bottom-right, direct.
CAPTION NOTES: Say "two-tier", "client-server".
NARRATION: One warning before we move on, because labels get tangled. Some course material calls the arrangement with a database server answering queries client-based, and calls it the most common architecture today. Both parts of that are wrong. The test is simple. Ask what the server does. If it only stores and ships files, that is client-based. If it receives a question, runs it against the data and returns an answer, that is client-server, even when there are only two machines in the picture. And the most common modern pattern is not even two-tier. It is three-tier or n-tier client-server, increasingly hosted in the cloud. If a diagram shows a database server running queries and says client-based, say so in an exam.
TRANSITION: Dissolve.

### Scene 15  ·  12:57 to 13:24  ·  27 sec  ·  ~65 words
VISUAL: [slide] Recap card: "Server-based: server does all four; simple, one place to change, single point of failure. Client-based: client does three; file server stores; whole files travel, rules on every client."
MOTION: Left half builds on "server-based"; right half builds on "client-based".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
ROLE: recap
NARRATION: Recap. Server-based puts all four functions on the server. It is simple and controlled, but it scales only by buying a bigger machine and fails all at once. Client-based puts three on the client and uses a file server only to store files, so whole files travel, concurrent changes collide and rules sit on every computer. Both have a place, and neither fits four studios.
TRANSITION: Dissolve.

## SEGMENT 5 [content]: Client-server: two-tier, three-tier and n-tier
### Scene 16  ·  13:24 to 14:23  ·  60 sec  ·  ~144 words
VISUAL: [diagram-build] The figure w13a-function-placement.svg builds column by column, server-based first, then client-based, then the three client-server columns. The row of network traffic at the bottom is saved for last.
MOTION: Columns appear one at a time on "server-based", "client-based" and "client-server"; the bottom row highlights on "what crosses the network".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "client-server" as two words. Say "n-tier" as "N tier".
NARRATION: Here is the whole family on one picture. Five columns, four rows, and a last row that says what crosses the network. The first two columns are the ones we just saw. Now look at the other three. Client-server means the work is split between clients and one or more servers, and the crucial difference from client-based is that the server understands the data. It receives a question and returns an answer, not a whole file. How many kinds of server there are is what gives us the tier count. Two-tier has one kind of server, a database server. Three-tier adds an application server in the middle. N-tier spreads the application logic across several kinds of server. Blue cells in the picture run on the user's own device, plain cells run on a server. Watch the blue shrink as we move to the right.
TRANSITION: Dissolve.

### Scene 17  ·  14:23 to 15:24  ·  61 sec  ·  ~148 words
VISUAL: [flow-animation] Two machines: a client with presentation and application logic, a database server with data access and storage. A query packet reading "count bookings, session eight twelve" travels right, a single number returns.
MOTION: The query packet moves on "a query goes out"; a single number returns on "one number comes back"; a stack of client icons flashes on "installed on every client".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "two-tier", "thick client".
NARRATION: In a two-tier design, the client runs presentation and application logic, and a database server runs the data access logic and storage. This is the classic desktop program talking to a database. Compare the traffic with client-based. A query goes out, count the bookings for session eight twelve, and one number comes back. Not the file, one number. That is a huge improvement, and the database can lock a single row instead of the whole file. But the application logic still runs on the client. A client that holds the rules is called a thick client, or fat client, and the rule change problem returns. Every client also needs a network path to the database, with credentials, which is awkward to secure. It suits an internal program on a modest number of managed computers. It does not suit thousands of member phones that Pulse neither owns nor controls.
TRANSITION: Dissolve.

### Scene 18  ·  15:24 to 16:20  ·  55 sec  ·  ~134 words
VISUAL: [flow-animation] Three machines in a row: phone, application server, database server. A short request travels from phone to the middle, queries travel between the middle and database, and a short reply returns.
MOTION: The request travels on "book session eight twelve"; the application server lights on "applies the rules"; the reply travels back on "Confirmed".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "three-tier". Say "application server".
NARRATION: Three-tier fixes this by adding a middle tier. The client runs only the presentation logic and is therefore a thin client. An application server runs the application logic. A separate database server runs data access and storage. Follow one booking. Priya taps Book on her phone. The phone sends one short request, book session eight twelve. It holds no rules and no database login. The application server receives it, applies the tier and capacity rules, and asks the database what it needs. The database counts, inserts the booking and commits it as a single transaction. A short answer, Confirmed, goes back to the phone. The phone never touched the data. Because only the application server talks to the database, the database can sit on a private link where clients cannot reach it at all.
TRANSITION: Dissolve.

### Scene 19  ·  16:20 to 17:17  ·  57 sec  ·  ~138 words
VISUAL: [side-by-side] Left: a rule card reading "Elite members get priority on the waitlist" with an arrow to one application server box, version two. Right: the same rule arrows to a dozen client boxes, some marked "old version".
MOTION: The left arrow draws on "installed once"; the right arrows draw on "every client"; the stale marks flash on "missed the update".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "waitlist rule".
NARRATION: Why do designers love three-tier? Start with change. Suppose Pulse revises the Elite waitlist rule before the spring term. In three-tier, you install the change on the application server, once, and every phone, tablet and browser follows it instantly because none of them contained the rule. In two-tier, you must reach every client, and some will miss it. Then variety. A client in a three-tier design can be anything that can show a screen and make a request. A phone, a tablet, a browser. Then security and scaling. Each tier can be protected and scaled on its own. If bookings surge on Sunday evening, add application servers without touching the database. The price is more machines to run, more layers to build and test, and more places for something to fail. That is why development cost is high.
TRANSITION: Push.

### Scene 20  ·  17:17 to 18:15  ·  58 sec  ·  ~141 words
VISUAL: [diagram-build] The three-tier chain gains one box: the middle tier splits into a web server and an application server. Hop labels appear between boxes: web request, service call, query.
MOTION: The middle box splits on "split the middle"; hop labels fade in on "web request", "service call" and "query".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "n-tier". Say "web server".
NARRATION: N-tier goes further. It uses more than three sets of computers by spreading the application logic over two or more kinds of server. The usual case splits the middle. A web server handles the web itself, sessions, routing requests and shaping the reply for a browser or app. An application server holds the business rules. A database server sits behind both. The benefit is independence. Web-facing changes and business-rule changes can be released and scaled separately, possibly by different teams. The cost is another hop for every request, another machine to monitor, and another set of settings that must stay consistent. Let me say this plainly, because students overdo it. More tiers are not better by default. Each tier adds a hop and a failure mode. Add a tier for a named reason, like independent scaling or release, and not before.
TRANSITION: Dissolve.

### Scene 21  ·  18:15 to 19:13  ·  58 sec  ·  ~140 words
VISUAL: [slide] Middleware card: a client box and a server box with a translator layer between them labeled middleware, with small labels operating system, protocol, database product.
MOTION: The translator layer drops in on "sits between"; the three labels appear on "hides the differences".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "middleware".
NARRATION: One more piece, because it appears in every client-server design. In real systems the software on the client and the software on the server are rarely written by the same people or built on the same products. Middleware is software that sits between them and translates. It hides differences in operating systems, communication protocols and database products, so that the application can ask for data without caring which brand answers. A database connectivity driver is a small example. Middleware is a big reason client-server designs can mix operating systems and vendors, which is why a phone running one system and a server running another can cooperate. It is also one more thing to configure, version and test, and it is part of why client-server costs more to develop than client-based. Nothing here is free, which brings us to the comparison.
TRANSITION: Dissolve.

### Scene 22  ·  19:13 to 20:09  ·  55 sec  ·  ~134 words
VISUAL: [chart] A comparison table with three columns, server-based, client-based and client-server, and six rows. Cells color from green to amber to red. Below the table, a horizontal bar chart labeled "weighted fit for PBMS".
MOTION: Rows build one at a time on "room to scale" and "development cost"; the bars grow on "weights".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "typical ratings, not laws".
NARRATION: Textbooks compare the three families on six characteristics. Scalability, hardware and network spend, development cost, how easy the build is, richness of the screens, and central control and security. Read the table as trade-offs. Client-server wins on spend and scalability, because ordinary servers can be added as demand grows, but it costs the most to develop because several pieces must be built and joined. Client-based is cheapest and easiest to build and weak on control and growth. Server-based gives the most control and the least interface richness. These are typical tendencies, not laws. A clever team can build a bad client-server system and a good client-based one. The useful step is to say which row your requirements care about most, and then see which column wins. The next scene lets you do exactly that.
TRANSITION: Dissolve.

### Scene 23  ·  20:09 to 21:07  ·  58 sec  ·  ~141 words
VISUAL: [screen-recording] Screen recording of the tier-explorer widget. Layers tab: choose Three-tier client-server and press Start a booking request, stepping through each machine. Then the Compare tab: load the PBMS preset, then the equipment-list preset, and move a slider.
MOTION: The step button is pressed on "Next step"; the ranking changes on "equipment list"; a slider drags on "control and security".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Name the widget "tier explorer". Say the three tab names.
NARRATION: Here is the tier explorer widget on the site. It has three tabs. On the first, Layers and one request, you pick an architecture and press Start a booking request. Each step lights the machines involved and tells you what travels. Try it on client-based and watch the whole file move. Try it on three-tier and watch a short request go in and a short reply come out. You can also click a function inside a machine to read what it does for Pulse. On the second tab, Compare architectures, you set how much each characteristic matters from zero to five and the widget ranks the families. Load the equipment list preset and client-based wins, which is exactly right for one coordinator. Load the PBMS preset and client-server wins. Change the sliders until you can predict the winner before it moves.
TRANSITION: Dissolve.

### Scene 24  ·  21:07 to 21:29  ·  22 sec  ·  ~54 words
VISUAL: [slide] Recap card: "Client-server: server understands the data. Two-tier: thick client. Three-tier: thin client plus application server. N-tier: split the middle. Middleware translates. More tiers only for a reason."
MOTION: Lines build on "two-tier", "three-tier" and "n-tier".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
ROLE: recap
NARRATION: Recap. Client-server means the server understands the data. Two-tier has a thick client and a database server. Three-tier has a thin client, an application server and a database server, and a rule change happens in one place. N-tier splits the application logic further. Middleware translates between them. Each extra tier needs a named reason.
TRANSITION: Dissolve.

## SEGMENT 6 [pause]: Pause and try: place the functions
### Scene 25  ·  21:29 to 23:32  ·  123 sec  ·  ~79 words  ·  includes 90 sec silent pause
VISUAL: [pause-card] A card with a grid of four function rows and three columns, phone, application server, database server, with four jumbled Pulse tasks to place, and a countdown ring.
MOTION: The four tasks appear one at a time on "four jobs"; the ring fills across the pause on "ninety seconds".
AVATAR: Voice-only, then silent.
CAPTION NOTES: Say each task slowly.
NARRATION: Pause the video and try this. Pulse is using a three-tier design. Four jobs need a home. One, drawing the class list on the phone. Two, deciding that an Elite member gets priority on the waitlist. Three, counting the confirmed bookings for a session. Four, keeping a booking safe through a power cut. For each, say which function it is and which machine runs it. Then say what would change if the design were two-tier. You have ninety seconds.
PAUSE: 90
QUESTION: Pulse uses a three-tier design with a member phone, an application server and a database server. For each job, name the function and the machine. (1) Drawing the class list on the phone. (2) Deciding that an Elite member has priority on the waitlist. (3) Counting the confirmed bookings for a session. (4) Keeping a booking safe through a power cut. Then say what changes for job 2 in a two-tier design.
REVEAL: (1) Presentation logic, on the phone. (2) Application logic, on the application server. (3) Data access logic, on the database server. (4) Data storage, on the database server, with backups. In a two-tier design, job 2 would run on the client, so a rule change would have to be installed on every client.
TRANSITION: Dissolve.

## SEGMENT 7 [content]: Cloud computing
### Scene 26  ·  23:32 to 24:31  ·  59 sec  ·  ~143 words
VISUAL: [side-by-side] Left: the four jobs with the three-tier answer filling in as they are named. Right: a green check beside each, with the two-tier change shown in amber.
MOTION: Each job gets a check on "presentation", "application logic", "data access" and "storage"; the amber note slides in on "installed on every client".
AVATAR: Picture-in-picture bottom-right, approving.
CAPTION NOTES: Say each function by name.
NARRATION: Here is the answer to the pause. Drawing the class list is presentation logic, and it runs on the phone. Deciding that an Elite member has waitlist priority is application logic, and it runs on the application server. Counting confirmed bookings is data access logic, and storing the booking safely through a power cut is data storage. Both run on the database server, the first through a query and the second with a transaction and a backup. Now the twist. In a two-tier design, the second job moves to the client, so the Elite rule would be copied to every device. If you put the Elite rule on the phone, you hit the same problem you saw with client-based, a rule that changes on some devices and not others. The habit to build is simple. Name the function first, then name the machine.
TRANSITION: Dissolve.

### Scene 27  ·  24:31 to 25:26  ·  55 sec  ·  ~132 words
VISUAL: [slide] A utility analogy: a power outlet on the left, a cloud on the right, a meter between them labeled "pay for what you use". Below, five small badges: on-demand, broad access, pooled, elastic, measured.
MOTION: The meter spins on "pay for what you use"; badges pop in on "elasticity"; a bar grows and shrinks on "Sunday evening".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "National Institute of Standards and Technology, NIST". Say "virtualization".
NARRATION: Now the biggest change in physical architecture in twenty years. Cloud computing treats computing as a utility, like electricity. You do not build a power station, you plug in and pay for what you use. In architecture terms, it is the latest form of client-server in which the servers live in a provider's data centers and the clients are anywhere. It rests on virtualization, which lets one physical machine behave as many. The National Institute of Standards and Technology, NIST, describes five essential characteristics. On-demand self-service, broad network access, resource pooling, rapid elasticity and measured service. Elasticity is the one an analyst feels. Capacity can grow for a busy Sunday evening, when bookings open, and shrink on Tuesday afternoon, and you pay for the difference rather than owning the peak all year.
TRANSITION: Dissolve.

### Scene 28  ·  25:26 to 26:25  ·  59 sec  ·  ~142 words
VISUAL: [diagram-build] The figure w13a-cloud-responsibility.svg builds column by column: on premises with every row shaded accent, then IaaS, PaaS and SaaS with the provider-managed rows filling in from the bottom.
MOTION: The on premises column fills on "everything yourself"; the provider rows grow upward on "infrastructure", "platform" and "software"; the data row stays accented on "never leaves your hands".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "infrastructure as a service, I a a S", "platform as a service, P a a S", "software as a service, S a a S".
NARRATION: Cloud comes in three service models, and the difference is how much of the stack the provider runs. On premises, you run everything yourself, from the building's power to the application. Infrastructure as a service, or IaaS, rents you virtual machines, storage and networks. You install and manage the operating system, the runtime and the application. Platform as a service, PaaS, adds the operating system and runtime, so you deploy your application and your data. Software as a service, SaaS, hands you a complete application, and you configure it and manage your own content and users. One correction, since a slide you may have seen describes IaaS as the provider supplying all IT services. It does not. It supplies the hardware layer as a service. Running the rest is still your job. Moving right, you do less work and have less control.
TRANSITION: Dissolve.

### Scene 29  ·  26:25 to 27:21  ·  57 sec  ·  ~137 words
VISUAL: [whiteboard] On the Pulse whiteboard, the server column is replaced by three options: back rooms at four studios, infrastructure as a service, platform as a service. Pulse constraints appear as tags: eight months, three hundred ten thousand, no one to run servers, fifth studio.
MOTION: The three options appear on "three ways to host Pulse"; the constraint tags attach on "eight months" and "fifth studio"; the back-room option dims on "no one on staff".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "Northside".
NARRATION: Apply it to Pulse. Option one, put a server in each studio's back room. That is four purchases, four rooms with power and cooling, four backup routines, and, per the case packet, nobody on staff whose job is to run any of it. Option two, rent virtual machines in a data center, IaaS. Pulse installs and patches the operating system and the booking software, which suits a vendor or a developer who wants control. Option three, a platform service, where the provider also runs the operating system and the database engine, and Pulse deploys its application. Hosting then appears as an operating cost, which the case packet keeps separate from the one-time ceiling. A new studio is a configuration change, not a construction project. For a short deadline and a small team, the platform end looks strongest.
TRANSITION: Dissolve.

### Scene 30  ·  27:21 to 28:19  ·  58 sec  ·  ~139 words
VISUAL: [side-by-side] Three cards: public cloud with many tenants in one building, private cloud with a single tenant, hybrid with a bridge between the two. Below, a short list of challenges: performance, lock-in, shared responsibility.
MOTION: Cards build on "public", "private" and "hybrid"; the challenge list builds on "lock-in" and "shared responsibility".
AVATAR: Picture-in-picture bottom-right, more serious.
CAPTION NOTES: Say "lock-in" and "shared responsibility".
NARRATION: Cloud also comes in deployment models. A public cloud is run by a provider for many customers. A private cloud is dedicated to one organization, on its own premises or hosted. A hybrid cloud combines the two, for example keeping sensitive records private and renting public capacity for peaks. Now the honest list of challenges. Performance depends on the provider and on the studio's internet link, and the link is the thing we said was weak. Lock-in is real. If your design uses a provider's special database service, leaving later means rebuilding. And security becomes a shared responsibility. The provider secures its buildings and platform. You are still responsible for your accounts, your settings, your data and who may see it. Members' personal and payment data do not become someone else's problem because they sit in someone else's building.
TRANSITION: Dissolve.

### Scene 31  ·  28:19 to 28:39  ·  20 sec  ·  ~49 words
VISUAL: [slide] Recap card: "Cloud: rented, elastic, shared hardware. IaaS, PaaS, SaaS: provider runs more as you move right. Public, private, hybrid. Risks: link, lock-in, shared security."
MOTION: Lines build on "IaaS", "PaaS" and "SaaS".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
ROLE: recap
NARRATION: Recap. Cloud computing rents shared, elastic computing as a utility. Infrastructure, platform and software as a service differ in how much the provider runs. Public, private and hybrid describe who shares the cloud. The risks are the network link, vendor lock-in, and security that is shared, not handed over.
TRANSITION: Dissolve.

## SEGMENT 8 [content]: IoT, green IT, and specifying and selecting hardware
### Scene 32  ·  28:39 to 29:30  ·  51 sec  ·  ~123 words
VISUAL: [side-by-side] Left: general-purpose devices, a phone and a tablet, with a label "runs many apps". Right: specialized devices, a heart-rate strap, a door reader and a treadmill sensor, with a label "does one thing in the background".
MOTION: The left cluster appears on "general-purpose"; the right cluster appears on "enchanted objects"; a network line connects all five on "Internet of Things".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "Internet of Things" first, then "I o T".
NARRATION: Next, small computers everywhere. The Internet of Things, IoT, means objects that have computing and network capability built in. There are two broad kinds. General-purpose devices, like phones and tablets, run many applications and you already design for them. Specialized devices are built to do one job in the background. Wearables, smart locks, sensors on machines. For architecture, IoT adds a new class of client. It is small, numerous, often battery powered and sometimes hard to update. A deployment diagram has to show it, and the design has to say where its data goes. Does the device filter data itself, does a nearby gateway do it, or does everything go to the cloud? That echoes the fog computing idea from the data lecture.
TRANSITION: Dissolve.

### Scene 33  ·  29:30 to 30:30  ·  60 sec  ·  ~144 words
VISUAL: [whiteboard] On the Pulse whiteboard, a new lane of three hypothetical IoT devices appears under the clients: heart-rate strap, door reader, treadmill sensor. Each gets two tags: benefit and question.
MOTION: Devices drop in on "heart-rate strap", "door reader" and "treadmill sensor"; a padlock lands on the strap on "personal data".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "hypothetical, not in scope".
NARRATION: None of this is in the PBMS scope today, but let's test the idea on Pulse. A heart-rate strap in a cycling class could show effort on a screen. The privacy question comes first. A member's heart rate is personal data. Who may see it, how long is it kept, and does the member agree? A door reader could record check-in without the front desk touching anything. The benefit is speed. The question is the member who forgot the card, or a reader failing during a Saturday rush. A sensor on a treadmill could report running hours straight into the equipment record, which could replace the paper binder. The question is how it reaches a weak Wi-Fi. Each device brings the same three questions. How does it connect? Where is its data filtered? Who may see it? Ask them before the technology, not after.
TRANSITION: Dissolve.

### Scene 34  ·  30:30 to 31:23  ·  53 sec  ·  ~129 words
VISUAL: [slide] Two-column card: "Affordances: what it lets people do" and "Constraints: what it prevents or makes harder", with the door reader example in both columns.
MOTION: Columns build on "affordances" and "constraints"; the forgotten-card example appears on "forgot the card".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "Technology Affordances and Constraints Theory, T A C T".
NARRATION: A useful lens for any new technology is its affordances and constraints. An affordance is what the technology lets people do. A constraint is what it prevents or makes harder. The Technology Affordances and Constraints Theory, TACT, frames digital technologies this way. A door reader affords hands-free check-in. It constrains the member who forgot the card, and it constrains the associate who used to wave regulars through. Outcomes follow behavior, and behavior follows what the technology makes easy. So when you propose a device, ask what behavior it enables, what it limits, and who carries the limits. The people who carry the limits usually have the least say. That is why this question belongs in the design conversation, before the devices are bought, and not in an apology afterward.
TRANSITION: Dissolve.

### Scene 35  ·  31:23 to 32:10  ·  47 sec  ·  ~114 words
VISUAL: [side-by-side] Left: four studio server rooms with four power meters. Right: one shared cloud region with one meter. Under both, a small paper binder fading out.
MOTION: The four meters appear on "four small server rooms"; the single meter appears on "higher utilization"; the paper binder fades on "paperless".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "green information technology". Say "e-waste".
NARRATION: Green IT covers anything that reduces the environmental impact of IT, and anything IT does to reduce impact elsewhere. Topics include electronic waste, energy-efficient data centers, smart power grids and paperless operations. Architecture choices matter. Shared cloud infrastructure can run at higher utilization than four small server rooms that sit mostly idle. Devices with longer useful lives create less waste, so a specification should consider repair and update, not only price. And Pulse's paper equipment binder disappears when maintenance records move into PBMS. It is fair to claim a direction, not a number, unless you have measurements. Name what you would measure, and do not invent a percentage to make a slide look good.
TRANSITION: Dissolve.

### Scene 36  ·  32:10 to 33:00  ·  50 sec  ·  ~120 words
VISUAL: [flow-animation] A four-step staircase: define the software, list the hardware, set minimums, evaluate vendor proposals. A metric tag attaches to each step.
MOTION: Steps rise on "define", "list", "minimums" and "evaluate"; metric tags attach on "a metric at each step".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "minimum requirements".
NARRATION: Once the architecture is chosen, the analyst turns it into a specification, in four steps. First, decide the software each machine will run. Second, list the hardware needed to run that software. Third, write down the least each machine must have. Fourth, judge vendor proposals against those minimums. The organization needs a metric at each step. Otherwise, the evaluation turns into whoever gave the best demo. A specification is written once per type of machine. A standard front-desk tablet, a standard manager laptop, a standard application server, a standard database server. It states the operating system, special software, memory, storage, processor and network connection. Describe the machine once, buy it many times, and check the vendor's offer line by line.
TRANSITION: Dissolve.

### Scene 37  ·  33:00 to 33:58  ·  58 sec  ·  ~141 words
VISUAL: [chart] The specification table from the lecture page fills in: tablet, manager laptop, application server, database server, with rows for operating system, software, processor and memory, storage, network.
MOTION: Columns build on "tablet", "laptop", "application server" and "database server"; a highlight sweeps the processor row on "Intel Core i five".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "Intel Core i five". Say "illustrative assumptions".
NARRATION: Here is a specification for Pulse, with illustrative assumptions for an exercise. The front-desk tablet runs a current tablet operating system with four gigabytes of memory and sixty-four gigabytes of flash storage. The manager laptop has an Intel Core i five processor, sixteen gigabytes of memory and a five hundred twelve gigabyte solid state drive. The application server is a virtual machine with four virtual processors and sixteen gigabytes of memory. The database server has eight virtual processors, thirty-two gigabytes of memory and a five hundred gigabyte solid state drive with daily backup. Realistic values matter. Material you may see lists a processor called a Core i six, which does not exist, and memory sizes that no machine ships with. A bad number in a specification is a bad number in a purchase order. Check every value against what actually ships.
TRANSITION: Dissolve.

### Scene 38  ·  33:58 to 34:54  ·  56 sec  ·  ~136 words
VISUAL: [side-by-side] A list of seven selection criteria on the left, each with a small icon. On the right, a bar comparing two options: a cheap purchase with a large annual bill and a pricier purchase with a small one, over five years.
MOTION: Criteria build in on "functions", "performance", "legacy" and "vendor"; the two bars grow on "cost of ownership".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "cost of ownership".
NARRATION: Specifications tell you what is acceptable. Selection chooses among the acceptable. Seven factors do the work. Functions and features, whether it does what the requirements say. Performance, how fast, for example how many database writes per second. Legacy systems, how well it works with what Pulse already has, like the payment gateway and the data in FitBill. Hardware and operating system strategy, whether it fits where the organization is heading. Cost of ownership, which is everything beyond the purchase price, licenses, maintenance, training and staff time. Political preferences, because people are creatures of habit and the choice that changes least is easiest to adopt. And vendor performance, because a vendor's prospects may differ from the product it sells today. Weigh cost of ownership most carefully, because it is invisible at purchase and large in year three.
TRANSITION: Dissolve.

### Scene 39  ·  34:54 to 35:18  ·  24 sec  ·  ~58 words
VISUAL: [slide] Recap card: "IoT: many small clients; ask connection, filtering, access. TACT: affordances and constraints. Green IT: direction, not invented numbers. Specify in four steps; select on seven factors."
MOTION: Lines build on "IoT", "green IT" and "four steps".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
ROLE: recap
NARRATION: Recap. The Internet of Things adds small, specialized clients that raise questions of connection, data and privacy. Affordances and constraints show who gains and who loses. Green IT is judged by what you measure. Specify each machine type with realistic minimums in four steps, and select among options using seven factors, with cost of ownership weighed most carefully.
TRANSITION: Dissolve.

## SEGMENT 9 [content]: Nonfunctional requirements that drive the architecture
### Scene 40  ·  35:18 to 36:12  ·  54 sec  ·  ~130 words
VISUAL: [diagram-build] A funnel diagram: four groups of requirements enter the top, operational, performance, security, cultural and political, and a three-tier architecture with a cache comes out the bottom.
MOTION: The four groups drop in on "operational", "performance", "security" and "cultural"; the architecture appears on "decisions".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "nonfunctional requirements".
NARRATION: We said the architecture flows from nonfunctional requirements, and now we can say how. Each requirement is stated as a type, a definition and a measurable example, and each pushes on the design. Think of them as four funnels feeding one decision. Operational requirements describe the environment. Performance requirements say how fast and how available. Security requirements say who may do what. Cultural and political requirements capture the human setting. A good requirement can be tested. A bad one is a wish. The system should be fast gives a vendor nothing to be measured against. A check-in lookup returns within two seconds at the Saturday peak gives a tester a stopwatch. As we go through the groups, listen for what is measurable and what each one does to the architecture.
TRANSITION: Dissolve.

### Scene 41  ·  36:12 to 37:06  ·  54 sec  ·  ~131 words
VISUAL: [side-by-side] A four-row table builds on the left: technical environment, system integration, portability, maintainability. On the right, a Pulse example for each with an arrow pointing to an architecture consequence.
MOTION: Rows build on "technical environment", "integration", "portability" and "maintainability"; consequence arrows draw on "application tier".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "operational requirements".
NARRATION: Operational requirements come in four types. Technical environment, the special hardware, software or network the business imposes. Members book from their own phones and browsers, so the clients are devices Pulse does not control, and that pushes rules off the client. System integration, how the system works with others. PBMS must call the payment gateway, and migration must read FitBill records. Portability, the need to run in other environments later. A fifth studio, Northside, must not require a redesign, so the design must be central and studio-aware, not per-site. And maintainability, the changes the system must absorb. Booking rules and class types change each term, which argues for one place to change them. Notice that every operational example led to an architecture consequence. That is the purpose of writing them down.
TRANSITION: Dissolve.

### Scene 42  ·  37:06 to 38:11  ·  64 sec  ·  ~155 words
VISUAL: [chart] A table of speed, capacity and availability examples builds, then a timeline bar of a year with the downtime allowed at ninety-nine percent, ninety-nine point nine percent and ninety-nine point nine nine percent.
MOTION: Rows build on "speed", "capacity" and "availability"; the downtime slices appear on "eighty-seven point six hours" and "eight point seven six hours".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "ninety-nine percent", "ninety-nine point nine percent". Say "eighty-seven point six hours".
NARRATION: Performance requirements have three types. Speed, the time within which the system must respond. A check-in lookup returns in under two seconds for ninety-five percent of requests, which is a target we assume for the exercise. Capacity, the number of users and volume of data, total and at peak. About nine thousand members, and roughly two hundred fifty check-ins at one studio on a weekend day. And availability and reliability, how often the system must be usable. Be careful with percentages. Availability of ninety-nine percent allows one percent of the year down. One percent of eight thousand seven hundred sixty hours is eighty-seven point six hours, nearly three and a half days. Ninety-nine point nine percent allows about eight point seven six hours, and each extra nine usually costs more. For Pulse the better question is which function needs it. The seat count must be right. Check-in must keep working when the link is down.
TRANSITION: Dissolve.

### Scene 43  ·  38:11 to 39:09  ·  58 sec  ·  ~141 words
VISUAL: [side-by-side] Left: four security types listed: system value, access control, encryption and authentication, malware control. Right: a Pulse example for each, with a small padlock, a role badge and an HTTPS lock.
MOTION: The types build on "system value", "access control", "encryption" and "malware"; the role badges appear on "front desk sees".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "H T T P S" as Hypertext Transfer Protocol Secure.
NARRATION: Security requirements have four types too. System value, the estimated worth of the system and its data, which sets how much protection is justified. An outage on a Saturday morning costs lost bookings and complaints, and the managers should estimate it. Access control, who may see and change what. The front desk sees today's bookings at their studio, managers see reports, and only the system writes seat counts. Encryption and authentication, what is encrypted where and how users prove who they are. All traffic uses Hypertext Transfer Protocol Secure, HTTPS, staff sign in, and the app never stores card numbers because the payment gateway does. And malware control, how harmful files and messages are stopped. Each affects layout. Access control lives in the application tier, never in the client, because a client can be modified. The database sits behind that tier.
TRANSITION: Dissolve.

### Scene 44  ·  39:09 to 40:06  ·  57 sec  ·  ~137 words
VISUAL: [slide] Cultural and political card: customization, legal, multilingual, unstated norms. A photo placeholder of a front desk with a part-time associate and a sticky note saying "instructors worry about their regulars".
MOTION: Four labels build on "customization", "legal", "multilingual" and "unstated norms"; the sticky note appears on "instructors".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "cultural and political requirements".
NARRATION: The last group is the one analysts forget. Cultural and political requirements cover customization, what local users may change. Legal requirements, the laws and regulations that bind the system, such as privacy rules for personal and payment data. Multilingual needs, if members read other languages. And unstated norms, the habits an organization takes for granted, like date formats or how formal screens should sound. At Pulse, the politics is vivid. Instructors are loyal to the brand but skeptical of corporate software, and some built personal followings on the old booking app. Front-desk staff turn over often and need software that is fast to learn. A design that makes instructors feel watched or replaced is a risk to adoption. A browser dashboard for managers, with nothing to install, is a cultural decision as much as a technical one.
TRANSITION: Dissolve.

### Scene 45  ·  40:06 to 40:24  ·  18 sec  ·  ~44 words
VISUAL: [slide] Recap card: "Operational, performance, security, cultural and political. State each as type, definition, measurable example. Each pushes on the design."
MOTION: Lines build on "operational", "performance" and "measurable".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
ROLE: recap
NARRATION: Recap. Four groups of nonfunctional requirements drive the physical architecture. Operational, performance, security, and cultural and political. State each as a type, a definition and a measurable example, and trace each to an architecture consequence. A requirement you cannot test is still a wish.
TRANSITION: Dissolve.

## SEGMENT 10 [pause]: Pause and try: classify the requirement
### Scene 46  ·  40:24 to 42:44  ·  140 sec  ·  ~49 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] A card with four Pulse requirement statements to classify and one to rewrite, and a countdown ring.
MOTION: The statements appear one at a time on "four statements"; the ring fills across the pause on "one hundred twenty seconds".
AVATAR: Voice-only, then silent.
CAPTION NOTES: Read each statement slowly.
NARRATION: Pause the video and try this. Four statements about PBMS are on screen. Name the group each belongs to: operational, performance, security, or cultural and political. Then take a fifth statement, the system must be reliable, and rewrite it so a tester could check it. You have two minutes.
PAUSE: 120
QUESTION: Classify each Pulse statement as operational, performance, security, or cultural and political. (1) The system must work on member phones and in a web browser. (2) Check-in lookup must finish in under two seconds. (3) Only managers can edit a studio's class schedule. (4) Front-desk screens must be learnable by a new part-time associate in one short session. Then rewrite "The system must be reliable" so a tester can check it.
REVEAL: (1) Operational, technical environment. (2) Performance, speed. (3) Security, access control. (4) Cultural and political, because it reflects staff turnover and training time. A testable rewrite: "Booking and check-in are available at least 99.9 percent of each month, and check-in continues at a studio whose internet link is down."
TRANSITION: Dissolve.

## SEGMENT 11 [content]: Deployment diagrams
### Scene 47  ·  42:44 to 43:43  ·  59 sec  ·  ~142 words
VISUAL: [side-by-side] Left: the four statements with colored group tags landing as each is explained. Right: the vague sentence "The system must be reliable" crossed out and the rewritten testable version underneath.
MOTION: Tags land on "operational", "performance", "security" and "cultural"; the vague sentence is struck through on "gives a tester nothing".
AVATAR: Picture-in-picture bottom-right, approving.
CAPTION NOTES: Say "technical environment", "speed", "access control".
NARRATION: Here is how the pause comes apart. Statement one, working on member phones and in a browser, is operational, a technical environment requirement, because it says what devices the business imposes. Statement two is performance, specifically speed. Statement three is security, access control, because it limits who may change what. Statement four is the sneaky one. It is cultural and political, because it comes from staff turnover and limited training time, a fact about people, not machines. Now the rewrite. The system must be reliable gives a tester nothing. Try this. Booking and check-in are available at least ninety-nine point nine percent of each month, and check-in continues at a studio whose internet link is down. Now there is a number, a period and a behavior to test. Hold on to that standard. In the next lecture you will use it constantly.
TRANSITION: Dissolve.

### Scene 48  ·  43:43 to 44:39  ·  56 sec  ·  ~136 words
VISUAL: [slide] Title card "Deployment diagram" with a one-line definition. Under it, four use-cases listed with icons: check resources, plan networks, find dependencies, talk to buyers.
MOTION: The definition builds on "nodes, artifacts and paths"; the use-case icons appear on "memory", "networks" and "dependencies".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "Unified Modeling Language" on first use in this scene, then "UML".
NARRATION: Now we need a way to record all these decisions. The deployment diagram, from the Unified Modeling Language, UML, is the one diagram where hardware appears. It shows which hardware nodes exist, which software artifacts are installed on them, and how the nodes communicate. Teams use it for four things. To check that every piece of software has somewhere to run, with enough memory and processing power. To see which networks and devices are needed. To find dependencies, such as what stops if the database is down. And to talk to the people who will buy and operate the hardware, who do not read class diagrams. Draw it early and draw it rough. It is much cheaper to hear the question, why is the database not on the tablet, in week thirteen than in month seven.
TRANSITION: Dissolve.

### Scene 49  ·  44:39 to 45:41  ·  62 sec  ·  ~150 words
VISUAL: [diagram-build] The top half of the figure w13a-deployment-notation.svg builds: node, device, execution environment, artifact, one at a time, each with its caption.
MOTION: The node box draws on "three-dimensional box"; the stereotype labels appear on "device" and "execution environment"; the artifact rectangle appears on "physical file".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "executionEnvironment" as execution environment. Say "guillemets" is not needed; say "stereotype".
NARRATION: Here is the notation, starting with the boxes. A node is any computing resource that can host software. It is drawn as a three-dimensional box. A device is a node that is physical hardware, such as a phone, a tablet, a laptop or a server, and a stereotype in angle brackets shows the difference. An execution environment is a node that is itself software, hosting other software, such as an operating system or a web browser. An artifact is a physical piece of information. An executable, a library, a script, a configuration file or a database file. Artifacts are drawn as rectangles marked with the artifact stereotype, and they go inside the node they run on. Remember the difference. A node is where things run. An artifact is the thing that runs there. The Pulse tablet is a node, and the check-in console program installed on it is an artifact.
TRANSITION: Dissolve.

### Scene 50  ·  45:41 to 46:42  ·  61 sec  ·  ~148 words
VISUAL: [diagram-build] The bottom half of the same figure builds: component, interface lollipop and socket, communication path with protocol label, dashed deploy arrow.
MOTION: The component appears on "modular part"; the lollipop and socket draw on "provides" and "needs"; the solid line draws on "carries traffic"; the dashed arrow draws on "depends on".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "communication path", "dependency".
NARRATION: Next, how things relate. A component is a modular, replaceable part of the system. Artifacts realize components, so the component is the design idea and the artifact is the file that implements it. An interface is a contract. A small circle, a lollipop, shows an interface a component provides, and a half circle, a socket, shows one it needs. Then the two lines people confuse. A communication path is a solid line between nodes. It carries traffic, and you label it with the protocol, such as HTTPS or SQL over TLS. Where there are many, add a multiplicity at the end, one application server and many phones. A dependency is a dashed arrow. It says one element depends on another, like an artifact depending on the node it is deployed to. Some slides describe dashed lines as communication. They are not. Solid means traffic, dashed means depends on.
TRANSITION: Dissolve.

### Scene 51  ·  46:42 to 47:37  ·  55 sec  ·  ~132 words
VISUAL: [side-by-side] Left: a type-level node labeled "Front-desk tablet". Right: three instance-level nodes labeled "harbor-desk-1 : Front-desk tablet", "harbor-desk-2 : Front-desk tablet" and "uptown-desk-1 : Front-desk tablet", with underlines.
MOTION: The left node builds on "type level"; the three instances multiply on "instance level"; a note appears on "usually enough".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "type level" and "instance level".
NARRATION: A deployment diagram can be drawn at two levels. At the type level, a node is named for its kind, front-desk tablet, and you add a note saying how many there usually are. At the instance level, each machine is named, like harbor desk one, a front-desk tablet, with the name underlined. Architecture work almost always stays at the type level, because the question is what kinds of machine exist and how they connect, not which tablet is on which desk. Instance diagrams earn their place later, when a team plans an actual installation or a network engineer needs to know what lives in each studio's closet. A practical rule. If the diagram would have to change when you add the fifth studio, you drew it at the instance level too early.
TRANSITION: Dissolve.

### Scene 52  ·  47:37 to 48:36  ·  59 sec  ·  ~142 words
VISUAL: [flow-animation] A seven-step staircase builds: identify nodes and artifacts, understand relationships, gather requirements, draw nodes and artifacts, connect with paths, add detail, document decisions.
MOTION: Steps rise on "identify", "relationships", "requirements", "draw", "connect", "detail" and "document".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say each step name clearly.
NARRATION: There is a simple routine for drawing one. Step one, identify the nodes and the artifacts. List every device, every server and every piece of software. Step two, understand the relationships, who talks to whom, and why. Step three, gather the requirements, the hardware needs, the network conditions and any special rules. Step four, draw the nodes and place the artifacts inside them. Step five, connect the nodes with communication paths and label each with its protocol. Step six, add detail, such as specifications and counts. And step seven, document the assumptions and decisions the picture cannot show, like why this tier exists. The seventh step is the one people skip, and it is the one that makes the diagram useful in a year. A picture without its reasons can only be admired. A picture with them can be changed with confidence.
TRANSITION: Dissolve.

### Scene 53  ·  48:36 to 48:57  ·  22 sec  ·  ~52 words
VISUAL: [slide] Recap card: "Deployment diagram: nodes, artifacts, components, interfaces, paths. Solid line: traffic, label the protocol. Dashed arrow: depends on. Type level for architecture. Seven steps."
MOTION: Lines build on "nodes", "solid line" and "seven steps".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
ROLE: recap
NARRATION: Recap. A deployment diagram shows nodes, the artifacts on them and the paths between them. A solid line carries traffic and gets a protocol label. A dashed arrow means depends on. Draw it at the type level for architecture work, follow the seven steps, and write down the reasoning behind each choice.
TRANSITION: Dissolve.

## SEGMENT 12 [example]: Pulse Fitness worked example: a first deployment diagram for PBMS
### Scene 54  ·  48:57 to 49:52  ·  55 sec  ·  ~133 words
VISUAL: [whiteboard] The Pulse whiteboard clears its grid and shows the case facts as a column: four studios and a fifth coming, about nine thousand members, one hundred sixty classes a week, capacity twenty, weak Wi-Fi, eight months, three hundred ten thousand dollars with hosting counted separately.
MOTION: Facts drop in one at a time on "four studios", "weak Wi-Fi" and "eight months"; a box labeled "task" glows on "first deployment diagram".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "three hundred ten thousand dollars".
NARRATION: Time to use everything on one case. The task. Choose a physical architecture for PBMS, place the software, and draw the first deployment diagram. We use only facts from the case packet. Four studios now and a fifth, Northside, in about ten months. Roughly nine thousand active members. About one hundred sixty classes a week across the studios, average capacity twenty. Front-desk check-ins around one hundred eighty per studio on a weekday and two hundred fifty on a weekend. Wi-Fi that was not built for a business-critical system. Booking live before ClassSpot's small-business tier ends in eight months. And a one-time budget of three hundred ten thousand dollars, with hosting counted separately. Anything I add beyond those facts I will call an assumption, and you should do the same in your own work.
TRANSITION: Dissolve.

### Scene 55  ·  49:52 to 50:53  ·  61 sec  ·  ~147 words
VISUAL: [chart] The signals table builds as two columns: requirement with its type, and what it signals for the architecture. Eight rows.
MOTION: Rows build on "their own phones", "fifth studio", "Wi-Fi drops" and "seat counts"; the signal column highlights on "application tier" and "cache".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "technical environment", "portability", "maintainability".
NARRATION: Step one, read each requirement for what it signals. Members book on their own phones. That is a technical environment requirement, and it signals clients Pulse does not control, so keep rules off the client. Add a fifth studio without a redesign. Portability. That signals central, studio-aware services, not per-site servers. Rules change every term. Maintainability. That signals one place to change a rule, an application tier. Check-in must work when the Wi-Fi drops. Availability. That signals a small local cache on the front-desk tablet. Seat counts must never be given twice. Integrity. Booking decisions are made centrally, in one database transaction. Roles and payment data. Security. The database sits behind the application tier and card handling stays with the gateway. Instructors skeptical and front desk turnover. Cultural. Familiar, fast clients and a browser for managers. And the deadline and budget favor rented capacity over server rooms.
TRANSITION: Dissolve.

### Scene 56  ·  50:53 to 51:55  ·  62 sec  ·  ~149 words
VISUAL: [chart] Arithmetic builds on screen: one hundred sixty classes times twenty equals thirty-two hundred seats a week; six hundred taps in two minutes equals about five requests a second; a small gauge showing an application server at low load.
MOTION: The multiplication appears on "thirty-two hundred seats"; the division appears on "five requests a second"; the gauge needle stays low on "modest application server".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "illustrative assumption".
NARRATION: Before choosing, test the instinct that this is a big system. At most one hundred sixty classes of twenty seats is thirty-two hundred seats a week. Now an illustrative assumption. Suppose booking for the week opens on Sunday evening, and six hundred members tap Book in the first two minutes. That is six hundred over one hundred twenty seconds, about five requests a second. One modest application server handles that comfortably. Check-ins are similar. A thousand on a busy weekend day across four studios is nothing to a database. So raw load is not what drives this design. What drives it is availability when the Wi-Fi drops, control over a rule that must hold at the last seat, speed of change, and a team that has no one to run servers. Do the arithmetic before you argue about hardware, because sometimes the numbers say it is not the problem.
TRANSITION: Dissolve.

### Scene 57  ·  51:55 to 52:52  ·  57 sec  ·  ~138 words
VISUAL: [side-by-side] Four cards in a row, server-based, client-based, two-tier, three-tier. The first three get a red cross with a one-line reason; the fourth gets a green check.
MOTION: Crosses stamp on "weak Wi-Fi", "shared file" and "devices Pulse does not own"; the check lands on "three-tier".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "three-tier client-server".
NARRATION: Step two, choose the architecture by elimination. Server-based fails on scalability and on the weak Wi-Fi, because every tap would need a live link to one central machine. Client-based fails because a shared file cannot enforce a seat limit for concurrent users, and the rules would need installing on member phones. Two-tier fails because the rules would live on devices Pulse does not own, and every phone would need a path to the database. That leaves three-tier client-server, hosted in the cloud. Clients present, an application server holds the booking rules, and a database server stores the data. And it can become n-tier later, by splitting web handling from business rules, if traffic or team size ever justify it. This matches the model answer for Assignment five, but notice that the reasoning, not the label, earns the marks.
TRANSITION: Dissolve.

### Scene 58  ·  52:52 to 53:51  ·  59 sec  ·  ~142 words
VISUAL: [diagram-build] The figure w13a-pulse-deployment.svg builds left to right: the three client devices, then the cloud hosting node with application server and database server, then the two external nodes.
MOTION: Devices appear on "member phone", "front-desk tablet" and "manager laptop"; the cloud node draws on "cloud hosting provider"; the external nodes appear on "payment gateway".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say each artifact name: member-app, frontdesk-console, local-cache, pbms-web, pbms-services, pbms-gateways, pulse-db.
NARRATION: Step three, place the software and draw. On the left are the clients. The member phone holds the member app. The front-desk tablet holds the front-desk console and a small local cache. The manager laptop needs only a web browser. In the middle, inside a node for the cloud hosting provider, sits the application server, holding pbms web, pbms services and pbms gateways. Those are the physical-architecture classes from week eight, such as the notification gateway and the payment gateway client, now given a place to live. Below it sits the database server holding the Pulse database. On the right are two external nodes, the payment gateway and a message provider, which Pulse does not control. Pulse integrates with the gateway and does not rebuild it, exactly as the case packet says. Every box here came from a requirement we just read.
TRANSITION: Dissolve.

### Scene 59  ·  53:51 to 54:46  ·  55 sec  ·  ~134 words
VISUAL: [diagram-build] The communication paths on the figure highlight in turn with their labels: three HTTPS lines from clients, one SQL over TLS line to the database, two HTTPS lines to the external nodes. A lock icon sits on the database path.
MOTION: The client lines highlight on "HTTPS"; the database line highlights on "private link"; the external lines highlight on "API calls".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "S Q L over T L S". Say "A P I" as application programming interface.
NARRATION: Now read the lines, because the labels carry decisions. Every client reaches the application server over HTTPS, the encrypted web protocol. There is no line from any client to the database, which is the point of three-tier. The only path into the database comes from the application server, labeled SQL over TLS. TLS is Transport Layer Security, the encryption that protects the connection, and the link is private inside the hosting environment. Two more HTTPS lines leave the application server for the payment gateway and the message provider. Those are calls to their application programming interfaces, or APIs. Notice what a solid line promises. Traffic crosses it, so it has a protocol, a security setting and something that can fail. Count the lines and you have counted the network dependencies the team must monitor.
TRANSITION: Dissolve.

### Scene 60  ·  54:46 to 55:42  ·  56 sec  ·  ~136 words
VISUAL: [flow-animation] The diagram with the Harbor studio link cut: the tablet and laptop paths dash and turn red. The tablet shows a growing queue of check-ins from the cache; the member phone path stays solid through a mobile signal.
MOTION: The Harbor paths turn red on "the Harbor link drops"; the queue counter climbs on "queued check-ins"; the phone path stays solid on "mobile data".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "Harbor". Say "cache".
NARRATION: Step four, test the design with failures. The Harbor link drops. The tablet keeps checking members in from its cache, which holds today's bookings for that studio, and queues each check-in to send later. New bookings and cancellations from the desk wait, because seat counts must be decided centrally. Members on mobile data still reach the application server from their phones. The manager's dashboard is unavailable, which is acceptable, because a report is not needed to run a class. Now fail the application server. Every client loses booking, so this is the node worth running as more than one copy, which a cloud platform makes cheap. Fail the payment gateway. Sign-ups and renewals queue, and existing bookings are unaffected. Each answer is a sentence the owner can understand. That is what a deployment diagram is for.
TRANSITION: Dissolve.

### Scene 61  ·  55:42 to 56:34  ·  51 sec  ·  ~124 words
VISUAL: [screen-recording] Screen recording of the tier-explorer widget, Pulse deployment tab: select the Front-desk tablet node and read the reasons, then tick Studio internet link is down, then select the Application server and the Member phone.
MOTION: The tablet node is selected on "front-desk tablet"; the checkbox ticks on "link is down"; the paths turn red on "studio devices".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Name the widget "tier explorer" and the tab "Pulse deployment".
NARRATION: You can run the same test yourself in the tier explorer, on the Pulse deployment tab. Click a node, such as the front-desk tablet, and the page tells you what artifacts it holds, which tier it belongs to, which requirement put it there, and what happens if it fails. Then tick the box that says the studio internet link is down. The paths from the studio devices turn red and the explanation changes. The tablet keeps going from its cache, the laptop loses its dashboard, and the member phone keeps working on mobile data. Select the application server with the link down and you see that it is unaffected, but unreachable from the studio. Assignment five asks you to reason in exactly this way.
TRANSITION: Dissolve.

### Scene 62  ·  56:34 to 57:31  ·  58 sec  ·  ~139 words
VISUAL: [whiteboard] The whiteboard fills a final panel titled "Open items": hardware budget arithmetic at the top, then three questions for the studio managers.
MOTION: The budget line builds on "eighteen thousand dollars"; the three questions appear on "how long a queued check-in may wait", "cancel online" and "Northside".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "illustrative assumption". Say "eighteen thousand dollars".
NARRATION: Step five, write the specification and the open items. The specification table sizes each node. One sanity check on the hardware line. The case packet gives eighteen thousand dollars for front-desk hardware across the four studios. If, as an illustrative assumption, one complete station costs about a thousand dollars with tablet, stand and reader, that buys eighteen stations, four per studio and two spares. That is plausible, and it tells you not to design for more devices than the budget can buy. Then the open items, written for the managers. How long may a queued check-in wait before staff are alerted? If a member cancels online while the desk is offline and has already checked her in, which action wins? And what changes for Northside? The next lecture takes this diagram further and traces each requirement to a decision.
TRANSITION: Dissolve.

## SEGMENT 13 [mistakes]: Common mistakes
### Scene 63  ·  57:31 to 58:26  ·  55 sec  ·  ~133 words
VISUAL: [side-by-side] Two cards. Left: "Two-tier is client-based" with a red cross and "More tiers is better" with a red cross. Right: the corrections.
MOTION: The red crosses stamp on "client-based" and "more tiers"; the corrections slide in on "file server" and "named reason".
AVATAR: Picture-in-picture bottom-right, direct.
CAPTION NOTES: Say "two-tier", "client-server".
NARRATION: Let's close with the mistakes that cost marks and cost projects. First, calling two-tier client-server client-based. The test is what the server does. If it only stores files, it is client-based. Once a database server answers queries, it is client-server, even with just two machines. Second, believing more tiers are always better. Each tier adds a machine, a hop and a failure mode. A small system with a four-tier design is not sophisticated, it is expensive, and it gives the team more to keep running with less to show for it. Add a tier because you can name what it buys you, like independent scaling or independent release. If you cannot name it, leave it out. A strong architecture answer says why the tiers are there, and equally why the others are not.
TRANSITION: Dissolve.

### Scene 64  ·  58:26 to 59:17  ·  51 sec  ·  ~123 words
VISUAL: [side-by-side] Left: a cloud icon with the words "solves security" struck out. Right: the shared responsibility stack, with a line marking "provider" below and "you" above.
MOTION: The strike-through draws on "solves security"; the dividing line draws on "shared responsibility".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "shared responsibility".
NARRATION: Third, treating the cloud as a place that solves security and availability. The service model decides who manages each layer, and in every model your data, your accounts and your access rules stay yours. An audit will ask who can read the member table, and answering the provider does it is not an answer. Fourth, getting deployment diagram notation wrong. Drawing classes where nodes belong, using a dashed line for a communication path, or leaving protocols off the paths. Nodes host artifacts. A solid line carries traffic and needs a label. A dashed arrow means depends on. A diagram whose lines have no labels says that the team has not decided how the machines talk, and that is the part that fails first.
TRANSITION: Dissolve.

### Scene 65  ·  59:17 to 60:11  ·  54 sec  ·  ~131 words
VISUAL: [side-by-side] Left: a spec sheet reading "a fast server" and "Intel Core i six" with red crosses. Right: a spec sheet with measurable values and a real processor, with green checks.
MOTION: The red crosses stamp on "a fast server" and "does not exist"; the green sheet builds on "measurable".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "Intel Core i five" and "Intel Core i seven".
NARRATION: Fifth, writing vague or impossible specifications, and picking hardware before the nonfunctional requirements are written. A fast server gives a vendor nothing to be measured against. A processor that does not exist, or memory that no machine ships with, gives a purchasing department a problem. State measurable values, use real products such as an Intel Core i five or i seven when you name processors, and check the numbers against what is actually sold. And write the requirements first. If you choose the hardware first, you will find the requirements that fit it. One habit ties all five mistakes together. For every box and every line in your design, be ready to say which requirement put it there. If you cannot, the box is decoration, and decoration costs money to run.
TRANSITION: Dissolve.

## SEGMENT 14 [summary]: Summary and what comes next
### Scene 66  ·  60:11 to 61:04  ·  53 sec  ·  ~127 words
VISUAL: [slide] A summary card with six lines: four functions on three kinds of hardware, server-based and client-based, client-server tiers, cloud and IoT and green IT, specification and nonfunctional requirements, deployment diagrams.
MOTION: Lines build one at a time on "four functions", "client-server", "cloud", "requirements" and "deployment diagram".
AVATAR: Full-screen presenter, steady and encouraging.
CAPTION NOTES: Say "I o T" as Internet of Things.
NARRATION: Let's pull it together. The physical architecture layer assigns the four software functions, presentation, application logic, data access and storage, to clients, servers and the network, driven by operational, performance, security, and cultural and political requirements. Server-based puts everything on one server. Client-based puts the logic on the clients and a file server only stores files. Client-server splits the work among machines that understand the data, as two-tier, three-tier or n-tier, and three-tier or n-tier is the mainstream choice, often in the cloud. Cloud computing rents infrastructure, platform or software and shares responsibility. The Internet of Things adds many small clients, and green IT asks what a design costs the environment. Specifications give realistic, measurable minimums, and selection weighs seven factors. A deployment diagram records the result.
TRANSITION: Dissolve.

### Scene 67  ·  61:04 to 61:51  ·  47 sec  ·  ~114 words
VISUAL: [slide] Preview card for lecture thirteen B, "Deployment diagram workshop and nonfunctional requirements to architecture decisions", with a half-drawn Pulse diagram and a requirement-to-decision arrow. A badge reads "Assignment five".
MOTION: The half-drawn diagram builds on "deployment diagram workshop"; the arrow draws on "requirement to decision"; the badge appears on "Assignment five".
AVATAR: Picture-in-picture bottom-right, encouraging.
CAPTION NOTES: Say "lecture thirteen B". Say "Northside".
NARRATION: Next time is lecture thirteen B, a workshop. You will draw a complete deployment diagram for PBMS, including Northside, and practice the other half of today's skill, mapping each nonfunctional requirement to a specific architecture decision and writing the justification an owner would accept. Bring your sketch and your eight requirements from today's activity, because you will improve them rather than start again. Assignment five, Architecture and Data Design, includes the physical architecture recommendation in part B. Read part B two now, note the case constraints it asks you to cite, and compare them with the signals table from the worked example. Its due date is on the week overview. See you next time.
TRANSITION: Dissolve.

## ON-SCREEN TEXT INVENTORY
- Title card: "Physical architecture layer: server-based, client-based and client-server, cloud and IoT", Week 13 Lecture A
- The four software functions with Pulse examples: presentation, application logic, data access, data storage; the three hardware kinds: client computers, servers, network
- The five-column placement grid: server-based, client-based, two-tier, three-tier, n-tier, with the bottom row of what crosses the network
- Warning card: "Two-tier is client-server, not client-based" and "More tiers only for a named reason"
- The six-characteristic comparison table with the typical ratings, and the three weighted presets in the tier explorer
- Cloud responsibility grid: on premises, IaaS, PaaS, SaaS, and the line "Your data and who may see it stay yours"
- The four-step specification staircase, the illustrative specification table, and the seven selection factors
- Availability arithmetic: ninety-nine percent equals eighty-seven point six hours a year; ninety-nine point nine percent equals about eight point seven six hours
- Nonfunctional requirement types: operational, performance, security, cultural and political, each with a measurable Pulse example
- Deployment notation board: node, device, execution environment, artifact, component, interface, communication path, dependency
- Pulse deployment diagram with protocol labels HTTPS and SQL over TLS, and the Harbor link-down test
- Pause cards: place the functions, and classify the requirement

## ASSETS NEEDED
- Export the four diagrams from the site: w13a-function-placement.svg, w13a-cloud-responsibility.svg, w13a-deployment-notation.svg and w13a-pulse-deployment.svg
- Screen-record the tier-explorer widget: Layers tab with client-based and three-tier requests stepped through, Compare tab with the PBMS and equipment-list presets and a slider drag, and the Pulse deployment tab with the Harbor link cut
- Build the running Pulse Fitness whiteboard: the function-by-machine grid, the hosting options with case constraints, the hypothetical IoT lane, the case facts column and the open items panel
- Animated flows: a keystroke and finished screen, a whole file moving between client and file server, two clients overwriting each other, a booking request through three tiers, the Harbor link failure
- B-roll or illustrations: a steering group meeting, a studio back room with a small server, a front-desk tablet and card reader, a Wi-Fi icon, a cloud data center, a heart-rate strap and door reader

## CHAPTER LIST
- 00:00 Cold open: Where will it actually live?
- 01:00 What you will be able to do
- 02:02 The layer, the four functions and the three kinds of hardware
- 07:17 Server-based and client-based architectures
- 13:24 Client-server: two-tier, three-tier and n-tier
- 21:29 Pause and try: place the functions
- 23:32 Cloud computing
- 28:39 IoT, green IT, and specifying and selecting hardware
- 35:18 Nonfunctional requirements that drive the architecture
- 40:24 Pause and try: classify the requirement
- 42:44 Deployment diagrams
- 48:57 Pulse Fitness worked example: a first deployment diagram for PBMS
- 57:31 Common mistakes
- 60:11 Summary and what comes next

