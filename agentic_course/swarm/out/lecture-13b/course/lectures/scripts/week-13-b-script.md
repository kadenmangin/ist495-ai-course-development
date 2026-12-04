# Week 13 · Lecture B script: Deployment diagram workshop and nonfunctional requirements to architecture decisions

STATUS: gap-filled, review needed
WORDS: 7989
RUNTIME: 59:06

## SEGMENT 1 [cold-open]: Fast how? Down for how long?
### Scene 1  ·  00:00 to 01:18  ·  78 sec  ·  ~189 words
VISUAL: [slide] Title card, then a photo placeholder of a steering group table with a speakerphone, then three speech bubbles reading "Fast how?", "Down for how long?" and "What is the budget for being up?"
MOTION: Title builds in on "Pulse Fitness"; the three bubbles pop in one by one on "Fast how", "Down for how long" and "budget for being up".
AVATAR: Full-screen presenter for the first three sentences, then picture-in-picture bottom-right. Warm and direct.
CAPTION NOTES: Spell "Pulse Fitness" and "Okafor" exactly. Expand PBMS as Pulse Booking and Membership System. Say "lecture thirteen B".
NARRATION: It is month five of the Pulse Fitness project, and the steering group is meeting about the Pulse Booking and Membership System, which everyone calls PBMS. Renee Okafor, the owner, says what every sponsor says. It has to be fast, and it can never be down on Saturdays. A hosting vendor on the call asks three polite questions. Fast how? Down for how long? And what is the budget for being up? Nobody in the room can answer. Everyone agreed with the sentence, and nobody can build it, test it or price it. Last lecture you learned the choices, server based, client server, cloud, and how to draw a deployment diagram. Today is a workshop in using them. We will turn sentences like Renee's into numbers. We will trace each number to an architecture decision, and each decision back to the numbers it serves and the ones it strains. We will draw the deployment diagram in stages, including the fifth studio, Northside, and then we will try to break it. Every decision has a price, and the skill is saying the price out loud. This is lecture thirteen B.
TRANSITION: Dissolve.

## SEGMENT 2 [objectives]: What you will be able to do
### Scene 2  ·  01:18 to 02:12  ·  54 sec  ·  ~130 words
VISUAL: [slide] Five objectives appear one at a time on a clean card, each with a small icon: a stopwatch, a thread joining two boxes, a sheet with seven numbered steps, a node box with a crack, a one-page memo.
MOTION: Each objective builds in on its number; the crack appears in the node box on "failure scenarios".
AVATAR: Picture-in-picture bottom-right, steady and encouraging.
CAPTION NOTES: Say "N F R" for the abbreviation of nonfunctional requirement on first use.
NARRATION: By the end of this lecture you should be able to do five things. One, rewrite a vague nonfunctional requirement, which we will abbreviate as N F R, into a testable statement with a measure, a threshold, a condition and a test method. Two, map each requirement to the architecture decisions that serve it, and say which requirements each decision strains and what it costs. Three, build a deployment diagram in stages and review it against a checklist. Four, test the design with failure scenarios, find single points of failure and compute the availability of parts in a chain. And five, write a one page decision memo for a sponsor that states the recommendation, the cost, the risks and the open questions, without inventing rules the case does not give.
TRANSITION: Cut.

## SEGMENT 3 [content]: Writing nonfunctional requirements a tester can check
### Scene 3  ·  02:12 to 03:09  ·  57 sec  ·  ~137 words
VISUAL: [side-by-side] Left: three spoken sentences from Renee, "fast", "never down on Saturdays", "easy for the front desk". Right: an empty four-slot template labeled measure, threshold, condition and method.
MOTION: The three sentences appear on "fast", "never down" and "easy"; the four slots fill with labels on "measure", "threshold", "condition" and "method".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Say "nonfunctional" as non-functional. Spell "threshold".
NARRATION: Start with the raw material. Renee said three things. It must be fast. It must never be down on Saturdays. The front desk must find it easy. Each of those is an adjective, and an adjective is not a requirement. A vendor asked fast how has no answer, and a tester has no pass mark. A testable requirement has four parts. A measure, which is what you time or count. A threshold, which is the number that counts as success. A condition, which says when it must hold, at the Saturday peak, across a calendar month, during the booking burst. And a method, which says how a tester will check it. A stopwatch run, an uptime report, a load test. If any of the four is missing, you have a wish with a requirement number on it.
TRANSITION: Dissolve.

### Scene 4  ·  03:09 to 04:07  ·  59 sec  ·  ~142 words
VISUAL: [slide] The rewrite table builds on the first row: the quote "It has to be fast" on the left and requirement N F R one on the right, with a time bar split into two segments labeled associate taps and system work.
MOTION: The quote crosses out on "fast"; the rewritten sentence types in on "five seconds"; the time bar splits on "share the five seconds".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "N F R one", "ninety-five percent", "illustrative target".
NARRATION: Here is the first rewrite. It has to be fast becomes N F R one. Check-in takes five seconds or less from search to confirmation for ninety-five percent of members at peak. The method is timed runs at a studio on a weekend day. This is an illustrative target carried over from the earlier requirements work, and a real team would confirm it with the studio managers. Notice what the rewrite exposes. Peak now needs a definition, which we will come back to. And the five seconds has to be shared between the associate's taps and the system's work. In the last lecture we gave the lookup alone two seconds, which leaves about three for the person. Splitting an end to end target into budgets for each part is one of the most useful things an analyst can do with a number.
TRANSITION: Dissolve.

### Scene 5  ·  04:07 to 04:58  ·  50 sec  ·  ~122 words
VISUAL: [chart] A strip of twenty small dots, nineteen green and one red, labeled with a ninety-five percent line, beside a bar chart whose single "average two seconds" bar hides one tall red bar.
MOTION: The dots drop in on "twenty check-ins"; the red dot pulses on "one in twenty"; the tall red bar rises on "twenty seconds".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "ninety-five percent".
NARRATION: Why ninety-five percent and not an average? Because an average hides the bad day. An average of two seconds is perfectly compatible with one request in ten taking twenty seconds. At the front desk, a queue forms behind that slow check-in, and members remember the slow one, not the fast nine. A percentile target says how many slow cases you will tolerate. With ninety-five percent, one check-in in twenty may miss the mark. Choose the share to match the pain. A check-in queue deserves ninety-five percent. But some things do not deserve a percentile at all. A seat decision should not be ninety-nine percent right. It should never be wrong, and we will write that requirement differently when we get to it.
TRANSITION: Dissolve.

### Scene 6  ·  04:58 to 05:51  ·  53 sec  ·  ~128 words
VISUAL: [chart] A timeline bar for a thirty-day month marked at forty-three thousand two hundred minutes, with a thin slice cut out labeled forty-three point two minutes at ninety-nine point nine percent and a wider slice labeled two hundred sixteen minutes at ninety-nine point five percent.
MOTION: The month bar draws on "thirty-day month"; the thin slice appears on "forty-three point two minutes"; the wide slice appears on "two hundred sixteen minutes".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "ninety-nine point nine percent". Spell "availability".
NARRATION: Now the sentence about Saturdays. Never down is not a number, so ask which number Renee means. Availability is the share of time the service works. A thirty-day month has forty-three thousand two hundred minutes. Ninety-nine point nine percent availability lets you lose one tenth of one percent of that, which is forty-three point two minutes. Ninety-nine point five percent lets you lose two hundred sixteen minutes, three and a half hours. Written as requirement N F R four, booking and check-in are available at least ninety-nine point nine percent of each calendar month, excluding announced maintenance between one and four in the morning. Now the sponsor can react. Forty-three minutes a month is a price tag, and the owner can decide whether it is what she meant.
TRANSITION: Dissolve.

### Scene 7  ·  05:51 to 06:50  ·  59 sec  ·  ~143 words
VISUAL: [chart] A week strip of seven days with hours shaded: Saturday morning dark red, Tuesday three in the morning pale. Beside it three stacked requirement cards: seat count, check-in, reports.
MOTION: The strip shades on "Saturday morning"; the maintenance band appears on "one and four in the morning"; the three cards stack on "three requirements".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "announced maintenance".
NARRATION: There is a follow up question hiding in that number. Which minutes? A studio manager at Harbor points out that three in the morning on a Tuesday matters to nobody, and eight on a Saturday morning matters enormously. A flat ninety-nine point nine percent treats those minutes as equal. That is why the requirement excludes announced maintenance between one and four in the morning. Push further and ask which functions need the number at all. The seat count must be right whenever anyone books. Check-in must keep working even when the link is down, and that is a different requirement with a different answer. A reporting screen for corporate could be down for an hour and nobody would call. One sentence from the sponsor has become three requirements with three prices, and that conversation is exactly what the analyst is paid to have.
TRANSITION: Dissolve.

