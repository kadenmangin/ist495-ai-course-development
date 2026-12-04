# Week 15 · Lecture A script: Installation and operation: conversion, change management and post-implementation

STATUS: deck-based
WORDS: 7687
RUNTIME: 58:01

## SEGMENT 1 [cold-open]: Every test is green
### Scene 1  ·  00:00 to 00:53  ·  53 sec  ·  ~127 words
VISUAL: [slide] Title card, then a photo placeholder of a studio front desk on a quiet evening with a laptop showing a wall of green test results, then a speech bubble reading "So on Monday, what do we open?"
MOTION: Title builds in on "Pulse Fitness"; the green results fade in on "every test is green"; the speech bubble pops in on "what do we open".
AVATAR: Full-screen presenter for the first two sentences, then picture-in-picture bottom-right. Warm and direct.
CAPTION NOTES: Spell "Pulse Fitness" and "Okafor" exactly. Say "lecture fifteen A". Expand PBMS as Pulse Booking and Membership System.
NARRATION: It is Friday evening at Pulse Fitness. The team has finished acceptance testing on the Pulse Booking and Membership System, which everyone calls PBMS, and every test is green. The class diagram held up, the booking state machine behaves, and the check-in console is fast. Renee Okafor, the owner, reads the report and asks three questions that no test answers. On Monday morning, which system does the Riverside front desk open? What happens to the bookings members already made for next week? And when an instructor says the roster looks wrong, who does she call? A system that passes its tests has not been installed yet. It has only been proven. Getting from proven to used, and then to trusted, is the subject of lecture fifteen A.
TRANSITION: Dissolve.

## SEGMENT 2 [objectives]: What you will be able to do
### Scene 2  ·  00:53 to 01:53  ·  60 sec  ·  ~146 words
VISUAL: [slide] Five objectives appear one at a time on a clean card, each with a small icon: three ice-block stages, a set of switches, a fork in a road, a handshake with a clipboard, and a wrench.
MOTION: Each objective builds in on its number; the switches pop in on "direct from parallel"; the clipboard appears on "change management plan".
AVATAR: Picture-in-picture bottom-right, steady and encouraging.
CAPTION NOTES: Say "DevOps" as dev ops. Expand SOP later.
NARRATION: By the end of this lecture you should be able to do five things. One, describe the unfreeze, move and refreeze stages, say which project activities belong to each, and name the cultural factors that change how a group takes up a system. Two, tell direct from parallel conversion, pilot from phased from simultaneous conversion, and whole system from modular conversion, and rate each on risk, cost and time. Three, recommend a conversion strategy for a described system, defend it against stated constraints, and explain when different pieces of one system deserve different strategies. Four, build a change management plan with roles, policies, a cost and benefit view for each stakeholder, a way to motivate adoption, and a training mode for each audience. Five, explain support, maintenance and project assessment. Assignment six, parts B and C, asks for exactly this, so treat today as the toolkit.
TRANSITION: Cut.

## SEGMENT 3 [content]: Unfreeze, move, refreeze, and the culture around adoption
### Scene 3  ·  01:53 to 02:46  ·  53 sec  ·  ~129 words
VISUAL: [diagram-build] A block of ice on the left labeled "ClassSpot habits". It melts into a puddle, flows into a new mold labeled "PBMS", and freezes again on the right. Three stage labels appear underneath.
MOTION: The ice block appears on "habits"; it melts on "unfreeze"; it flows into the mold on "move"; it hardens on "refreeze".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Say "unfreeze, move, refreeze". Spell "Lewin" as Lew-in.
NARRATION: Changing over to a new system, with or without computers, is one of the hardest jobs in any organization. People have habits, shortcuts and relationships built around the as-is system, and a new system rearranges all three. A classic way to think about this comes from the social psychologist Kurt Lewin, who described change in three stages. Picture a block of ice shaped like the old way of working. You cannot reshape it while it is solid. First it has to thaw, which is unfreeze. Then it can flow into a new shape, which is the move. Then it has to harden again, which is refreeze. The metaphor is simple and the lesson is not. Most failed installations skip the first stage, rush the second, and forget the third.
TRANSITION: Dissolve.

### Scene 4  ·  02:46 to 03:45  ·  59 sec  ·  ~142 words
VISUAL: [timeline] A project timeline for Pulse from kickoff to go-live. Early markers sit under an "Unfreeze" bracket: instructors in a requirements workshop, a pilot demo to managers, a newsletter note from Renee Okafor.
MOTION: The timeline draws on "kickoff"; the three early markers drop in on "requirements workshop", "demo" and "Renee Okafor"; a red alarm labeled "announcement the week of go-live" crosses out on "too late".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "Okafor" as Oh-kah-for.
NARRATION: Start with unfreeze, because it begins much earlier than most people think. To unfreeze, the project team loosens the habits and norms that hold the old system in place, so that change becomes possible. That is not a memo in the last week. It is groundwork laid across the whole project. Users learn that a new system is coming. Some of them take part, perhaps instructors sitting in a requirements workshop, or studio managers testing a demo and saying what they would change. And leaders say plainly why the old way is no longer enough. At Pulse the reasons are real and easy to state. ClassSpot is being discontinued, members double book, and front desk staff type the same member twice. People who have heard that reasoning for months arrive at go-live ready. People who first hear it on Monday arrive defensive.
TRANSITION: Dissolve.

### Scene 5  ·  03:45 to 04:48  ·  63 sec  ·  ~152 words
VISUAL: [side-by-side] Left card "Migration plan: technical" with install, convert data, rehearse. Right card "Migration plan: organizational" with explain, motivate, train. A bridge labeled "run together" joins them. Below, a card "Refreeze: the new way becomes the routine".
MOTION: The two cards slide in on "technical part" and "organizational part"; the bridge draws on "side by side"; the refreeze card rises on "refreeze".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "migration plan". Spell "refreeze".
NARRATION: Next is the move. The organization shifts to the new system by following a migration plan, and that plan has two parts that must run side by side. The technical part decides how the new system is installed and how the data in the as-is system gets into the to-be system. The organizational part helps people understand the change and gives them reasons to adopt it. Most of today is those two parts, conversion for the technical one and change management for the organizational one. Then comes refreeze. A move that does not stick is not a success. The new system has to become the habitual way of doing the work. The old route is closed, the new one is what everybody teaches and measures, and nobody keeps the former tool open just in case. Refreeze is one of the main goals of the post-implementation work we will meet at the end.
TRANSITION: Dissolve.

### Scene 6  ·  04:48 to 06:06  ·  78 sec  ·  ~188 words
VISUAL: [diagram-build] The site diagram w15a-change-curve builds in. The old-level dashed line draws first, then the main curve dips and climbs, then the dashed rushed branch appears and settles low.
MOTION: The old level draws on "old level"; the curve dips on "dips"; the climb draws on "above the old level"; the dashed branch appears on "rushed".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "change curve". Mention that the vertical scale is conceptual.
NARRATION: Here is the whole story as one picture, the change curve. The vertical scale is a conceptual illustration, not measured data. Time runs left to right and the dashed line is how well the work goes today. In unfreeze the curve may dip a little as people doubt the old way. At go-live it dips much deeper, because people are slower with new tools and have lost their shortcuts. Then, during refreeze, it recovers and, done well, ends above the old level. The analyst's job is to make the dip shallow and short, and to make sure the recovery really happens. Now look at the dashed branch. If the move is rushed and nothing is refrozen, people drift back toward old habits and workarounds, and the organization pays for a new system without getting its benefits. Plan for this early, while the code is still being written. Training needs finished screens, data conversion needs rehearsals, and unfreezing needs months. Pulse sets conversion at months seven and eight, with a sunset at month eight, so a plan that starts in month seven has no room for a failed rehearsal.
TRANSITION: Dissolve.

### Scene 7  ·  06:06 to 07:11  ·  65 sec  ·  ~157 words
VISUAL: [slide] A title "Technology lands in a room that already has a culture" with a photo placeholder of Pulse's three groups, front-desk students, instructors, corporate staff, each in a different room.
MOTION: The title builds in on "already has a culture"; the three room photos pop in one by one on "front-desk students", "instructors" and "corporate".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "Hofstede" as HOF-stayed. Say "Hall" plainly.
NARRATION: Technology does not land in an empty room. The values, expectations and routines of a group shape how it hears about a new system, how quickly it learns, and what it fears. Several frameworks help an analyst ask better questions. The best known is the research of Geert Hofstede on cultural dimensions, and the anthropologist Edward Hall added ideas about context and time. Before we use them, two cautions. First, treat each one as a question to ask a group, never as a label to stick on a person. A national average says very little about the individual in front of you. Second, the cultures that matter most for Pulse are not national ones. They are organizational and occupational. Part time front desk students, independent instructors with their own followings, and corporate staff each have their own norms about speed, authority and risk, and a rollout that treats them as one audience will fit none of them.
TRANSITION: Dissolve.

