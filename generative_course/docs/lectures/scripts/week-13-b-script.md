# Week 13 · Lecture B script: Deployment diagram workshop and nonfunctional requirements to architecture decisions

STATUS: gap-filled, review needed
WORDS: 8199
RUNTIME: 60:03

## SEGMENT 1 [cold-open]: Fast, and never down
### Scene 1  ·  00:00 to 01:05  ·  65 sec  ·  ~157 words
VISUAL: [slide] Title card, then a steering-meeting table with a sticky note reading "Fast. Never down on Saturdays." A hosting vendor's question mark floats beside it.
MOTION: Title builds in on "Pulse Fitness"; the sticky note slides in on "never down"; three question marks appear one by one on "fast how".
AVATAR: Full-screen presenter for the first two sentences, then picture-in-picture bottom-right. Warm, a little wry.
CAPTION NOTES: Spell "Pulse Fitness" exactly. Say "lecture thirteen B". Expand "PBMS" as "Pulse Booking and Membership System" on first use.
NARRATION: It is month five of the Pulse Fitness project, and the steering group is meeting. Renee Okafor, the owner, says what every sponsor says. The new system has to be fast, and it can never be down on Saturdays. A hosting vendor on the call asks three polite questions. Fast how? Down for how long? And what is the budget for being up? Nobody in the room can answer. Everyone agrees with the sentence, and nobody can build, test or price it. That gap is today's lecture. We will take sentences like those and turn them into numbers, turn the numbers into architecture decisions for the Pulse Booking and Membership System, the PBMS, and then draw those decisions as a deployment diagram that a developer, a hosting provider and a sponsor can all read. Along the way you will see that every decision has a price, and that the skill is to say the price out loud.
TRANSITION: Dissolve.

## SEGMENT 2 [objectives]: What you will be able to do
### Scene 2  ·  01:05 to 02:01  ·  56 sec  ·  ~136 words
VISUAL: [slide] Five objectives appear one at a time on a clean card, each with an icon: a ruler, a two-way arrow, a boxes-and-lines sketch, a lightning bolt, a checklist.
MOTION: Each objective builds in on its number; the ruler snaps to a measure on "measurable"; the lightning bolt strikes a link on "failure".
AVATAR: Picture-in-picture bottom-right, steady and encouraging.
CAPTION NOTES: Say "nonfunctional requirement" in full; the abbreviation is not used in narration.
NARRATION: By the end of this lecture you should be able to do five things. One, rewrite a vague nonfunctional requirement as a measurable, testable target, with a measure, a threshold and a condition. Two, map each requirement to one or more architecture decisions, and for each decision say which requirements it serves and which it strains. Three, build a deployment diagram for the PBMS by following a staged workshop method, with nodes, execution environments, artifacts, labeled paths, multiplicities and a clear boundary around what Pulse runs. Four, test that diagram against failure scenarios and say which requirement each scenario exercises. And five, spot the six most common drawing errors and record the trade-offs that survive in a decision log. Lecture thirteen A gave you the vocabulary. Today you use it, under pressure, on a real case.
TRANSITION: Cut.

## SEGMENT 3 [content]: From nonfunctional requirement to design question
### Scene 3  ·  02:01 to 03:02  ·  61 sec  ·  ~148 words
VISUAL: [slide] Four columns labeled operational, performance, security, cultural and political, each with one Pulse sticky note. An arrow runs from each note to a box labeled "a question for the architecture".
MOTION: The four columns appear on "four families"; the arrows draw on "question"; the box lights up on "answer".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "Dennis, Wixom and Tegarden". Say "operational, performance, security, and cultural and political".
NARRATION: Last lecture you sorted nonfunctional requirements into the four families that the textbook by Dennis, Wixom and Tegarden uses. Operational, performance, security, and cultural and political. I will assume you can do that sort. Today the sorting is only the first step, because a label does not change a single line of the design. What changes the design is reading a requirement as a question the architecture must answer. Take the Pulse front desk. A performance requirement asks how many network round trips sit between the associate's tap and the answer. A security requirement asks what data lives on a device that can walk out the door. A cultural requirement asks how much new behavior a part-time student must learn in a first shift. Notice that each question points at something physical: a link, a device, a screen. That is why these requirements drive the physical architecture layer.
TRANSITION: Dissolve.

### Scene 4  ·  03:02 to 04:04  ·  62 sec  ·  ~149 words
VISUAL: [whiteboard] The running Pulse Fitness whiteboard begins. The word "fast" is written in the middle. Four boxes fill in around it: quality, measure, threshold, condition. The word "fast" is crossed out and replaced by a full sentence.
MOTION: The boxes write in one by one on "quality", "measure", "threshold" and "condition"; "fast" is struck through on "adjective".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "threshold" clearly. Spell "two seconds".
NARRATION: Stakeholders speak in adjectives. Fast. Secure. Easy on the front desk. You cannot build an adjective, you cannot test it, and you cannot price it. A usable requirement has four parts. A quality, which says what is being measured. A measure, which is the unit. A threshold, which is how good is good enough. And a condition, which says when, where and for whom. Watch fast become a requirement. The quality is the time to confirm a check-in. The measure is seconds. The threshold is two seconds. The condition is at the front desk, measured at the tablet, for ninety-five percent of check-ins. Written that way, a tester can pass or fail it, a hosting vendor can price it, and nobody can say later that they meant something different. Each part you add removes an argument you would otherwise have in month six, when it is far more expensive.
TRANSITION: Dissolve.

### Scene 5  ·  04:04 to 05:05  ·  61 sec  ·  ~147 words
VISUAL: [chart] A bar of one hundred and eighty small squares for a weekday's check-ins at one studio. One hundred and seventy-nine are green and tiny; one is a tall red bar. A line marks the average. Beside it, a second view with the ninety-fifth percentile threshold line and nine squares past it.
MOTION: The squares fill in on "one hundred eighty"; the tall red bar rises on "forty seconds"; the average line lands on "average"; the nine squares tint amber on "nine".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "ninety-fifth percentile" for the first use of the idea and then "ninety-five percent of check-ins".
NARRATION: Why ninety-five percent, and not the average? Because averages hide the unlucky. Suppose a studio has one hundred eighty check-ins on a weekday. A hundred seventy-nine of them are instant, and one takes forty seconds because the Wi-Fi stalled. The average looks respectable. But a member and an associate stood at the desk for forty seconds while the queue grew behind them. A percentile target tells the truth. Saying that ninety-five percent of check-ins must finish within two seconds also says, openly, that up to five percent may be slower. Five percent of one hundred eighty is nine check-ins a day. If the sponsor will not accept nine slow check-ins a day, the target should be ninety-nine percent, and the architecture will cost more. Notice what just happened. The conversation about a percentile is really a conversation about money, and it is better to have it now.
TRANSITION: Push.

### Scene 6  ·  05:05 to 06:07  ·  62 sec  ·  ~150 words
VISUAL: [side-by-side] Left, a stack labeled "case packet facts": one hundred eighty weekday check-ins, two hundred fifty on weekends, Wi-Fi not built for business-critical use, eight-month deadline, Northside coming. Right, a stack labeled "analyst proposes, sponsor confirms": the seven targets, each with a small "illustrative" tag.
MOTION: Left items check off on "case packet"; right items stamp in on "illustrative"; a handshake icon appears on "sponsor confirms".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "illustrative exercise values".
NARRATION: A word of honesty about every number you will hear today. The Pulse case packet gives us real context. About a hundred eighty check-ins per studio on a weekday, about two hundred fifty on weekends. Wi-Fi that exists but was not built for a business-critical system. A hard eight-month deadline. A fifth studio, Northside, to come. What the case packet does not do is fix the targets themselves. The two seconds, the ninety-five percent, the thirty-minute outage, all of those are illustrative exercise values. In a real project, the analyst proposes them, with reasons, and the sponsor confirms or changes them. That is a normal, healthy division of labor. The analyst brings the structure and the questions. The sponsor brings the business judgment about what a missed minute costs. If you ever catch yourself inventing a number and presenting it as a fact, stop and label it as a proposal.
TRANSITION: Dissolve.

