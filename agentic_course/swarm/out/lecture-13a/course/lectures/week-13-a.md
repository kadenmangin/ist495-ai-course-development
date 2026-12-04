---
week: 13
lecture: a
title: Physical architecture layer: server-based, client-based and client-server, cloud and IoT
status: deck-based
minutes: 60
objectives: CO-8, CO-7
---

## Overview

The physical architecture layer decides which parts of the application software run on which hardware, and how the pieces reach each other across a network. Every software system performs four functions: presentation logic, application logic, data access logic and data storage. An architecture is a choice about which machine runs each one. The classic choices are server-based, client-based and client-server, and client-server comes as two-tier, three-tier and n-tier. Cloud computing and the Internet of Things (IoT) extend the same idea to rented machines and to everyday objects that carry a small computer. The choice flows from the nonfunctional requirements: operational, performance, security, and cultural and political. Once the choice is made, the team writes a hardware and software specification, selects products against stated factors, and draws the result as a deployment diagram. This lecture follows that path for the Pulse Booking and Membership System (PBMS), and Lecture 13B turns it into a workshop.

## Why it matters

A systems analyst gets asked questions the class and state models cannot answer: where will this live, do we buy servers, what happens at Harbor when the Wi-Fi drops, and what does it cost to run? Those are architecture questions, and the answers are expensive to change after construction starts. A rule copied into every front-desk program must be updated on every machine; a rule held on one server is changed once. A design that sends whole files over a studio network works on the day of the demo and fails on the first Saturday morning. Analysts who can place the four functions, name the trade-offs and show the result on one diagram can defend the design to a sponsor, a hosting vendor and a developer in the same meeting. This is also the foundation for the architecture recommendation you write for Pulse in the course assignments.

## Learning objectives

- Identify the four software functions and three hardware components of a system and state which machine runs each function in a server-based, client-based, two-tier, three-tier and n-tier design. (CO-8)
- Compare the three architecture families on cost, ease of development, interface capability, control and security, and scalability, and recommend one for a Pulse Fitness situation with reasons. (CO-8)
- Explain how cloud service models (IaaS, PaaS and SaaS), deployment models, the Internet of Things and green IT change an architecture decision, including their risks. (CO-8, CO-7)
- Sort nonfunctional requirements into the operational, performance, security, and cultural and political families, and write a hardware and software specification and a weighted selection for a Pulse component. (CO-8)
- Draw a deployment diagram that uses nodes, artifacts, components, interfaces and labeled communication paths correctly for a small Pulse Fitness system. (CO-8)

## Key terms

- **Physical architecture layer**: the part of a design that assigns software to hardware and describes the computers, operating systems and networks they run on.
- **Software functions**: the four jobs every application does: data storage, data access logic, application logic and presentation logic.
- **Tier**: a set of machines, or one machine, that runs one part of the application, separated from the other parts by a network link.
- **Server-based architecture**: the server runs all four functions and the client only shows screens and sends keystrokes.
- **Client-based architecture**: the client runs presentation, application and data access logic, and the server only stores files.
- **Client-server architecture**: the work is split between clients and servers; it comes as two-tier, three-tier and n-tier.
- **Thin client and thick client**: a thin client runs presentation only; a thick client also runs application logic.
- **Cloud computing**: renting computing resources from a provider over a network, billed by use and resized on demand.
- **Internet of Things (IoT)**: everyday objects with built-in computing and network capacity, from phones to sensors and wearables.
- **Green IT**: practices that reduce the environmental impact of information technology and use it to reduce impact elsewhere.
- **Deployment diagram**: a UML diagram of the hardware nodes of a system, the software artifacts deployed on them and the communication paths between them.

## What the physical architecture layer decides

### Four functions and three hardware components

Software, whatever it does, performs four functions. **Data storage** keeps data safe and retrievable, whether it is a few bytes or a large database. **Data access logic** is the code that asks for data, usually as database queries written in SQL (Structured Query Language), and turns the answer back into something the program can use. **Application logic** is the business logic from the analysis models: for Pulse, the rule that a booking is Confirmed when seats are available and Waitlisted when the class is full, which is the capacityChecked transition of the Booking state machine. **Presentation logic** shows information to the user and takes the user's input, which is the interface you designed in Lecture 12A.

The software has to run somewhere. The hardware is also three things. **Client computers** are the devices people touch: desktops, laptops, tablets, phones. **Servers** are larger shared computers that store software and data for anyone with permission. The **network** joins them, whether a wired local area network (LAN), studio Wi-Fi or the Internet. The design task is to allocate: each function goes to one of the machines.