### Scene 8  ·  07:11 to 08:33  ·  82 sec  ·  ~198 words
VISUAL: [slide] A table builds row by row: lens, question, Pulse illustration. Rows are speed of message, context, time, power distance, uncertainty, individualism and collectivism, masculinity and femininity, long and short orientation.
MOTION: Rows build one at a time on "speed of message", "context", "time", "power distance" and "uncertainty"; the last three rows appear together on "individualism".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "masculinity and femininity" plainly; it is Hofstede's label.
NARRATION: Here are the lenses, each with the question it raises. Speed of message asks how much detail people expect in documentation and how quickly they want it. Front desk staff want a one page card. Managers will read a longer guide on reports. Context asks whether people want the whole picture of how a system fits the enterprise, or only their own task. Corporate wants the design explained. A new associate wants to know how to check someone in. Time asks whether training should be compressed or spread out. Instructors teach on set hours, so sessions must fit around classes. Power distance asks how decisions are made. Do instructors expect Renee to decide, or expect a vote? Uncertainty asks how much risk a group will absorb, and a group that dislikes surprises will prefer a pilot with a visible fallback. Individualism and collectivism ask whether benefits fall on people or on the group. Masculinity and femininity is Hofstede's label for emphasis on competition versus care. The practical question is whether every group gets fair access and benefit. And long versus short orientation asks whether the system is a quick fix or an investment. PBMS must serve Northside too.
TRANSITION: Dissolve.

### Scene 9  ·  08:33 to 08:56  ·  23 sec  ·  ~56 words
VISUAL: [slide] Recap card: "Three stages. Plan the move early. Culture is a set of questions, not labels."
MOTION: Lines build on "three stages", "plan the move early" and "questions".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
ROLE: recap
NARRATION: Recap. Change moves through unfreeze, move and refreeze. Unfreeze starts early with involvement and honest reasons, the move has a technical part and an organizational part, and refreeze makes the new way routine. Plan the whole thing while the system is still being built. And use cultural lenses as questions about each audience, not as labels.
TRANSITION: Dissolve.

## SEGMENT 4 [content]: Conversion: what moves and how
### Scene 10  ·  08:56 to 09:55  ·  59 sec  ·  ~142 words
VISUAL: [slide] A three-card layout: install hardware with a tablet and kiosk, install software with a gear and a gateway plug, convert data with a stack of folders moving into a database. A small spelling card reads "Conversion plan, not conversation plan".
MOTION: The three cards build on "hardware", "software" and "data"; the spelling card flips in on "not conversation".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "conversion plan". Say "as-is" and "to-be".
NARRATION: Now the technical side. Conversion is the technical process by which users move from the as-is system to the to-be system. In the Unified Process it belongs to the deployment workflow and to the configuration and change management workflow, and it runs beside the change management plan. One spelling note, because it shows up on student papers. It is a conversion plan, a plan for converting, and not a conversation plan. A conversion plan has three components. Install the hardware, which at Pulse means front desk tablets or kiosks, readers, network changes and cloud accounts. Install the software, which means the application, its configuration, its connection to the payment gateway, and the accounts for each role. And convert the data, which means moving members, memberships, class schedules, future bookings and equipment records into the new design and checking that they arrived intact.
TRANSITION: Dissolve.

### Scene 11  ·  09:55 to 10:56  ·  61 sec  ·  ~148 words
VISUAL: [flow-animation] Folders of old member and booking records stream from a ClassSpot icon toward a PBMS icon. Some records arrive with red flags: a missing email, two spellings of one name, a booking with no class.
MOTION: Records stream on "convert the data"; red flags pop on "messier"; a counter of mismatched seats ticks on "reconcile".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "reconcile" as REK-un-sile.
NARRATION: Of the three jobs, data conversion is where schedules usually slip, because real data is messier than the sample data used in testing. Imagine loading the future bookings from ClassSpot. One member appears under two spellings. One booking points to a class that was renamed. Another has no email. A load that looks fine in the test environment can quietly drop seats or double a reservation. That is why a conversion plan includes rehearsals on a copy, and a reconciliation step that compares counts between old and new, class by class, before anyone relies on the result. Pulse's constraint is blunt. Members must not lose existing reservations. The reconciliation is how you earn the right to say that. With the three jobs defined, the next question is how to carry them out, and the textbook frames the answer as choices on three independent axes. Style, location and modules.
TRANSITION: Dissolve.

### Scene 12  ·  10:56 to 12:02  ·  67 sec  ·  ~161 words
VISUAL: [side-by-side] Left: a single switch flipping from "old" to "new" with a red warning triangle. Right: two systems running with a comparison bar between them, a green check, and an invoice icon labeled "double the work".
MOTION: The switch flips on "direct"; the warning triangle pulses on "no fallback"; the comparison bar draws on "parallel"; the invoice slides in on "twice".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "direct conversion" and "parallel conversion".
NARRATION: Style is the first axis, and it asks how the old and new systems overlap. In direct conversion, the new system is switched on and the old one is switched off at the same moment. It is the simplest and cheapest approach. It is what happens when you update a phone app, or install a new version of commercial software. It is also the riskiest, because any defect that testing missed lands on everybody immediately, with no fallback. In parallel conversion, the old and new systems both run, on the same real work, until the new one is trusted. Staff enter the same transaction twice, and someone compares the results. If the new system misbehaves, switch it off, repair it, and start the conversion again, with little lost. The price is doing everything twice, with extra labor and extra time, and that effort is easy to underestimate. Parallel is most valuable where mistakes are expensive, and money is the classic case.
TRANSITION: Dissolve.

### Scene 13  ·  12:02 to 13:05  ·  63 sec  ·  ~152 words
VISUAL: [diagram-build] A map of four Pulse studios as dots. First one lights up alone, then the other three light together. Second pass: they light one by one in a line. Third pass: all four flash on the same date.
MOTION: Riverside lights on "pilot"; the other three light on "if it passes"; the line of lights runs on "phased"; all four flash on "simultaneous".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "pilot, phased and simultaneous".
NARRATION: The second axis is location, which matters whenever an organization has several sites or work groups. Pilot conversion converts one location first as a real test. If the system passes, it is installed at the rest. The pilot gives real world testing at small scale, and it gives the team lessons to apply later. Phased conversion installs the system at locations in sequence. A first set, then a second, then a third, until all are done. It has the same strengths as a pilot and the same temporary mismatch, because for a while different studios run different systems. It also takes longer. A pilot is really a phased conversion whose first wave is deliberately small and treated as a test. Simultaneous conversion converts every location at the same moment, on a set date. It is fast, it is usually paired with direct conversion, and it concentrates all the risk on one day.
TRANSITION: Dissolve.

### Scene 14  ·  13:05 to 14:08  ·  63 sec  ·  ~152 words
VISUAL: [side-by-side] Left: one large box labeled "PBMS" being lifted whole onto a stage. Right: the same box split into booking and check-in, membership and billing, equipment and reporting, with modules lifted one at a time.
MOTION: The large box lifts on "whole system"; it splits on "separate and distinct"; the three modules go up one at a time on "one module at a time".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "whole-system" and "modular".
NARRATION: The third axis is modules, and it asks how much of the system moves at once. A whole system conversion installs the entire system in one step. It is the most common choice, and the easiest to understand. It gets hard when the system is large, because users must learn everything together. A modular conversion moves one self contained module at a time, which works when the modules are separate and distinct. It reduces what people must learn before they can begin, and it stretches the timeline and adds interfaces between the new modules and the old tools while both exist. PBMS has natural seams. Booking and check-in, membership and billing, equipment tracking and reporting. Whether to cut along those seams is a real decision, not a formality, because every seam means a temporary connection between something new and something old, and every connection is a place for data to go wrong.
TRANSITION: Dissolve.