### Scene 8  ·  06:50 to 07:48  ·  58 sec  ·  ~139 words
VISUAL: [side-by-side] Two cards. Left: "N F R two: add a fifth studio by configuration only", with a hammer and a test studio icon. Right: "N F R ten: a new associate checks in unaided after one thirty-minute session", with a stopwatch and a trainee at a tablet.
MOTION: The left card builds on "performing the change"; the right card builds on "observed trial"; a check mark lands on each on "tester can run it".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "N F R two", "N F R ten". Say "cultural and political".
NARRATION: Not every requirement is a stopwatch. N F R two says a fifth studio can be added by configuration and device setup only, with no change to the application code or data model. How do you test that? By performing the change. During testing, add a made up studio and run a booking through it. N F R ten says a new front desk associate completes a check-in unaided after one thirty minute training session. The method is an observed trial with new hires. That one is a cultural and political requirement. It exists because front desk staff turn over often, and it will push the design toward one familiar console, not a different screen for every situation. The method for a requirement is part of the requirement. If you cannot say how it will be checked, rewrite it.
TRANSITION: Dissolve.

### Scene 9  ·  07:48 to 08:45  ·  58 sec  ·  ~139 words
VISUAL: [chart] Capacity workings appear line by line on a whiteboard: nine thousand members divided by four studios equals two thousand two hundred fifty; times six studios equals thirteen thousand five hundred; six hundred requests divided by one hundred twenty seconds equals five a second; times three equals fifteen.
MOTION: Each line writes on in turn on "two thousand two hundred fifty", "thirteen thousand five hundred", "five requests a second" and "three times".
AVATAR: Voice-only over the visuals.
CAPTION NOTES: Say "illustrative assumption" when the six hundred appears.
NARRATION: Numbers in requirements should survive a calculation. The case packet gives about nine thousand members across four studios, an average of two thousand two hundred fifty each. The case also mentions an eventual sixth studio, so size the design for six. Six times two thousand two hundred fifty is thirteen thousand five hundred members. Weekend check-ins are about two hundred fifty per studio per day, which is small when spread over a day. The burst is what matters. As an illustrative assumption, suppose six hundred members tap Book in the two minutes after weekly booking opens. Six hundred divided by one hundred twenty seconds is five requests a second. Test at three times that, fifteen a second, so you have headroom. One modest server handles that. Which tells you something important. Raw load is not what drives this design.
TRANSITION: Dissolve.

### Scene 10  ·  08:45 to 09:43  ·  58 sec  ·  ~141 words
VISUAL: [slide] Three requirement cards appear: N F R five offline check-in with a plug icon, N F R six seat integrity with a single seat icon, N F R seven access control with a padlock.
MOTION: The cards drop in on "offline", "seat" and "roles".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "N F R five", "N F R six", "N F R seven".
NARRATION: Three more requirements will drive most of the architecture. N F R five, offline check-in. When a studio's internet link is down, check-in keeps working for at least four hours, and queued check-ins reach the central system within five minutes of the link returning, with none lost. That comes straight from the case packet's warning about Wi-Fi. N F R six, seat integrity. No class session ever has more confirmed and checked in bookings than seats, even when fifty simultaneous requests arrive for the last seat. Exactly one succeeds. Fifty is an illustrative test size. And N F R seven, access control. The front desk sees today's bookings at its own studio, managers see their studio's reports, and corporate sees every studio. These and the earlier ones make ten, and you will meet all of them again in the worked example.
TRANSITION: Dissolve.

### Scene 11  ·  09:43 to 10:06  ·  22 sec  ·  ~54 words
ROLE: recap
VISUAL: [slide] Recap card: "Measure. Threshold. Condition. Method. Percentiles, not averages. Check the arithmetic."
MOTION: Lines build on "measure", "percentiles" and "arithmetic".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
NARRATION: Recap. A testable requirement has a measure, a threshold, a condition and a method. Use percentiles, not averages, and say how it will be checked. Check the arithmetic. Ninety-nine point nine percent availability is forty-three point two minutes a month, and a burst of six hundred requests in two minutes is five a second.
TRANSITION: Dissolve.

## SEGMENT 4 [content]: From requirements to architecture decisions
### Scene 12  ·  10:06 to 11:07  ·  61 sec  ·  ~148 words
VISUAL: [slide] A decision record card builds field by field for the tablet cache: decision, requirements served, requirements strained, alternative rejected, cost, how verified.
MOTION: Fields fill in on "served", "strained" and "alternative rejected".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "architecture decision". Spell "strained".
NARRATION: Now the bridge from numbers to design. An architecture decision is a choice between alternatives about where software runs or how parts connect, made for a reason. Put the booking rules on a central application server in the cloud is a decision. Use three tiers is a pattern name. Record each decision in the same few fields so anyone can challenge it. Take the tablet cache. The decision is that each front desk tablet keeps a local copy of today's roster and a queue for check-ins. It serves offline check-in and, because the lookup is local, check-in speed. It strains seat integrity, because a queued check-in may disagree with the central record, and access control, because roster data now sits on a device. The alternative rejected is a server room in every studio. The cost is small. And it is verified by unplugging the link for four hours.
TRANSITION: Dissolve.

### Scene 13  ·  11:07 to 12:05  ·  58 sec  ·  ~139 words
VISUAL: [flow-animation] Two booking requests race toward one remaining seat. A lock icon closes on the seat row for the first request, the second waits, then receives Waitlisted.
MOTION: The requests arrive on "two members"; the lock closes on "one transaction"; the second request waits on "take turns".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "transaction".
NARRATION: One more decision, because it shows why the strained row is never empty. To make sure two members cannot take the last seat, the booking decision runs in one database transaction. The system checks the seats left and writes the booking as a single step that nothing can slip in between. That serves seat integrity completely. It strains booking speed a little, because the database briefly holds a lock on that class's seat row, and fifty members tapping the same popular class in the same second must take turns. For Pulse, taking turns is exactly what we want, and the wait is very short. But it is a cost, it should be written down, and the load test should include fifty requests for one seat. If someone tells you a decision has no strain, they have not looked yet.
TRANSITION: Dissolve.

### Scene 14  ·  12:05 to 13:00  ·  55 sec  ·  ~133 words
VISUAL: [diagram-build] The trace diagram w13b-requirement-to-decision builds: four requirement boxes on the left, seven decision boxes on the right, solid serve lines first, then dashed strain lines.
MOTION: Serve lines draw on "serves"; dashed lines draw on "strains"; the standby box highlights on "failover lag".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "forward check" and "backward check".
NARRATION: Here is the whole idea in one picture. Four requirements on the left, each with its test. Seven decisions on the right. Solid lines mean serves. Dashed lines mean strains. Notice it is many to many. The central application tier serves seat integrity and access control at once. Availability needs three decisions. Notice also the dashed lines. The tablet cache strains seat integrity and access control, and the database standby strains seat integrity, because a failover can lose the last writes if replication lags. From the picture come two checks. Forward, every requirement has at least one decision. Backward, every decision serves at least one requirement. A requirement with no decision is a promise nobody will keep. A decision with no requirement is gold plating, or a sign a real requirement is missing.
TRANSITION: Dissolve.

### Scene 15  ·  13:00 to 13:59  ·  60 sec  ·  ~144 words
VISUAL: [side-by-side] Left: a short requirement-signal table with four rows. Right: a decision for each row, with a "watch for" note in muted text.
MOTION: Rows build on "link is down", "rules change", "bursts" and "double sold".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "single transaction".
NARRATION: Experienced analysts read requirements for signals. If a requirement says the system must keep working when a link is down, consider a local cache and queue, and watch for data that disagrees when the link returns. If rules change often and users bring many kinds of device, consider one central application tier that holds the rules, and watch for that tier becoming a dependency. If load comes in bursts, consider more copies of the application tier, and watch for shared state between copies. If a resource must never be double sold, consider one authority that decides in one transaction, and watch for slower simultaneous requests for the same class. The same pattern works for roles, for more sites and for provable uptime. It is a starting point, not a rulebook, and every row has a watch for column because every decision has a strain.
TRANSITION: Dissolve.

### Scene 16  ·  13:59 to 15:05  ·  65 sec  ·  ~158 words
VISUAL: [whiteboard] The running Pulse Fitness whiteboard begins. Two requirement stickies, N F R five and N F R six, with a red double arrow between them labeled conflict, and a rule beneath: offline check-in yes, offline booking no.
MOTION: The stickies land on "offline" and "seats"; the double arrow draws on "pull against each other"; the rule writes on on "check-in yes".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "Joint Application Development, J A D" on first use.
NARRATION: Requirements pull against each other, and the architecture is where you see it. N F R five wants check-in to work offline. N F R six wants seats decided in one place. Both can be satisfied once you decide what may happen offline. Check-in, yes. New bookings, no, because a booking is a seat decision. That is a business rule, and the owner must confirm it. Availability wants more redundancy and the budget wants less. Access control wants data off devices and offline check-in wants a roster on the tablet, so the compromise is that the tablet holds only today's bookings for its own studio. Your job is to surface each conflict, state the options with their prices and take the decision to the people who own it. A Joint Application Development session, J A D, with the managers and the sponsor is a good place, because the people who live with the trade-off are in the room.
TRANSITION: Dissolve.