Do not confuse this with layers. Lecture 8A sorted classes into five layers, one of which is the physical architecture layer. Layers organize the design. Tiers are about deployment: how many separate machines, or groups of machines, the pieces run on. A three-layer program can run on one laptop, which is one tier.

### Where the choice comes from

The allocation is not a taste question. It flows from the nonfunctional requirements: how fast, how available, how secure, how adaptable, and what the organization will accept. A tablet that must check people in during a Wi-Fi outage points toward keeping some logic and data near the desk. A sponsor who wants one place to patch and secure points toward central logic. Later in this lecture we sort those requirements into families; first we meet the options.

{{svg: w13a-architectures.svg | Grid with four columns for presentation, application logic, data access logic and data storage, and five rows for server-based, client-based, two-tier, three-tier and n-tier. Coloured boxes span the columns each machine runs, and a caption under each row says what crosses the network | The five architectures as a split of the four functions. Read each row left to right: the boundaries between boxes are network links, so each boundary is a place where data must travel.}}

The picture to keep is that moving a box boundary moves logic and traffic. Server-based pushes everything to the right. Client-based pushes almost everything to the left. The client-server family puts the boundary in the middle, and three-tier and n-tier split the middle again.

## Server-based and client-based architectures

### Server-based

In a **server-based architecture**, the server, historically a mainframe, runs all four functions. The client is a terminal: it displays what the server sends and passes keystrokes back. The strengths follow from having one place: security, backup and updates are all central, and the terminals are cheap and interchangeable. The weaknesses follow from the same fact. Every user's work lands on one machine, so as demand grows the response time suffers and the network and the host become the limit. Screens are plain, and the host is a costly machine with a single point of failure.

Examples are easy to over-claim. Terminal-and-host systems at banks and airlines are the classic case. The web is often described as server-based because the server does the work, but a modern web system normally separates a web server, an application server and a database, which makes it n-tier. What the two share is that the client does little.

At Pulse, a server-based design would be a head-office host with a text terminal at each front desk. Control would be excellent. Four studios would share one host and one link, a Wi-Fi hiccup would stop all check-ins, and members could never get a modern booking screen on their phones.

### Client-based

In a **client-based architecture**, the clients are personal computers on a LAN, and the server is just another computer on the network that stores files. The client software handles the screens, the business rules and the building of data requests. The server's only job is to hold the stored data. Shared document folders and small desktop databases opened over a network share work this way.

The weakness is what has to cross the network. A file server cannot answer "which row is member 2?" because it does not understand the file. It sends the whole file, or a large block of it, and the client searches. Put numbers on it with illustrative assumptions: 9,000 member rows at about 200 bytes each is about 1.8 megabytes. If each of a studio's 180 weekday check-ins loads and saves that file, the traffic is 180 times 3.6 megabytes, about 650 megabytes a day, to move 180 small facts. The network is not overloaded at one studio today, but the traffic grows with every member and every user, and it is the wrong shape of work.

The deeper problems are control and consistency. The server cannot enforce a rule, so two clients that load the file at the same moment can both book the last seat, and the second save silently overwrites the first. Every client holds every record, so one lost PC is a data breach. Pulse already has a small example: the equipment spreadsheet that corporate rarely sees. If it sits on a shared drive, it is a client-based system, and it works because only one coordinator edits it.

## Client-server: two-tier, three-tier and n-tier

### Why the middle is the mainstream

Client-server splits the work so that each machine does what it is good at. Two corrections to common teaching shorthand are worth stating. The layout in which the client runs presentation and application logic and the server runs data access and storage is **two-tier client-server**. It is not client-based, because the server really does work: it receives a database request and returns only the matching rows. And two-tier is not the most common design today. Three-tier and n-tier client-server, and cloud hosting of those tiers, are the mainstream.

### Two-tier

In two-tier, the client is a **thick client**: it runs the screens and the business rules. The database server runs data access and storage. The big gain over client-based is traffic. Asking for one class's seat count returns one row, not the file. The database server also enforces integrity, so two clients cannot both take the last seat when the booking and the count change inside one transaction.

The limits are about rules and scale. The application logic is installed on every client, so a rule change means updating every machine. The clients also hold the database credentials, and every client opens its own connection to the database. A two-tier design suits a small trusted network with a modest number of users. At Pulse, a desktop check-in program on each studio PC talking straight to a central database would be awkward for tablets, phones and a fifth studio.

### Three-tier