### Scene 15  ·  14:08 to 14:29  ·  20 sec  ·  ~49 words
VISUAL: [whiteboard] The running Pulse Fitness go-live whiteboard begins. Three columns labeled style, location, modules, each with two or three sticky options. A fourth sticky note reads "Plan = one choice per column".
MOTION: The columns draw on "three axes"; the sticky notes appear on "direct", "pilot" and "whole"; the fourth note pastes on "one choice per column".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "Pulse Fitness". Say "go-live whiteboard".
ROLE: recap
NARRATION: Recap. A conversion plan installs hardware and software and converts data. You choose a style, direct or parallel, a location approach, pilot, phased or simultaneous, and a module approach, whole or modular. A complete plan is one choice from each axis, and we will keep adding to this whiteboard.
TRANSITION: Dissolve.

## SEGMENT 5 [content]: Choosing a strategy: risk, cost and time
### Scene 16  ·  14:29 to 15:26  ·  58 sec  ·  ~140 words
VISUAL: [chart] The site diagram w15a-conversion-axes builds as a grid of colored cells: seven rows, three columns. Rows reveal group by group, with a legend of green, amber and red.
MOTION: The style rows appear on "direct and parallel"; the location rows appear on "pilot, phased and simultaneous"; the module rows appear on "whole and modular"; the legend fades in on "green is better".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "risk, cost and time".
NARRATION: Textbooks compare these options on three characteristics. Risk covers every aspect of the system, its integration and its modules. How bad is the damage if something has escaped detection? Cost covers things like salaries, travel and duplicated work. Time is how long the switch takes. Here are the typical ratings. Direct is high risk, low cost and short. Parallel is low risk, high cost and long. Pilot is low risk, medium cost and medium time. Phased is medium risk, medium cost and long. Simultaneous is high risk, high cost and short. Whole system is high risk, medium cost and short. Modular is medium risk, high cost and long. Green is better for the organization and red is worse. Do not memorize the cells. Read the pattern. They are typical tendencies, not laws, and the pattern is what carries the reasoning.
TRANSITION: Dissolve.

### Scene 17  ·  15:26 to 16:29  ·  63 sec  ·  ~152 words
VISUAL: [slide] A balance scale with "speed" on one side and "safety" on the other, and coins placed on whichever side pays. Two example options, direct and parallel, slide onto the scale.
MOTION: The scale tips toward speed on "direct"; it tips toward safety on "parallel"; a coin drops on "buy that safety".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "trade-off".
NARRATION: What is the pattern? No option is best on all three. The fast options, direct, simultaneous and whole system, are the risky ones. The safe options, parallel and pilot, spend either money or time to buy that safety. And the price is not the same for every kind of safety. Parallel catches mistakes by repeating the work, so you pay for every transaction twice. A pilot catches mistakes by limiting how many people a mistake can reach, so you pay mostly in calendar time and in the temporary mismatch between studios. That is why pilot and phased are often a better bargain than a full parallel run when you have many sites. Parallel earns its cost when a single error is expensive, and a pilot earns it when the main danger is the unknown. Good analysts say which of the three characteristics matters most for this system, and why, before they pick.
TRANSITION: Dissolve.

### Scene 18  ·  16:29 to 17:31  ·  62 sec  ·  ~149 words
VISUAL: [screen-recording] The conversion-chart widget. The presenter picks Direct, Pilot and Whole system, and the outlined rows on the heat grid change; the plan profile bars shift.
MOTION: Outlines move on "direct"; the bars shift on "average"; the table below re-ranks on "twelve plans".
AVATAR: Voice-only over screen recording.
CAPTION NOTES: Say "conversion chart widget".
NARRATION: Here is the widget on the lecture page, the conversion chart. Watch what happens when I choose direct, pilot and whole system. Each axis has its own outline on the grid. Below it, the plan gets a profile, an average of its three parts on risk, cost and time, with one as the best rating and three as the worst. Remember the point from a moment ago. The axes combine. Pilot with direct conversion at the pilot studio is a real plan, and so is parallel, phased and modular. The profile of a plan comes from all three choices, so a plan that is careful on two axes and reckless on the third still has a reckless spot. Notice the table of twelve plans underneath. Two styles, three location approaches and two module approaches make twelve combinations. That is the full menu, and it is smaller than people expect.
TRANSITION: Dissolve.

### Scene 19  ·  17:31 to 18:38  ·  67 sec  ·  ~163 words
VISUAL: [side-by-side] Left: the case-packet quote "conversion must be phased or parallel-run, not a single flip" next to a red cross on direct plus simultaneous. Right: a calendar of about eight weeks with a long plan overflowing it.
MOTION: The red cross stamps on "single flip"; the calendar fills on "months seven and eight"; the long plan spills over on "does not fit".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "single flip". Say "no disruption to active bookings".
NARRATION: Now the part that students skip. Constraints come before preferences. Pulse's case packet says that members must not lose existing reservations, and that conversion must be phased or parallel run, not a single flip. That one sentence removes direct simultaneous conversion before anyone argues about cost. The calendar removes more. Installation and conversion sit in months seven and eight, and the sunset does not move, so as an illustrative assumption we give the conversion about eight weeks. Suppose a parallel run adds two weeks of overlap to each wave. Phased across four studios in four waves of three weeks is twelve weeks, and it does not fit. It does not matter how safe it is. The widget applies these two rules and marks the failing plans out. Only the survivors are ranked by what the steering group cares about. This is the same lesson as the build, buy or outsource decision. A weighted score cannot rescue a plan that breaks a hard constraint.
TRANSITION: Dissolve.

### Scene 20  ·  18:38 to 19:39  ·  60 sec  ·  ~146 words
VISUAL: [whiteboard] The go-live whiteboard grows: two rows labeled booking and check-in, and membership billing, each with a sticky for style and a note about the cost of an error. A third row, equipment records, appears.
MOTION: The booking row appears on "booking glitch"; the billing row appears on "wrong charge"; the equipment row appears on "binder".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "membership billing".
NARRATION: One more idea, and it will be on your assignment. The strategy does not have to be uniform across the whole system. Different pieces carry different risk. A booking glitch is annoying. A member sees the wrong seat count, the front desk fixes it, and everyone moves on. A wrong charge costs a member money and trust, and it may mean a refund and an apology. Equipment records sit at the low end, because a wrong entry in the maintenance history is an inconvenience. So the same project can use a direct switch for booking, once acceptance testing passes, and a parallel run for billing, running the old billing process alongside the new one and comparing totals. In the widget, change the piece being converted from booking to billing and watch the best plan move. Choosing by piece, on purpose, beats choosing one strategy by default.
TRANSITION: Dissolve.

### Scene 21  ·  19:39 to 20:00  ·  21 sec  ·  ~51 words
VISUAL: [slide] Recap card: "Compare on risk, cost and time. No option wins all three. Combine one option per axis. Constraints first, then preferences. Choose by piece."
MOTION: Lines build on "no option wins", "one option per axis" and "constraints first".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
ROLE: recap
NARRATION: Recap. The fast options are risky and the safe ones cost money or time. A plan combines one option per axis. Hard constraints from the case remove plans before preferences rank the survivors. And different pieces of one system can deserve different strategies, because the cost of an error is different.
TRANSITION: Dissolve.

## SEGMENT 6 [pause]: Pause and try: three plans for Pulse
### Scene 22  ·  20:00 to 23:02  ·  182 sec  ·  ~78 words  ·  includes 150 sec silent pause
VISUAL: [pause-card] A card listing three plans with a countdown ring: plan one, direct and simultaneous across all studios; plan two, parallel run at each of four studios in turn; plan three, one pilot studio with a direct switch, then the other three together.
MOTION: The plans appear one at a time on "three plans"; the ring fills across the pause on "two minutes".
AVATAR: Voice-only, then silent.
CAPTION NOTES: Read each plan slowly.
NARRATION: Pause the video and try this. Pulse has eight weeks. A direct wave takes one week, a parallel wave takes three, and a pilot needs a two week review before the rest convert. Test three plans. One, direct and simultaneous at all four studios. Two, a parallel run at each studio in turn. Three, a pilot studio with a direct switch, then the other three together. Which breaks a case rule, which cannot fit, and which is left?
PAUSE: 150
QUESTION: Pulse has an eight-week conversion window. A direct wave takes one week, a parallel wave takes three, and a pilot plan needs a two-week review between the pilot and the rest. Plan 1: direct and simultaneous across all four studios. Plan 2: a parallel run at each of the four studios in turn. Plan 3: a pilot studio with a direct switch, then the other three studios together. Which plan breaks a case-packet rule, which cannot fit the window, and which is left?
REVEAL: Plan 1 is a single flip, which the case packet forbids. Plan 2 needs four waves of three weeks, twelve weeks, which does not fit eight. Plan 3 needs one week for the pilot, two weeks of review and one week for the other three, four weeks in all, so it fits and leaves slack.
TRANSITION: Dissolve.

