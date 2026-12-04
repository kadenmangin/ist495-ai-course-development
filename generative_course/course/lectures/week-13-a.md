---
week: 13
lecture: a
title: Physical architecture layer: server-based, client-based and client-server, cloud and IoT
status: deck-based
minutes: 60
objectives: CO-8, CO-9
---

## Overview
The physical architecture layer answers a plain question: which parts of the software run on which machines, and how do those machines talk to each other? Every application does four jobs, storing data, reaching the data, applying business rules and talking to the user, and the layer assigns those jobs to client computers, servers and the network between them. This lecture compares the three families of architecture, server-based, client-based and client-server, and then splits client-server into two-tier, three-tier and n-tier designs. It adds the modern options of cloud computing and the Internet of Things (IoT), touches on green IT, and shows how to specify and select hardware and software. The choice does not come from taste. It flows from the nonfunctional requirements: operational, performance, security, and cultural and political. We finish with the deployment diagram, the Unified Modeling Language (UML) picture that records the result, and draw one for the Pulse Booking and Membership System (PBMS). Lecture 13B turns the same ideas into a workshop.

## Why it matters
A systems analyst is the person who stands between what the business needs and what the technical team builds, and few decisions are as expensive to reverse as where the software runs. Put the booking rules on every front-desk computer and each rule change becomes a visit to four studios. Put everything in one server room and a power cut stops all four. Pick a cloud service without asking who is responsible for security, and an audit finds the gap for you. The architecture also sets the budget lines the case packet cares about: one-time hardware for the studios versus ongoing hosting, and how much work a fifth studio will cost. You will use this directly in Assignment 5, which asks you to recommend a physical architecture and defend it against specific case constraints, and in Lecture 13B, where you draw and defend a full deployment diagram.

## Learning objectives

- Name the four software functions and three hardware components, and place each function on a machine in server-based, client-based, two-tier, three-tier and n-tier designs. (CO-8)
- Compare the architectures on cost, development effort, interface capability, control and security, and scalability, and choose one for a described system with reasons. (CO-8)
- Explain cloud computing (service models and deployment models), the Internet of Things and green IT, and state one benefit and one risk of each for Pulse Fitness. (CO-8)
- Write measurable operational, performance, security, and cultural and political requirements and say how each affects the architecture. (CO-8)
- Read and draw a UML deployment diagram using nodes, devices, artifacts, components, interfaces and communication paths. (CO-8, CO-9)

## Key terms

- **Physical architecture layer**: The design layer that assigns the software to hardware and networks, derived mainly from the nonfunctional requirements.
- **Presentation logic**: The software that shows information to the user and accepts the user's input; the user interface part of an application.
- **Application logic**: The business rules and processing, taken from the functional and behavioral models.
- **Data access logic and data storage**: Access logic turns requests into reads and writes, usually with Structured Query Language (SQL) statements; storage keeps the data durably, as files or in a database, with backup.
- **Server-based architecture**: An architecture in which the server performs all four functions and the client is only a display and keyboard.
- **Client-based architecture**: An architecture in which the client computers run the presentation, application and data access logic and a file server only stores the files.
- **Client-server architecture**: An architecture that divides the work between clients and one or more servers; it comes as two-tier, three-tier and n-tier.
- **Thin client and thick client**: A thin client does presentation only. A thick (or fat) client also runs application logic.
- **Middleware**: Software that sits between client and server software and hides differences in operating systems, protocols and products.
- **Cloud computing**: Renting computing resources over a network on demand, with the provider running the shared hardware; offered as infrastructure, platform or software services.
- **Internet of Things (IoT)**: Everyday objects with computing and network capability built in, such as phones, wearables, sensors and door readers.
- **Deployment diagram**: A UML diagram showing the nodes (hardware or execution environments), the artifacts deployed on them and the communication paths between them.

## The physical architecture layer: what it decides and where it comes from

### One question, three outputs

The physical architecture layer decides what parts of the application software are assigned to what hardware. Its outputs are an **architecture design** (the pattern, such as three-tier), a **hardware and software specification** (what each machine must have), and a **deployment diagram** that records both. It sits beside the other design layers you have met. The problem domain layer says what the system is, the data management layer says how data persists, the human-computer interaction layer says how people use it, and the physical architecture layer says where all of it runs.