In **three-tier**, the client runs presentation only, so it can be a **thin client**, often a web browser. A separate **application server** runs the application logic. A **database server** runs data access and storage. The rules now live in one place and change once. The clients never touch the database, so credentials and queries stay in a protected zone, and each tier can be scaled, patched and secured on its own. It also copes with a mix of devices: a tablet, a phone and a laptop all use the same application server.

The costs are real. There are more machines, more network hops between a tap and an answer, more to build and test, and a failure in any tier can stop the service. This is the shape recommended for PBMS in the Pulse worked example below.

### N-tier

**N-tier** uses more than three sets of machines. The usual step is to split the application tier: a web server handles web-facing work, such as sessions and building pages, and one or more application servers run business services such as booking or equipment tracking, with a database server behind them. N-tier buys finer scaling and separation and costs more complexity and more hops. Choose it when the load or the number of independent services justifies it, not by default.

### The trade-offs in one table

The textbook compares the three families on six characteristics. The ratings below are tendencies, not measurements, and cloud hosting shifts the infrastructure and scalability rows.

| Family | Infrastructure cost | Development cost | Ease of development | Interface capability | Control and security | Scalability |
|---|---|---|---|---|---|---|
| Server-based | Very high | Medium | Low | Low | High | Low |
| Client-based | Medium | Low | High | High | Low | Medium |
| Client-server | Low | High | Medium | High | Medium | High |

Read it as a set of trade-offs and not as a ranking. Client-based is the cheap and fast thing to build and the hard thing to control. Server-based is the controllable thing with the plain screens. Client-server pays in development effort to get a rich interface, growth and reasonable control. Which characteristic matters most is a requirements question, and the sliders in the widget below let you see how the answer moves.

{{widget: tier-explorer | Pick an architecture, click each function to see where it runs, and step through one booking request to watch what travels between machines. Then use the Compare tab to weight the six characteristics with sliders and see which family fits best for a Pulse Fitness situation.}}

Two habits help when you use it. On the Tiers tab, count the network crossings in a single request: each is a place where delay, failure and eavesdropping can happen, and the count is what you pay for the gains in rule control. On the Compare tab, load the prototype preset and then the PBMS preset. The winner changes because the weights changed, not because either family got better, and that is the point of stating requirements first.

## Cloud, the Internet of Things and green IT

### Cloud computing

**Cloud computing** treats computing as a utility: you rent machines, platforms or software from a provider over the network, pay for what you use and resize on demand. For architecture, the cloud is the latest place to run the same client-server tiers: the web, application and database tiers run on a provider's equipment and the clients stay in the studios. It also makes outsourcing the running of servers easy, which connects to the build, buy and outsource decision of Lecture 8B.

There are three **service models**, and they differ in how much you manage.

{{svg: w13a-cloud-stack.svg | Grid of six layers against on-premises, IaaS, PaaS and SaaS, with cells marked You manage or Provider manages. On-premises is all yours, IaaS leaves you the operating system and above, PaaS leaves you the application and data, SaaS leaves nothing but configuration | Who manages each layer. Moving right, the provider takes over more layers, and the customer controls less and staffs less.}}

- **Infrastructure as a service (IaaS)** rents virtual machines, storage and networking. You install and patch the operating system, the runtime and your application. IaaS does not mean "the provider supplies all IT services", which is a common over-reading. It supplies the infrastructure.
- **Platform as a service (PaaS)** also runs the operating system and the runtime. You deploy your application and manage your data.
- **Software as a service (SaaS)** is a finished application delivered over the network. You configure it and own your data, and the provider runs everything else. Pulse's current booking tool behaves like SaaS from where Pulse sits: a vendor runs it and Pulse subscribes. The case packet does not say how ClassSpot is hosted, so treat that as an assumption.

There are three main **deployment models**. A **public cloud** is shared infrastructure rented from a provider. A **private cloud** is dedicated to one organization, run by it or for it. A **hybrid cloud** combines the two with links between them, for example sensitive data in a private cloud and bursts of load in a public one.

The cloud is **elastic**, which means capacity can grow and shrink quickly with demand, and it is **scalable**. Both help a chain that plans to add Northside, its fifth studio. The risks belong in the same paragraph. Performance varies with the provider and the region and with how many other customers share a resource. **Vendor dependence** (lock-in) means moving away later costs money and time. Security is shared: the provider protects the facility, the hardware and the platform, and you protect your configuration, your accounts and your data. A cloud account with a public storage bucket is a security failure the provider will not fix for you.

### The Internet of Things