### Scene 17  ·  15:05 to 16:05  ·  60 sec  ·  ~146 words
VISUAL: [screen-recording] The nfr-architecture-mapper widget, Map tab. The presenter clicks Cheapest start, then reads the requirement list, then selects N F R five to show the reason.
MOTION: The preset button highlights on "Cheapest start"; the red chips pulse on "not met"; the detail card opens on "reason".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "requirements to architecture mapper". Cost points are relative, not dollars.
NARRATION: Let us try it in the mapper. On the Map tab, decisions are on the left with a cost in relative points, and the ten requirements are on the right, each marked met, partly met or not met. Click Cheapest start. That is the central application tier, one transaction per seat decision, studios held as data, role rules, and encryption. Seven points. Look at the right side. Six requirements are met, one is partly met, and three are not. Select N F R five. The reason reads that every check-in needs the live link, and with the link down the desk falls back to paper. Now tick the tablet cache. N F R five moves to partly met, because nobody is told when a queue is stuck. Tick monitoring and it turns met. One decision at a time, and you can watch which requirements it moves.
TRANSITION: Dissolve.

### Scene 18  ·  16:05 to 16:58  ·  53 sec  ·  ~129 words
VISUAL: [screen-recording] The mapper again. The presenter clicks Over-engineered, the budget bar turns red, and the summary line shows "decisions whose removal changes no requirement".
MOTION: The budget bar fills red on "over budget"; the summary line highlights on "cost without a stated reason".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "n-tier" as n tier.
NARRATION: Now click Over-engineered. That ticks everything, including a server room in every studio and a separate web tier. Every requirement is met, but the cost bar is over budget, and the summary line warns about decisions whose removal changes no requirement. The separate web tier is the classic one. It serves nothing on the list, adds a hop, and lowers availability by putting one more part in the chain. That is cost without a stated reason. Now look at the strains the summary counts, and read them in the detail card. Meeting every requirement is not the goal. Meeting them for a price the sponsor accepts, with every decision earning its place, is. Drag the budget slider down to twelve and see what you would have to give up.
TRANSITION: Dissolve.

### Scene 19  ·  16:58 to 17:19  ·  21 sec  ·  ~50 words
ROLE: recap
VISUAL: [slide] Recap card: "Decision: serves, strains, costs. Trace both ways. Orphans are gold plating. Conflicts go to the owner."
MOTION: Lines build on "serves", "both ways" and "owner".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
NARRATION: Recap. Every architecture decision serves some requirements, strains others and costs something. Trace it both ways. A requirement with no decision is an unkept promise, and a decision with no requirement is an orphan. When requirements conflict, surface the options and their prices and take the choice to the owner.
TRANSITION: Dissolve.

## SEGMENT 5 [pause]: Pause and try: rewrite it, then find the orphan
### Scene 20  ·  17:19 to 19:50  ·  151 sec  ·  ~75 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] A card with two tasks and a countdown ring. Task one is the quote about the equipment log in the storage room. Task two is a teammate's proposal to add a separate web tier.
MOTION: The two tasks appear one at a time on "two tasks"; the ring fills across the pause on "two minutes".
AVATAR: Voice-only, then silent.
CAPTION NOTES: Read both tasks slowly.
NARRATION: Pause the video and try this. Two tasks. First, an equipment coordinator says the equipment log must work in the storage room where the Wi-Fi is poor. Rewrite that as a testable requirement with a measure, a threshold, a condition and a method. Second, a teammate wants to add a separate web tier because n tier sounds professional. Which requirement on our list does it serve, and which does it strain? You have two minutes.
PAUSE: 120
QUESTION: (1) The equipment coordinator says: the equipment log must work in the storage room where the Wi-Fi is poor. Rewrite it as a testable requirement with a measure, a threshold, a condition and a method. (2) A teammate adds a separate web tier because n-tier sounds professional. Which listed requirement does it serve, and which does it strain?
REVEAL: (1) One answer: with the studio link down, a coordinator can log an equipment issue and it reaches the central record within 5 minutes of the link returning, with none lost; method: unplug the link, log three issues, reconnect and check the record. (2) It serves none of the listed requirements, so it is an orphan decision. It strains NFR-04, because one more part in the chain lowers availability, and it adds a hop to every booking.
TRANSITION: Dissolve.

## SEGMENT 6 [content]: The deployment diagram workshop
### Scene 21  ·  19:50 to 20:50  ·  60 sec  ·  ~144 words
VISUAL: [side-by-side] Left: the pause answers, the rewritten equipment requirement with its four labeled parts highlighted. Right: the web tier crossed out with two red tags, "serves nothing" and "one more part in the chain".
MOTION: The four parts highlight on "measure", "threshold", "condition" and "method"; the web tier crosses out on "orphan".
AVATAR: Picture-in-picture bottom-right, approving.
CAPTION NOTES: Say "orphan decision".
NARRATION: Here is how the pause comes apart. For the equipment log, one good answer is this. With the studio link down, a coordinator can log an equipment issue, and it reaches the central record within five minutes of the link returning, with none lost. The measure is delivery, the threshold is five minutes and zero lost, the condition is the link being down, and the method is to unplug the link, log three issues, reconnect and check. For the web tier, none of our requirements asks for it, so it is an orphan. It also strains availability, because it is one more part in the chain, and it adds a hop to every booking. Now we have the decisions. Time to draw them. A workshop adds discipline to the deployment diagram, a fixed order, one product at each stage and one rule per stage.
TRANSITION: Dissolve.

### Scene 22  ·  20:50 to 21:46  ·  56 sec  ·  ~136 words
VISUAL: [diagram-build] A blank sheet gains three labeled zones: studio devices, rented cloud, external parties. Then client nodes appear in the first zone with multiplicity labels.
MOTION: The three zones draw on "owns", "rents" and "talks to"; the tablet gains the label one to many on "one or more".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "multiplicity". Say "one dot dot star" as one to many for the tablet label.
NARRATION: Stage one is the boundary. Draw three zones. What Pulse owns or controls, like studio tablets and manager laptops. What Pulse rents, which is the cloud hosting. And what Pulse merely talks to, like the payment gateway, the message provider and members' own phones. The rule is that anything outside Pulse's control is labeled as such, because when it fails you handle it differently. Stage two is the clients. List who touches the system and with what device. A member has a phone, a manager has a laptop, and every studio has one or more front desk tablets. Add the multiplicity, so the tablet gets one dot dot star per studio. The rule is one node per kind of device, not one per person. Members are many, and the diagram does not need nine thousand boxes.
TRANSITION: Dissolve.

### Scene 23  ·  21:46 to 22:40  ·  54 sec  ·  ~130 words
VISUAL: [diagram-build] Inside the rented zone, a load balancer node, an application server node and a database node appear one at a time, each with a small tag showing the decision that put it there.
MOTION: Each server node drops in on "load balancer", "application server" and "database"; the decision tags appear on "decision".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "execution environment" in full.
NARRATION: Stage three is the servers. Use the decisions from the mapper to put one node per tier, and add an execution environment wherever software hosts other software, such as an application runtime on the server or a browser on the manager's laptop. The rule is that every node exists because a decision put it there. If you cannot name the decision, remove the node. The load balancer is there because of availability. The application server holds the booking rules because of the central tier decision. The database is there because data must outlive any one server. Each node carries a tag with its decision number, and those tags become annotations later. This is the stage where teams add things because they feel professional. The tags are how you catch it.
TRANSITION: Dissolve.

### Scene 24  ·  22:40 to 23:38  ·  58 sec  ·  ~140 words
VISUAL: [diagram-build] Artifact boxes drop into nodes: member-app into the phone, frontdesk-console and local-cache into the tablet, pbms-web, pbms-services and pbms-gateways into the application server, pulse-db into the database.
MOTION: Artifacts drop in on "member app", "local cache" and "pulse database"; a small copy icon appears on the second application server on "copy".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "frontdesk-console", "local-cache", "pbms-services" by saying them as written.
NARRATION: Stage four is the artifacts. Put each deployable file on the node it runs on. The member app on the phone. The front desk console and the local cache file on the tablet. The web, services and gateway programs on the application server. The Pulse database on the database server. An artifact is a physical thing, an executable, a library, a configuration file or a database file. The rule is that an artifact lives on one kind of node unless you deliberately copy it, and a copy is drawn as a copy. The two application server copies carry the same three artifacts, which is why we draw one node and label it two copies. The standby database holds a copy of the database file, and we draw that one as its own node, because it lives in a different zone.
TRANSITION: Dissolve.