### Scene 7  ·  06:07 to 07:08  ·  61 sec  ·  ~148 words
VISUAL: [slide] A table with requirement IDs N one to N four, each row showing target, family and the question it asks. Rows slide in one at a time.
MOTION: Row one writes in on "N one"; row two on "N two"; row three on "N three"; row four on "N four".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "N one", "N two", "N three", "N four" as letters and numbers. Spell "PBMS".
NARRATION: Here are the first four PBMS targets. N one, check-in is confirmed within two seconds for ninety-five percent of check-ins at the desk. It is a performance requirement, and it asks how many network round trips stand between the tap and the answer. N two, check-in keeps working through a thirty-minute Wi-Fi or Internet outage. Reliability, a close cousin of performance, and it asks what the tablet can do with no connection at all. N three, booking and check-in are available ninety-nine point five percent of the minutes in a thirty-day month. Availability, and it asks which single failure takes everything down. N four, no card numbers are stored in, or pass through, the PBMS. That is security and also a legal matter, because card data is governed by an industry standard and by the contract with the payment gateway. It asks which system actually touches the card.
TRANSITION: Push.

### Scene 8  ·  07:08 to 08:14  ·  66 sec  ·  ~159 words
VISUAL: [slide] The same table continues with N five, N six and N seven. A tag "cultural" appears on N seven with a note: front-desk turnover. A bracket joins N four with two family tags.
MOTION: Rows write in on "N five", "N six" and "N seven"; the two tags on N four appear on "more than one family".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "lost-tablet exposure". Spell "Northside".
NARRATION: Three more. N five, a lost tablet exposes at most that day's roster, and that roster is encrypted. Security, asking what data lives on a device that can be lost. N six, a fifth studio is added with no redesign. Operational, covering capacity and maintainability, and it asks whether a studio is data or structure. The case packet's Northside plan makes this one real. N seven, a new associate checks in unaided after a fifteen-minute walkthrough. That comes straight from the Pulse culture notes, where front-desk staff are mostly part-time students who turn over often. The textbook's cultural family lists things like customization, language and unstated norms. Learnability under turnover is a close relative, usually filed under usability. The exact label matters much less than the fact that it is written down. And as with N four, a requirement can sit in more than one family. The architecture does not care about the label. It cares about the target.
TRANSITION: Dissolve.

### Scene 9  ·  08:14 to 09:14  ·  60 sec  ·  ~146 words
VISUAL: [chart] A simple line showing four check-ins per minute against a ruler of server capacity far to the right, then the seven requirement labels glowing along a second axis labeled "quality demanded".
MOTION: The small load marker slides in on "four a minute"; the capacity ruler extends on "without effort"; the seven labels glow on "quality".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "four a minute" and "two hundred fifty".
NARRATION: One last observation before we design anything. Look at what is missing from that list of seven. There is no requirement about raw size. Do the arithmetic. Suppose all two hundred fifty weekend check-ins at one studio landed inside a single hour. That is about four a minute. Any modern server handles that without noticing. The PBMS is small in load and demanding in quality. That is typical of business systems, and it is why the nonfunctional requirements, not the transaction count, drive this architecture. When people hear architecture they picture big machines handling huge traffic. Here, the interesting design questions are about what happens when a link drops, when a device goes missing, when one of four studios becomes five, and when a new hire has fifteen minutes to learn the console. Those are quality questions, and they are what we map to decisions next.
TRANSITION: Dissolve.

### Scene 10  ·  09:14 to 09:35  ·  21 sec  ·  ~50 words
ROLE: recap
VISUAL: [slide] Recap card: "Adjective, then four parts, then percentile, then question".
MOTION: The four lines write in on "measure", "threshold", "percentile" and "question".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
NARRATION: Quick recap. A usable requirement has a quality, a measure, a threshold and a condition. A percentile target keeps the unlucky cases visible. Targets are proposals until the sponsor confirms them. The seven PBMS targets are about quality, not size, and each one asks a physical question of the architecture.
TRANSITION: Dissolve.

## SEGMENT 4 [content]: From requirement to decision
### Scene 11  ·  09:35 to 10:38  ·  63 sec  ·  ~153 words
VISUAL: [diagram-build] A four-link chain builds on the whiteboard: Requirement, Question, Lever, Decision, with the Pulse example N one under each link.
MOTION: The four links draw left to right on "requirement", "question", "lever" and "decision"; a return arrow draws on "and back".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "lever" as a design technique, not a physical lever.
NARRATION: A decision is justified when you can walk a chain from a stakeholder concern to a physical choice, and back again. Use four links. First, the requirement, which is the measurable target. Second, the question the architecture must answer. Third, the lever, which is a general technique that could answer the question. Fourth, the decision, which is the specific choice you make for Pulse, with its price. The reason to use all four is that people argue about decisions, but they should be arguing about requirements. If a developer proposes a cache and the sponsor asks why, you walk back along the chain. The cache answers a question about round trips, the round trips come from a response time target, and that target is something the sponsor confirmed. Now the sponsor is not arguing with a technology preference. The sponsor is arguing with their own requirement, and that is a much better conversation.
TRANSITION: Dissolve.

### Scene 12  ·  10:38 to 11:41  ·  62 sec  ·  ~150 words
VISUAL: [slide] Seven lever cards fan out: placement, replication, caching, isolation, encryption and access control, standardization, familiarity. Each has a one-line Pulse example.
MOTION: Cards deal out on "placement", "replication", "caching" and "isolation"; the last three slide in on "standardization".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "replication" as "run more than one copy".
NARRATION: You will reach for the same handful of levers again and again. Placement means moving a software function to a different node, which is what lecture thirteen A did with the four functions and the tiers. Replication means running more than one copy of something so that one failure does not stop the service. Caching means keeping a copy of data near the user so the user does not wait for a distant system. Isolation means putting a risky or regulated activity inside someone else's system so yours never touches it. Encryption and access control make captured data unreadable and limit who can reach it. Standardization means one shared structure for every site, so growth is adding rows instead of designing again. And familiarity means reusing interaction patterns people already know, so training stays short. Seven levers, and almost every Pulse decision today is one of them wearing a costume.
TRANSITION: Dissolve.

### Scene 13  ·  11:41 to 12:44  ·  63 sec  ·  ~153 words
VISUAL: [flow-animation] A check-in request travels from the tablet through Wi-Fi, Internet, load balancer, application server and database, and back, with a stopwatch growing; then a second path where the tablet answers from a local roster copy in a fraction of that time.
MOTION: The request arrow moves hop by hop on "five hops"; the stopwatch grows on "delay"; the short local path draws on "local roster".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "load balancer" clearly. Spell "decision D one".
NARRATION: Follow one chain all the way. N one wants a fast check-in at the desk. A check-in that works only by calling the cloud passes through the studio Wi-Fi, the Internet, a load balancer, the application server and the database, and then back. Every hop adds delay, and on a bad afternoon the Wi-Fi alone can add seconds. The same chain fails completely during an outage, which is exactly what N two forbids. One lever answers both questions, and it is caching. Decision D one puts today's roster, with each member's booking status, on the tablet, plus a queue of check-in events waiting to be sent. The tablet confirms the check-in against its own copy in a fraction of a second and syncs in the background. One decision, two requirements served. Hold on to that idea, because it is why the matrix we draw later has columns with more than one green cell.
TRANSITION: Dissolve.

### Scene 14  ·  12:44 to 13:55  ·  71 sec  ·  ~172 words
VISUAL: [side-by-side] Left, the Booking state machine fragment: Confirmed to CheckedIn on checkIn with the guard "on class day, before class end"; Confirmed to Cancelled on memberCancels. Right, a timeline: member cancels at one minute past, tablet check-in queued at two minutes past, server rejects with "needs review".
MOTION: Left transitions draw on "checkIn" and "memberCancels"; the timeline events appear on "cancelled", "queued" and "needs review".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "Confirmed, CheckedIn, Cancelled" as state names.
NARRATION: A careful analyst writes down the consequences of a decision immediately, so let us do that for D one. First, the roster is now a copy on a portable device. That strains N five, and we will come back to it. Second, the copy can be stale. A member who cancelled a minute ago still looks confirmed on the tablet. The Booking state machine tells you what to do. Confirmed moves to CheckedIn on the check-in event, with the guard that it is the class day and the class has not ended. Confirmed moves to Cancelled when the member cancels before class start. When the queued check-in reaches the server and the booking is already Cancelled, the server's state wins, and the desk sees a needs-review flag. Third, the queue holds only check-in events. A walk-in or a payment that needs the server waits for the connection. That limit is a decision too. The sponsor must hear that offline mode means checking in members who already booked, not running the whole studio.
TRANSITION: Dissolve.