The **Internet of Things** means objects that carry computing capacity and a network connection. Two approaches are useful. In the first, general-purpose computing devices such as phones and tablets are the clients. They are already in your design: a member's phone and the front-desk tablet are IoT devices in this sense. In the second, specialized devices do one job in the background, such as sensors, wearables, smart-home devices and city infrastructure. Some authors call these enchanted objects, because they blend into the environment and work without being operated.

Three issues come with the second approach. **Privacy**: a device that senses a person reports on that person, so the data collected, who sees it and how long it is kept become requirements. **Connection**: many small devices need to join a network, and some form a mesh in which devices relay for each other, so the network design is part of the system. **Affordances**: a technology allows some actions and prevents others. An affordance is something the technology makes possible; a constraint is something it rules out. Technology affordances and constraints theory, which the course materials mention, asks designers and managers to look at both, together with the outcomes and social consequences of an implementation.

At Pulse, IoT is hypothetical in the case packet, so we label it. Suppose treadmills and bikes reported their usage every 10 seconds. With about 35 major equipment items per studio, that is 35 times 4 studios times 8,640 readings a day, roughly 1.2 million readings a day (an illustrative assumption). That volume is a different architecture problem from bookings. Sending every reading to a distant data center is wasteful, so a small studio gateway could summarize and forward only what the cloud needs, the fog idea from Lecture 11A. The privacy question is easy here because equipment is not a person, and it gets much harder if members wear sensors.

### Green IT

**Green IT** covers anything that reduces the environmental impact of IT, and anything IT does to reduce impact elsewhere. Typical topics are electronic waste (e-waste), energy-efficient data centers, smart electricity grids, IT used for sustainability, and paperless offices. It is an architecture topic because the architecture decides how many machines run, how long they last and where.

Cloud can help, because a large shared data center can run servers at higher utilization than a closet in each studio, but it does not do so automatically; ask providers for their energy and efficiency reporting rather than assume. For Pulse, the practical levers are modest and real: retiring the paper equipment binder, buying front-desk tablets that last and can be repaired, sizing servers for the load instead of the maximum, switching off idle test environments, and including a take-back or recycling plan for old devices in the conversion plan. Green IT usually enters selection as a factor to compare, not a number to promise.

## Nonfunctional requirements that shape the architecture

The physical architecture is where nonfunctional requirements, which state how well the system must behave, become choices about machines. The textbook groups them in four families, and each family names the questions an analyst must ask. Pulse numbers below are illustrative targets for the exercise, to be confirmed with the sponsor. The case packet supplies the context, such as the check-in volumes, the unreliable studio Wi-Fi, the deadline and the fifth studio, but not the targets. The identifiers are the course's shared requirement numbers: NFR-01 and NFR-02 are the same two requirements you met in Weeks 4 and 5, and Lecture 13B holds the full table of ten. This lecture uses seven of them, and one extra requirement that has no number here.

### Operational requirements

These state the environment the system must work in and the changes it must absorb.

| Type | What it asks | Pulse example |
|---|---|---|
| Technical environment | Special hardware, software or network demanded by the business | PBMS works in a browser on tablets and phones and over studio Wi-Fi |
| System integration | How far it must work with other systems | Calls the existing payment gateway through its interface and exports billing changes to the separate billing tool |
| Portability | Whether it must run in other environments | Works on the common phone and tablet operating systems, not just one |
| Maintainability | Expected business change it must adapt to | NFR-02: a fifth studio can be added by configuration and device setup only, with no change to the application code or data model |

### Performance requirements

These state how fast, how much and how reliably.

| Type | What it asks | Pulse example |
|---|---|---|
| Speed | Time within which the system must respond | NFR-01: check-in takes 5 seconds or less from search to confirmation for 95% of members at peak |
| Capacity | Number of users and amount of data, at the peak | About 250 check-ins on a weekend day at one studio, about 9,000 members, a fifth studio |
| Availability and reliability | Share of time it works and the failures allowed | NFR-05: check-in keeps working for at least 4 hours with the studio's internet link down. NFR-04: booking and check-in available at least 99.9% of each calendar month, excluding announced maintenance between 1 and 4 a.m. |

A target of 99.9% in a 30-day month of 43,200 minutes allows 0.1% of it, which is 43.2 minutes of downtime. For comparison, 99.5% would allow 216 minutes and 99% would allow 432. Each added nine cuts the allowance by a factor of ten and raises the cost.

### Security requirements

These protect the system and its data.