## SEGMENT 7 [content]: DevOps and continuous delivery
### Scene 23  ·  23:02 to 24:11  ·  68 sec  ·  ~165 words
VISUAL: [side-by-side] Three plan cards, one with a red "single flip" stamp, one with a red "twelve weeks" calendar overflow, one with a green check and "four weeks, slack left".
MOTION: The stamp lands on "single flip"; the calendar overflows on "twelve weeks"; the check appears on "four weeks".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "twelve weeks" and "four weeks".
NARRATION: Here is the answer. Plan one, direct and simultaneous across all four studios, is exactly the single flip that the case packet forbids. If anything is wrong, every studio and every active booking is exposed on the same morning, with no fallback. Plan two, a parallel run at each studio in turn, is safe on paper. But four waves of three weeks each is twelve weeks, and the window is eight. It fails on time, not on safety. Plan three, a pilot with a direct switch, then the other three together, takes one week for the pilot, two weeks of review and one week for the rest. Four weeks in all, which fits and leaves slack. Notice how it passes. The pilot supplies the caution that a long parallel run would have supplied, and it costs far less calendar time. So far we have treated conversion as an event. A day, or a short series of days. But some organizations have removed the event altogether.
TRANSITION: Dissolve.

### Scene 24  ·  24:11 to 25:05  ·  55 sec  ·  ~132 words
VISUAL: [diagram-build] Two timelines. Top: a long bar ending in one big "release" star. Bottom: many small repeating releases along a conveyor, each passing through build, test and release boxes.
MOTION: The big star appears on "one big release"; the conveyor boxes cycle on "small and frequent"; an operations badge slides into the team on "operations staff".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "DevOps" as dev ops. Say "continuous delivery" and "continuous deployment".
NARRATION: In a DevOps approach, teams ship software updates continuously, in small pieces, so go live stops being one date and becomes a steady rhythm. DevOps brings operations staff into the development team, and it joins the work of building, testing, releasing and running software, which used to belong to separate groups. Two terms are worth keeping apart. Continuous delivery means that every change that passes the automated checks is kept ready to release. A person still decides when. Continuous deployment goes one step further and releases each passing change to users automatically. Both rest on the same idea. If releases are small, each one carries little risk and, if one goes wrong, it can be rolled back quickly. It is conversion, but sliced so thin that no single slice can hurt much.
TRANSITION: Dissolve.

### Scene 25  ·  25:05 to 26:05  ·  60 sec  ·  ~145 words
VISUAL: [slide] A four-pillar card: infrastructure, automation, domain understanding, project management. Each pillar has a one-line Pulse example. A small cluster of service boxes appears behind them.
MOTION: Pillars rise one by one on "infrastructure", "automation", "domain understanding" and "project management"; service boxes appear on "microservices".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "microservices" as MY-kro-services.
NARRATION: This shift follows the trend toward service architectures and microservices, where a system is a set of small services that can each be released on its own. It is common across industries, and it has prerequisites that are easy to underestimate. First, infrastructure that can create, copy and discard environments on demand, such as a cloud platform. Second, automation of building, testing and deploying, so that a release is a routine, repeatable step and not a weekend ordeal. Third, domain understanding in the team, because small and frequent changes only help if the people making them know the business well enough to judge their effect. Fourth, project management discipline, to prioritize and sequence many small changes and to keep a clear view of what is live in each environment. A team missing any of the four does not get continuous delivery. It gets frequent breakage.
TRANSITION: Dissolve.

### Scene 26  ·  26:05 to 27:02  ·  57 sec  ·  ~138 words
VISUAL: [flow-animation] A stream of release notes arrives at the Pulse front desk tablet. A staff member reads a card, checks the check-in screen, and posts a short note to the studio group chat. A small badge reads "change fatigue" as notes pile up.
MOTION: Notes stream in on "release notes"; the check-in screen is highlighted on "screens the front desk depends on"; the badge grows on "change fatigue".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "change fatigue".
NARRATION: For the analyst, continuous delivery changes the questions. Each release is a small conversion, so the risk per release falls, and a mistake can be reversed quickly. But the change management work never ends. Users face a steady flow of changes, so release notes, short training updates and a way to give feedback become permanent parts of operations. And change fatigue is a real hazard, because people stop reading notices that arrive every week. Think about how this would reach Pulse. If PBMS is bought as a vendor hosted package, the vendor may release updates on its own schedule. Pulse would not control the date. It would need a routine for reading release notes, checking the screens the front desk depends on, and telling staff before they see something new. The event is gone. The discipline is not.
TRANSITION: Dissolve.

### Scene 27  ·  27:02 to 27:20  ·  17 sec  ·  ~42 words
VISUAL: [slide] Recap card: "DevOps: small, frequent releases. Needs infrastructure, automation, domain knowledge, project management. Less risk per release, change management never ends."
MOTION: Lines build on "small, frequent releases", "four prerequisites" and "never ends".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
ROLE: recap
NARRATION: Recap. DevOps and continuous delivery deploy software in small, frequent steps. They need infrastructure, automation, domain understanding and project management. Risk per release falls, but release notes, short training and feedback become permanent work, and change fatigue is the cost to watch.
TRANSITION: Dissolve.

## SEGMENT 8 [content]: Change management: roles, policies and cost-benefit
### Scene 28  ·  27:20 to 28:16  ·  56 sec  ·  ~136 words
VISUAL: [side-by-side] Three role cards: sponsor with Renee Okafor, change agent with the analyst and studio managers, adopters with a crowd of front desk, instructors, trainers, coordinators, managers and members.
MOTION: Cards slide in on "sponsor", "change agent" and "adopters"; a spotlight follows Renee Okafor on "visible, repeated backing".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "sponsor, change agent and adopter".
NARRATION: Now the organizational half of the migration plan, change management. Every major change involves three kinds of people. The sponsor has the authority and the budget. For PBMS that is Renee Okafor. A sponsor's visible, repeated backing is what makes unfreezing believable, and it has to continue after kickoff, not stop at a launch email. The change agent leads the change day to day, planning, communicating, training and removing obstacles. At Pulse that is mostly the systems analyst and project lead, joined by studio managers who carry the message to their own staff. And the adopters are everyone who must change how they work. Front desk associates, instructors, personal trainers, equipment coordinators, studio managers and members. A common failure is a sponsor who delegates everything and a change agent with no authority. The role needs both.
TRANSITION: Dissolve.

### Scene 29  ·  28:16 to 29:14  ·  58 sec  ·  ~140 words
VISUAL: [slide] A quote card in speech-bubble style: "If a new system brings my regulars to a different app, I lose my class." An annotation reads "A rational reading of her situation".
MOTION: The speech bubble pops in on "my regulars"; the annotation fades in on "accurate".
AVATAR: Full-screen presenter, thoughtful.
CAPTION NOTES: Say "resistance".
NARRATION: Next, resistance. People usually have sound reasons for resisting a change, because a gain for the organization can be a loss for the individuals inside it. Consider a Pulse instructor who built a personal following on ClassSpot. She is skeptical of corporate software, and she worries that a new system will disrupt her regulars. She is not being difficult. She is reading her situation accurately. If the new booking system makes it easier for members to drift to other instructors, or removes the informal ways she held a spot for a regular, she may lose something real, whatever the organization gains. The useful response is not to label her resistant. It is to ask what each group stands to lose and gain, and then act on the answer. That is the purpose of the cost and benefit work coming shortly.
TRANSITION: Dissolve.

### Scene 30  ·  29:14 to 30:12  ·  58 sec  ·  ~141 words
VISUAL: [slide] A title "No system is adopted unless policy supports it". Three tool cards appear: standard operating procedures, assigning meaning to events, resource allocations. The first card shows two versions of a check-in procedure, the old paper sign-in sheet crossed out.
MOTION: The three cards build on "standard operating procedures", "meaning" and "resource allocations"; the paper sheet crosses out on "retired on a stated date".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "standard operating procedures, S O Ps" on first use.
NARRATION: Now policy. No information system is successfully adopted unless management policies support it. Policies set goals, define how work is performed, and determine how people are rewarded. There are three tools for changing them. The first is standard operating procedures, the habitual routines for how work is done, whether formal or informal. If the procedure still says to sign members in on a paper sheet, the console will be ignored. So rewrite it. Check in happens in the console. The paper sign in sheet is retired on a stated date. Class changes are entered in PBMS. The goal is that following the procedure and using the new system are the same act. Informal routines count too. If everyone knows that the manager texts instructors about substitutions, then the text thread is the real procedure, and it needs to change as well.
TRANSITION: Dissolve.