### Scene 15  ·  13:55 to 14:52  ·  57 sec  ·  ~138 words
VISUAL: [chart] A thirty-day calendar strip showing forty-three thousand two hundred minutes, with a sliver for point five percent labeled two hundred sixteen minutes. Two more slivers for ninety-nine percent and ninety-nine point nine percent.
MOTION: The strip draws on "thirty-day month"; the first sliver highlights on "two hundred sixteen"; the other two appear on "ninety-nine percent" and "ninety-nine point nine".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "ninety-nine point five percent". Say "three hours thirty-six minutes".
NARRATION: Now N three. Ninety-nine point five percent availability. A thirty-day month has forty-three thousand two hundred minutes. Half a percent of that is two hundred sixteen minutes, or three hours thirty-six minutes of allowed downtime in the month. Look at the neighbors. Ninety-nine percent allows four hundred thirty-two minutes, which is seven hours twelve minutes. Ninety-nine point nine percent allows only forty-three point two minutes. Each extra nine is roughly ten times less downtime, from ninety-nine to ninety-nine point nine, and the cost of the architecture climbs with it. So a legitimate analyst question for the sponsor is which nine do you really need, and what does a missed minute cost the business? On a Saturday morning with a class starting every hour at four studios, that answer is not obviously the same as on a Tuesday afternoon.
TRANSITION: Dissolve.

### Scene 16  ·  14:52 to 16:08  ·  76 sec  ·  ~183 words
VISUAL: [diagram-build] Two small diagrams. First a chain of two boxes in series, each labeled ninety-nine point nine, with a combined label ninety-nine point eight. Second, two boxes in parallel each labeled ninety-nine, combined ninety-nine point nine nine. A warning banner shows the shared balancer and database.
MOTION: The series chain draws on "chain"; the parallel pair draws on "redundant pair"; the warning banner slides in on "single points of failure".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "ninety-nine point nine nine percent".
NARRATION: Two small rules explain most availability design. Rule one: parts in a chain, where each is needed, multiply. Two parts that are each up ninety-nine point nine percent of the time give a chain that is up about ninety-nine point eight percent of the time. A chain is always less available than its weakest part. Rule two: parts in a redundant pair, where either one can serve, fail together only when both are down. Two independent instances that are each up ninety-nine percent of the time are both down about one hundredth of one percent of the time, a pair availability of ninety-nine point nine nine percent. Treat these numbers as an illustration of the idea, not a promise. Real failures are not always independent, switching over takes a moment, and whatever sits in front of or behind the pair can still be a single point of failure. That is why the PBMS design pairs D two, two application instances, with D three, a standby database. Replicate one tier and leave another single, and you pay for resilience and do not receive it.
TRANSITION: Dissolve.

### Scene 17  ·  16:08 to 17:11  ·  63 sec  ·  ~152 words
VISUAL: [slide] A decision log table with two rows, D one and D two, and columns: answers, decision, alternative rejected, consequence, owner. A third row is blank and highlighted.
MOTION: The D one row writes in on "D one"; the D two row writes in on "D two"; the blank row pulses on "your turn".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "decision log" and "architecture decision record" once each.
NARRATION: Each decision earns a short record, in the spirit of lightweight architecture decision records. Four fields carry most of the value. Which requirement does it answer. Which options were considered. What does it cost, which means its consequences. And who owns the acceptance of that cost. For D one, the answers are N one and N two, the alternative rejected is always calling the server, and the consequences are that N five is strained, data can be stale, and walk-ins and payments need a connection. The owner is the operations lead. For D two, the answer is N three, the alternative is one bigger instance, the consequence is extra hosting cost and a need for sessions that do not depend on one instance, and the owner is the hosting partner. Keep the log beside the diagram. The diagram says what is deployed where. The log says why, and what you gave up.
TRANSITION: Dissolve.

### Scene 18  ·  17:11 to 17:32  ·  22 sec  ·  ~52 words
ROLE: recap
VISUAL: [slide] Recap card: "Chain, levers, one decision serves two, minutes of downtime, series and parallel, log".
MOTION: Lines write in on "chain", "levers", "minutes" and "log".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
NARRATION: Recap. Walk the chain from requirement to question to lever to decision. Seven levers cover most choices. One decision can serve several requirements, and each carries consequences. Availability is arithmetic: minutes of allowed downtime, chains that multiply, and pairs that need nothing shared. Write every decision in a log with its owner.
TRANSITION: Cut.

## SEGMENT 5 [pause]: Pause and try: one more nine
### Scene 19  ·  17:32 to 19:59  ·  146 sec  ·  ~64 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] Question card with a countdown clock: the sponsor's sticky note changed from ninety-nine point five to ninety-nine point nine.
MOTION: The sticky note flips on "one more nine"; the clock starts on "one hundred twenty seconds".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "ninety-nine point nine percent".
NARRATION: Pause the video and try this. After the budget talk, the sponsor says she wants ninety-nine point nine percent availability instead of ninety-nine point five. How many minutes of downtime does that allow in a thirty-day month? Which single part of the current design would worry you first? And what must change about how you patch the system? You have one hundred twenty seconds.
PAUSE: 120
QUESTION: The sponsor raises N three from 99.5% to 99.9% availability in a 30-day month of 43,200 minutes. How many minutes of downtime does 99.9% allow? Which one part of the current design (two application instances, one load balancer, a database with a standby) would you worry about first? What must change about how you patch?
REVEAL: 99.9% allows 43.2 minutes, five times less than the 216 minutes at 99.5%. The lone load balancer is the first worry, because it is a single point of failure in front of the redundant pair. Promoting the standby database must also fit inside the allowance. Patching must be rolling, one instance at a time, so planned maintenance never takes both offline.
TRANSITION: Dissolve.

### Scene 20  ·  19:59 to 21:04  ·  65 sec  ·  ~157 words
VISUAL: [diagram-build] The PBMS chain drawn as boxes: balancer, two instances, database, standby. The balancer turns amber and a second balancer ghosts in; a maintenance arrow patches one instance at a time with a green tick.
MOTION: The minutes comparison appears on "forty-three point two"; the balancer turns amber on "load balancer"; the rolling patch arrows move on "one at a time".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "rolling patch".
NARRATION: Here is the walkthrough. Ninety-nine point nine percent of forty-three thousand two hundred minutes leaves forty-three point two minutes. That is five times less than the two hundred sixteen the sponsor had before. Now ask where one failure still stops everything. The two application instances are a pair, and the database has a standby. But the load balancer in front of them is single. If it fails, the pair is unreachable, and a pair nobody can reach is no pair at all. A managed balancing service that is itself redundant, or a second balancer, is the likely answer. Next, the standby has to take over inside the allowance, so failover time is now part of the requirement. And planned maintenance counts as downtime unless you avoid it. With two instances you patch one at a time, a rolling patch, and users never notice. Finally, tell the sponsor the price, and ask what a missed minute is worth.
TRANSITION: Cut.

## SEGMENT 6 [content]: Trade-offs and the trace matrix
### Scene 21  ·  21:04 to 22:04  ·  60 sec  ·  ~145 words
VISUAL: [diagram-build] The figure w13b-nfr-trace.svg builds in: first the column headers N one to N seven, then the row labels D one to D eight, then the green cells, then the amber cells.
MOTION: Columns appear on "requirements"; rows appear on "decisions"; green cells fill on "serves"; amber cells fill on "strains".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "trace matrix" and "serves and strains".
NARRATION: Now the picture that ties the first half of the lecture together. This is the trace matrix. The columns are the seven requirements, the rows are eight architecture decisions, and the cells tell you how they relate. A green cell means the decision serves the requirement, meaning it moves the system toward the target. An amber cell means the decision strains the requirement, meaning it makes some other target harder to hit. The word strain matters. No decision is free. Every choice that makes one thing better makes some other thing harder, and an architecture that shows only green cells is an architecture where the costs have not been found yet. A trace matrix with two kinds of mark forces you to look for costs, and it takes thirty seconds to read, which is far less than a page of prose describing the same facts.
TRANSITION: Dissolve.

### Scene 22  ·  22:04 to 23:09  ·  65 sec  ·  ~157 words
VISUAL: [diagram-build] On the matrix, a column is highlighted in blue for N three and another for N one and N two; then a row is highlighted for D one with two green cells and one amber.
MOTION: A column highlights on "by columns"; N one and N two glow on "carrying two promises"; the D one row highlights on "by rows".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "D one" and "N two".
NARRATION: Read it by columns first. Every requirement should have at least one green cell. A column with none is a requirement nobody designed for, and you should find it before the auditor does. Notice N one and N two rest only on D one, so that single cache is carrying two promises. If the sponsor ever drops N two, the cache is still justified by N one. That is useful to know before a budget meeting. Now read by rows. A row with only green cells deserves suspicion, because you may have missed its cost. The rows with amber cells are where the real design thinking happened. D one, the roster cache, has two green cells and one amber. D eight, the encryption and access control row, has two green cells and no amber, and that is believable because it is mostly a hygiene decision. Even then, ask what it costs in effort, not just in friction.
TRANSITION: Dissolve.