| Type | What it asks | Pulse example |
|---|---|---|
| System value estimate | What the system and its data are worth, so protection can match it | The sponsor supplies a cost per hour of a Saturday morning outage; the case packet gives none, so we ask |
| Access control | Who may reach what | NFR-07: the front desk sees today's bookings for its own studio, managers see their studio's reports, corporate sees all studios. Instructors seeing only their own class lists is an additional requirement (not numbered here) |
| Encryption and authentication | What is encrypted where, and who must prove identity | NFR-08: all traffic is encrypted in transit and no card numbers are stored by PBMS. An additional requirement (not numbered here): a lost tablet exposes at most the day's roster, which is encrypted on the device |
| Virus and spam control | Controls on malicious files and messages | Files uploaded to the system, such as instructor profile photos, are scanned before storage |

### Cultural and political requirements

These state what the people and the law require.

| Type | What it asks | Pulse example |
|---|---|---|
| Customization and optionality | What local users may change | A studio manager can add a class type without a developer |
| Legal | Laws, regulations and contracts the system must obey | The contract with the payment gateway and the rules on member data limit what PBMS may store |
| Other cultural norms | Habits and unstated expectations | NFR-10: a new front-desk associate completes a check-in unaided after one 30-minute training session, because front-desk staff turn over |

The textbook adds further items to this family, such as language and unwritten norms; see the course textbook. The political side matters too: Pulse instructors are attached to the app they use today and worry about their regulars, so a design that keeps familiar behaviors is easier to adopt.

### Requirements point at architecture

Read the requirements as questions to the architecture. NFR-01 and NFR-05 ask what happens between a tap and an answer: how many network hops, and what works with no connection. NFR-07, together with the lost-tablet requirement, asks what data lives on a device that can walk out of the door. NFR-02 asks whether a studio is data or structure. Notice that the Pulse load is small: even if all 250 weekend check-ins at one studio arrived in a single hour, that is about four a minute. The quality requirements, not the transaction count, drive the design. That is common in business systems.

## Specifying and selecting hardware and software

### Specification in four steps

Once the architecture is chosen, the team writes it down in a form that vendors can price.

{{svg: w13a-spec-selection.svg | A left-to-right flow of four steps, define the software on each component, list the hardware, describe minimum requirements for each piece, and evaluate vendor proposals, with Pulse examples under the first three steps and seven selection factors under the fourth | The specification flow and the seven selection factors. Each step needs a metric written before vendors reply.}}

1. **Decide which software runs on each part.** The three artifacts for PBMS are the check-in console, the application package and the database schema.
2. **List the hardware needed to support it.** Tablets, a router at each studio, an application server, a database server.
3. **Set the minimum capability of each hardware item.** Memory, storage, processor, network, operating system, special software.
4. **Evaluate vendor proposals** against the specification, using metrics the organization sets in advance.

A specification is only useful if every value in it exists on the market. Realistic examples are an Intel Core i5 or i7 processor, 16 GB of memory and a 512 GB solid-state drive for a manager laptop. A specification that asks for a processor that does not exist, or for hundreds of gigabytes of memory in a tablet, tells the vendor nobody checked. The sizes below are illustrative assumptions, to be confirmed by load testing and vendor quotes.

| Node | Minimum specification (illustrative) | Why |
|---|---|---|
| Front-desk tablet | Mainstream tablet, 4 GB memory, 64 GB storage, device encryption on | Runs a browser and a small encrypted cache |
| Manager laptop | Intel Core i5, 16 GB memory, 512 GB solid-state drive | Runs a browser and the dashboard comfortably |
| Application server | 2 virtual processors, 8 GB memory per instance | Light load; a second instance is for resilience |
| Database server | 4 virtual processors, 16 GB memory, encrypted solid-state storage | Holds the booking data and its backups |

### Seven selection factors

Choosing among proposals is a multi-criteria decision, so state the criteria first.

- **Functions and features**: does the product do what the specification requires, such as screen size or software features.
- **Performance**: how fast it runs under realistic load, such as processor speed or database writes per second.
- **Legacy databases and systems**: how well it works with systems you keep, for example whether it can write to the existing database.
- **Hardware and operating system strategy**: whether it fits the organization's plan, such as a preference for one vendor's equipment.
- **Cost of ownership**: everything beyond the purchase price: license increments, annual maintenance, training and support staff time.
- **Political preferences**: people resist change, so a product that changes habits less is easier to introduce.
- **Vendor performance**: a vendor's record and prospects can differ from the product it sells today.

A weighted scorecard keeps the discussion honest. Weights sum to 100 and scores run from 1 to 5. The numbers below are illustrative values for two tablet candidates for the front desk.