### Scene 31  ·  30:12 to 31:16  ·  63 sec  ·  ~153 words
VISUAL: [side-by-side] Left: two managers' weekly meeting slides, one praising "fewer booking disputes", the other asking for "last month's spreadsheet". Right: a budget card with training hours, a floor-walker, and a help contact.
MOTION: The first slide glows on "what counts as good work"; the spreadsheet slide fades on "learn that too"; the budget lines appear on "paid time".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "assigning meaning to events" and "resource allocations".
NARRATION: The second tool is assigning meaning to events. This is how an organization decides what counts as success and good work. If managers praise fewer booking disputes and a waitlist that filled itself, staff learn what matters. If managers keep asking for last month's spreadsheet, staff learn that too, and the new system becomes an extra chore. The third tool is resource allocation, and managers can use it for clear and immediate effects on behavior. Paid time for training, a floor walker at the studio during the first week, and a named person to call when something breaks all say that the change is real. The case packet sets aside twenty thousand dollars for training and change management. How that money is spent is a policy statement. Spent on one tired Friday session, it tells staff the project does not care. Spent on short sessions, cards and help, it tells them the opposite.
TRANSITION: Dissolve.

### Scene 32  ·  31:16 to 32:13  ·  57 sec  ·  ~138 words
VISUAL: [slide] A table with columns "Organization" and "Each adopter group", showing the same system seen two ways: a green check for the organization, mixed results for individual groups.
MOTION: The organization column appears on "feasibility work"; the group columns split out on "each group of adopters"; one cell turns red on "costs more than it gives".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "cost-benefit analysis".
NARRATION: Next, cost and benefit by stakeholder. You already know cost benefit analysis from the feasibility work early in the course, and that analysis looked at the organization as a whole. Change management repeats it from the point of view of each group of adopters, including the people who use the front end and those who rely on the back end. A system can be worth it for the organization and still cost one group more than it gives them, and that group is where trouble will start. The analysis separates the groups who will likely support the change from the groups who may resist it. And it must end in actions for the people affected, not just a table. Say what each group gains, say what it pays, and then decide what you will do about the gap.
TRANSITION: Dissolve.

### Scene 33  ·  32:13 to 33:16  ·  63 sec  ·  ~153 words
VISUAL: [diagram-build] The site diagram w15a-adoption-map builds. Axes first, then the dashed diagonal, then each stakeholder box lands in turn, with the instructors box landing above the line.
MOTION: The diagonal draws on "benefit equals cost"; the boxes land on "members", "front desk" and "managers"; the instructors box lands on "above the line".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "illustrative placements, the analyst's judgment".
NARRATION: Here is an illustrative map for PBMS. Perceived benefit runs across, perceived cost runs up, and the dashed diagonal is where the two are equal. The placements are my judgment for the exercise, not survey data, and you should challenge them. Members gain real waitlists and fewer double bookings, at the price of learning a new flow, so they sit far down and right. Studio managers gain cross studio visibility at the price of new routines. Front desk associates gain one entry instead of two, but must learn a new console while turnover keeps replacing them. Equipment coordinators gain less paperwork once the binder retires. Personal trainers gain scheduling without conflicts. Now the instructors. Their benefit is roster and waitlist visibility, and their cost is losing their own booking relationship with regulars. They land above the line, where costs exceed benefits, and that is the group that needs a different kind of strategy.
TRANSITION: Dissolve.

### Scene 34  ·  33:16 to 33:35  ·  19 sec  ·  ~45 words
VISUAL: [slide] Recap card: "Sponsor, change agent, adopters. Resistance is rational. Revise SOPs, meaning, resources. Cost-benefit by group, then act."
MOTION: Lines build on "sponsor", "rational" and "by group".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
ROLE: recap
NARRATION: Recap. A change has a sponsor, a change agent and adopters. Resistance usually has a rational cause. Policies are revised through procedures, the meaning given to events, and resource allocation. And cost and benefit must be assessed for each group of adopters, ending in actions.
TRANSITION: Dissolve.

## SEGMENT 9 [content]: Motivating and enabling adoption
### Scene 35  ·  33:35 to 34:32  ·  58 sec  ·  ~140 words
VISUAL: [side-by-side] Left card "Informational strategy": a chart with a downward complaint line and a demo screen. Right card "Political strategy": a sponsor's memo with a date circled and a closed door labeled "old route".
MOTION: The chart draws on "evidence"; the memo slides in on "organizational power"; the door closes on "old route".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "informational strategy" and "political strategy".
NARRATION: Now motivating adoption. Each prospective adopter has to believe that the new system gives more than it takes, and that belief starts with clear evidence that change is needed. There are two strategies, and the cost and benefit work tells you which to use for whom. An informational strategy persuades adopters that they will be better off. The goal is conviction by evidence. It works when a group's benefits exceed its costs, so you show the improvement, run a demonstration, answer questions honestly. A political strategy uses organizational power instead of information. A stated expectation from the sponsor, a date after which the old route is closed, a change in how people are rewarded. It is used when a group's costs exceed its benefits and evidence alone will not move it. Neither is good or bad. They fit different situations.
TRANSITION: Dissolve.

### Scene 36  ·  34:32 to 35:32  ·  60 sec  ·  ~145 words
VISUAL: [side-by-side] Left: a brochure being handed to a worried instructor who pushes it away. Right: a mandate being handed to an eager front-desk associate who frowns. A center panel shows "both: politics plus lower costs".
MOTION: The instructor pushes the brochure away on "looks like denial"; the associate frowns on "makes enemies"; the center panel fades in on "reduce the group's costs".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "backfire".
NARRATION: Use the wrong strategy and it backfires. Push with authority on people who would gladly adopt, and you make enemies for nothing. Try to persuade people who lose something real with brochures and demonstrations, and it looks like denial. A fair plan often combines both. Take the instructors. Information is still useful, because the roster and waitlist view really does help them. But their costs exceed their benefits, so the plan also uses the sponsor's authority. Renee Okafor states the date after which bookings run only through PBMS. And the political strategy is used honestly, paired with ways to reduce the group's costs. Keep the workflows that genuinely help instructors serve their regulars. Put instructor representatives into the pilot review so they can change things, not only receive them. Power without any concession feels like punishment. Power with a real voice feels like a rule.
TRANSITION: Dissolve.

### Scene 37  ·  35:32 to 36:30  ·  58 sec  ·  ~140 words
VISUAL: [slide] A two-question card: "What to train?" with task cards, "Who to train?" with audience cards. A warning banner reads "Most commonly overlooked".
MOTION: The question cards build on "what" and "who"; the banner drops in on "overlooked".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "training".
NARRATION: Then enabling adoption, which means training. Training provides the skills and knowledge adopters need, and it is the most commonly overlooked part of an information system project. When schedules tighten, it is the thing that gets squeezed into the last week. Plan two things. First, what to train. That means the tasks each audience performs, and not a tour of every feature. A front desk associate needs to check in a member, handle a walk in, and see why a booking failed. She does not need to know how reports are built. Second, who to train. Audiences differ in prior knowledge, in time available and in tolerance for complexity. Instructors have little time and need little. Managers need depth. New front desk hires arrive continuously. The same lesson, delivered the same way to all of them, will fit nobody well.
TRANSITION: Dissolve.

### Scene 38  ·  36:30 to 37:31  ·  60 sec  ·  ~146 words
VISUAL: [chart] A three-row table for one-on-one, classroom and computer-based, with four columns: cost to develop, cost to deliver, impact, reach. Cells fill with low, medium and high bars.
MOTION: Rows build on "one-on-one", "classroom" and "computer-based"; the cost to deliver column highlights on "cheap to run".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "computer-based training".
NARRATION: Now the mode. There are three standard choices, and again it is a trade-off table. One on one training is low to medium to develop, high to deliver, high in impact and low in reach. Classroom training is medium to develop, medium to deliver, medium to high in impact and medium in reach. Computer based training is high to develop, low to deliver, low to medium in impact and high in reach. Read it like the conversion table. One on one is cheap to prepare and expensive to deliver, and it works best for a few people whose success matters a great deal, like four studio managers. Computer based training is costly to build and cheap to run, and it suits large or constantly renewed audiences, like front desk staff who turn over often. Classroom is the middle path. Mixed plans are normal, and usually best.
TRANSITION: Dissolve.