### Scene 25  ·  23:38 to 24:33  ·  55 sec  ·  ~134 words
VISUAL: [flow-animation] Labeled lines draw between nodes one by one: phone, tablet and laptop to the load balancer with the label HTTPS; application server to database with the label SQL over TLS; a request pulse travels along each path.
MOTION: Lines draw on "HTTPS" and "SQL over TLS"; the request pulse travels on "every path has a reason".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "H T T P S", "S Q L over T L S", "Hypertext Transfer Protocol Secure", "Transport Layer Security".
NARRATION: Stage five is the paths. Connect nodes with solid lines, and label each with its protocol. Clients reach the load balancer over Hypertext Transfer Protocol Secure, written HTTPS. The application server reaches the database with S Q L, Structured Query Language, over Transport Layer Security, or T L S, which encrypts the traffic. Give each end a multiplicity where it is not one. The rule is that every path has a reason and nothing connects to the database except the application tier. A path from a phone straight to the database would be a security finding before anyone writes code. Also note which side starts the conversation. Clients ask and servers answer. The monitoring service receives metrics from the application server. The payment gateway is called from the application server, never from a phone.
TRANSITION: Dissolve.

### Scene 26  ·  24:33 to 25:30  ·  57 sec  ·  ~138 words
VISUAL: [whiteboard] On the Pulse whiteboard, small tags are attached to the diagram: "two copies, N F R four", "cache for four hours, N F R five", "one transaction, N F R six". A red marker circles the Harbor link.
MOTION: Tags stick on "annotate"; the red circle draws on "break it".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "N F R four", "N F R five", "N F R six".
NARRATION: Stage six is annotation. Attach the requirement identifiers and the numbers that explain the picture. Two copies, N F R four. Cache for four hours, N F R five. One transaction per seat, N F R six. The rule is that a reader should be able to ask why is this here, and find an identifier. Stage seven is review and break it. First walk the failure scenarios, which we will do in a few minutes. Then run the review checklist. And here is the rule that matters most at this stage. Record open questions on the sheet. When the design raises a question the case does not answer, write the question down. Do not settle it by inventing an answer. A diagram with five honest question marks is worth more than a clean one that hides them.
TRANSITION: Dissolve.

### Scene 27  ·  25:30 to 26:24  ·  53 sec  ·  ~129 words
VISUAL: [slide] A checklist card builds with six lines, with check marks. Beside it, two small diagrams: a type-level tablet node labeled one to many, and an instance-level node labeled harbor-desk-1 colon front-desk tablet.
MOTION: Checklist lines build on "artifact on a node", "protocol", "class diagram", "single point of failure" and "annotated"; the two small diagrams swap on "type level".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "type level" and "instance level".
NARRATION: The review checklist has a few items. Every artifact is on a node, and every node hosts or connects something. Every path has a protocol, and no solid line is used for a dependency. Nothing from the class diagram has crept in, no classes, no operations. Nothing outside Pulse's control is drawn as if Pulse runs it. No single point of failure is left unmentioned. Every requirement is annotated somewhere. And the diagram says whether it is type level or instance level. Type level shows kinds of node, front desk tablet, one to many per studio. Instance level names each machine, like harbor desk one. For architecture work, type level is enough, and it has an advantage. Adding Northside changes one number at the studio boundary and nothing else.
TRANSITION: Dissolve.

### Scene 28  ·  26:24 to 27:18  ·  54 sec  ·  ~131 words
VISUAL: [side-by-side] Left: one node labeled application server, two copies, next to two nodes labeled primary and standby. Right: a deliberately fancy invented zone symbol crossed out, and a plain labeled box reading second zone with a note "course convention".
MOTION: The left nodes appear on "two copies" and "primary and standby"; the fancy symbol crosses out on "invent a stereotype".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "Unified Modeling Language".
NARRATION: Two notation points before we move on. First, replicas. One node labeled application server, two copies, says the two copies are identical. Draw them as separate nodes only when they differ, for example when they sit in different zones, which is why the primary and the standby database are two nodes with different names. Second, availability zones. The Unified Modeling Language has no standard symbol for a cloud zone. Use a labeled node or a note, and write on the diagram that this is a course convention. Do not invent a stereotype and then treat it as if it were part of the standard. A reader will assume a fancy symbol means something official. A plain box that says second zone is honest, and on a deployment diagram honest beats clever.
TRANSITION: Dissolve.

### Scene 29  ·  27:18 to 27:38  ·  20 sec  ·  ~48 words
ROLE: recap
VISUAL: [slide] Recap card: seven stage names in order with a single word each: boundary, clients, servers, artifacts, paths, annotate, break.
MOTION: The seven words build in order on "boundary", "paths" and "break".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
NARRATION: Recap. Seven stages. Boundary, clients, servers, artifacts, paths, annotations, and a review that tries to break it. One rule each. Every node is there because of a decision, every path has a reason and a protocol, outside parties are labeled, and open questions are recorded, not invented away.
TRANSITION: Dissolve.

## SEGMENT 7 [content]: Reading the finished PBMS diagram
### Scene 30  ·  27:38 to 28:35  ·  58 sec  ·  ~139 words
VISUAL: [diagram-build] The full diagram w13b-pulse-deployment-northside builds from the left: the studio boundary and tablet, then phone and laptop, then the cloud node with load balancer, application server, primary and standby database, then the external nodes.
MOTION: Parts build on "studio boundary", "load balancer", "standby" and "monitoring service".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "load balancer" and "standby".
NARRATION: Here is the diagram the workshop produces. On the left, the dashed studio boundary, labeled four, then five, holds the front desk tablets with the console and the local cache. Members' phones and the manager's laptop sit outside it, because Pulse does not own the phones. All three reach a load balancer inside the cloud hosting node over HTTPS. The load balancer feeds the application server, drawn once and labeled two copies, holding the web, services and gateway programs. The application server reaches a primary database over S Q L and T L S, and the primary copies to a standby in a second zone. On the right, outside Pulse's control, the payment gateway, the message provider and a monitoring service. Compare it with the first draft from lecture thirteen A. It has the same skeleton, with four additions.
TRANSITION: Dissolve.

### Scene 31  ·  28:35 to 29:33  ·  58 sec  ·  ~140 words
VISUAL: [side-by-side] Left: the first draft from lecture thirteen A, small. Right: the new diagram, small, with four additions glowing: load balancer and second copy, standby, monitoring service, studio boundary label.
MOTION: Each addition glows in turn on "load balancer", "standby", "monitoring" and "studio boundary".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "N F R four", "N F R five", "N F R two".
NARRATION: Each addition answers a requirement. The load balancer and the second application copy come from N F R four. No single application server can stop booking. The database standby also comes from N F R four, with a strain on N F R six if replication lags. The monitoring service comes from N F R four and N F R five. It is the evidence that the targets were met, and it is the alert when a check-in queue stops draining. The tablet cache stays, because of N F R five and N F R one. The studio boundary with its one to many tablets comes from N F R two. Northside copies the boundary, not the cloud side. And notice what is absent. There is no server at any studio. That is deliberate, and the next scene says why.
TRANSITION: Dissolve.

### Scene 32  ·  29:33 to 30:34  ·  60 sec  ·  ~146 words
VISUAL: [side-by-side] Left: a studio with a small server rack icon and a red tag "install and maintain at every site". Right: the same studio with only a tablet and a green tag "one place to run, one place to change".
MOTION: The red tag lands on "every site"; the green tag lands on "one place to change"; a Northside icon appears on both on "fifth studio".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "N F R nine".
NARRATION: Why no server at the studio? Run the alternative against the requirements. A local server would keep check-in working offline, so it serves N F R five. But every new studio needs a server room, so Northside becomes a hardware project and strains N F R two. Every rule change must be released to every studio server, which strains N F R nine, one release changes the rules for everyone. And seat counts for classes that members can book from anywhere would be counted in more than one place, which strains seat integrity. It also needs installation at each site against an eight month deadline. The cloud tier with a tablet cache gets the offline benefit for a fraction of that strain. That is what a rejected alternative looks like. It is not a bad idea. It is an idea that costs more than it serves.
TRANSITION: Dissolve.