| Factor | Weight | Candidate A | Candidate B |
|---|---|---|---|
| Functions and features | 20 | 4 | 3 |
| Performance | 15 | 4 | 4 |
| Legacy systems | 15 | 3 | 4 |
| Hardware and OS strategy | 10 | 3 | 4 |
| Cost of ownership | 25 | 2 | 4 |
| Political preferences | 5 | 4 | 3 |
| Vendor performance | 10 | 3 | 4 |
| **Weighted score** | 100 | **3.15** | **3.75** |

Candidate A is cheaper to buy and scores better on features, but B wins on cost of ownership, which carries the largest weight. Showing the arithmetic lets a sponsor change a weight and see the effect, and that is more defensible than a preference stated without evidence.

## Deployment diagrams

### What a deployment diagram shows

A **deployment diagram** is a UML (Unified Modeling Language) diagram of the physical side of the system: the hardware, the software placed on it and the network paths between. It helps decide what devices and networks are needed, shows whether each part of the software has the memory and processing it needs, and exposes dependencies on hardware and on other parts. Because the four functions are placed on named machines, it is the picture of the architecture decision.

{{svg: w13a-deployment-notation.svg | Top, the five notation elements: a node as a three-dimensional box, an artifact as a rectangle marked artifact, a component with two tabs, an interface as a lollipop, and a communication path as a labeled line. Bottom, a Pulse Fitness example with a front-desk tablet, an application server and a database server joined by HTTPS and SQL paths, and a BookingService component manifested by the pbms-app artifact | Deployment notation and a small Pulse Fitness fragment. Lecture 13B builds the full PBMS diagram from this vocabulary.}}

### The five elements

- A **node** is a physical or computational resource on which software runs, drawn as a three-dimensional box. A node marked as a device is hardware, such as a tablet or a server. A node marked as an execution environment is a software platform hosted on another node, such as a web browser, an application runtime or a database management system (DBMS).
- An **artifact** is a physical file used or produced in development and deployment: an executable, a library, a configuration file, a schema script. It is a rectangle marked with the artifact keyword. Nesting an artifact inside a node says it is deployed there, and a dashed deploy arrow says the same thing when there is no room to nest.
- A **component** is a modular, replaceable software part that hides its inside and offers interfaces, drawn as a rectangle with two small tabs. BookingService is a component. Components belong mainly to component diagrams. In a deployment diagram you show the artifact that packages the component, joined to it by a dashed arrow marked manifest, and place the artifact on a node.
- An **interface** is a contract that lists the operations a component provides or requires. A provided interface is a circle on a short line, called a lollipop. A required interface is a half circle, called a socket. A web service interface and a database interface are typical.
- A **communication path** is a line between two nodes. Label it with the protocol or medium, such as HTTPS (Hypertext Transfer Protocol Secure), SQL or Wi-Fi, and add a multiplicity where several instances exist. Dashed lines in UML mean dependencies or deployment relationships, not network links.

### Seven steps to a first draft

1. **Identify the components**: list the software parts and the hardware devices.
2. **Understand the relationships**: decide which parts talk to which.
3. **Gather requirements**: collect hardware, network and special rules from the nonfunctional requirements.
4. **Draw nodes and components**: sketch roughly first, then redraw cleanly.
5. **Connect them**: use lines and arrows between nodes and between artifacts and components.
6. **Add details**: label everything and add specifications and protocols.
7. **Document**: record the decisions and assumptions behind the drawing.

This is a good first pass. Lecture 13B refines it into a workshop with a boundary between what Pulse operates and what others do, and with failure walkthroughs that test the drawing.

### Reading the example

The tablet runs a web browser, which is an execution environment, and the browser holds the checkin-console artifact. A path labeled HTTPS joins the tablet to the application server, with a multiplicity of 1..* on the tablet end because a studio can have several tablets. The server runs an application runtime holding pbms-app, which manifests the BookingService component. A path labeled SQL joins it to the database server, whose DBMS holds the schema. The tablet never talks to the database: the application server sits between them. The classes from Lecture 8A's physical architecture layer, such as PaymentGatewayClient and NotificationGateway, end up inside the pbms-app artifact, and the gateways themselves are nodes someone else runs.

## Pulse Fitness worked example

Pulse Fitness's sponsor, Renee Okafor, has asked where PBMS will run. You are the systems analyst and the question is open, because corporate has not yet chosen to build, buy or outsource; the architecture below applies to whichever mix comes out of that decision.

**Step 1: allocate the functions.** Take the booking request. Presentation is the booking screens and the check-in console. Application logic is the seat rule and the tier rule, which move a booking from Requested to Confirmed or Waitlisted. Data access is the code that reads the class session and writes the booking. Data storage is the tables.