### Scene 23  ·  23:09 to 24:06  ·  58 sec  ·  ~139 words
VISUAL: [side-by-side] Left, D one beside N five: a tablet with a roster copy and a padlock missing. Right, D five beside N seven: an associate tapping a PIN screen again and again with a stopwatch.
MOTION: The tablet drops out of a bag on "lost"; the PIN screen repeats on "again and again".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "auto-lock".
NARRATION: Four tensions live in the PBMS matrix, and you should know them by heart. First, D one strains N five. The cache that makes check-in fast and outage-proof is also a copy of member data on a device that can be left in a taxi. Second, D five strains N seven. D five is the encrypted cache with auto-lock and remote wipe, and it protects a lost tablet very well. But auto-lock means an associate unlocks the screen many times a shift, and a new hire with fifteen minutes of training feels every one of those unlocks. This one is a good reminder that a security control is also a usability cost. The two tensions are neighbors: D five exists because of the first one, and creates the second one. Decisions come in chains, and so do their consequences.
TRANSITION: Dissolve.

### Scene 24  ·  24:06 to 25:08  ·  62 sec  ·  ~150 words
VISUAL: [side-by-side] Left, D six: a single shared deployment serving four studio icons, one failure bolt hitting all four. Right, D seven: a browser console and a note "offline storage can be cleared".
MOTION: The four studios light up together on "one failure"; the browser storage note appears on "cleared or limited".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "blast radius" once and explain it.
NARRATION: The other two tensions. D six strains N three. D six says a studio is a row of data, not a copy of the system, and that is exactly how Northside gets added without a redesign, which serves N six. But one shared deployment means one failure reaches all four studios at once. Engineers call that the blast radius, the size of the area a single failure affects. D seven strains N two. A browser console that looks like the booking page is easy to learn and needs nothing installed, which serves N seven and N six. But offline use leans on the browser's storage, and a browser is free to clear or limit it. So the same design choice that helps the new associate puts the outage promise at risk. None of these tensions is a reason to reject the decision. They are reasons to look straight at it.
TRANSITION: Dissolve.

### Scene 25  ·  25:08 to 26:16  ·  67 sec  ·  ~163 words
VISUAL: [slide] Three cards: "Compensate", "Relax", "Accept and record", each with a Pulse example: D five for D one, a changed lock time for N five, a log entry for D five against N seven.
MOTION: Cards deal in on "compensate", "relax" and "accept and record"; a red stamp reading "never hide it" lands on "never".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "compensating decision".
NARRATION: When two requirements pull against each other you have exactly three honest options. One, add a compensating decision. D one strains N five, so D five encrypts the cache and allows a remote wipe. D six strains N three, so D two and D three remove the single points of failure inside the one deployment. This is the best option whenever it is affordable. Two, relax or re-aim a target. If remote wipe proves impractical, the sponsor may accept at most that day's roster, encrypted, with a four-hour lock as the new N five. That is a legitimate move only when the sponsor makes it knowingly. Three, accept and record. D five strains N seven and nothing removes it. So you shorten the unlock steps with a studio PIN, you teach it in the walkthrough, and you log the trade-off with an owner. An accepted tension that is written down is a managed risk. One that is not written down is a surprise.
TRANSITION: Dissolve.

### Scene 26  ·  26:16 to 27:23  ·  67 sec  ·  ~162 words
VISUAL: [whiteboard] A short dialogue script on the whiteboard: three questions to the sponsor, with the answers filled in as Pulse-flavored examples that are marked "hypothetical".
MOTION: Question one writes in on "how likely"; question two on "who is affected"; question three on "what would you accept".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "hypothetical" before each sample answer.
NARRATION: How do you decide between those three options in practice? You ask the sponsor three questions, and you ask them in plain language. First, how likely is the bad thing? For a lost tablet, ask how often equipment goes missing at a front desk, and what the answer would be for a tablet that is always on a counter. Second, who is affected and how badly? A lost day's roster touches members who booked that day, and their names and class times are the exposure. Third, what would you accept? If Renee says she can live with an encrypted roster that unlocks for four hours but cannot live with an unencrypted one, you have just found the line between relaxing a target and breaking a promise. Write her answer in the log in her words. The goal is not to push the decision up the hierarchy. The goal is to put the choice in front of the person who owns the consequence.
TRANSITION: Dissolve.

### Scene 27  ·  27:23 to 28:23  ·  60 sec  ·  ~145 words
VISUAL: [screen-recording] The nfr-architecture-mapper widget: all eight decisions are ticked one by one, the status chips change, and the budget slider is dragged down while the best-fit button is pressed.
MOTION: Ticks switch on at "tick D one"; status chips change on "met with tension"; the slider drags on "effort budget"; best-fit fires on "best fit".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "nfr-architecture-mapper" as "the N F R architecture mapper". Spell "effort points" as illustrative.
NARRATION: Let me show you how to practice this in the page widget called the requirements-to-architecture mapper. Start with nothing ticked. All seven requirements read unmet. Tick D four, the gateway-hosted payment form, and N four turns green. Tick D one, the roster cache, and N one and N two turn green, but N five shows a strain and it reads unmet and strained. Add D five and the strain is handled. Now tick D seven and watch N two change to met with tension. The effort points on each decision are an illustrative assumption, not dollars, but they are useful. Drag the effort budget down and press best fit, and the widget searches every combination for the most requirements met within the budget. Try it, and notice which decisions survive a tight budget. Then press a requirement name to read the reasons behind each cell.
TRANSITION: Dissolve.

### Scene 28  ·  28:23 to 29:26  ·  64 sec  ·  ~154 words
VISUAL: [slide] Two cards. Left: "Dependencies": D five protects what D one creates. Right: "Priorities": budget ceiling, eight-month deadline, ranked requirements.
MOTION: The dependency arrow draws on "protects"; the budget and calendar icons appear on "three hundred ten thousand dollars" and "eight months".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "three hundred ten thousand dollars".
NARRATION: Two more observations. First, decisions depend on each other. D five encrypts a cache that D one creates. Without D one, D five protects nothing here, and the mapper warns you. Always ask whether a decision is a free-standing choice or a compensation for another. Second, priorities decide which tension you resolve first. The case packet sets a one-time budget ceiling of three hundred ten thousand dollars, with hosting kept in a separate operating line, and a hard deadline of eight months. Effort is scarce. So you rank the requirements with the sponsor and spend on the ones that cannot be missed. Booking and check-in available on Saturday is probably one of them. A slightly longer unlock step may not be. Notice that ranking is a business judgment. Your role as analyst is to make the trade visible and to see that the person who owns the consequence is the person who accepts it.
TRANSITION: Dissolve.

### Scene 29  ·  29:26 to 29:45  ·  19 sec  ·  ~45 words
ROLE: recap
VISUAL: [slide] Recap card: "Serve and strain. Columns, then rows. Compensate, relax, accept and record."
MOTION: The three phrases write in on "serve and strain", "columns" and "accept".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
NARRATION: Recap. Every decision serves some requirements and strains others. Read the matrix by columns for gaps and by rows for hidden costs. Handle each tension by compensating, relaxing the target, or accepting and recording it. Decisions depend on each other, and priorities decide the order.
TRANSITION: Dissolve.

## SEGMENT 7 [content]: Deployment diagram workshop: building the diagram
### Scene 30  ·  29:45 to 30:44  ·  59 sec  ·  ~143 words
VISUAL: [slide] A mini legend: a three-dimensional box with the device keyword, a nested box with the execution environment keyword, a rectangle with the artifact keyword, a labeled line, a multiplicity, and a dashed region.
MOTION: Each symbol draws on "node", "execution environment", "artifact", "path", "multiplicity" and "dashed region".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "keyword in angle quotes". Spell "execution environment".
NARRATION: Lecture thirteen A covered the notation in detail, so here is only what the workshop uses. A node is a three-dimensional box with a keyword, device for physical hardware, and execution environment for a software platform that hosts other software, such as a browser or a database management system. An artifact is a rectangle marked with the artifact keyword, placed inside the node that runs it. A communication path is a line between nodes, labeled with its protocol or medium. A multiplicity such as one to many shows how many instances exist. Keywords sit in angle quotes, like device. One honest note about the dashed region that marks what Pulse hosts. That is a drawing convention, not a formal UML element, so label it. And components such as BookingService belong on a component diagram. The deployment diagram shows the artifact that packages them.
TRANSITION: Dissolve.