### Scene 39  ·  37:31 to 38:27  ·  56 sec  ·  ~135 words
VISUAL: [slide] A one-page quick-reference card mock-up for the check-in console with four numbered steps, next to a stack of thick manual pages crossed out.
MOTION: The card builds on "one page"; the manual pages cross out on "full manual".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "quick-reference card".
NARRATION: One practical point about the audience that needs a fast reference. Front desk associates will not read a manual while a member is standing at the counter. What helps is a one page card at the console. How to check in a member. How to handle a walk in. What to do when the class is full. Who to call. That card is a documentation artifact in its own right, and it is cheap to build, cheap to update and cheap to print. It is also the kind of detail that decides whether training sticks. Training that ends in the room is forgotten by the weekend. Training that leaves a reference at the point of use is still working three months later, when a new hire joins and nobody remembers who ran the original session.
TRANSITION: Dissolve.

### Scene 40  ·  38:27 to 38:45  ·  18 sec  ·  ~44 words
VISUAL: [slide] Recap card: "Informational when benefits exceed costs. Political, with concessions, when costs exceed benefits. Train what and who. Match the mode."
MOTION: Lines build on "informational", "political" and "match the mode".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
ROLE: recap
NARRATION: Recap. Use an informational strategy when benefits exceed costs, and a political one, paired with real concessions, when costs exceed benefits. Plan what to train and whom to train. Match the mode to the audience, and leave a fast reference where the work happens.
TRANSITION: Dissolve.

## SEGMENT 10 [pause]: Pause and try: strategy and training for three audiences
### Scene 41  ·  38:45 to 41:41  ·  176 sec  ·  ~64 words  ·  includes 150 sec silent pause
VISUAL: [pause-card] A card with three audiences and a countdown ring: instructors, front desk associates, studio managers. Each has a short line of gain and cost, and two empty answer slots: strategy and training mode.
MOTION: The audiences appear one by one on "three audiences"; the ring fills across the pause on "two minutes".
AVATAR: Voice-only, then silent.
CAPTION NOTES: Read each audience slowly.
NARRATION: Pause the video and try this. Take three Pulse audiences. Instructors, whose costs exceed their benefits. Front desk associates, who gain a single entry but must learn a new console and turn over all year. And the four studio managers, whose success matters a great deal. For each, choose an informational or a political strategy, or both, and a training mode, with one reason.
PAUSE: 150
QUESTION: For each audience, choose informational, political or both, and one training mode (one-on-one, classroom or computer-based) with a reason. (1) Instructors: costs exceed benefits, little time, scattered schedules. (2) Front-desk associates: benefit from one entry, need fast learning, high turnover all year. (3) The four studio managers: gain cross-studio visibility, their success matters a great deal.
REVEAL: (1) Instructors: a political strategy paired with ways to cut their costs, plus a brief classroom session at their studio around class times. (2) Front desk: informational, with a short classroom session before their studio's go-live and computer-based modules for new hires, plus a quick-reference card. (3) Managers: informational, with one-on-one training on reports and schedule management, because the group is small and the stakes are high.
TRANSITION: Dissolve.

## SEGMENT 11 [content]: Post-implementation: support, maintenance and assessment
### Scene 42  ·  41:41 to 42:43  ·  61 sec  ·  ~148 words
VISUAL: [side-by-side] Three audience rows with their choices filling in: instructors with a memo and a classroom icon, front desk with a card and a computer screen, managers with a one-on-one chair.
MOTION: Each row fills on "instructors", "front desk" and "managers"; a small coin marker slides in on "small and high stakes".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "quick-reference card".
NARRATION: Here are the answers. Instructors need a political strategy, since their costs exceed their benefits, but paired with ways to cut those costs, such as keeping workflows that help them and giving their representatives a say in the pilot review. For training, a brief classroom session at their own studio, scheduled around class times, because they have little time and need little. Front desk associates fit an informational strategy, since they benefit. Give them a short classroom session in the week before their studio goes live, a computer based module that new hires can take whenever they start, and the quick reference card at the console. Studio managers also get an informational strategy, but with one on one training on reports and schedule management. There are only four of them, and the stakes are high. Now the system is live and the training has happened. Three activities remain.
TRANSITION: Dissolve.

### Scene 43  ·  42:43 to 43:39  ·  56 sec  ·  ~136 words
VISUAL: [flow-animation] A baton passes from a project team icon to an operating group icon. A help contact appears with a ticket queue, an online help page and a vendor logo.
MOTION: The baton passes on "handover"; the ticket queue appears on "report problems"; the vendor logo appears on "vendor".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "system support".
NARRATION: The first is system support. It begins at the formal handover to the operating group, which takes over running the system from the project team that built it. Support means helping users use the system. A help desk or a named contact, online help, a clear way to report problems, and management of any vendor involved. Without a planned handover, problems land on the people who know the least about the system. Imagine a Saturday morning at Harbor. The check in console freezes, and the associate on shift is a new hire. If the project team has dispersed, and nobody has been named to own the system, then the fix is a chain of phone calls. If support was planned, the associate knows who to call, and the person who answers knows who owns the problem.
TRANSITION: Dissolve.

### Scene 44  ·  43:39 to 44:34  ·  55 sec  ·  ~134 words
VISUAL: [side-by-side] A four-quadrant card for maintenance types: corrective with a bug, adaptive with a changing rule, perfective with an improved screen, preventive with a shield. A small cost bar grows across years.
MOTION: Quadrants appear on "corrective", "adaptive", "perfective" and "preventive"; the cost bar grows on "never ends".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "corrective, adaptive, perfective and preventive".
NARRATION: The second is system maintenance. Maintenance means refining the system so that it keeps meeting business needs. It includes updates, inspections and repairs to keep the system efficient, secure and reliable. A common classification separates four kinds. Corrective maintenance fixes defects, like a waitlist that skips a member. Adaptive maintenance adjusts the system to a new environment or a new rule, like a change in the cancellation window or a new payment gateway version. Perfective maintenance improves features or performance, like a faster class search. Preventive maintenance reduces future problems, like cleaning up code or updating a library before it fails. Maintenance never ends. That is one reason the five year cost of a system is larger than its one time cost, and why a hosting and support line sits beside the project budget.
TRANSITION: Dissolve.

### Scene 45  ·  44:34 to 45:34  ·  60 sec  ·  ~145 words
VISUAL: [chart] Two before-and-after bars from the case packet: booking complaints per month from about one hundred fifty toward under forty, and no-show rate from about twelve percent toward six to eight percent. A review checklist sits beside them.
MOTION: The complaint bar shrinks on "one hundred fifty"; the no-show bar shrinks on "twelve percent"; the checklist ticks on "what went well".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "project assessment".
NARRATION: The third is project assessment. Its goal is to learn what worked in the system and in the project, what to keep doing, and what to fix. It looks at two things. The system, which asks whether it meets its objectives. And the project, which asks how well the plan, the estimates and the communication worked. This is where the numbers from the business case come back. The case packet gives Pulse some. Booking complaints run about one hundred fifty a month, and the target is under forty. The no show rate is about twelve percent, and with a working waitlist and reminders the typical target is six to eight percent. If PBMS is live and those numbers have not moved, either the system is not being used the way it was designed, or the design did not solve the problem. Both are worth knowing.
TRANSITION: Dissolve.

### Scene 46  ·  45:34 to 45:51  ·  17 sec  ·  ~40 words
VISUAL: [diagram-build] The change curve returns, with three small icons attached to the recovery: a help desk, a wrench, a checklist. The dashed rushed branch fades out.
MOTION: The help desk icon appears on "support"; the wrench on "maintenance"; the checklist on "assessment"; the dashed branch fades on "decay into workarounds".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "refreeze".
ROLE: recap
NARRATION: Recap, and a link back to the start. Support makes the new system easier than the old one. Maintenance keeps it from decaying into workarounds. Assessment shows the organization that the change was worth it. Together they complete the refreeze.
TRANSITION: Dissolve.