**Step 2: test three designs against the requirements.** A client-based design, with a shared booking file opened by every front-desk PC, fails at once: two associates can book the last seat of a 20-seat class, because the file server cannot enforce the rule, and four studios share one file. A two-tier design, with the booking program on each desk PC and a central database, fixes the seat race, but the rules are on every PC, tablets and phones need a second program, and a fifth studio means more installs. A three-tier design with browsers, one application server and one database server keeps the rules in one place, serves tablets and phones with the same code and adds Northside as a new studio record.

**Step 3: add the constraints.** The 8-month deadline and the one-time budget of $310,000 argue against buying and racking servers in four studios, with hosting costs in the separate operating line. Hosting the application and database tiers in the cloud, as rented virtual machines or a managed platform, avoids that. The weak studio Wi-Fi argues for a local copy of the day's roster on the tablet, so check-in survives a link outage, which is NFR-05 and the idea Lecture 11A called fog. That copy strains NFR-07, because roster data now sits on a device, which is why the tablet holds only the day's bookings for its own studio and is encrypted.

**Step 4: record the result.**

| Function | Node | Artifact |
|---|---|---|
| Presentation | Front-desk tablet, member phone, manager laptop (browser) | checkin-console, booking page, manager dashboard |
| Application logic | Application server (cloud virtual machine) | pbms-app |
| Data access | Application server, then database server | repository code in pbms-app, SQL |
| Data storage | Database server (managed relational DBMS) | schema and data |

**Step 5: state the cost.** The design buys control, growth and one place to change rules. It costs more build effort than a spreadsheet, more network hops than a local program, and a dependence on the hosting provider and on a connection for anything beyond check-in of members who have already booked. Write those costs next to the diagram. The sponsor can accept them knowingly, which is the difference between a decision and a surprise.

## Common mistakes

- **Calling any two-box layout "client-based".** If the server runs data access and storage and answers queries, it is two-tier client-server. Client-based means the server only stores files and the client does everything else.
- **Treating three-tier as always better.** Each tier adds machines, hops and failure points. A one-desk prototype can sensibly be two-tier or client-based; justify the tier count by the requirements.
- **Reading cloud service models as one thing.** IaaS rents infrastructure and leaves you the operating system. SaaS leaves you only configuration. Choosing a model is choosing how much you manage and how much control you give up.
- **Writing a specification with values nobody checked.** A processor, memory size or disk that does not exist makes every vendor quote meaningless. Check each value against the market.
- **Putting a class, or a whole system, in a node box.** Nodes are hardware or platforms. Artifacts go inside them, and a component is shown through the artifact that manifests it.

## Check yourself

{{check
q: A front-desk program on each studio PC holds the booking rules and sends SQL requests to a central database that returns only the matching rows. What is this architecture?
a: Server-based
a: Client-based
a: Two-tier client-server | correct
a: Three-tier client-server
why: The client runs presentation and application logic and the database server runs data access and storage, which is two-tier client-server. In client-based the server only stores files, and a three-tier design would add a separate application server.
}}

{{check
q: Pulse's equipment spreadsheet sits on a shared drive and every coordinator's PC opens the whole file to find one machine. Which problem does this design most clearly show?
a: The server runs the business rules, so it is overloaded
a: The file server cannot answer queries, so whole files cross the network and it cannot enforce rules | correct
a: The client has no presentation logic
a: The database server has no access logic
why: In a client-based design the server only stores files. The client must load the file to search it, and nothing on the server can stop two clients from overwriting each other.
}}

{{check
q: Which statement about the cloud service models is correct?
a: IaaS provides a finished application that you only configure
a: PaaS leaves you to install and patch the operating system
a: SaaS leaves the provider to run every layer, and you configure the service and own your data | correct
a: IaaS means the provider supplies all of an organization's IT services
why: SaaS is a finished service run by the provider. IaaS rents infrastructure and leaves you the operating system and above, and PaaS also runs the operating system and runtime.
}}

{{check
q: Which requirement belongs in the performance family?
a: A studio manager can add a class type without a developer
a: PBMS runs in a browser on tablets and phones
a: Check-in takes 5 seconds or less for 95% of members at peak | correct
a: Files uploaded to PBMS are scanned before storage
why: Response time is a speed requirement. Adding a class type is customization, running in a browser is a technical environment requirement, and scanning files is virus control.
}}