### Scene 31  ·  30:44 to 31:48  ·  64 sec  ·  ~154 words
VISUAL: [whiteboard] Seven numbered steps appear down the whiteboard, with the first three highlighted: collect constraints, list what must be deployed, name the nodes.
MOTION: Steps write in on "one", "two" and "three"; a checklist ticks on "constraints".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "seven workshop steps".
NARRATION: Now the workshop. Seven steps, run in order, and a team can do them in thirty minutes. Step one, collect the constraints. List the nonfunctional targets that affect placement, N one to N seven in our case, and draw nothing yet. This stops the common habit of sketching boxes first and justifying them later. Step two, list what must be deployed. Name the software pieces from the design: the booking page, the check-in console, the manager dashboard, the application package, the report job, the database schema, and the roster-and-queue copy that D one needs. Step three, name the nodes. For each piece ask where it runs. Group pieces that run on the same machine and platform, give each machine a device node and each platform an execution environment. The test for step three is simple. If you cannot say what machine an item runs on, you do not yet have a design for it.
TRANSITION: Dissolve.

### Scene 32  ·  31:48 to 32:47  ·  59 sec  ·  ~143 words
VISUAL: [whiteboard] The seven steps remain; steps four to seven are now highlighted: place artifacts, draw and label paths, mark the boundary, test and document.
MOTION: Steps write in on "four", "five", "six" and "seven"; the boundary draws on "boundary".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "multiplicities".
NARRATION: Step four, place the artifacts. Put each artifact inside the execution environment that runs it. Step five, draw and label the paths. Connect nodes that talk. Label every line with its protocol or medium, and add multiplicities wherever more than one instance exists. Step six, mark the boundary. Show what Pulse deploys and operates, and draw the systems owned by others outside it. This is where the payment gateway goes outside the line, and where you remember that outside the line does not mean absent. It means dependent. Step seven, test and document. Walk failure scenarios against the drawing, then record the decisions and trade-offs in the log. We will do step seven in the next section. Notice how the order protects you. Constraints come first so the diagram serves them, and testing comes last so the diagram is checked rather than admired.
TRANSITION: Dissolve.

### Scene 33  ·  32:47 to 33:53  ·  66 sec  ·  ~159 words
VISUAL: [diagram-build] The figure w13b-pbms-deployment.svg builds in passes. Pass one: the three client devices at the top. Pass two: the studio router, the Wi-Fi label and the multiplicity.
MOTION: Three devices appear on "phone", "tablet" and "laptop"; the router appears on "studio network"; the one-to-many multiplicity writes in on "more than one tablet".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "member phone", "front-desk tablet" and "manager laptop".
NARRATION: Now let us build the PBMS diagram in six passes, and watch the figure grow. Pass one, the clients. Three kinds of device reach the PBMS. A member's phone runs a web browser with the booking page. The front-desk tablet runs a browser with the check-in console and the roster-and-queue artifact that D one requires. A manager's laptop runs a browser with the dashboard. Each client is a device holding an execution environment holding artifacts, and none holds business rules or database credentials. Pass two, the studio network. The tablet does not reach the Internet by itself. It goes through the studio Wi-Fi router, one per studio, four now and five with Northside. The multiplicity one to many near the tablet says a studio may have more than one tablet. This pass makes the case packet's warning visible. Connectivity at the studio is a link in the chain, and it is labeled so a reviewer can think about it.
TRANSITION: Dissolve.

### Scene 34  ·  33:53 to 34:55  ·  62 sec  ·  ~149 words
VISUAL: [diagram-build] The diagram continues: pass three adds the dashed cloud boundary, the load balancer and the application server with two instances; pass four adds the database server and the standby with the sync path.
MOTION: The dashed region draws on "cloud boundary"; two instances appear on "two instances"; the database and standby appear on "standby".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "virtual machine, or VM". Say "structured query language, or SQL" and "transport layer security, or TLS".
NARRATION: Pass three, the cloud boundary and the application tier. Inside the dashed region sit a load balancer and an application server virtual machine, a VM, running two instances of the application runtime. The runtime hosts two artifacts, the application package and the report job. The labels one and two on the link say one balancer in front of two instances. That is D two on the page. Pass four, the data tier. The application server reaches the database server over structured query language, SQL, carried over transport layer security, TLS. The database server runs a relational database management system holding the schema, and a standby database with the same schema stays in step through a synchronization path. That is D three. Notice that nothing about the database is exposed to the tablet or the phone. Everything goes through the application server, which is where business rules and credentials belong.
TRANSITION: Dissolve.

### Scene 35  ·  34:55 to 35:55  ·  60 sec  ·  ~146 words
VISUAL: [diagram-build] Pass five adds the payment gateway and notification provider in amber outside the boundary with HTTPS API paths; pass six runs a checklist overlay: every line labeled, every artifact inside a node, legend explained.
MOTION: The amber nodes appear on "outside the boundary"; paths draw on "HTTPS"; the checklist ticks on "every line".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "Hypertext Transfer Protocol Secure, or HTTPS".
NARRATION: Pass five, the outside world. The payment gateway and the notification provider are amber nodes outside the boundary, reached by Hypertext Transfer Protocol Secure, HTTPS, API calls. Pulse deploys nothing there. Drawing them is not decoration. They are dependencies Pulse does not control, and D four, the gateway-hosted payment form, relies on the first one. If the gateway goes down, renewals wait, and your diagram should make that visible. Pass six, labels and multiplicities. Check that every line has a label, that every artifact sits inside a node, and that the legend explains your color use. Colors help the reader, but the keywords and shapes carry the meaning, so the diagram must still be correct in black and white. When you finish pass six, put the diagram next to the trace matrix and check that every green cell has something on the drawing to point at.
TRANSITION: Dissolve.

### Scene 36  ·  35:55 to 37:00  ·  65 sec  ·  ~156 words
VISUAL: [slide] Four path labels on the finished diagram are highlighted in turn, each with a side note: Wi-Fi, HTTPS, SQL over TLS, synchronization.
MOTION: Each label lights up on "Wi-Fi", "HTTPS", "SQL over TLS" and "synchronization"; a reviewer icon nods on "check".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Write "SQL over TLS" on screen. SQL and TLS were expanded earlier in this lecture.
NARRATION: Take a moment over those path labels, because they are doing more work than they look like. A label tells a reviewer what questions to ask. Wi-Fi says the first hop is local, shared with other devices, and the least reliable link in the whole chain, so ask what the tablet does when it drops. HTTPS says traffic crosses the public Internet and is encrypted in transit, so ask where the certificates live and who renews them. SQL over TLS says the application server speaks to the database inside the hosting environment and the connection is encrypted, so ask who holds the database credentials and whether anyone else can reach that path. Synchronization between the database and its standby says the standby might lag a little, so ask how much lag the sponsor can accept at the moment of failover. One short word on a line turns an unexplained link into a list of reasonable questions.
TRANSITION: Dissolve.

### Scene 37  ·  37:00 to 38:03  ·  64 sec  ·  ~154 words
VISUAL: [slide] A four-row specification table: tablet, studio router, application server VM, database server, with illustrative minimums and a column "why this much".
MOTION: Rows write in on "tablet", "router", "application server" and "database server"; an "illustrative" stamp lands on "assumptions".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "four gigabytes" and "sixteen gigabytes". Say "illustrative assumptions".
NARRATION: A diagram names the nodes. A specification sizes them, so a vendor can price them. For each node write a minimum specification and a reason. These values are illustrative assumptions, to be confirmed by load testing and vendor quotes. A front-desk tablet: a current mainstream tablet, four gigabytes of memory, sixty-four gigabytes of storage, device encryption on and managed enrollment. Enrollment is what makes the remote wipe of D five possible. A studio router: business-grade, with a guest network kept separate from the staff network, so members' phones do not share a network with the check-in tablet. An application server virtual machine: two virtual processors and eight gigabytes of memory per instance, two instances. The second instance is there for D two, not for speed. A database server: four virtual processors, sixteen gigabytes, encrypted solid-state storage, plus a standby of the same size, because the standby must carry the full load after a failover.
TRANSITION: Dissolve.