### Scene 33  ·  30:34 to 31:29  ·  55 sec  ·  ~133 words
VISUAL: [flow-animation] The studio boundary on the diagram is copied once to its right, labeled Northside, with an arrow connecting its tablets to the same load balancer. Nothing in the cloud node changes.
MOTION: The boundary duplicates on "Northside"; the new arrow draws on "same load balancer"; the cloud node stays still on "nothing changes".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "Northside" exactly.
NARRATION: Now the payoff of the studio boundary. Northside is one more copy of the boundary. Its tablets reach the same load balancer, and nothing in the cloud changes. That is N F R two working as designed. The reason it works is the decision to treat a studio as data, a studio record with its settings, instead of a software build. Add the record, enrol the devices, open the doors. And this is where type level pays off. An instance level diagram would need a new set of nodes for every tablet in the new studio. The type level diagram needs one number to change. Notice that the diagram also carries no tablet counts per studio, because the case packet does not give any. We write one dot dot star and move on.
TRANSITION: Dissolve.

### Scene 34  ·  31:29 to 32:23  ·  55 sec  ·  ~132 words
VISUAL: [slide] Two question cards appear on a muted background: "Are Northside's devices inside the three hundred ten thousand dollar ceiling?" and "What is the ceiling on ongoing hosting cost?" with the case packet cost table in the background.
MOTION: The cards slide in on "front desk hardware line" and "hosting".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "three hundred ten thousand dollars", "eighteen thousand dollars".
NARRATION: The diagram does not answer everything, and two of the gaps are in the case materials, not in the design. First, the front desk hardware line in the case packet is eighteen thousand dollars for tablets and kiosks across four studios. So Northside's devices are not clearly inside the three hundred ten thousand dollar ceiling, and the packet does not say who pays for them. Second, the packet keeps hosting out of the one time budget but gives no figure for it, so the running cost of two application copies and a standby cannot be stated in dollars. Both go on the open questions list. Neither should be filled with a guessed number. If you need a figure to move forward, label it as an assumption and say whose confirmation it needs.
TRANSITION: Dissolve.

### Scene 35  ·  32:23 to 32:44  ·  21 sec  ·  ~50 words
ROLE: recap
VISUAL: [slide] Recap card: "Four additions, four requirements. No server at the studio. Northside copies a boundary. Two gaps go on the list."
MOTION: Lines build on "four additions", "boundary" and "two gaps".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
NARRATION: Recap. The finished diagram adds a load balancer with a second copy, a standby database, a monitoring service and a studio boundary, each answering a requirement. A server at every studio was rejected for what it strains. Northside copies the boundary, and two budget questions go on the open list.
TRANSITION: Dissolve.

## SEGMENT 8 [content]: Testing the design with failure scenarios
### Scene 36  ·  32:44 to 33:35  ·  51 sec  ·  ~124 words
VISUAL: [flow-animation] On the diagram, the Harbor link line turns red and dashed. The tablet shows a queue count rising while the central side shows booking continuing for other studios.
MOTION: The link turns red on "link drops"; the queue count rises on "queues"; a small lock icon appears on the booking button on "bookings wait".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "Harbor".
NARRATION: A deployment diagram is a hypothesis. Test it by walking the nodes and paths and asking, what happens if this stops? Take the first scenario. Harbor's internet link drops at the Saturday peak. With the workshop design, check-in continues from the tablet cache. Check-ins queue on the tablet. New bookings wait, because seat decisions are made centrally. The associates keep working and members get through the door. That answer exercises N F R five and N F R one. It also surfaces a business rule. Offline, the desk can check people in but cannot sell new seats. Is that acceptable to the managers? That question, not the technology, is what the scenario gives you. Each answer should be a sentence the owner can understand.
TRANSITION: Dissolve.

### Scene 37  ·  33:35 to 34:26  ·  50 sec  ·  ~122 words
VISUAL: [side-by-side] Two failure cards. Left: "One application copy crashes", the diagram with one copy dimmed and the load balancer rerouting. Right: "Primary database fails", the standby highlighted and a note "check the seat counts".
MOTION: The left copy dims on "crashes"; the reroute arrow draws on "other copy"; the standby highlights on "takes over".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "failover".
NARRATION: Scenario two. One application server copy crashes. The load balancer sends traffic to the other copy. A few requests in flight fail and are retried, and members barely notice. That exercises availability and booking speed. Scenario three. The primary database fails. The standby takes over, which is called failover. Booking can resume, but check that the seat counts match before reopening, because the standby may be a few writes behind. That exercises availability, and it exercises seat integrity, which is why the database standby carried a dashed strain line in the trace. And notice the pattern. Each scenario names the nodes involved, the behavior, and the requirements exercised. When you cannot name the requirement a failure exercises, you may be missing one.
TRANSITION: Dissolve.

### Scene 38  ·  34:26 to 35:18  ·  53 sec  ·  ~127 words
VISUAL: [flow-animation] On the diagram, the payment gateway node on the right turns grey. A sign-up request arrives at the application server and stops at a question mark. A booking request passes through untouched.
MOTION: The gateway greys out on "unavailable for an hour"; the sign-up stops on "cannot complete"; the booking passes on "existing bookings".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "payment gateway".
NARRATION: Scenario four is outside Pulse's control. The payment gateway is unavailable for an hour. Existing bookings are unaffected, because booking does not need to charge anyone at that moment, and check-in still works. But sign ups and renewals cannot complete. Look at what the scenario tells you. None of the decisions on our list answers it. No requirement says what the member sees, whether the sign up is queued and charged later, or whether the associate asks them to come back. The diagram is silent because the case is silent. This is a good scenario to keep, because it is the first of two that produce an open question and not a design change. It is not a failure of the design. It is a missing requirement.
TRANSITION: Dissolve.

### Scene 39  ·  35:18 to 36:15  ·  57 sec  ·  ~137 words
VISUAL: [slide] Definition card: "Single point of failure: one part whose failure stops the whole service." Beneath, the first draft diagram with four red rings: one application server, one database, studio Wi-Fi, cloud provider.
MOTION: The definition types in on "single point of failure"; the rings appear one at a time on "application server", "database", "Wi-Fi" and "cloud provider".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "single point of failure".
NARRATION: A useful word for what you are hunting is single point of failure. It is one part whose failure stops the whole service. The first draft from lecture thirteen A had several. One application server. One database. A Wi-Fi link in every studio. And, behind all of it, one cloud provider. The workshop design removes the first two with copies and softens the third with the cache. It does not remove the load balancer, the cloud provider or the payment gateway. Leaving a single point of failure in place can be exactly right. A second cloud provider would cost far more than the risk justifies for a studio chain. But the diagram must say that it stays, and say what happens when it fails. A hidden single point of failure is a surprise waiting for a Saturday.
TRANSITION: Dissolve.

### Scene 40  ·  36:15 to 37:14  ·  59 sec  ·  ~142 words
VISUAL: [chart] Three boxes in a chain, each labeled ninety-nine point nine percent, with the product appearing underneath as ninety-nine point seven percent and a downtime bar that grows from forty-three minutes to one hundred twenty-nine minutes.
MOTION: The boxes link on "chain"; the product appears on "multiply"; the downtime bar grows on "one hundred twenty-nine minutes".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "ninety-nine point nine percent", "one hundred twenty-nine minutes".
NARRATION: Now the arithmetic, because this is where intuition fails. A booking request needs a load balancer, an application server and a database. If any one fails, the request fails. So the availability of the chain is the product of the parts. Three parts at ninety-nine point nine percent each give point nine nine nine times point nine nine nine times point nine nine nine, about ninety-nine point seven percent. In a thirty day month that is roughly one hundred twenty-nine minutes of downtime, against the forty-three point two that N F R four allows. Read that twice. Every single part meets the target, and the system does not. The chain is weaker than any of its parts. It is also why adding a part, like that unnecessary web tier, is never free. Each part you add to the chain lowers the product.
TRANSITION: Dissolve.

### Scene 41  ·  37:14 to 38:13  ·  60 sec  ·  ~144 words
VISUAL: [chart] The diagram w13b-availability-chain builds: the top row of two boxes at ninety-nine point five percent giving ninety-nine point zero percent and four hundred thirty-one minutes; the bottom row with a load balancer, two copies and a standby giving ninety-nine point nine eight five percent and six and a half minutes.
MOTION: The top row builds on "single copies"; the bottom row builds on "two copies"; the result boxes turn red and green on "misses" and "meets".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "ninety-nine point five percent", "four hundred thirty-one minutes".
NARRATION: Copies work the other way. A pair fails only when both copies fail, so a pair of parts with availability a has availability one minus the quantity one minus a, squared. Use illustrative figures of ninety-nine point five percent for one application server and ninety-nine point five for one database server. The chain is point nine nine five times point nine nine five, about ninety-nine percent. That is four hundred thirty-one minutes in a month, over seven hours. Now run two copies of each, with a load balancer at ninety-nine point nine nine. Each tier becomes ninety-nine point nine nine seven five, and the whole chain is about ninety-nine point nine eight five percent. Roughly six and a half minutes. Same parts, same prices per part, and one design misses the target by an afternoon while the other meets it with room to spare.
TRANSITION: Dissolve.