## SEGMENT 12 [example]: Pulse Fitness worked example: planning the PBMS go-live
### Scene 47  ·  45:51 to 46:51  ·  60 sec  ·  ~146 words
VISUAL: [whiteboard] The go-live whiteboard returns with a column of hard facts: sunset at month eight, no lost reservations, thirty thousand for data migration, twenty thousand for training and change management, four studios. A header reads "Step one: constraints".
MOTION: The facts stick up on "sunset", "reservations" and "four studios"; the header pins on "constraints".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "Pulse Fitness" and "PBMS". Say "ClassSpot sunset".
NARRATION: Let's plan a go live for Pulse Fitness. The task has four parts. Recommend a conversion strategy for PBMS, and separate booking from billing. Sequence the four studios. Plan training and motivation for each audience. And say how Pulse will know the change has stuck. Facts come from the case packet, and anything I invent is labeled as an assumption. Step one is the hard constraints. The ClassSpot sunset is at month eight and does not move. Active bookings must not be lost, so conversion must be phased or parallel run, not a single flip. The one time budget includes thirty thousand dollars for data migration and twenty thousand for training and change management. And there are four studios, with Northside opening later. Notice what we did not do. We have not argued about preferences yet. Direct simultaneous conversion of the whole system is already out.
TRANSITION: Dissolve.

### Scene 48  ·  46:51 to 47:55  ·  64 sec  ·  ~154 words
VISUAL: [side-by-side] A three-row table appears on the whiteboard: booking and check-in, billing and membership, equipment records. Columns are cost of an error, strategy and reason.
MOTION: Rows build on "booking and check-in", "billing" and "equipment records"; the strategy cells highlight on "pilot, then phased", "parallel" and "direct".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "FitBill" as Fit-Bill.
NARRATION: Step two is to choose by piece. For booking and check in, an error is annoying and fixable at the desk. The strategy is a pilot, then phased by studio, with a direct switch at each studio once acceptance testing passes. The pilot gives real world testing, and ClassSpot keeps running at the studios that have not yet switched, so there is a fallback until each one goes. For billing and membership, an error charges a member the wrong amount, which costs money and trust. The strategy is a parallel run with the old FitBill process at the pilot studio for one full billing cycle, which we assume is monthly, and then a direct switch. A repeated comparison finds errors before anyone is charged twice. For equipment records, an error is an inconvenience, so a direct switch studio by studio is fine, and the paper binder is retired when the new records are verified.
TRANSITION: Dissolve.

### Scene 49  ·  47:55 to 48:59  ·  64 sec  ·  ~155 words
VISUAL: [screen-recording] The conversion-chart widget. Piece set to booking: the top plan is Direct, Pilot, Whole system. The presenter switches the piece to billing and the top plan changes to Parallel, Pilot, Whole system. The window slider is dragged from eight down to three.
MOTION: The top row changes on "billing"; the multiplier note appears on "triple"; rows turn red on "no plan passes".
AVATAR: Voice-only over screen recording.
CAPTION NOTES: Say "conversion chart widget".
NARRATION: You can check this reasoning in the conversion chart widget. With the piece set to booking and the window at eight weeks, the best plan for balanced priorities is direct, pilot and whole system, which is roughly what we just chose. Now switch the piece to billing. The widget counts risk triple, an illustrative multiplier, and the best plan changes to parallel, pilot and whole system. Nothing about the system changed. Only the cost of an error did. Now drag the window down to three weeks. Plans start dropping out as they exceed the window, and at some point no plan passes at all. Read what the widget says. A real analyst would go back to the sponsor, widen the window, release fewer modules first, or agree a stopgap, instead of picking the least bad failure. The multiplier, the week counts and the averages are all illustrative. The shape of the reasoning is the point.
TRANSITION: Dissolve.

### Scene 50  ·  48:59 to 50:02  ·  63 sec  ·  ~153 words
VISUAL: [timeline] The site diagram w15a-pulse-rollout builds across eight weeks: Riverside go-live, stabilization, the review gate, Uptown, Harbor, Eastgate, the billing parallel run and the ClassSpot sunset marker.
MOTION: Riverside draws on "Riverside first"; the review diamond appears on "go or no-go"; Uptown, Harbor and Eastgate draw on "Uptown", "Harbor" and "Eastgate"; the sunset marker lands on "end of week eight".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "Riverside, Uptown, Harbor and Eastgate".
NARRATION: Step three is the sequence. Riverside goes first. As an assumption, it has the most representative mix of classes, so it is the best test. After go live comes a stabilization period of about three weeks with extra support, and then a go or no go review. Counting weeks from Riverside's go live, here is an illustrative plan. Riverside in week one. Review at the end of week three. Uptown in week four. Harbor in week six, two weeks after Uptown. Eastgate in week seven. And the sunset at the end of week eight. Billing runs in parallel with FitBill for the Riverside members across weeks one to four, and switches when the totals match. Look at the right edge. Only one week of slack remains. So a slip in acceptance testing or the pilot spends the buffer, and the steering group should treat the pilot start date as the date to protect.
TRANSITION: Dissolve.

### Scene 51  ·  50:02 to 51:04  ·  61 sec  ·  ~148 words
VISUAL: [flow-animation] A cutover night at Riverside: future bookings are copied from ClassSpot to PBMS, a reconciliation panel compares seat counts class by class, and a green bar reads "counts match". A red path labeled "rollback to ClassSpot" glows as an option.
MOTION: Bookings copy over on "future bookings"; the panel ticks on "class by class"; the rollback path glows on "fallback".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "rollback".
NARRATION: Now the part that protects members. Before each studio's go live, rehearse the data load on a copy. At cutover, load the future dated bookings, then reconcile seat counts class by class. If the seats confirmed in ClassSpot equal the seats confirmed in PBMS, members have lost nothing. If they do not, ClassSpot is still running and still authoritative, so rolling back costs a day and not a reputation. This is exactly why we convert before the sunset and not on it. A direct switch on the last day would have no fallback at all. It is also why the buffer week matters. The phased plan has a temporary cost, too. For a few weeks, a member who books across studios touches two systems. Pulse needs an interim rule for that, perhaps front desk staff bridging manually, and the analyst should write it down before it surprises anyone.
TRANSITION: Dissolve.

### Scene 52  ·  51:04 to 52:09  ·  65 sec  ·  ~158 words
VISUAL: [side-by-side] A five-row table builds: front desk, instructors, managers, coordinators, members. Columns are main gain, main cost, strategy and training.
MOTION: Rows build on "front desk", "instructors" and "managers"; the last two rows fade in on "coordinators" and "members"; the instructors row outlines on "political".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "informational" and "political".
NARRATION: Step four is cost and benefit by audience, and motivation. About twenty front desk associates gain one entry instead of two and fast check in, and pay by learning a new console. Informational strategy, a short classroom session in the week before their studio's go live, a card at the console, and a computer based module for new hires. About thirty five instructors gain roster and waitlist visibility, and pay by losing their own booking relationship. Informational first, then political. Instructor representatives join the pilot review, valuable workflows are kept, and Renee Okafor states the date after which bookings run only through PBMS. Four studio managers get one on one training and a seat at each go or no go review. Four equipment coordinators get a one on one session, and the binder retires only after the records are checked. Members get notice by email and at the studio, in app prompts, and desk staff ready to help.
TRANSITION: Dissolve.

### Scene 53  ·  52:09 to 53:11  ·  62 sec  ·  ~149 words
VISUAL: [slide] A closing card with two columns. Left, "Refreeze signs": ClassSpot account closed, paper sign-in sheet retired, PBMS reports in the weekly managers' meeting, named operating owner. Right, "Assessment": complaints toward under forty a month, no-shows toward six to eight percent, lessons recorded after the pilot and after Eastgate.
MOTION: The left list builds on "ClassSpot account", "paper sign-in" and "operating owner"; the right numbers appear on "under forty" and "six to eight percent".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "refreeze".
NARRATION: Step five is the refreeze and the assessment. Retire the ClassSpot account and the paper sign in sheet on stated dates, so there is no old route left to drift back to. Put PBMS reports into the studio managers' weekly meeting, so the new system defines what good looks like. And hand the system to a named operating owner, so support has a home. Then judge the project against the case targets. Booking complaints from about one hundred fifty a month toward under forty. No shows from about twelve percent toward the six to eight percent range. Record lessons from the pilot before the later studios convert, and again after Eastgate. Northside, opening later, then uses a proven playbook. Notice how every piece of this plan came from a concept in today's lecture. The assignment asks you to do exactly this, in your own words, for your own choices.
TRANSITION: Dissolve.