### Scene 38  ·  38:03 to 38:22  ·  18 sec  ·  ~44 words
ROLE: recap
VISUAL: [slide] Recap card: "Seven steps. Six passes. Labeled paths. A boundary. A specification."
MOTION: The five phrases write in on "seven steps", "six passes", "labeled", "boundary" and "specification".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
NARRATION: Recap. Run the seven workshop steps in order, constraints first and tests last. Build the PBMS diagram in six passes: clients, studio network, application tier, data tier, outside systems, labels. Mark the boundary, label every path, and size every node with an illustrative specification.
TRANSITION: Dissolve.

## SEGMENT 8 [pause]: Pause and try: Northside opens
### Scene 39  ·  38:22 to 40:11  ·  109 sec  ·  ~47 words  ·  includes 90 sec silent pause
VISUAL: [pause-card] Question card with a countdown clock and the finished PBMS diagram faded in the background with a new studio badge labeled Northside.
MOTION: The Northside badge drops in on "Northside"; the clock starts on "ninety seconds".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "Northside".
NARRATION: Pause the video and try this. Northside opens. Using the finished PBMS deployment diagram, say exactly what you add, what you change, and what you leave alone. Then say which requirement you are really checking. Be specific about the nodes and the multiplicities. You have ninety seconds.
PAUSE: 90
QUESTION: Northside, the fifth studio, opens. On the finished PBMS deployment diagram, what do you add, what do you change, and what do you leave alone? Which requirement are you checking, and which other requirement does the change touch?
REVEAL: Add one studio Wi-Fi router and its front-desk tablets (the 1..* multiplicity already covers them), and a studio row in the data. Change the router note from four to five. Leave every cloud node alone: load balancer, application instances, database and standby. N6 is the requirement checked. N3 is also touched, because one more studio now sits inside the shared deployment's blast radius.
TRANSITION: Dissolve.

### Scene 40  ·  40:11 to 41:16  ·  65 sec  ·  ~157 words
VISUAL: [side-by-side] Left, the diagram before: four router icons. Right, after: five, with Northside highlighted and the cloud boundary untouched, plus a small amber flag on N three.
MOTION: The fifth router and tablets draw on "one more router"; the cloud boundary glows unchanged on "leave alone"; the amber flag appears on "blast radius".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "blast radius".
NARRATION: Here is the answer. You add one studio Wi-Fi router for Northside and the front-desk tablets that go with it. The multiplicity one to many already says a studio can have several tablets, so the notation does not change. You add a studio row to the data, because under D six a studio is data. You change the note beside the router from four now to five. And you leave every cloud node alone, the balancer, both application instances, the database and the standby. That is the whole point of N six, and the diagram proves it by what does not change. If your answer needed a new copy of the application, N six would fail. One more thing to say out loud. The change touches N three as well, because Northside now lives inside the blast radius of the one shared deployment. The new studio does not break availability. It raises the stakes of protecting it.
TRANSITION: Cut.

## SEGMENT 9 [content]: Deployment diagram workshop: testing the diagram
### Scene 41  ·  41:16 to 42:16  ·  60 sec  ·  ~146 words
VISUAL: [slide] A three-column template on the whiteboard: "Scenario", "What fails on the drawing", "Requirement under test". The first row is filled with a sample.
MOTION: The columns write in on "scenario", "what fails" and "requirement"; a magnifier moves over the diagram on "walk it".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "failure walkthrough".
NARRATION: Step seven of the workshop is testing, and the test is a failure walkthrough. A deployment diagram is a model of failure as much as a model of structure. Take a scenario, find the node or the path on the drawing that fails, say what the user experiences, and name the requirement under test. Do it in a table with three columns, scenario, what fails on the drawing, and requirement under test. The method matters because it is cheap. You are not building anything. You are pointing at a picture and asking what happens next. A team that does ten of these in half an hour finds problems that would otherwise appear in production, and the problems are found by asking about the physical world, not by reading the code. If you cannot point at the thing that fails, your diagram is not detailed enough yet.
TRANSITION: Dissolve.

### Scene 42  ·  42:16 to 43:18  ·  62 sec  ·  ~150 words
VISUAL: [flow-animation] The PBMS diagram with the Harbor tablet-to-router path flashing red; a check-in event drops into the tablet's queue; later the path turns green and the queue drains upward. Then one application instance greys out and traffic flows through the other.
MOTION: The Wi-Fi path flashes red on "Harbor loses Wi-Fi"; the queue drains on "link returns"; one instance greys out on "patch".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "Harbor". Say "N one" and "N two".
NARRATION: First scenario. The Harbor studio loses Wi-Fi for twenty minutes. On the drawing, the Wi-Fi path between the tablet and the router fails. Because the tablet holds the roster and the queue, it keeps checking in booked members from its own copy, and it queues the events. When the link returns, the queue syncs upward and the server applies the transitions. The requirements under test are N two directly, and N one, because the desk answer never waited for the network. Second scenario. One application instance crashes during a patch. On the drawing, one of the two instances behind the load balancer goes dark. The balancer sends traffic to the other, and users notice nothing. The requirement under test is N three. Notice that in both scenarios the diagram does the explaining. You point to a path or to a node, and the answer follows from the structure you drew.
TRANSITION: Dissolve.

### Scene 43  ·  43:18 to 44:22  ·  63 sec  ·  ~153 words
VISUAL: [slide] Three more rows appear in the walkthrough table: primary database fails, payment gateway is down, tablet left in a taxi.
MOTION: Rows write in on "primary database", "payment gateway" and "taxi"; a remote-wipe icon pulses on "wipe".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "remote wipe" and "audit log".
NARRATION: Three more scenarios. The primary database fails. On the drawing the database server goes dark, and the standby is promoted. Booking is briefly unavailable during the switch, which is why failover time belongs in the requirement. N three is under test. The payment gateway is down. The external node fails, bookings and check-ins continue, and renewals wait. Because of D four, PBMS handles no card data either way, so there is nothing to protect or lose, and N four holds. A tablet is left in a taxi. The tablet node is gone. The roster on it is encrypted, it contains at most that day's data, and a remote wipe is sent. The audit log lists what that tablet's session could reach. That tests N five. Notice that every row has a requirement in the last column. If a scenario tests nothing, drop it. If a requirement is tested by no scenario, write one.
TRANSITION: Dissolve.

### Scene 44  ·  44:22 to 45:25  ·  64 sec  ·  ~154 words
VISUAL: [whiteboard] Two more walkthrough rows are added to the table: "A new hire's first shift" and "Northside opens", each connected to a requirement chip, N seven and N six.
MOTION: The new-hire row writes in on "first shift"; the Northside row on "opens"; a stopwatch ticks fifteen minutes on "fifteen-minute walkthrough".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "first shift".
NARRATION: Notice that all the scenarios so far are technical failures. A good set of walkthroughs also covers the human requirements, or the cultural one never gets tested. N seven says a new associate checks in unaided after a fifteen-minute walkthrough. So write a scenario for it. A new hire starts a Saturday shift, gets fifteen minutes of walkthrough, and then faces the first queue. What on the drawing matters? The browser console, which looks like the booking page the associate already knows, and the auto-lock from D five, which adds an unlock step. The scenario does not need the diagram to answer it. It tells you what to put in the usability test plan: time a new volunteer through the walkthrough and watch the unlock. In the same table, add Northside opening, which tests N six. A set of scenarios should touch every requirement at least once, including the ones that are about people.
TRANSITION: Dissolve.

### Scene 45  ·  45:25 to 46:22  ·  56 sec  ·  ~136 words
VISUAL: [side-by-side] Left, a finding card: "Report job shares the application VM". Right, a three-way update: diagram, matrix, log with arrows.
MOTION: The finding card stamps on "finding"; the three update arrows draw on "diagram", "matrix" and "log".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "report job".
NARRATION: A walkthrough that finds nothing should make you suspicious. A good one produces findings. Look at the report job on our diagram. It shares the application virtual machine with the application package. Ask what happens when a manager runs a heavy monthly utilization report during Saturday check-in. The report competes for the same processors as the check-in requests. That finding is not a drawing error. It is a design weakness that the picture made visible, and we will fix it in the worked example. The discipline is this. Every finding changes three things together: the diagram, the trace matrix and the decision log. If you fix only the drawing, the log still describes the old design. If you fix only the log, the next reviewer will find the old drawing and wonder which one is right.
TRANSITION: Dissolve.