### Scene 42  ·  38:13 to 39:05  ·  52 sec  ·  ~125 words
VISUAL: [screen-recording] The nfr-architecture-mapper widget, Availability tab. The presenter toggles two copies on, then drags the shared-cause failure slider to the right and watches the chain figure fall.
MOTION: The toggle flips on "two copies"; the slider thumb moves on "shared cause"; the result card turns red on "misses".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "shared cause failure".
NARRATION: Be suspicious of the second result. It assumes the two copies fail independently, that failover actually works, and that someone notices when one copy has died. Try it in the Availability tab. Switch on two copies and read the result. Now drag the shared cause failure slider. That slider models something like a bad release that goes to both copies at once. A failure the copies share. Watch the chain figure fall, and at a small value it falls below the target again. That is why monitoring appears in the design. Redundancy without evidence is a hope. Notice also that the figures are illustrative. For the cloud parts, the real figures come from the provider's published commitments. Use theirs. Do not make up your own.
TRANSITION: Dissolve.

### Scene 43  ·  39:05 to 39:56  ·  51 sec  ·  ~123 words
VISUAL: [diagram-build] The Booking state machine appears in outline with the states Confirmed, CheckedIn, NoShow and Cancelled highlighted. A timeline below: nine fifty-five tap, ten o'clock class start, eleven ten link returns.
MOTION: The timeline builds on "nine fifty-five", "class has ended" and "eleven ten"; the NoShow state highlights on "NoShow".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "state machine", "NoShow", "checkIn", "classEnds".
NARRATION: Now the place where architecture collides with the Booking state machine. The machine has seven states and five events, so thirty-five state and event pairs. Seven pairs have a transition and twenty-eight do not. Picture the tablet at Harbor with its link down. A member taps check in at nine fifty-five for a ten o'clock class. The tablet queues it. The link returns at eleven ten, after the class has ended. On arrival, the central system finds the booking already NoShow, because Confirmed goes to NoShow on classEnds when the member never checked in. The pair NoShow and checkIn is one of the twenty-eight with no transition. The state machine is silent. The offline cache has created a case the specification never considered.
TRANSITION: Dissolve.

### Scene 44  ·  39:56 to 40:58  ·  62 sec  ·  ~150 words
VISUAL: [side-by-side] Left: the second case, a cancellation arriving at nine fifty and a check-in at nine fifty-five, with two possible orders drawn. Right: an open question card listing three options: honor the tablet timestamp, refuse late arrivals, hold for a manager.
MOTION: The two orders draw on "cancellation arrives first" and "check-in applied first"; the open question card appears on "open question".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "memberCancels".
NARRATION: A second case runs the other way. The member cancels online at nine fifty while the desk is offline, and the desk checks them in at nine fifty-five. If the cancellation arrives first, the booking is Cancelled, and the queued check-in meets a pair with no transition. If the check-in were applied first, the booking would be CheckedIn, and CheckedIn has no transition for memberCancels either. The case does not say which should win, whether the guard on checkIn is judged by the time the member tapped or the time the message arrived, or what the member is told. Do not invent the rule. Write the question on the sheet, list the options with their consequences, honor the tablet timestamp, refuse late arrivals, or hold for a manager, and take it to the product owner. When a design exposes a gap in the specification, the finding is an open question.
TRANSITION: Dissolve.

### Scene 45  ·  40:58 to 41:21  ·  23 sec  ·  ~56 words
ROLE: recap
VISUAL: [slide] Recap card: "Walk every node and path. Chains multiply. Copies share risk if independent. Gaps become open questions."
MOTION: Lines build on "walk", "multiply" and "open questions".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
NARRATION: Recap. Test the diagram by asking what happens when each node and path stops. Parts in a chain multiply, so the chain is weaker than any part. Copies share the risk only if they fail independently and failover works. And when a failure exposes a state the specification never covered, the output is an open question.

TRANSITION: Dissolve.

## SEGMENT 9 [pause]: Pause and try: the weakest part
### Scene 46  ·  41:21 to 43:50  ·  149 sec  ·  ~71 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] A card with two parts of a question and a countdown ring. A single application server at ninety-nine percent and a single database at ninety-nine point nine percent in a chain.
MOTION: The two parts appear one at a time on "two parts"; the ring fills across the pause on "two minutes".
AVATAR: Voice-only, then silent.
CAPTION NOTES: Read the figures slowly.
NARRATION: Pause the video and try this. A booking chain has one application server at ninety-nine percent and one database server at ninety-nine point nine percent. First, what is the chain's availability, and roughly how many minutes is that down in a thirty day month? Second, add a second application copy and nothing else. Does the chain now meet ninety-nine point nine percent, and why or why not? You have two minutes.
PAUSE: 120
QUESTION: A booking chain has one application server at 99 percent and one database server at 99.9 percent. (1) What is the chain's availability, and roughly how many minutes is it down in a 30-day month (43,200 minutes)? (2) Add a second application server copy and nothing else. Does the chain now meet 99.9 percent, and why?
REVEAL: (1) 0.99 times 0.999 is 0.98901, about 98.9 percent, so roughly 475 minutes down, about 7.9 hours. (2) Two copies make the application tier 1 minus 0.01 squared, which is 99.99 percent. The chain is then 0.9999 times 0.999, about 99.89 percent, roughly 47.5 minutes down. It just misses the 43.2 minutes allowed, because the single database is now the weakest part.
TRANSITION: Dissolve.

## SEGMENT 10 [content]: Trade-offs, open questions and the decision memo
### Scene 47  ·  43:50 to 44:52  ·  62 sec  ·  ~149 words
VISUAL: [side-by-side] Left: the working for part one, point nine nine times point nine nine nine equals point nine eight nine, with four hundred seventy-five minutes. Right: the working for part two, with the application tier at ninety-nine point nine nine and the chain at ninety-nine point eight nine, forty-seven and a half minutes against forty-three point two.
MOTION: The left workings write on on "point nine eight nine"; the right workings write on on "ninety-nine point nine nine"; a red gap marker appears on "just misses".
AVATAR: Picture-in-picture bottom-right, approving.
CAPTION NOTES: Say "four hundred seventy-five minutes", "forty-seven and a half minutes".
NARRATION: Here is how the pause comes apart. Part one. Point nine nine times point nine nine nine is point nine eight nine zero one, about ninety-eight point nine percent. One minus that, times forty-three thousand two hundred minutes, is roughly four hundred seventy-five minutes, nearly eight hours. Part two. A second application copy makes the application tier one minus point zero one squared, which is ninety-nine point nine nine percent. The chain is then point nine nine nine nine times point nine nine nine, about ninety-nine point eight nine percent. That is about forty-seven and a half minutes down, and the target allows forty-three point two. It just misses. The reason is the one that matters. You fixed the weakest part, and now the single database is the weakest part. Redundancy has to reach every part of the chain that matters, or the target is still out of reach.
TRANSITION: Dissolve.

### Scene 48  ·  44:52 to 45:48  ·  55 sec  ·  ~134 words
VISUAL: [chart] A stacked bar of the case packet's indicative cost table with the front desk hardware slice highlighted at eighteen thousand dollars and a separate dashed box labeled hosting, operating line, no figure given.
MOTION: The bar builds on "three hundred ten thousand dollars"; the hardware slice highlights on "eighteen thousand"; the dashed hosting box appears on "no figure".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "three hundred ten thousand dollars", "eighteen thousand dollars".
NARRATION: Cost belongs in the trace, because decisions are not free. The case packet gives the shape of the money. A one time ceiling of three hundred ten thousand dollars, which includes eighteen thousand for front desk tablets and kiosks across four studios. And hosting as a separate operating line, with no figure. Two consequences follow. A server room at every studio is an unbudgeted hardware line, because the packet's hardware line covers tablets and kiosks only, and it is also an installation at every site against an eight month deadline. And cloud hosting moves cost from the one time column to the operating column, which suits a fixed ceiling. But the operating figure is not in the packet, so the analyst states relative cost and says exactly what must be confirmed with a quote.
TRANSITION: Dissolve.

### Scene 49  ·  45:48 to 46:44  ·  57 sec  ·  ~137 words
VISUAL: [slide] The mapper's cost points list: three for the second application copy, three for the standby, one for the tablet cache, five for a server room per studio. A banner reads "relative points, not dollars".
MOTION: Rows build on "three points", "one point" and "five points"; the banner slides in on "not dollars".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "relative points, not dollars".
NARRATION: In the mapper, cost is in relative points. Three points for a decision like the second application copy or the standby database. One point for a small one like the tablet cache. Five for a server room at every studio. They exist to show the trade-off, not to price it, and the banner says so on purpose. When you use them, say what they are. When you present real numbers to a sponsor, say where each one came from. A vendor quote, a published price list, a measured figure from a pilot, or an assumption with an owner. A number with no source is the quickest way to lose the sponsor's trust. A relative number honestly labeled is much safer, because it shows the ranking of the options without pretending to a precision you do not have.
TRANSITION: Dissolve.