## SEGMENT 13 [mistakes]: Common mistakes
### Scene 54  ·  53:11 to 54:02  ·  52 sec  ·  ~125 words
VISUAL: [side-by-side] Left: a go-live banner with a confetti icon and "done" crossed out. Right: the change curve's dashed rushed branch. A second pair: one uniform arrow across booking and billing, crossed out, and two different arrows.
MOTION: The banner is crossed out on "go-live is not the end"; the dashed branch appears on "drift back"; the uniform arrow splits on "one strategy".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "refreeze".
NARRATION: Five common mistakes. First, treating go live as the end. Conversion is the middle of the change. Without refreeze work, closing the old route, rewriting procedures, planning support and measuring results, people drift back to old habits and workarounds, and the organization pays for a system it does not use. Second, choosing one strategy for the whole system by default. Pieces with different consequences of error deserve different strategies, so decide by piece. And let constraints in the case remove options before preferences rank the rest. If your answer to the assignment says pilot for everything with no reasoning, you have not yet shown that you thought about billing differently from booking. That distinction is worth a large share of the marks in part B.
TRANSITION: Dissolve.

### Scene 55  ·  54:02 to 54:57  ·  55 sec  ·  ~132 words
VISUAL: [side-by-side] Left: the risk, cost and time grid with a red cross over a column labeled "rank". Right: a brochure and a mandate swapped between the wrong groups, each with a red cross.
MOTION: The cross stamps on "ranking"; the swap arrows appear on "wrong group".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "tendencies, not laws".
NARRATION: Third, reading the risk, cost and time table as a ranking. No option wins all three, and the ratings are tendencies, not laws. Say which characteristic matters most for this system and why, then pick. Saying parallel is best because its risk is low is half an argument, because you have not paid for it yet. Fourth, running the wrong motivation strategy for the group. Information for people who lose something real looks like denial. Authority over people who would gladly adopt makes enemies. Do the stakeholder cost and benefit first, then choose the strategy, and where you use power, pair it with a concession that lowers the group's cost. People can live with a rule that comes with a real voice. They rarely forgive a rule that comes with a brochure.
TRANSITION: Dissolve.

### Scene 56  ·  54:57 to 55:54  ·  57 sec  ·  ~137 words
VISUAL: [slide] A calendar with a single training session on the last Friday before go-live circled in red, beside a healthier version with short sessions per audience, a card and a help contact. A closing line reads "Every box has a reason".
MOTION: The red circle appears on "last week"; the healthier calendar builds on "per audience"; the closing line appears on "every box has a reason".
AVATAR: Full-screen presenter, steady.
CAPTION NOTES: Say "hypercare" as HIGH-per-care.
NARRATION: Fifth, leaving training to the last week, treating it as one session for everyone, or skipping support after go live. Match the mode and the timing to each audience, give the front desk a card, and plan hypercare, a period of extra support right after go live, when problems are most likely and fixes should be fast and visible. One habit ties these five mistakes together. For every choice in your plan, be ready to say what in the situation put it there. Why this strategy for this piece. Why this mode for this audience. Why this order of studios. If you cannot say, the choice is a default, and defaults are how a tested, correct system ends up unused. A plan with reasons can be defended to a steering group. A plan with only labels cannot.
TRANSITION: Dissolve.

## SEGMENT 14 [summary]: Summary and what comes next
### Scene 57  ·  55:54 to 56:57  ·  63 sec  ·  ~153 words
VISUAL: [slide] A summary card with seven lines: three stages and culture, conversion plan and three axes, risk cost and time, DevOps, change management, motivation and training, post-implementation.
MOTION: Lines build one at a time on "three stages", "three axes", "risk, cost and time", "DevOps", "change management" and "post-implementation".
AVATAR: Full-screen presenter, steady and encouraging.
CAPTION NOTES: Say "DevOps" as dev ops.
NARRATION: Let's pull it together. Installing a system is a change in three stages. Unfreeze prepares people early, move installs the system and converts data under a migration plan with a technical part and an organizational part, and refreeze makes the new way the routine one. Cultural lenses help you ask the right questions of each group. A conversion plan installs hardware and software and converts data, using a style, a location approach and a module approach, each with typical risk, cost and time ratings. Constraints come first, and pieces can differ. DevOps turns conversion into a stream of small releases. Change management names the sponsor, the change agent and the adopters, revises policies, weighs costs and benefits by group, chooses informational or political motivation and picks training modes. Support, maintenance and assessment complete the refreeze. For Pulse, pilot then phased booking, with a parallel billing run at the pilot studio, fits the constraints.
TRANSITION: Dissolve.

### Scene 58  ·  56:57 to 58:01  ·  64 sec  ·  ~154 words
VISUAL: [slide] Preview card for lecture fifteen B, "Social informatics and course synthesis", with seven small icons for context, not value-neutral, paradoxical effects, ethics, configurability, trajectories and co-evolution, and a whole-course map behind them.
MOTION: The seven icons appear one at a time on "context", "value-neutral", "paradoxical", "ethics", "configurability", "trajectories" and "co-evolution"; the course map fades in on "whole course".
AVATAR: Picture-in-picture bottom-right, encouraging.
CAPTION NOTES: Say "lecture fifteen B". Say "social informatics".
NARRATION: Next time is lecture fifteen B, social informatics and course synthesis. We start with seven ideas about how technology and its social setting shape each other. That the context of use affects what a technology means. That technology is not value neutral, so a change creates winners and losers. That effects can be paradoxical. That ethics belongs inside the design. That systems can be configured in different ways. That technologies follow trajectories. And that technology and society co evolve. You have already met several today, in the winners and losers of a change and in the way a policy can make or break adoption. Then we close the course with a review of the whole development life cycle. Bring your draft of Assignment six, especially parts B and C, and your own list of the decisions that most constrained your later work. The due date is on the week overview. See you next time.
TRANSITION: Dissolve.

## ON-SCREEN TEXT INVENTORY
- Title card: "Installation and operation: conversion, change management and post-implementation", Week 15 Lecture A
- The three-stage model with the ice-block metaphor: unfreeze, move, refreeze, and the two parts of the migration plan, technical and organizational
- The change curve with the old level, the dip at go-live, the recovery above the old level, and the dashed rushed branch labeled "conceptual scale, not data"
- The eight cultural lenses with the question each raises and a Pulse illustration, with the caution "questions to ask, not labels"
- The conversion plan components: install hardware, install software, convert data; spelling card "conversion plan, not conversation plan"
- The three axes: style (direct, parallel), location (pilot, phased, simultaneous), modules (whole system, modular), and the seven-row risk, cost and time grid
- The rule card from the case packet: "phased or parallel-run, not a single flip", and the eight-week illustrative window
- The sponsor, change agent and adopter cards; the three policy tools; the informational versus political strategy cards; the training mode table
- The cost-benefit map with the six stakeholder boxes and the diagonal where benefit equals cost
- The four maintenance types and the case targets: complaints about one hundred fifty a month toward under forty, no-shows about twelve percent toward six to eight percent
- The Pulse rollout timeline: Riverside, review gate, Uptown, Harbor, Eastgate, billing parallel run, ClassSpot sunset
- Pause cards: three plans for Pulse, and strategy and training for three audiences

## ASSETS NEEDED
- Export the four diagrams from the site: w15a-change-curve.svg, w15a-conversion-axes.svg, w15a-adoption-map.svg and w15a-pulse-rollout.svg
- Screen-record the conversion-chart widget: pick Direct, Pilot and Whole system and show the outlined rows and profile bars; switch the piece from booking to billing and show the best plan change; drag the window slider down until no plan passes
- Build the running Pulse Fitness go-live whiteboard: three axes, the booking, billing and equipment rows, the constraints column, and the final plan
- Animated flows: the ice block thawing and refreezing, the records streaming from ClassSpot to PBMS with reconciliation, the cutover night with the rollback path, release notes reaching the front desk tablet
- B-roll or illustrations: a studio front desk at closing time, an instructor with a class roster, a sponsor's memo with a circled date, a one-page quick-reference card at a console, a help desk handover

## CHAPTER LIST
- 00:00 Cold open: Every test is green
- 00:53 What you will be able to do
- 01:53 Unfreeze, move, refreeze, and the culture around adoption
- 08:56 Conversion: what moves and how
- 14:29 Choosing a strategy: risk, cost and time
- 20:00 Pause and try: three plans for Pulse
- 23:02 DevOps and continuous delivery
- 27:20 Change management: roles, policies and cost-benefit
- 33:35 Motivating and enabling adoption
- 38:45 Pause and try: strategy and training for three audiences
- 41:41 Post-implementation: support, maintenance and assessment
- 45:51 Pulse Fitness worked example: planning the PBMS go-live
- 53:11 Common mistakes
- 55:54 Summary and what comes next