### Scene 46  ·  46:22 to 47:23  ·  61 sec  ·  ~148 words
VISUAL: [diagram-build] The figure w13b-six-errors.svg builds panel by panel: panels one to three appear with red markers and green fix lines.
MOTION: Panel one writes in on "straight to the database"; panel two on "class as a node"; panel three on "someone else's system".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "BookingService".
NARRATION: Now the six drawing errors that reviewers find again and again. Number one, the tablet talks straight to the database. Business rules and database credentials would then live on a device in a studio. Route the path through the application server. Number two, a class drawn as a node. BookingService is a component, a piece of software design. On a deployment diagram you show the artifact that packages it, placed on a node that can run it. Number three, someone else's system sits inside your boundary. The payment gateway is run by another organization. Draw it outside, with a labeled path. Pulse deploys nothing on it and does not run it. The test for number three is to ask who gets paged at three in the morning if it breaks. If the answer is not Pulse, it belongs outside the line, though it still belongs on the picture.
TRANSITION: Dissolve.

### Scene 47  ·  47:23 to 48:26  ·  63 sec  ·  ~152 words
VISUAL: [diagram-build] Panels four to six appear: unlabeled path with a question mark, one box called Server holding three artifacts, and a deploy arrow pointing the wrong way.
MOTION: Panel four writes in on "no protocol"; panel five on "one box"; panel six on "wrong way".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "deploy dependency".
NARRATION: Number four, a communication path with no protocol. Label every path, whether HTTPS, Wi-Fi or SQL over TLS. The label is what lets a reviewer check speed and security, and a bare line invites everyone to imagine a different protocol. Number five, one box called Server holds everything. Website, application and database schema side by side in one node. Separate nodes or execution environments for web, application and database, so that failure, patching and security can be reasoned about one role at a time. Number six, the deploy arrow points the wrong way. A deployment dependency runs from the artifact to the node it is deployed on. Or, better, nest the artifact inside the node and skip the arrow, which says the same thing more cleanly. That last one is the easiest to get wrong, because most arrows in a diagram point from the thing that needs to the thing that provides.
TRANSITION: Dissolve.

### Scene 48  ·  48:26 to 49:23  ·  57 sec  ·  ~138 words
VISUAL: [side-by-side] Three documents laid side by side: the diagram, the trace matrix and the decision log, with a link drawn between a standby database on the diagram, a green cell for N three on the matrix and a D three row in the log.
MOTION: The three documents slide in on "diagram", "matrix" and "log"; the link lights up on "must agree".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "architecture baseline".
NARRATION: Finish every workshop with three deliverables, the diagram, the trace matrix and the decision log, and make sure they agree. If the diagram shows a standby database, the log has a D three entry and the matrix has a green cell for N three. Teams that keep the three in step find that reviews are short, because a reviewer can start from any one and check the others. Teams that let them drift apart find that every review begins with the same sentence. Which one is right? Put all three in the project repository as the architecture baseline. The construction team will build from them, the testers will derive nonfunctional test cases from the log, and the hosting partner will price from the specification. They are a small set of documents that do a surprising amount of work.
TRANSITION: Dissolve.

### Scene 49  ·  49:23 to 49:42  ·  19 sec  ·  ~45 words
ROLE: recap
VISUAL: [slide] Recap card: "Walk failures. Every finding updates three documents. Six errors. Three deliverables in agreement."
MOTION: Lines write in on "walk failures", "three documents" and "six errors".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
NARRATION: Recap. Test the diagram with failure walkthroughs, each tied to a requirement, including the human ones. Every finding updates the diagram, the matrix and the log together. Watch for the six common errors, and keep the three deliverables in agreement before anyone builds from them.
TRANSITION: Dissolve.

## SEGMENT 10 [example]: Pulse Fitness worked example: from seven targets to a signed baseline
### Scene 50  ·  49:42 to 50:40  ·  59 sec  ·  ~142 words
VISUAL: [whiteboard] The running Pulse Fitness whiteboard returns with the seven targets pinned at the left and a steering-meeting timeline across the top with five steps.
MOTION: The seven targets pin on "seven targets"; the timeline draws on "five steps"; step one highlights on "confirm".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "Renee Okafor". Say "systems analyst".
NARRATION: Let us run the whole path on the Pulse case. You are the systems analyst. The sponsor, Renee Okafor, wants an agreed architecture baseline before construction ramps up, whatever mix of build, buy and outsource the design strategy produces. You have the seven illustrative targets. Step one is to confirm them. At the steering meeting you present N one to N seven with their percentiles and thresholds, and you ask the sponsor and the four studio managers to confirm or change them. Suppose the Harbor manager reports, as a hypothetical for this exercise, that the studio's Wi-Fi sometimes drops for a stretch of minutes, and everyone agrees that Saturday morning is the busiest time. That confirms N two as a requirement rather than a nicety, and it echoes the case packet's warning that the networks were not built for a business-critical system.
TRANSITION: Dissolve.

### Scene 51  ·  50:40 to 51:40  ·  60 sec  ·  ~144 words
VISUAL: [chart] The trace matrix with four amber cells circled; beside each, a small tag: compensate, compensate, accept, accept, and an owner name.
MOTION: The four circles draw on "four amber cells"; the tags write in on "compensate" and "accept"; owners appear on "owner".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "studio PIN".
NARRATION: Step two, propose the decisions and record the tensions. You propose D one to D eight and show the matrix. You point at the four amber cells and give each tension an owner and one of the three handling options. D one against N five is handled by D five, which encrypts the cache and allows a remote wipe. D six against N three is handled by D two and D three, which remove the single points of failure inside the shared deployment. D five against N seven cannot be removed, so it is accepted and logged, with a studio PIN to shorten the unlock. D seven against N two is accepted as well, and an offline test is added to the test plan, so the browser-storage risk is checked before launch and not discovered on a Saturday. Four tensions, four owners, nothing hidden.
TRANSITION: Dissolve.

### Scene 52  ·  51:40 to 52:34  ·  54 sec  ·  ~131 words
VISUAL: [diagram-build] The finished PBMS diagram. A red outline circles the lone load balancer, then the report job sitting in the application VM, then an empty space where "backup restore" ownership should be noted.
MOTION: The balancer outline appears on "lone load balancer"; the report job outline on "report job"; a question mark on "who restores".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "point-in-time backup".
NARRATION: Step three, draw the diagram and walk it. You follow the seven steps and produce the figure. During the failure walkthrough the team finds three things. First, the load balancer is a single point of failure, the same finding the pause exercise gave us. Second, the report job shares the application virtual machine, so a heavy monthly report could slow check-in at the busiest moment. Third, the diagram shows a standby database but does not say who restores from a point-in-time backup if both copies are damaged, or how long that would take. That third finding is not about nodes at all. It is an operating responsibility, and it goes in the log with an owner. A diagram cannot answer everything. What it can do is make the missing answer obvious.
TRANSITION: Dissolve.

### Scene 53  ·  52:34 to 53:33  ·  59 sec  ·  ~142 words
VISUAL: [side-by-side] Before and after: report job inside the application VM versus a separate report instance with a dashed read path to the standby database; a note says the figure shows the baseline before the change.
MOTION: The report job slides out on "its own instance"; the read path draws on "reads from the standby"; the log row updates on "log".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "read-only".
NARRATION: Now fix what you found. Move the report job to its own instance and have it read from the standby database. Three things improve at once. Reports no longer compete with check-in for processors. The standby, which was idle insurance, becomes a working asset. And N one is better protected on Saturdays because the heavy work is somewhere else. The cost is real. The reporting instance needs a read-only path to the standby and some care that reports can tolerate data that lags a moment behind. Record the change in the log, update the matrix, and redraw the diagram. The figure in this lecture shows the baseline before that change, with the report job still on the application virtual machine, so that you can see the problem you were asked to find. In your own work you would show the corrected drawing.
TRANSITION: Dissolve.

### Scene 54  ·  53:33 to 54:33  ·  60 sec  ·  ~145 words
VISUAL: [slide] A cost split table: one-time items on the left, tablets and routers; recurring items on the right, hosting, standby, notifications. The case packet's budget line is shown beside it.
MOTION: Left items write in on "one-time"; right items on "recurring"; the budget line highlights on "three hundred ten thousand".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "operating line".
NARRATION: Step four, price it. The node specification table goes to the hosting partner and to the vendors in the build-or-buy process. The case packet gives a one-time budget of three hundred ten thousand dollars, and it keeps hosting and subscriptions in a separate operating line. So your specification has to say which items are one-time and which are recurring. Tablets and routers are purchases and land in the front-desk hardware line. Hosting for the two application instances, the database and its standby, and the notification provider are monthly costs. The standby is the interesting one. It is a recurring cost that buys availability, and now you can show the sponsor exactly which requirement it serves, N three, and what the sponsor gives up if the standby is removed. That is what a trace matrix is for. It turns a budget cut into a visible trade.
TRANSITION: Dissolve.