### It flows from nonfunctional requirements

The functional requirements say what the system does. The layer we design today is driven mostly by the other kind, the nonfunctional requirements. Four groups matter here: **operational** (where and with what the system must run), **performance** (how fast, how many, how often available), **security** (who may do what, and how well protected) and **cultural and political** (local customs, laws and power inside the organization). A design that ignores them can have a perfect class diagram and still fail on a Saturday morning. We return to each group later in this lecture, after we know what choices exist.

## The four software functions and three hardware components

### Four things every application does

Every application, from a spreadsheet to PBMS, performs four functions.

| Function | What it does | Pulse Fitness example |
|---|---|---|
| Presentation logic | Shows information and reads the user's input | The Book button and class list on the member app; the check-in console |
| Application logic | Applies business rules from the analysis models | A booking becomes Confirmed if seats remain, Waitlisted if the class is full |
| Data access logic | Reaches stored data on request, usually with SQL | Counting the Confirmed and CheckedIn bookings for a session; inserting a new booking |
| Data storage | Keeps data durably, with backups | Members, class sessions and bookings that all four studios share |

Notice that the table lists them in the order data flows from the user inward. This is also how the tiers in a layered architecture stack.

### Three kinds of hardware

Hardware comes in three kinds. **Client computers** are the input and output devices people touch: desktops, laptops, tablets, phones. **Servers** are larger or shared computers that store software and data and serve requests from many clients. The **network** connects them, and it varies enormously in speed and reliability, from a wired gigabit link in a server room to a studio's Wi-Fi to a member's mobile data. The case packet says that Wi-Fi exists at every studio but was not built for a business-critical system. That single sentence will decide several things later.

The architecture is simply an answer to the question: which function runs on which kind of hardware? The rest of the lecture is the family of answers.