### Scene 50  ·  46:44 to 47:47  ·  63 sec  ·  ~152 words
VISUAL: [whiteboard] The Pulse whiteboard's open items panel fills in, six numbered cards: late check-in, cancel after offline check-in, payment gateway outage, Northside devices, definition of peak, hosting ceiling.
MOTION: Cards drop in on "late check-in", "payment gateway", "Northside" and "peak".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "open questions".
NARRATION: By the end of the workshop the team should hold a short list of questions only stakeholders can answer. For PBMS it has six. One, how is a queued check-in treated when it arrives after the class has ended? Two, what happens when a member cancels online and the offline desk has already checked them in? Three, what happens to sign ups and renewals when the payment gateway is unavailable? Does the system queue them, or ask the member to retry? Four, are Northside's front desk devices inside the three hundred ten thousand dollar ceiling, and who decides? Five, what is peak for N F R one, the busiest minute, the busiest fifteen minutes, or the weekly booking burst? And six, what is the ceiling on ongoing hosting cost? Each one is a gap in the case or its state machine. None is answered here, because the case does not answer it.
TRANSITION: Dissolve.

### Scene 51  ·  47:47 to 48:44  ·  57 sec  ·  ~137 words
VISUAL: [slide] A one page memo outline builds with six headings: recommendation, why in your terms, what it costs, what could go wrong, what we need from you, alternatives considered.
MOTION: Headings build on "recommendation", "what it costs" and "what we need from you"; a red pen crosses out the phrase redundant application tier and writes two copies of the booking server on "her words".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "decision memo".
NARRATION: The last product of the workshop is the decision memo. One page that a sponsor can read in five minutes, written in her words and not the architecture's. It has six parts. A recommendation, in one sentence. Why, in the sponsor's terms, three or four reasons each tied to a case constraint, the deadline, the ceiling, the weak Wi-Fi, Northside. What it costs, one time and ongoing, with every assumption labeled. What could go wrong and how we would know, which is where the strains and the monitoring appear. What we need from you, which is the open questions phrased as decisions. And alternatives considered, one line each with the reason rejected. Say two copies of the booking server, not redundant application tier. If the sponsor has to ask what a word means, the memo has failed.
TRANSITION: Dissolve.

### Scene 52  ·  48:44 to 49:05  ·  21 sec  ·  ~50 words
ROLE: recap
VISUAL: [slide] Recap card: "Relative cost, honestly labeled. Six open questions. A one page memo in the sponsor's words."
MOTION: Lines build on "relative cost", "open questions" and "memo".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
NARRATION: Recap. State cost in relative terms unless a number has a source. Keep a list of the questions only stakeholders can answer. And finish with a one page memo in the sponsor's own words, carrying the recommendation, the reasons, the costs, the risks and the decisions you need from her.
TRANSITION: Dissolve.

## SEGMENT 11 [example]: Pulse Fitness worked example: running the workshop for PBMS
### Scene 53  ·  49:05 to 50:00  ·  55 sec  ·  ~134 words
VISUAL: [slide] The ten requirement table builds, row by row, with identifier, a shortened statement and the decisions that serve it: N F R one through N F R ten.
MOTION: Rows build on "N F R one", "N F R four" and "N F R ten"; the case facts column appears on "nine thousand members".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "N F R one" through "N F R ten". Say "ClassSpot".
NARRATION: Let us run the whole workshop once, from the ten requirements to a memo. The facts come from the case packet. Four studios and a fifth, Northside, planned in about ten months. About nine thousand members. Booking live before ClassSpot's small business tier ends in eight months. A one time ceiling of three hundred ten thousand dollars. Wi-Fi at the studios that was not built for a business critical system. Step one is the table. Each row has a requirement, the decisions that serve it, what strains it and its test. N F R one, check-in speed, is served by the central tier and the tablet cache. N F R four, availability, needs the second copy, the standby and monitoring. N F R ten, learnability, is served by the same console online and offline.
TRANSITION: Dissolve.

### Scene 54  ·  50:00 to 51:01  ·  61 sec  ·  ~148 words
VISUAL: [side-by-side] Left: two table rows highlighted, N F R three with the second application copy, and N F R six with its two strains. Right: the test column beside them, load test at fifteen requests a second and fifty requests for one seat.
MOTION: The rows highlight on "N F R three" and "N F R six"; the tests slide in on "fifteen requests a second" and "fifty requests".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "fifteen requests a second", "fifty requests".
NARRATION: Two rows deserve a closer look. N F R three, booking answers in three seconds or less in the opening burst. The central tier alone carries five requests a second, and the second application copy adds headroom for a test at fifteen. So the decision for the copy is justified by N F R four first and N F R three second. Its strain is the short lock the one transaction decision puts on the seat row. N F R six, no oversold seats. It is served by the central tier and by one transaction per seat decision. It is strained twice, by the tablet's queued check-ins and by failover lag at the database standby. The test is fifty requests for one seat. Exactly one must win. Notice that a requirement with two strains is not a bad requirement. It is a requirement that needs two things tested.
TRANSITION: Dissolve.

### Scene 55  ·  51:01 to 51:57  ·  55 sec  ·  ~134 words
VISUAL: [whiteboard] The running Pulse whiteboard assembles the deployment diagram stage by stage in a quick replay: boundary zones, clients, servers, artifacts, paths, annotations, then a red marker for the break step.
MOTION: Each stage appears on "boundary", "artifacts", "paths" and "annotations"; the red marker draws on "break".
AVATAR: Voice-only over the visuals.
CAPTION NOTES: Say "type level".
NARRATION: Step two is the drawing, in the seven stages. The boundary gets three zones. Clients are the tablet with one dot dot star per studio, the member phone and the manager laptop. Servers are the load balancer, the application server labeled two copies, and the primary and standby databases. Artifacts go where they run. Paths carry HTTPS and S Q L over T L S, with the payment gateway, the message provider and the monitoring service outside Pulse's control. Annotations tie each element to a requirement. N F R four beside the load balancer. N F R five beside the cache. It is a type level diagram, so Northside will change one number and nothing else. That is the diagram you saw earlier, and you can now say why every box on it exists.
TRANSITION: Dissolve.

### Scene 56  ·  51:57 to 52:54  ·  58 sec  ·  ~139 words
VISUAL: [chart] A seven row result table with colored chips: five green survives, two amber open questions. The rows read: Harbor link, application crash, database failure, six hundred members in two minutes, Northside opens, payment gateway down, late queued check-in.
MOTION: Rows build one at a time on "Harbor", "application copy", "database", "six hundred members" and "Northside"; the last two rows turn amber on "open question".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "six hundred members".
NARRATION: Step three is to break it. Seven events. Harbor's link drops. Check-in survives and new bookings wait. An application copy crashes. It survives with a retry. The primary database fails. It survives after failover, with a seat count check. Six hundred members tap Book in two minutes. It survives. About five requests a second, decided one at a time, and the last seat goes to exactly one member. Northside opens. It survives. A studio record, some tablets and it is open. That is five of seven. The last two are not failures of the design. They are questions the design cannot answer. The payment gateway is down for an hour, and a queued check-in arrives after the class. In the mapper's failure walk they appear as open questions, and the walk tells you how many of each you have.
TRANSITION: Dissolve.

### Scene 57  ·  52:54 to 53:50  ·  55 sec  ·  ~134 words
VISUAL: [side-by-side] Left: the payment gateway question card with the options queue sign ups or ask the member to retry. Right: the late check-in question card with the three options and a state machine fragment showing NoShow with no outgoing checkIn arrow.
MOTION: The left card slides in on "payment gateway"; the right card slides in on "late check-in"; a question mark pulses on the missing arrow on "no transition".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "product owner".
NARRATION: Look at the two open questions again, because they show the discipline. The payment gateway outage does not touch existing bookings, but sign ups and renewals need a rule. Queue them, or tell the member to retry? The case does not say. The late check-in arrives when the booking is NoShow, and the state machine has no transition for it. In both cases the temptation is to pick the sensible rule and move on. Resist it. Pick wrongly and you have built a rule that a developer will implement and a member will experience, with nobody having decided it. Write each as a decision for the product owner, with the options and what each costs. And add the two budget questions about Northside's devices and hosting. Four open items, none of them invented away.
TRANSITION: Dissolve.