### Scene 55  ·  54:33 to 55:35  ·  62 sec  ·  ~149 words
VISUAL: [slide] A sign-off checklist table with five rows and statuses; the last row, load balancer redundancy, shows Open in amber while the others show Pass in green.
MOTION: Rows tick on "every requirement", "every strain", "every artifact" and "every path"; the amber row pulses on "open".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "architecture baseline".
NARRATION: Step five, sign-off. The sponsor accepts the log, including the two accepted tensions and the offline limit, which is that check-in covers members who already booked. The three deliverables go into the repository as the architecture baseline. Then you run a short checklist. Does every requirement have a serving decision? Yes, every column in the matrix has at least one green cell. Does every strain have an owner and a handling option? Yes, the entries for D one, D five, D six and D seven. Does every artifact sit inside a node, and is every path labeled? Yes, by review of the diagram. And does the walkthrough have any unanswered scenario? One, the load balancer redundancy decision, which is still open with the hosting partner. An honest checklist has an open row. A sign-off sheet that is all green on the first try usually means nobody tested the claims.
TRANSITION: Dissolve.

## SEGMENT 11 [mistakes]: Common mistakes
### Scene 56  ·  55:35 to 56:23  ·  49 sec  ·  ~118 words
VISUAL: [slide] Five mistake cards appear in turn, the first two highlighted: "Adjectives as requirements" and "Decisions presented as free".
MOTION: Cards flip in on "adjectives" and "free"; a measure ruler snaps in on "measure".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
NARRATION: Five mistakes to avoid. First, writing requirements as adjectives. Fast and secure cannot be tested or priced. Add a measure, a threshold, a percentile where it fits, and a condition. Second, presenting a decision as free. If your matrix has only green cells, you have not found the cost yet. Name what each decision strains before the sponsor or the auditor does. The sponsor will feel the cost sooner or later, and the later it arrives, the more it feels like a betrayal. Say it early, with an owner, and it feels like engineering. A good habit is to write the strain before the benefit when you present a decision, because it forces you to have found it.
TRANSITION: Dissolve.

### Scene 57  ·  56:23 to 57:14  ·  50 sec  ·  ~122 words
VISUAL: [side-by-side] Left, a pair of application instances in front of one database, with a bolt striking the database. Right, a cloud icon labeled "building blocks" next to a checklist labeled "your decisions".
MOTION: The bolt strikes on "one database"; the checklist ticks on "your decisions".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "highly available".
NARRATION: Third, replicating one tier and calling the system highly available. Two application instances in front of one database, or behind one balancer, still stop when the single part stops. Walk the chain and multiply. Fourth, assuming the cloud provides the quality. A cloud provider offers building blocks, and some of them are redundant by default. Whether you run two instances, whether you keep a standby, whether you test a restore, those are still your decisions, and they must appear in your diagram and your log. The lecture thirteen A figure about who manages each layer is the right thing to keep open next to this one. Cloud changes who runs the machines. It does not change who is accountable for the requirement.
TRANSITION: Dissolve.

### Scene 58  ·  57:14 to 58:08  ·  54 sec  ·  ~130 words
VISUAL: [slide] Three documents drifting apart on the screen, then a snap back together with a sync icon.
MOTION: The documents drift on "drift"; they snap together on "same story".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
NARRATION: Fifth, letting the diagram, the matrix and the log drift apart. A diagram with a standby database and a log that never mentions it will be wrong in the next review, and everyone will have to reconstruct the intent from memory. The cure is a habit. Any change to one of the three triggers a check of the other two, and the person making the change owns that check. These five mistakes have something in common. Each one is a failure to say something out loud: a target never stated as a number, a cost never named, a weak link never walked, an assumption never questioned, a document never updated. Architecture is mostly the discipline of saying things out loud, and writing them where the next person will find them.
TRANSITION: Dissolve.

## SEGMENT 12 [summary]: Summary and what comes next
### Scene 59  ·  58:08 to 59:05  ·  57 sec  ·  ~138 words
VISUAL: [slide] A summary card with five lines that build in order: measurable targets, requirements to decisions, serve and strain, the workshop, failure walkthroughs and errors.
MOTION: Lines write in on "measurable", "decisions", "strain", "workshop" and "walkthroughs".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
NARRATION: Here is the lecture in one minute. Nonfunctional requirements drive physical architecture, and they become useful only when they are measurable, with a measure, a threshold and a condition. Each requirement leads to a question, a lever and a decision, and every decision serves some requirements while it strains others. The trace matrix shows both, and there are three honest responses to a strain: compensate for it, relax the target, or accept it and record it. The deployment diagram workshop turns decisions into a drawing by listing what must be deployed, naming nodes, placing artifacts, labeling paths and marking the boundary. Failure walkthroughs test the drawing and find weaknesses such as a lone load balancer before launch. Six common errors are easy to avoid when you know them. Keep the diagram, the matrix and the log in agreement.
TRANSITION: Dissolve.

### Scene 60  ·  59:05 to 60:03  ·  58 sec  ·  ~140 words
VISUAL: [timeline] A horizontal timeline from Week thirteen to the next lecture. A box for 14A reads "System construction: programming, documentation and testing". An arrow runs from the decision log to a test case list.
MOTION: The timeline draws on "next lecture"; the 14A box slides in on "construction"; the arrow draws on "test cases".
AVATAR: Full-screen presenter, warm and encouraging.
CAPTION NOTES: Say "lecture fourteen A". Spell "System construction: programming, documentation and testing".
NARRATION: Next time, in lecture fourteen A, we move from designing the system to building it. The topic is system construction: programming, documentation and testing. The architecture you recorded today becomes the environment that developers build for and testers must exercise. The offline queue from D one, the failover from D three, and the labeled paths on your diagram all turn into test cases, in the same way that the Booking state machine did earlier in the course. So bring your decision log. It is the source of several nonfunctional test cases, and it is the first place a tester will look to learn what the system promised. For the in-class activity, your team will extend this design to a self-service kiosk at Northside, with its own targets, decisions and diagram fragment. Try the mapper widget before class. See you then.
TRANSITION: Fade out.

## ON-SCREEN TEXT INVENTORY
- Title card: "Deployment diagram workshop and nonfunctional requirements to architecture decisions"
- The four parts of a usable requirement: quality, measure, threshold, condition
- The seven PBMS targets N1 to N7, each labeled "illustrative exercise value"
- The mapping chain: requirement, question, lever, decision
- The seven levers: placement, replication, caching, isolation, encryption and access control, standardization, familiarity
- Availability arithmetic: 43,200 minutes in 30 days; 99.5% allows 216 minutes; 99.9% allows 43.2 minutes
- The trace matrix legend: green serves, amber strains
- The three ways to handle a tension: compensate, relax, accept and record
- The seven workshop steps and the six passes of the PBMS diagram
- The six common deployment diagram errors
- The sign-off checklist with one open row

## ASSETS NEEDED
- Export diagram w13b-nfr-trace.svg, w13b-pbms-deployment.svg and w13b-six-errors.svg from the site, and the sibling w13a-deployment-notation.svg for the legend scene
- Screen-record the nfr-architecture-mapper widget: tick decisions, read the status chips, drag the budget slider, press best fit
- Animated flow of a check-in request hop by hop, then the local-roster shortcut
- Calendar-strip chart of 43,200 minutes with the downtime slivers
- Booking state machine fragment (Confirmed, CheckedIn, Cancelled) redrawn from the course canon
- B-roll: front-desk tablet at a studio entrance, a router on a shelf, a sticky note on a meeting-room table

## CHAPTER LIST
- 00:00 Cold open: Fast, and never down
- 01:05 What you will be able to do
- 02:01 From nonfunctional requirement to design question
- 09:35 From requirement to decision
- 17:32 Pause and try: one more nine
- 21:04 Trade-offs and the trace matrix
- 29:45 Deployment diagram workshop: building the diagram
- 38:22 Pause and try: Northside opens
- 41:16 Deployment diagram workshop: testing the diagram
- 49:42 Pulse Fitness worked example: from seven targets to a signed baseline
- 55:35 Common mistakes
- 58:08 Summary and what comes next