{{svg: w13a-function-placement.svg | A grid with five columns for server-based, client-based, two-tier, three-tier and n-tier architectures and four rows for presentation, application, data access and storage, showing which machine runs each function, with a final row naming what crosses the network | Where the four functions run in each architecture. Blue cells run on the user's own device. The bottom row shows the network cost of each design.}}

## Server-based and client-based architectures

### Server-based: one machine does everything

In the earliest architecture the server performs all four functions. The client is a **terminal**, a display and keyboard with no logic, and it only sends keystrokes and receives finished screens. The server could be a mainframe or any central computer, and a modern web browser can play the terminal's role when a site does everything on the server.

The strengths are real. It is simple, there is one place to secure and one place to change a rule, and it works well when demand is modest. The weaknesses show up with growth. Every user makes the server do all the work, so response time falls as demand rises, and the only way to scale is to buy a bigger server. The server is also a single point of failure. Pulse's current situation resembles this in one respect: if the central system is down, nothing works anywhere.

### Client-based: the client does the thinking

When desktop computers became cheap, the pattern flipped. In a **client-based** architecture the client computers run presentation, application and data access logic. The server has only one job, storing files, which is why it is called a file server.

Here is the catch. The file server does not understand the data. It cannot run a query. So when the client needs to know how many seats are left in session 812, it asks for the entire bookings file, receives all of it across the network, counts for itself, and, if it adds a booking, sends the changed file back. Traffic grows with the size of the file, not with the size of the question. Add users and the network saturates. Two clients that change the file at the same time can overwrite each other unless the file is locked, and a lock stops everyone else.

A rule change also means installing new software on every client. A shared spreadsheet on a network drive is the everyday example. It is a perfectly good answer for the equipment coordinator at one studio, one user and a few hundred rows. It is the wrong answer for 9,000 members across four studios.

### A note on a common mislabel

Some course material labels the two-tier arrangement, in which the client keeps presentation and application logic while a database server handles data, as "client-based" and calls it the most common architecture today. That is incorrect on both counts. Two-tier is a form of client-server, as the next section shows, and the mainstream pattern today is three-tier or n-tier client-server, increasingly hosted in the cloud. If a diagram has a database server answering queries, it is client-server, not client-based.

## Client-server: two-tier, three-tier and n-tier

### The idea

Client-server splits the work between client machines and one or more servers so that each does what it is best at. The key difference from client-based is that the server now understands the data: it receives a question and returns an answer, not a whole file. How many kinds of server there are determines the tier count.

### Two-tier

In a **two-tier** design the client runs the presentation logic and the application logic, and a database server runs the data access logic and the storage. This is the classic desktop program talking to a database. Traffic is small, because queries go out and results come back. But the rules live on every client, so a rule change must still be installed everywhere, and every client needs direct network access to the database, which is awkward to secure. It suits an internal program on a modest number of managed computers. It is awkward for thousands of member phones that Pulse neither owns nor controls.

A client that holds the application logic is a **thick client**. A client that only presents is a **thin client**. Two-tier clients are thick.

### Three-tier

In a **three-tier** design the client runs only the presentation logic, an **application server** runs the application logic, and a separate **database server** runs the data access logic and storage. The client sends one short request, such as "book session 812", the application server applies the rules and asks the database what it needs, and the answer comes back as a short reply.

This pattern earns its popularity. A rule change is installed on the application server only. Clients can be anything that can display a screen and make a request: a phone, a tablet, a browser. The database can sit behind the application server on a private link so that clients never reach it. Each tier can be scaled and secured independently. The costs are more machines to run, more development work to build the layers and connect them, and more places for something to go wrong.

### N-tier

An **n-tier** design uses more than three sets of computers by spreading the application logic across two or more kinds of server. The common case is a web server that handles sessions, requests and the shape of the reply, and a separate application server that holds the business rules, with a database server behind them. Web-facing and business-rule changes can be released and scaled separately. The price is still more servers to monitor and keep consistent, and more hops for every request.

More tiers are not automatically better. Each tier adds a network hop, a machine and a failure mode. Add a tier when it gives you something specific, such as independent scaling or independent release, and not before.

### Middleware

Software in different places is rarely written by the same people with the same products. **Middleware** sits between the client and server software, translates between them and hides differences in operating systems, protocols and database products. A database connectivity driver is a small example. Middleware is one reason client-server designs can mix operating systems and vendors, but it adds one more layer to configure and test.

### Comparing and selecting

Textbook comparisons rate the three families on six characteristics, and the ratings are typical tendencies, not laws.

| What you are rating | Server-based | Client-based | Client-server |
|---|---|---|---|
| Room to scale | Low | Medium | High |
| Hardware and network spend | Very high | Medium | Low |
| Development cost | Medium | Low | High |
| How easy the build is | Low | High | Medium |
| Richness of the screens | Low | High | High |
| Central control and security | High | Low | Medium |

Read the table as trade-offs. Client-server wins on infrastructure cost and scalability because commodity servers can be added, but it costs the most to develop because several pieces must be built and joined. Client-based is cheapest and easiest to build, and weak on control and growth. Server-based gives the most control and the least interface richness. The right choice depends on which row your requirements care about most, and the next widget lets you set those weights yourself.

{{widget: tier-explorer | Three tabs: pick an architecture and step a Pulse Fitness booking request through its machines, weight six characteristics to see which architecture fits, and explore the Pulse deployment diagram by selecting nodes and cutting a studio's internet link}}

## Cloud computing

### What the cloud changes

Cloud computing treats computing as a utility, much like electricity: you rent resources over a network, pay for what you use and let the provider run the hardware. In architecture terms it is the latest version of client-server in which the servers live in the provider's data centers and the clients are anywhere. It builds on virtualization, which lets one physical machine behave as many, and on service-oriented design. The National Institute of Standards and Technology (NIST) describes the essential characteristics as on-demand self-service, broad network access, resource pooling, rapid elasticity and measured service. Elasticity is the one analysts feel most. Capacity can grow for a busy Sunday evening and shrink on Tuesday.

### Three service models

The service models differ in how much of the stack the provider runs.

- **Infrastructure as a service (IaaS)** rents virtual machines, storage and networks. You install and manage the operating system, runtime and application.
- **Platform as a service (PaaS)** adds the operating system and runtime. You deploy your application and data.
- **Software as a service (SaaS)** delivers a complete application. You configure it and manage your own content and users.

The usual shorthand is that IaaS gives you the hardware, not "all IT services", which would describe an outsourcer. The further right you move, the less work you do and the less control you have.

{{svg: w13a-cloud-responsibility.svg | A grid with four columns for on premises, IaaS, PaaS and SaaS and six rows from application down to storage and network, shaded to show who manages each layer | Who manages each layer. Control shrinks and workload shrinks as you move from on premises to SaaS. Your data and who may see it stay your responsibility in every column.}}

### Deployment models

A **public cloud** is run by a provider for many customers. A **private cloud** is dedicated to one organization, on its own premises or hosted. A **hybrid cloud** combines the two, for example keeping sensitive records private while using public capacity for peaks. NIST also lists a community cloud shared by organizations with common concerns.

### Benefits and challenges

For a business like Pulse the benefits are concrete. There are no server rooms at four studios and no one on staff to run them. Capacity is rented as needed, a new studio is a configuration change, and hosting appears as an operating cost, which the case packet keeps separate from the one-time budget ceiling. Cloud also makes outsourcing much easier, because a vendor can run the platform you design.

The challenges are real too. Performance depends on a provider and on the studio's internet link. A vendor can become hard to leave, which is called lock-in. Security becomes a **shared responsibility**: the provider secures its data centers and platform, and you remain responsible for your accounts, configuration, data and who is allowed to see it. Members' payment and personal data do not become someone else's problem because they sit in someone else's building.

## The Internet of Things and green IT

### Things with computers inside

The Internet of Things means objects with computing and network capability built in. There are two broad kinds. The first is **general-purpose devices** such as phones and tablets, which run many applications. The second is **specialized devices**, sometimes called enchanted objects: wearables, smart locks, sensors, thermostats, equipment monitors. Specialized devices recede into the background and do one thing well.

For architecture, IoT adds a class of client that is small, numerous, often battery powered and sometimes hard to update. A deployment diagram must show them, and the design must say where their data goes. Pulse examples are easy to imagine, though none is in scope today: heart-rate straps in cycling classes, a door reader that records check-in, or sensors on treadmills that report running hours to the equipment record. Each raises the same questions. How does the device reach the network? Where is data filtered, at the device, at a nearby gateway or in the cloud? Who may see it? A member's heart rate is personal data, and the privacy question comes before the technology.

### Affordances and constraints

A useful way to think about any new technology is through its **affordances**, what it lets people do, and its **constraints**, what it prevents or makes harder. The Technology Affordances and Constraints Theory (TACT) frames digital technologies this way. A smart door reader affords hands-free check-in and constrains the member who forgot the card. Managers implementing a technology should ask what behavior it will enable, what it will limit, and who bears the limits.

### Green IT

**Green IT** covers anything that reduces the environmental impact of IT and anything IT does to reduce impact elsewhere. Topics include electronic waste, energy-efficient data centers, smart power grids, paperless operations and IT for sustainability. Architecture choices matter. Shared cloud infrastructure can run at higher utilization than four small server rooms, devices with longer useful lives create less waste, and Pulse's paper equipment binder disappears when maintenance records move into PBMS. It is fair to claim a direction, not a number, unless you have measurements. Say that a choice should reduce energy and waste, and name what you would measure.

## Hardware and software specification and selection

### Four steps

Once the architecture is chosen, the analyst turns it into a specification.

1. **Decide the software** each machine will run.
2. **List the hardware** needed to run that software.
3. **Describe the minimum requirements** for each piece of hardware.
4. **Evaluate vendor proposals** against those minimums.

The organization needs a metric at each step, otherwise the evaluation becomes opinion. The specification for each machine type states the operating system, special software, memory, storage, processor and network connection, using realistic values. A "standard front-desk tablet" or a "standard database server" is described once and bought many times.

| Item | Front-desk tablet | Manager laptop | Application server | Database server |
|---|---|---|---|---|
| Operating system | Current tablet OS | Current desktop OS | Linux | Linux |
| Special software | frontdesk-console, local cache | Web browser | Web and service runtime | Relational database system |
| Processor and memory | 4 GB memory | Intel Core i5, 16 GB memory | 4 virtual CPUs, 16 GB memory | 8 virtual CPUs, 32 GB memory |
| Storage | 64 GB flash | 512 GB solid state drive | 100 GB solid state drive | 500 GB solid state drive, daily backup |
| Network | Wi-Fi | Wi-Fi or Ethernet | Private cloud network | Private link to application server |

These figures are illustrative assumptions for an exercise, sized to be realistic, and a real specification starts from measured load. Processors such as the Intel Core i5 and i7 are common client and server choices; there is no "Core i6", and a database server for a few thousand members does not need hundreds of gigabytes of memory. Check any value you write against what actually ships.

### Selection criteria

Several factors separate one acceptable option from another.

- **Functions and features:** does it do what the requirements say, such as screen size or software features?
- **Performance:** how fast does it work, for example database writes per second?
- **Legacy systems:** how well does it work with existing databases and tools? The Pulse payment gateway and FitBill data are examples.
- **Hardware and operating system strategy:** does it fit the organization's direction, such as standardizing on one vendor?
- **Cost of ownership:** what does it cost beyond purchase: licenses, maintenance, training, staff time?
- **Political preferences:** people are creatures of habit, so a choice that changes less is easier to adopt.
- **Vendor performance:** a vendor's reputation and prospects may differ from the product it sells today.

Cost of ownership deserves the most attention because it is the least visible. The case packet separates the one-time project budget from ongoing hosting and subscription costs. A cheap purchase with a heavy license and a staff training bill can cost more over five years than a pricier one that is simple to run.

## Nonfunctional requirements that drive the architecture

Nonfunctional requirements are stated as a type, a definition and a measurable example. This is where the architecture gets its facts.

### Operational requirements

Operational requirements describe the environment the system must work in.

| Type | Meaning | Pulse example |
|---|---|---|
| Technical environment | Special hardware, software or network needed because of the business | Members book from their own phones and browsers; front desk uses tablets |
| System integration | How the system works with other systems | Call the payment gateway; import FitBill records during migration |
| Portability | Need to run in other environments later | Add a fifth studio without redesign |
| Maintainability | Expected changes the system must absorb | Booking rules and class types change every term |

### Performance requirements

| Type | Meaning | Pulse example |
|---|---|---|
| Speed | Time within which the system must respond | A check-in lookup returns in under two seconds for 95 percent of requests (assumed target) |
| Capacity | Number of users and volume of data, total and at peak | About 9,000 members; roughly 250 check-ins per studio on a weekend day |
| Availability and reliability | How often the system must be usable and how many failures are tolerable | Check-in works during studio Wi-Fi outages |

Availability targets are easy to misread. An availability of 99 percent allows 1 percent of the year down: 1 percent of 8,760 hours is 87.6 hours, about 3.65 days. Raise it to 99.9 percent and the allowance is about 8.76 hours. Each extra nine usually costs more. For Pulse, the more interesting question is which functions need it. The seat count must be right, but check-in must keep working even if the link is down.

### Security requirements

| Type | Meaning | Pulse example |
|---|---|---|
| System value | What the system and its data are worth to the business | An outage at peak time costs lost bookings and complaints (estimate with managers) |
| Access control | Who may see and change what | Front desk sees today's bookings at their studio; managers see reports; only the system writes seat counts |
| Encryption and authentication | What is encrypted where and how users prove who they are | All traffic uses HTTPS; staff sign in; the app never stores card numbers |
| Malware control | How harmful files and messages are stopped | Uploaded profile photos are scanned |

### Cultural and political requirements

These cover the human environment. They include **customization** (what local users may change), **legal** requirements (laws and regulations), **multilingual** needs and unstated norms such as date formats or how formal screens should be. At Pulse the political side is the instructors' loyalty to the old booking app and the front desk's high turnover: software must be quick to learn, and a design that makes instructors feel watched or replaced is a risk to adoption. Legal examples include privacy rules for personal and payment data.

A requirement that cannot be tested is not yet a requirement. "The system should be fast" gives a vendor nothing to be measured against. "A check-in lookup returns within two seconds at the Saturday peak" does.

## Deployment diagrams

### What the diagram shows

A **deployment diagram** records the physical architecture: which hardware nodes exist, which software artifacts are installed on them and how the nodes communicate. It is the one diagram where hardware appears. Teams use it to check that each piece of software has somewhere to run and enough resources to run well, to see which networks and devices are needed, to find dependencies, and to talk to the people who will buy and operate the hardware.

### Notation

{{svg: w13a-deployment-notation.svg | Eight notation elements: a node, a device, an execution environment, an artifact, a component, an interface drawn as a lollipop and socket, a communication path labeled with a protocol, and a dashed deploy dependency from an artifact to a node | The UML deployment notation used in this course. Nodes are three-dimensional boxes, artifacts are rectangles, and communication paths are solid lines labeled with a protocol.}}

- A **node** is a computing resource that can host software. It is drawn as a three-dimensional box. A **device** is a physical node, such as a phone, tablet or server, and a stereotype shows the difference: «device». An **execution environment** is software that hosts other software, such as an operating system or a web browser, shown as a node with «executionEnvironment».
- An **artifact** is a physical piece of information: an executable, a library, a script, a configuration file or a database file. It is a rectangle marked «artifact». Artifacts are placed inside the node they run on, or tied to it with a dependency arrow marked «deploy».
- A **component** is a modular, replaceable part of the system. Artifacts realize components, so the component is the design idea and the artifact is the file.
- An **interface** is a contract. A small circle (a lollipop) shows an interface a component provides, and a half circle (a socket) shows one it needs.
- A **communication path** is a solid line between nodes. Label it with the protocol, such as HTTPS or SQL over TLS. Add a multiplicity at an end if there are many, for example one application server and many phones.
- A **dependency** is a dashed arrow. It is not a communication path, and slides sometimes mix them up. A solid line is a link that carries traffic. A dashed arrow says one element depends on another, as an artifact depends on the node it is deployed to.

A diagram can be drawn at the **type** level, where a node is named "Front-desk tablet", or the **instance** level, where each node is named like `harbor-desk-1 : Front-desk tablet` with the name underlined. For architecture work, type level with a note on how many of each is usually enough.

### Steps to draw one

1. Identify the nodes and artifacts: list every device, server and piece of software.
2. Understand the relationships: who talks to whom, and why.
3. Gather the requirements: hardware needs, network conditions and special rules.
4. Draw the nodes, then place the artifacts inside them.
5. Connect the nodes with labeled communication paths.
6. Add detail: specifications, protocols, counts.
7. Document the assumptions and decisions the picture cannot show, such as why this tier exists.

Draw it rough first. The value of the diagram is the argument it starts: "why is the database not on the tablet?" is a question that should be asked now and not in month seven.

## Pulse Fitness worked example

**A first deployment diagram for PBMS.** The task: choose an architecture for PBMS, place the software and draw the first deployment diagram. The facts come from the case packet: four studios and a fifth, Northside, planned in about ten months; roughly 9,000 active members; about 160 classes a week at an average capacity of 20; around 180 front-desk check-ins per studio on a weekday and 250 at weekends; Wi-Fi that was not built for a business-critical system; booking live before ClassSpot's small-business tier ends in 8 months; and a one-time budget of $310,000, with hosting counted separately.

**Step 1: read the requirements for architecture signals.**

| Requirement (type) | What it signals |
|---|---|
| Members book on their own phones (operational: technical environment) | Clients are devices Pulse does not control, so keep rules off the client |
| A fifth studio without redesign (operational: portability) | Central, studio-aware services rather than per-site servers |
| Rules change each term (operational: maintainability) | One place to change a rule, so an application tier |
| Check-in works during Wi-Fi drops (performance: availability) | A small local cache on the front-desk tablet |
| Seat counts must never be double-given (performance and integrity) | Booking decisions made centrally, in one database transaction |
| Roles and payment data (security) | Database behind the application tier; HTTPS; card handling left to the gateway |
| Instructors skeptical, front desk turns over (cultural) | Familiar, fast clients; managers use a browser with nothing to install |
| Eight-month deadline and $310,000 ceiling (case constraints) | Rented cloud capacity instead of server rooms in each studio |

Capacity, notably, is not the hard part. At most 160 classes of 20 seats is 3,200 seats a week, and if, as an illustrative assumption, 600 members tapped Book in the two minutes after weekly booking opens, that is about five requests per second. One modest application server handles that easily. The design is driven by availability, control and change, not by raw load.

**Step 2: choose the architecture.** Server-based fails on scalability and on the weak Wi-Fi, because every tap needs a live link. Client-based fails because a shared file cannot enforce seat limits for concurrent users, and rules would need installing on member phones. Two-tier fails because the rules would live on devices Pulse does not own and every phone would need a path to the database. The choice is **three-tier client-server, hosted in the cloud**: clients present, an application server holds the booking rules, and a database server stores the data. It can grow to n-tier later by splitting web handling from business rules.

**Step 3: place the software.** The member phone holds `member-app`. The front-desk tablet holds `frontdesk-console` and `local-cache.db`. The manager's laptop uses a web browser. In the cloud hosting provider, the application server holds `pbms-web`, `pbms-services` and `pbms-gateways`, the physical-architecture classes such as NotificationGateway and PaymentGatewayClient from Week 8. A database server holds `pulse-db`. Two external nodes, the payment gateway and a message provider, are reached over HTTPS.

{{svg: w13a-pulse-deployment.svg | A deployment diagram with three client devices on the left connected over HTTPS to an application server inside a cloud hosting provider node, which connects over SQL on a private link to a database server, and over HTTPS to external payment gateway and message provider nodes | The first Pulse Fitness deployment diagram. The three clients present, the application server decides, the database stores. Paths are labeled with protocols.}}

**Step 4: test the design with failures.** If the Harbor link drops, the tablet keeps checking members in from its cache and queues the check-ins, while new bookings wait, because seat counts must be decided centrally. If the application server fails, every client loses booking, so it is the node worth running as more than one copy, which is cheap in the cloud. If the payment gateway fails, sign-ups queue and existing bookings are unaffected. Each answer is a sentence an owner can understand, which is the point of drawing the picture.

**Step 5: write the specification and the open items.** The specification table above sizes each node. Assumptions to confirm: the tablet cache size, how long a queued check-in may wait before staff are alerted, and the conflict rule if a member cancels online while the desk is offline and has already checked them in. Lecture 13B takes this diagram further, adds the fifth studio and traces each requirement to a decision.

## Common mistakes

- Calling two-tier client-server "client-based". Client-based means the file server only stores files and the client does the data access; once a database server answers queries, it is client-server.
- Believing more tiers are always better. Each tier adds a machine, a hop and a failure mode, so add one only for a named reason such as independent scaling or release.
- Treating "the cloud" as a place that solves security and availability. The service model decides who manages each layer, and your data, accounts and access rules stay your responsibility.
- Mixing up deployment diagram notation: drawing classes instead of nodes, using a dashed line for a communication path, or leaving protocols off the paths. Nodes host artifacts, a solid line carries traffic, and a dashed arrow is a dependency.
- Writing vague or impossible specifications, such as "a fast server" or a processor that does not exist, and choosing hardware before the nonfunctional requirements are written. State measurable values and check them against real products.

## Check yourself

{{check
q: In a design, the client computers run presentation, application and data access logic, and a file server only stores the data files. Which architecture is this?
a: Server-based
a: Client-based | correct
a: Two-tier client-server
a: Three-tier client-server
why: When the client does all three upper functions and the server only stores files, the server cannot answer queries, which is the mark of client-based. A server that runs data access logic makes it client-server.
}}

{{check
q: Pulse wants member phones to hold no booking rules and no database login, so one change to the Elite waitlist rule is released once. Which design places the rules where this is possible?
a: Two-tier, with the rules on each client
a: Client-based, with the rules in a shared file
a: Three-tier, with the rules on an application server | correct
a: Server-based, with the rules on a terminal
why: Only a middle application tier keeps rules off the client while letting many client types reach a protected database. Two-tier and client-based put the rules on devices Pulse cannot update centrally.
}}

{{check
q: Pulse rents virtual machines from a provider and installs its own operating system, runtime and booking software on them. Which cloud service model is this?
a: Software as a service
a: Platform as a service
a: Infrastructure as a service | correct
a: Private cloud
why: Renting virtual machines while managing the operating system and everything above it is infrastructure as a service. Platform as a service would hand you the operating system and runtime, and a private cloud is a deployment model, not a service model.
}}

{{check
q: A requirement reads "A check-in lookup returns within two seconds at the Saturday peak." Which type of nonfunctional requirement is it?
a: Performance, a speed requirement | correct
a: Operational, a portability requirement
a: Security, an access control requirement
a: Cultural, a customization requirement
why: Time to respond is a speed requirement, which is part of performance. It is measurable, which makes it testable and lets vendors be compared against it.
}}

{{check
q: In a UML deployment diagram, what does a solid line between a front-desk tablet node and an application server node, labeled HTTPS, represent?
a: A dependency of the tablet on the server
a: A communication path using that protocol | correct
a: The deployment of an artifact onto the server
a: An interface provided by the server
why: A solid line between nodes is a communication path, labeled with the protocol. A dashed arrow would be a dependency, and a deployment is shown by nesting an artifact or by a dashed arrow marked deploy.
}}

## In-class activity

**Duration:** 30 minutes. **Team size:** 3 to 4 students.

**Scenario.** Northside will open in about ten months, and the steering group wants your team's recommendation for PBMS's physical architecture before the build begins. You have the case packet, today's notes and the tier explorer. Any figure you add must be labeled as an assumption.

**Steps**

1. (0 to 6 minutes) In the tier explorer, step one booking request through each of the five architectures. For each, write one sentence on what crosses the network and one on how a rule change reaches users.
2. (6 to 12 minutes) On the Compare tab, set your own weights for the six characteristics for PBMS. Record the ranking and one weight you changed after discussing with the team.
3. (12 to 20 minutes) Write eight nonfunctional requirements, two from each of operational, performance, security, and cultural and political. Each must be measurable or checkable and tied to a case-packet fact.
4. (20 to 27 minutes) Sketch a first deployment diagram on paper: nodes, the artifacts on them and labeled paths. Include the member phone, the front-desk tablet, the manager laptop, the application server, the database server and the payment gateway.
5. (27 to 30 minutes) Cut the studio internet link in the Pulse deployment tab. State what your design lets staff do, what it does not, and the one question you would take to the studio managers.

**Deliverable:** One page per team with the recommended architecture and a three-sentence justification, the eight requirements, the sketched diagram and the outage answer, submitted at the end of class.

**Rubric**

| Criterion | What full credit looks like | Points |
|---|---|---|
| Accuracy | Functions are placed correctly for the chosen architecture, the four requirement groups are used correctly, and diagram notation (nodes, artifacts, solid paths with protocols) is right | 10 |
| Pulse Fitness fit | Justification uses at least three case-packet facts, requirements are tied to real constraints, and the outage and the fifth studio are addressed | 8 |
| Clarity | Requirements are measurable, the diagram is readable, and assumptions are labeled | 7 |

## Summary

The physical architecture layer assigns the four software functions, presentation, application logic, data access logic and data storage, to client computers, servers and the network, driven by operational, performance, security, and cultural and political requirements. Server-based puts everything on one server. Client-based puts the logic on the clients and uses a file server only for files. Client-server splits the work among clients and servers that understand the data, in two-tier, three-tier and n-tier forms, and three-tier or n-tier is the mainstream pattern, often hosted in the cloud. Cloud computing rents infrastructure, platform or software as a service and shares responsibility with the provider. The Internet of Things adds many small, specialized clients, and green IT asks what a design costs the environment. Specifications state realistic, measurable minimums, and selection weighs features, performance, legacy fit, cost of ownership and vendor risk. A deployment diagram records the result with nodes, artifacts, interfaces and labeled communication paths. For Pulse, a cloud-hosted three-tier design with a small cache at the front desk fits the constraints.

## What's next

Lecture 13B is a workshop. You will draw a complete deployment diagram for PBMS, including Northside, and practice mapping each nonfunctional requirement to a specific architecture decision and writing the justification an owner would accept. Bring your sketch and requirements from today's activity. Assignment 5, Architecture and Data Design, includes the physical architecture recommendation in Part B, so read its Part B2 now and note the case constraints it asks you to cite; its due date is on the week overview.

## Sources & further reading

- Dennis, Wixom and Tegarden (DWT), *Systems Analysis and Design: An Object-Oriented Approach with UML*, Chapter 11: physical architecture layer design, architecture options, nonfunctional requirements, hardware and software specification and deployment diagrams.
- Pulse Fitness Case Packet v1.0 and Assignment 5, Part B2: the studios, volumes, Wi-Fi constraint, deadline and budget used in this lecture.
- NIST Special Publication 800-145, *The NIST Definition of Cloud Computing*: the essential characteristics, three service models and four deployment models.
- UML specification, deployment diagrams chapter, from the Object Management Group: the formal notation for nodes, devices, execution environments, artifacts and communication paths.
- Technology Affordances and Constraints Theory (TACT): an organizational research lens for what a digital technology enables and limits; useful when deciding how IoT devices will change behavior.