### Scene 58  ·  53:50 to 54:48  ·  58 sec  ·  ~141 words
VISUAL: [slide] The memo appears on screen, short paragraphs, with the three requested decisions highlighted at the bottom.
MOTION: Paragraphs build on "we recommend", "meets the deadline" and "three decisions".
AVATAR: Picture-in-picture bottom-right, calm and confident.
CAPTION NOTES: Say "three hundred ten thousand dollars".
NARRATION: Step four is the memo. We recommend cloud hosted three tier PBMS with two copies of the booking server, a standby database and a small cache on each front desk tablet. It meets the eight month deadline without server rooms, keeps check-in working when a studio's Wi-Fi fails, and lets Northside open by adding a studio record. The running cost is a set of relative points until the provider's quote arrives. We need three decisions from you. How to treat late check-ins. What happens to sign ups if the payment gateway fails. And whether Northside's devices are inside the three hundred ten thousand dollars. Read it as the sponsor would. Every sentence either answers a case constraint or asks a question. There is no jargon she has to ask about, and nothing in it is a guess dressed as a fact.
TRANSITION: Dissolve.

## SEGMENT 12 [mistakes]: Common mistakes
### Scene 59  ·  54:48 to 55:34  ·  46 sec  ·  ~111 words
VISUAL: [side-by-side] Two mistake cards. Left: "The system should be fast" crossed out, next to "average response two seconds". Right: a gold plated box labeled "extra tier" with no line to any requirement.
MOTION: The left card crosses out on "adjectives"; the right card's box floats unattached on "no requirement behind it".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "gold plating".
NARRATION: Five mistakes to avoid. One, writing requirements with adjectives or averages. Fast and reliable give a tester nothing, and an average hides the slow cases. State a measure, a percentile threshold, a condition and a method. Two, making decisions with no requirement behind them, or requirements with no decision. An extra tier added because it feels professional is an orphan. A requirement nobody addressed is an unkept promise. Run the forward check and the backward check every time you finish a design, and ask of every box on the diagram, which requirement put this here? If the answer is a feeling, the box needs a reason or it needs to go.
TRANSITION: Dissolve.

### Scene 60  ·  55:34 to 56:22  ·  48 sec  ·  ~115 words
VISUAL: [chart] Left: a chain of three green boxes whose product bar shows red. Right: a deployment diagram with four red markers: an external service drawn as Pulse's own, a path with no protocol, a class box on a node, a hidden single point of failure.
MOTION: The product bar turns red on "multiply"; the four markers appear on "external", "protocol", "class box" and "single point of failure".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "failover".
NARRATION: Three, trusting redundancy without checking it. Parts in a chain multiply. Copies only help if they fail independently. Failover itself can fail. And without monitoring nobody knows whether the target was met. Four, drawing deployment diagrams that hide things. An external service drawn as if Pulse runs it. Paths with no protocol. Class boxes sitting on nodes. A single point of failure left out of the notes. A diagram that does not say whether it is type level or instance level. Each of these makes the diagram look cleaner and makes it less true. The review checklist exists to catch them, so run it before anyone else sees the sheet, and fix what it finds.
TRANSITION: Dissolve.

### Scene 61  ·  56:22 to 57:17  ·  56 sec  ·  ~135 words
VISUAL: [avatar-only] Presenter on screen, with a single line of text beneath: "A gap in the spec is a question, not a rule."
MOTION: The text line fades in on "a gap in the specification".
AVATAR: Full-screen presenter, serious and warm.
CAPTION NOTES: Say "state machine".
NARRATION: Five, filling a gap in the specification with an invented rule. When a queued check-in meets a state with no transition, it is tempting to decide quietly. Late check-ins win. Or they lose. Either way a developer will build it and a member will live with it, and the person who owns the rule never knew there was a choice. Write the open question for the product owner, list the options and what each costs. Your job as the analyst is not to know every answer. It is to know which questions exist, to say who can answer each one, and to keep the question visible until someone does. That is also how you protect the project, because an answered question is a decision, and a silent one is a defect waiting for a Saturday.
TRANSITION: Dissolve.

## SEGMENT 13 [summary]: Summary and what comes next
### Scene 62  ·  57:17 to 58:12  ·  54 sec  ·  ~131 words
VISUAL: [slide] Summary card with five lines: testable requirements, the two way trace, the seven stage diagram, failure scenarios and chains, the memo and open questions.
MOTION: The lines build in order on "testable", "two way trace", "seven stages", "chains" and "memo".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "N F R four".
NARRATION: Here is today in one breath. A nonfunctional requirement is useful when it has a measure, a threshold, a condition and a method, and its numbers survive arithmetic. Ninety-nine point nine percent is forty-three point two minutes a month. Each requirement is traced to the decisions that serve it, and each decision to the requirements that justify it, with strains and costs recorded. A deployment diagram is built in seven stages and checked against a list. Then it is tested with failure scenarios. Parts in a chain multiply, and copies share risk only if they fail independently. Where the design exposes a gap in the specification, the output is an open question, never an invented rule. And the whole thing ends in a one page memo the sponsor can act on.
TRANSITION: Dissolve.

### Scene 63  ·  58:12 to 59:06  ·  54 sec  ·  ~131 words
VISUAL: [slide] Title card for lecture fourteen A, "System construction: programming, documentation and testing", with three of today's tests pictured as test cards: timed check-in run, fifty requests for one seat, unplugged link.
MOTION: The title builds in on "lecture fourteen A"; the three test cards slide in on "timed check-in run", "fifty requests" and "unplugged link".
AVATAR: Picture-in-picture bottom-right, looking forward.
CAPTION NOTES: Say "lecture fourteen A". Say "Assignment five, part B two".
NARRATION: Next time is lecture fourteen A, system construction, programming, documentation and testing. We move from design to building. The nonfunctional requirements you made testable today become test cases there. The timed check-in run, the fifty requests for one seat and the unplugged link are system tests waiting to be scheduled, and your models become the specification that programmers and testers work from. Bring your one page workshop deliverable. Assignment five, part B two, asks for a physical architecture tied to at least three case constraints, and the trace from today is exactly the evidence it needs. Its due date is on the week overview. Think of today as the bridge. Design says what the system must do and where it runs, and construction proves that it does. See you next time.
TRANSITION: Dissolve.

## ON-SCREEN TEXT INVENTORY
- Title card: "Deployment diagram workshop and nonfunctional requirements to architecture decisions", Week 13 Lecture B
- The three spoken sentences and the four-part template: measure, threshold, condition, method
- Requirement statements N F R one through N F R ten with their illustrative thresholds, each labeled illustrative where it is not from the case packet
- Availability workings: thirty-day month equals forty-three thousand two hundred minutes; ninety-nine point nine percent allows forty-three point two minutes; three parts at ninety-nine point nine percent give about ninety-nine point seven percent
- Capacity workings: nine thousand members over four studios, six studios, six hundred requests in two minutes equals five a second, tested at fifteen
- The decision record card: decision, served, strained, alternative rejected, cost, how verified
- The seven workshop stages and their rules, and the review checklist
- The finished PBMS deployment diagram and the four additions
- The seven failure scenarios and their outcomes, and the six open questions
- The six parts of the decision memo and the memo text
- Pause cards: rewrite the equipment requirement and find the orphan; the weakest part in a chain
- Next lecture card: 14A, System construction: programming, documentation and testing

## ASSETS NEEDED
- Export the three diagrams from the site: w13b-requirement-to-decision.svg, w13b-pulse-deployment-northside.svg and w13b-availability-chain.svg; also the first draft w13a-pulse-deployment.svg for the side-by-side
- Screen-record the nfr-architecture-mapper widget: Map tab with Cheapest start, Recommended and Over-engineered presets and the budget slider; Failure walk tab stepping through all seven events; Availability tab with the two copies toggle and the shared cause slider
- Build the running Pulse Fitness whiteboard: requirement stickies, the conflict arrow between offline check-in and seat integrity, the stage-by-stage diagram replay and the open items panel with six cards
- Animated flows: the Harbor link dropping with the check-in queue rising, a request rerouting to the second application copy, failover to the standby, and the Northside boundary copying
- B-roll or illustrations: a steering group meeting, a front desk tablet at a studio, a stopwatch, an uptime dashboard, a one page memo being signed off

## CHAPTER LIST
- 00:00 Cold open: Fast how? Down for how long?
- 01:18 What you will be able to do
- 02:12 Writing nonfunctional requirements a tester can check
- 10:06 From requirements to architecture decisions
- 17:19 Pause and try: rewrite it, then find the orphan
- 19:50 The deployment diagram workshop
- 27:38 Reading the finished PBMS diagram
- 32:44 Testing the design with failure scenarios
- 41:21 Pause and try: the weakest part
- 43:50 Trade-offs, open questions and the decision memo
- 49:05 Pulse Fitness worked example: running the workshop for PBMS
- 54:48 Common mistakes
- 57:17 Summary and what comes next