{{check
q: In a deployment diagram, how is the BookingService component usually shown?
a: As a three-dimensional node box
a: Through the artifact that packages it, joined by a dashed manifest arrow, with the artifact on a node | correct
a: As a communication path between two nodes
a: As a lollipop that replaces the application server
why: A component is a software part. A deployment diagram shows the file that implements it, an artifact, placed on a node, and links them with a manifest dependency.
}}

## In-class activity

**Duration:** 30 minutes. **Team size:** 3 to 4 students.

**Scenario.** Pulse wants PBMS to cover three features: the member booking experience on phones, the front-desk check-in console on tablets, and equipment tracking for the four facilities coordinators, who today use a paper binder and a spreadsheet. Each feature might fit a different architecture. Your team recommends one architecture for each, justifies it against the nonfunctional requirements, and sketches the deployment notation for one of them.

**Steps**

1. (0 to 7 minutes) For each feature, list what the four functions do: the presentation, the business rule, the data access and the data. Use the Booking state machine for at least one rule.
2. (7 to 15 minutes) Choose server-based, client-based, two-tier, three-tier or n-tier for each feature. Use the tier-explorer widget's Compare tab with your own weights and write down the weights you used and the winner it gave.
3. (15 to 22 minutes) Check each choice against the four requirement families. Write one requirement per family that your choice must satisfy, and name the hardest one. Where a requirement is one of the numbered NFRs in this lecture, use its identifier exactly as shown; if you invent a new one, leave it unnumbered. Decide whether the tiers run in the cloud or in the studios, and which cloud service model you would use, with one reason.
4. (22 to 28 minutes) On paper, draw a deployment diagram fragment for one feature: nodes with device and execution environment keywords, artifacts nested in them, a component joined to its artifact by a manifest arrow, and every path labeled with a protocol.
5. (28 to 30 minutes) Write the one cost of your design that the sponsor must accept.

**Deliverable:** One page per team with the three recommendations and their reasons, the four requirements, the weights and result from the widget, the diagram fragment and the one accepted cost, handed in at the end of class.

**Rubric**

| Criterion | What full credit looks like | Points |
|---|---|---|
| Accuracy | Functions are placed on the right machines for the chosen architecture; requirements sit in the right family; notation uses nodes, artifacts, components and labeled paths correctly | 10 |
| Pulse Fitness fit | Uses the case facts, such as unreliable studio Wi-Fi, four studios plus Northside, the budget and the booking rule, and treats the three features differently where the facts differ | 8 |
| Clarity | One readable page, each choice has a one-sentence reason, and the accepted cost is stated plainly | 7 |

## Summary

The physical architecture layer assigns the four software functions to hardware, and the choice flows from the nonfunctional requirements. Server-based puts everything on the host, client-based puts almost everything on the client and leaves the server to store files, and client-server splits the work in two, three or more tiers. Two-tier is not client-based, and three-tier and n-tier are the mainstream. The trade-offs are cost, ease of development, interface capability, control and security, and scalability. Cloud computing offers IaaS, PaaS and SaaS and public, private and hybrid deployment, with elasticity as the gain and performance variation, vendor dependence and shared security as the risks. IoT and green IT add devices, privacy and environmental concerns. Operational, performance, security, and cultural and political requirements turn into a specification, a scored selection, and a deployment diagram. The next lecture turns that vocabulary into a workshop on Pulse's deployment diagram and its requirements-to-architecture mapping.

## What's next

Lecture 13B, Deployment diagram workshop and nonfunctional requirements to architecture decisions, applies this vocabulary to PBMS. You will turn nonfunctional requirements into measurable targets, map each to an architecture decision with its trade-offs, and build the full deployment diagram in stages, then test it with failure scenarios. Bring the notation and the requirement families from today, and your answer to the activity's accepted cost.

## Sources & further reading

- Dennis, Wixom and Tegarden (DWT), *Systems Analysis and Design: An Object-Oriented Approach with UML*, the physical architecture layer chapter (Chapter 11 in the course reading plan): the architecture options and their comparison, nonfunctional requirement families, hardware and software specification and selection, and deployment diagrams. See the course textbook for its exact comparison table and requirement lists.
- Object Management Group, *Unified Modeling Language* specification, the deployment chapter: nodes, devices, execution environments, artifacts, components, interfaces and communication paths.
- GeeksforGeeks, tutorial on UML deployment diagrams: an introductory description of the five notation elements and a step-by-step method for drawing a diagram.
- Pulse Fitness case packet (course materials): the company, constraints and volumes used in the examples. Requirement targets, specification sizes and scorecard values in this lecture are illustrative exercise values, not case facts.
