# Week 08 · Lecture B script: Design strategy in depth and design-model review workshop

STATUS: gap-filled, review needed
WORDS: 7890
RUNTIME: 58:25

## SEGMENT 1 [cold-open]: Two meetings, one decision
### Scene 1  ·  00:00 to 01:11  ·  71 sec  ·  ~171 words
VISUAL: [slide] Title card "Design strategy in depth", then a meeting-room sketch with three speech bubbles: Buy, Build, Outsource, above a calendar page showing Month 4.
MOTION: Title builds in on "design strategy"; the three bubbles pop up one at a time on "buy" and "build" and "outsource"; the calendar page flips to Month 4 on "month four".
AVATAR: Full-screen presenter for the opening, then picture-in-picture bottom-right. Warm, a little wry.
CAPTION NOTES: Spell "Pulse Fitness" and "Renee Okafor" exactly. Spell "outsource" as one word.
NARRATION: It is month four at Pulse Fitness, and the steering group is sitting in a meeting room. Renee Okafor, the owner, has one question on the table. Do we build the new booking and membership system, buy one, or hire a firm to build it? The Uptown studio manager wants to buy, because she saw a polished demo. The operations lead wants to build, because nothing she has seen tracks equipment the way Pulse needs. A salesperson from an outsourcing firm says to hand it over and stop worrying. All three sound confident, and each is partly right. The trouble is that a meeting like this usually ends with whoever spoke last, or loudest. Today you learn a better way. First, a method for making this decision that you can defend line by line, even to a vendor. Then a second meeting, the design review, where your team checks that the design you draw really matches the decision you made. One project, two meetings, and both exist to stop expensive surprises.
TRANSITION: Dissolve.

## SEGMENT 2 [objectives]: What you will be able to do
### Scene 2  ·  01:11 to 02:00  ·  50 sec  ·  ~120 words
VISUAL: [slide] Five numbered objectives appear one at a time, with a small badge reading "Hybrid plan" in the corner.
MOTION: Each objective builds in on its number; the badge slides in on "hybrid".
AVATAR: Picture-in-picture bottom-right, steady and encouraging.
CAPTION NOTES: Spell "screens" and "sensitivity". Do not read the course objective tags aloud.
NARRATION: By the end of this lecture you should be able to do five things. First, separate the hard constraints of a Pulse Fitness component from its weighted criteria, and apply pass or fail screens before any scoring. Second, build a weighted comparison that uses three-year cost, compute the scores, and test how far a weight has to move before the winner changes. Third, compare custom, packaged and outsourced delivery for a component, naming the cost, the risk and the obligation each places on Pulse. Fourth, write a strategy decision record for a hybrid plan, with the conditions to verify before a contract is signed. Fifth, run a design-model review, with four roles, a six-part checklist, and a log of findings.
TRANSITION: Cut.

## SEGMENT 3 [content]: Decide by component, not by system
### Scene 3  ·  02:00 to 03:06  ·  66 sec  ·  ~159 words
VISUAL: [slide] A timeline strip of the Pulse project with Month 4 highlighted and the label "design strategy decision". Under it, three small cards: steering group, packaged-software vendor, outsourcing firm.
MOTION: The strip draws left to right on "Month four"; the three cards appear on "steering group", "packaged-software vendor" and "outsourcing firm" in turn.
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "steering group". Expand PBMS as Pulse Booking and Membership System on first use.
NARRATION: Lecture eight A gave you the vocabulary. Custom development, packaged software, outsourcing. This lecture uses it. Look at where we are on the Pulse timeline. The case packet puts the design strategy decision in month four. The analysis models exist, the P B M S, the Pulse Booking and Membership System, is fully described, and corporate has not yet decided how to get it. The people in the room are the sponsor, the four studio managers and the corporate operations lead. Two more kinds of voices have joined them, packaged-software vendors and outsourcing firms, and the case packet says they are bidding. Notice what that means. A vendor's job is to make its option look like the answer. That is not a criticism, it is the job. So the analyst's job is different. It is to turn every claim into something that can be tested, and to keep the decision tied to Pulse's facts and not to anyone's enthusiasm.
TRANSITION: Push.

### Scene 4  ·  03:06 to 04:05  ·  59 sec  ·  ~143 words
VISUAL: [side-by-side] Three columns headed Custom, Packaged, Outsourced. Under each, a box listing the design work that is left: "all of it", "configuration, integration, gaps", "specification and contract".
MOTION: Columns appear left to right on "three strategies"; the boxes fill in one by one on "all of it", "configuration" and "contract".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "specification". No acronyms.
NARRATION: Before we choose, understand why this is a design decision and not just a purchasing decision. The choice decides how much design work is left for you. If Pulse builds everything, all of the design weeks ahead apply to the whole system. You will design classes, data, screens, the lot. If Pulse buys a package, the problem domain classes belong to the vendor. Your design work moves somewhere else. It becomes configuration, integration with the systems around it, converting the old data, and handling the places where the product does not quite fit. If Pulse outsources, the design work turns into writing a specification and a contract interface that another team can build from. Three strategies, three different kinds of design work. You cannot plan the rest of the design until this is settled, which is why it comes now and not later.
TRANSITION: Dissolve.

### Scene 5  ·  04:05 to 05:07  ·  62 sec  ·  ~149 words
VISUAL: [whiteboard] The Pulse Fitness whiteboard begins. Three boxes appear: Booking, waitlist and membership; Equipment tracking; Cross-studio reporting. A fourth box, Payment gateway, is drawn grey and crossed with the note "kept".
MOTION: Boxes draw in one at a time on "booking, waitlist and membership", "equipment tracking" and "reporting"; the gateway box greys out on "kept".
AVATAR: Picture-in-picture bottom-right, a little emphatic.
CAPTION NOTES: Spell "cross-studio". Spell "waitlist" as one word.
NARRATION: Here is the first big move. Do not decide for the whole system at once. Lecture eight A showed that the system breaks into partitions, and these partitions have very different characters. Start a whiteboard. The first component is booking, waitlist and membership. The need is common, because lots of studios take bookings, but Pulse has its own rules, such as Elite members going first on the waitlist. It is large, member-facing, and tied to the deadline. The second is equipment tracking. It is small, well understood, and specific. A coordinator must log an issue in under two minutes and any manager must see every studio. The third is cross-studio reporting, which uses Pulse's own definitions of fill rate, no-show rate and downtime, and needs data from the other two. The payment gateway is not on the list. The case packet keeps it, so there is nothing to decide.
TRANSITION: Cut.

### Scene 6  ·  05:07 to 06:08  ·  61 sec  ·  ~148 words
VISUAL: [side-by-side] Left: three separate tools labeled ClassSpot, FitBill, paper binder, each with its own member list. Right: three boxes reading from one shared record in the middle.
MOTION: The left side shows three duplicate lists on "retype the same member"; the right side draws arrows into one record on "one shared record"; a small seam marker pulses between two boxes on "the seam".
AVATAR: Picture-in-picture bottom-right, thoughtful.
CAPTION NOTES: Spell "ClassSpot" and "FitBill" exactly.
NARRATION: One phrase in the case packet needs care. It says Pulse wants a single integrated system. Integrated is a property of the data, not of the purchase order. Think about what hurts at Pulse today. Three tools, ClassSpot, FitBill and a paper binder, and none of them share a member record, so front-desk staff type the same details twice. Now picture a bought booking platform and a custom equipment module. If both read the same member and studio records, nobody retypes anything, and the system is integrated even though two different sources made it. If the module keeps its own copy of the studio list, you have just built a fourth disconnected tool. The place where two components from different sources meet and share data is called a seam. Hold on to that word. A mixed plan, which we call a hybrid, lives or dies at its seams.
TRANSITION: Push.

### Scene 7  ·  06:08 to 07:14  ·  66 sec  ·  ~159 words
VISUAL: [slide] A short staff list from the case packet: owner and general manager, two operations staff, one bookkeeper, with a large empty box labeled "developers" and a question mark.
MOTION: The staff names appear in turn on "owner", "operations staff" and "bookkeeper"; the empty box pulses on "no software developers".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "no software developers". Spell "bookkeeper".
NARRATION: One assumption needs to be out in the open. Read the staff list in the case packet. The corporate team is the owner, two operations staff and a bookkeeper. There are no software developers on the payroll. So what does custom development in-house even mean at Pulse? In this lecture it means a project team that Pulse assembles and directs, for example the analyst working with contract developers. Pulse keeps the design authority and owns the code. That is different from outsourcing, where, as lecture eight A said, decision making moves toward the vendor. The case packet does not describe this project team, so we treat it as an assumption of the exercise, and I will say so in the review notes for this lecture. If you are ever handed a case with a gap like this one, do the same. Name the assumption, so it can be challenged, instead of quietly building a decision on top of it.
TRANSITION: Cut.

### Scene 8  ·  07:14 to 07:35  ·  21 sec  ·  ~51 words
VISUAL: [slide] Recap card with three lines: decide by component; integrated means a shared record; custom at Pulse means a team Pulse assembles.
MOTION: Lines appear one at a time on "by component", "shared record" and "assumption".
AVATAR: Picture-in-picture bottom-right, brisk.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Recap. Decide by component, because booking, equipment and reporting have different characters. Integrated means a shared record, and the seam is where sources meet. And custom at Pulse means a team Pulse assembles, which is an assumption we name out loud. Next, the screens that remove options before anyone scores them.
TRANSITION: Dissolve.

## SEGMENT 4 [content]: Hard constraints first
### Scene 9  ·  07:35 to 08:38  ·  63 sec  ·  ~153 words
VISUAL: [slide] A six-row table builds: constraint, where it comes from, how it is screened. Rows: Month 8, no lost bookings, gateway stays, fifth studio, Elite waitlist, one-time cost.
MOTION: Rows appear one at a time on "Month eight", "no lost bookings" and "one-time cost"; the words "pass or fail" stamp over the table header on "pass or fail".
AVATAR: Picture-in-picture bottom-right, clear and measured.
CAPTION NOTES: Spell "Elite" with a capital E. Say "Month eight". Spell "Northside".
NARRATION: A hard constraint is a condition an option must meet to be acceptable at all. Because it cannot be traded for anything else, we apply it as a screen, a pass or fail test that runs before a single score is computed. The case packet hands Pulse its constraints in plain words. Booking must be live at all four studios by month eight, and that date does not move. Active bookings must survive go-live, so the option must import the old bookings and run beside ClassSpot during cutover. The existing payment gateway stays, so the option needs an interface to it. A fifth studio, Northside, must be addable without a redesign. Elite members must come first on the waitlist. And the one-time cost must fit the ceiling, with a core line of one hundred forty thousand dollars in the indicative cost table. Six constraints, and each one is something you can screen for.
TRANSITION: Push.

### Scene 10  ·  08:38 to 09:39  ·  61 sec  ·  ~147 words
VISUAL: [timeline] A horizontal timeline from Month 1 to Month 8. Month 4 is marked "decision"; Months 5 to 7 are shaded "construction and testing"; Months 7 to 8 are shaded "installation and conversion". A bracket spans Month 4 to Month 8 labeled "four months".
MOTION: The timeline draws on "month four"; the bracket slides in on "four months"; three small bars of seven, five and three months run against the bracket on "seven", "five" and "three".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "illustrative". Say "seven months", "five months", "three months".
NARRATION: Now the time screen, which is just arithmetic from the case timeline. The decision happens in month four. Construction and testing fill months five to seven, and installation and conversion finish in month eight. So from decision to go-live at every studio, the window is four months. In this exercise we assume a custom build of the whole booking core needs seven months after the decision, an outsourced build needs five, and a configured package needs three. Those figures are illustrative, I made them up for the exercise, so do not quote them as facts about real products. The method is the real part. Put the option's schedule next to the window the sponsor has. Custom needs seven and the window is four, so it fails. Outsourced needs five, so it fails too. The package needs three, so it passes. Removed means removed. They are never scored.
TRANSITION: Dissolve.

### Scene 11  ·  09:39 to 10:41  ·  62 sec  ·  ~149 words
VISUAL: [side-by-side] Left, a card "ClassSpot sunset: booking" with a hard lock icon. Right, two cards "Equipment tracking" and "Reporting" with a question mark and the words "second phase?".
MOTION: The left card locks on "binds booking"; the right cards fade in on "equipment tracking and reporting"; the question mark flashes on "ask the sponsor".
AVATAR: Picture-in-picture bottom-right, candid.
CAPTION NOTES: Spell "second phase".
NARRATION: A note on scope, because it changes what you ask the sponsor. Read the case packet carefully. The unmovable date is the ClassSpot sunset, and it binds booking. Equipment tracking and reporting are in the project plan for month eight, but the sunset itself does not force them. The decision tool you will meet in a few minutes applies the month eight screen to every component, because the indicative timeline plans all of the system to be installed by then. That is a simplification, and you should know it is one. A good analyst notices that it is possible to move equipment tracking into a second phase after go-live, and that doing so could change which options survive. That is a question to take to the sponsor before treating the date as unmovable for everything. Constraints are not always as hard as people say. Check which ones really are.
TRANSITION: Cut.

### Scene 12  ·  10:41 to 11:51  ·  70 sec  ·  ~169 words
VISUAL: [side-by-side] Four small test cards beside four constraint names: conversion rehearsal, interface check, written quote, scripted demonstration. A fifth card, "whole plan", spans the others.
MOTION: Cards appear in pairs on "conversion rehearsal", "interface check" and "written quote"; the wide card stretches across on "whole plan".
AVATAR: Picture-in-picture bottom-right, practical.
CAPTION NOTES: Spell "ClassSpot". Say "fifth studio".
NARRATION: Let's look at how each remaining screen is tested, because they are not all tested the same way. No lost bookings is tested by a conversion rehearsal. Ask the vendor or the builder to import a sample of ClassSpot bookings, including a waitlisted one and a cancelled one, and show each arriving with the right status. The payment gateway is tested by an interface check. Is there a documented way to talk to the existing gateway, and has anyone connected the two before? The fifth studio is tested with a written quote, because a verbal answer disappears when the salesperson changes jobs. The Elite waitlist is the scripted demonstration. The cost line is the odd one, because it is checked on the whole plan, not on one option. A component can fit alone and the combination can still break the ceiling. Each screen needs a test you can name in a sentence. If you cannot name the test, you do not have a screen yet. You have a wish.
TRANSITION: Push.

### Scene 13  ·  11:51 to 12:53  ·  62 sec  ·  ~150 words
VISUAL: [flow-animation] A vendor presenter on the left shows slides; an arrow carries a script, labeled "Booking state machine", from the analyst on the right. A booking token moves through Requested, Waitlisted and Confirmed while an Elite member and a Premium member wait in line.
MOTION: The token moves from Requested to Waitlisted on "Requested"; the Elite member badge jumps ahead of the Premium badge on "Elite member first"; a green check appears on "who is promoted first".
AVATAR: Picture-in-picture bottom-right, practical.
CAPTION NOTES: Spell "spotOpened" as one word with a capital O. Spell "Premium".
NARRATION: Some screens can be checked on paper, like the months. Others need evidence, and a vendor's claim is not evidence. A demonstration that you script is. Your analysis models are the script. Take the Booking state machine from week seven and ask the vendor to put a booking through Requested, then Waitlisted, then Confirmed when a spot opens. Put an Elite member and a Premium member on the waitlist, Premium first in time, and ask the vendor to show who gets promoted. If Elite is promoted first, the screen passes. If the vendor says the feature is on the roadmap, the screen does not pass. It is a promise. A demonstration the vendor scripts is a sales presentation. A demonstration you script from your own models is a test. This is why the work you did in weeks five to seven pays off here. Those models are now your evidence.
TRANSITION: Dissolve.

### Scene 14  ·  12:53 to 13:56  ·  63 sec  ·  ~152 words
VISUAL: [chart] A two-column scoring table for Option Q and Option P with weights five, four and three on fit, cost and speed. Totals build underneath: Q forty-eight over twelve equals four point zero zero; P forty-six over twelve equals three point eight three.
MOTION: Scores fill in on "fit", "cost" and "speed"; the totals count up on "forty-eight" and "forty-six"; a red flag marks Q's speed score on "scored one".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say numbers as words. Spell "compensatory".
NARRATION: Why screens before scores? Because a weighted sum is compensatory. Strong scores on some criteria can buy back a failure on another. Here is a small case. Weights are five for fit, four for cost, three for speed. Option Q scores five on fit, five on cost, and one on speed. Option P scores three, four and five. Q totals twenty-five plus twenty plus three, which is forty-eight. Divide by the weight total of twelve and you get four point zero zero. P totals fifteen plus sixteen plus fifteen, which is forty-six, or three point eight three. Q wins. But a speed score of one means Q misses the date by a wide margin. The arithmetic has declared a winner that cannot be used. The sum was never built to say no. It only knows how to average. A screen is the part of the method that is allowed to say no.
TRANSITION: Push.

### Scene 15  ·  13:56 to 14:59  ·  63 sec  ·  ~153 words
VISUAL: [chart] The same table with the speed weight changed from three to six; totals recompute: Q fifty-one over fifteen equals three point four zero; P sixty-one over fifteen equals four point zero seven. A stamp reads "weights chosen after the result".
MOTION: The speed weight flips from three to six on "weight of six"; totals recompute on "three point four zero" and "four point zero seven"; the stamp drops on "after the result is known".
AVATAR: Picture-in-picture bottom-right, a little cautionary.
CAPTION NOTES: Say "three point four zero", "four point zero seven".
NARRATION: The tempting repair is to raise the weight on speed until P wins. Try it. With speed weighted six, Q is fifty-one over fifteen, three point four zero, and P is sixty-one over fifteen, four point zero seven. P wins now. Problem solved? No. Look at what you did. You changed the weights after you saw the result, so they no longer express what the sponsor values. They express which answer you wanted. And a different option with different scores could still slip past. A date that cannot move is not a matter of weight. It is a screen, and Q never reaches the scoring table. One more rule belongs here. If every option fails a screen, do not pick the least bad failure. Go back to the sponsor with the failed screens and ask which constraint can change, and what changing it would cost. That conversation is part of the analyst's job.
TRANSITION: Dissolve.

### Scene 16  ·  14:59 to 15:20  ·  21 sec  ·  ~50 words
VISUAL: [slide] Recap card: screens are pass or fail; scores are compensatory; evidence beats claims; if all fail, go to the sponsor.
MOTION: Lines appear on "pass or fail", "compensatory" and "evidence".
AVATAR: Picture-in-picture bottom-right, brisk.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Recap. A hard constraint is a pass or fail screen applied before scoring. Weighted sums are compensatory, so they must never carry a constraint. Evidence beats claims, so script the demonstration from your own models. And if every option fails, you go back to the sponsor. Now try one yourself.
TRANSITION: Cut.

## SEGMENT 5 [pause]: Pause and try: screen the highest scorer
### Scene 17  ·  15:20 to 17:37  ·  137 sec  ·  ~41 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] Card titled "Pause and try" with a countdown ring and the question text.
MOTION: The countdown ring starts on "pause the video".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "Vendor Q".
PAUSE: 120
QUESTION: Vendor Q's product has the highest weighted score of all the options, 4.3 out of 5, but it needs five months after the decision to reach all four studios. The deadline screen allows four. What happens to Vendor Q, and why not simply give the deadline a very heavy weight instead?
REVEAL: Vendor Q is removed by the deadline screen before any scoring. A weighted sum is compensatory, so strong scores on fit and cost can buy back a failure that cannot be traded, even with a heavy weight, and weights chosen after seeing a result no longer express what the sponsor values. If every option fails a screen, go back to the sponsor and ask which constraint can change.
NARRATION: Pause the video and try this. Read the question on screen, decide what happens to Vendor Q, and write down your reason in one or two sentences. You have two minutes. Then press play and I will walk through the answer.
TRANSITION: Cut.

## SEGMENT 6 [content]: Weighted comparison, lifetime cost and sensitivity
### Scene 18  ·  17:37 to 18:41  ·  64 sec  ·  ~155 words
VISUAL: [side-by-side] Left, the option cards Vendor Q and the three-option list, with Vendor Q crossed out in red at the screen gate. Right, the written reveal text.
MOTION: Vendor Q slides to the gate and stops on "screened out"; the weight dial for speed spins and is crossed out on "heavy weight"; the sponsor card appears on "ask the sponsor".
AVATAR: Picture-in-picture bottom-right, conversational.
CAPTION NOTES: Spell "Vendor Q".
NARRATION: Here is the answer to the pause. Vendor Q is removed at the screen. It needs five months, the window allows four, and so it never gets scored. Its four point three out of five is real, but it describes an option Pulse cannot use. Why not just give the deadline a huge weight? Two reasons. A weighted sum is compensatory, so with high enough scores on fit and cost, Vendor Q could still climb back past a heavy deadline weight, and you would have recommended something that misses the date. And if you pick the weight after seeing who wins, the weight no longer measures what the sponsor values. It measures your preferred answer. What if every vendor had failed? Then you would go to Renee Okafor with the failed screens in hand and ask which constraint she can change, and what that change costs. That is a sponsor decision, not an analyst decision.
TRANSITION: Dissolve.

### Scene 19  ·  18:41 to 19:44  ·  63 sec  ·  ~152 words
VISUAL: [slide] A five-row table of criteria: fit, speed, cost over three years, delivery risk, ease of keeping it running. Each row has a one-line anchor for a score of five and a score of one.
MOTION: Rows appear one at a time on "fit", "speed" and "ease of keeping it running"; a bracket links the speed row to the screen on "not count the date twice".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "criteria" and "anchor".
NARRATION: Now the survivors get scored. Five criteria are enough for Pulse. Fit to requirements. A five means the models are met as written, a three means most are met with configuration and a workaround or two, a one means major gaps. Speed to go-live. Careful here. The deadline is already a screen, so this criterion rewards slack inside the window, and does not count the date twice. Cost over three years, scored so cheaper is higher. Delivery risk. A five is well-understood work with proven delivery, a one is unproven, large, or dependent on people Pulse does not have. And ease of keeping it running. A five means the vendor carries most of the upkeep, a one means Pulse carries all of it. Notice every criterion is written so that a high score is good for Pulse. That keeps the arithmetic honest, because you never have to remember which direction is better.
TRANSITION: Cut.

### Scene 20  ·  19:44 to 20:45  ·  61 sec  ·  ~148 words
VISUAL: [slide] The formula shown as words and symbols: sum of weight times score, divided by sum of weights. Beside it, five sliders labeled one to ten.
MOTION: The formula builds on "weight times score"; the sliders slide into position on "one to ten"; a padlock closes on "before anyone scores".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "weight times score".
NARRATION: The sponsor sets the weights, from one, which matters little, to ten, which matters most. And she sets them before anyone scores the options, so nobody can tune the weights toward a favorite. That ordering is the whole defense against bias, so protect it. Then the score for an option is simple. Multiply each criterion's weight by the option's score on it, add those products, and divide by the sum of the weights. The result is a number out of five, which is easy to compare. In our exercise the weights are five for fit, three for speed, four for cost, three for risk and two for upkeep, a total of seventeen. Why is fit the heaviest? Because the case packet is full of Pulse-specific rules. Why is upkeep the lightest? Because Pulse cares about it, but the other four decide whether the project survives the first year.
TRANSITION: Dissolve.

### Scene 21  ·  20:45 to 21:47  ·  62 sec  ·  ~150 words
VISUAL: [side-by-side] Two analyst cards with scores four and two for the packaged tool on fit, merging into a single card with a three and a one-line reason.
MOTION: The two cards appear on "one analyst" and "the other"; they merge on "settle at a three"; the reason line writes in on "write down why".
AVATAR: Picture-in-picture bottom-right, conversational.
CAPTION NOTES: Spell "warranty".
NARRATION: How do you actually produce the scores? Not alone, and not from impressions. Two people score independently, from evidence, and then compare. Where they differ by two points or more, that is the interesting part. Take fit for the packaged equipment tool. One analyst gives it a four because the demo looked polished. The other gives it a two because the status flow could not show a warranty date, and the case packet says corporate wants to see what is under warranty. They talk, they look at the evidence, they settle at a three, and they write down why. That sentence is what the sponsor can challenge later. A score with no reason is an opinion wearing a number. So keep the reason in the same table as the score, one short phrase per cell, and the whole table can be audited by someone who was not in the room.
TRANSITION: Cut.

### Scene 22  ·  21:47 to 22:48  ·  61 sec  ·  ~148 words
VISUAL: [chart] A table of equipment tracking costs: custom forty one-time and six a year; packaged tool thirty and twelve; outsourced fifty-five and eight. Then a line chart of cumulative cost over three years where the packaged line crosses above the custom line.
MOTION: The one-time column appears on "one-time"; the cumulative lines draw on "three years"; the lines cross on "the ordering flips".
AVATAR: Picture-in-picture bottom-right, clear.
CAPTION NOTES: Say "thousands of dollars". Remind viewers these are illustrative.
NARRATION: Cost needs two axes. The case packet keeps the one-time budget separate from the operating line, so hosting and subscriptions sit outside the three hundred ten thousand dollar ceiling. That means a subscription can look free to the project budget and still cost the company. So the method uses one-time cost for the budget screen on the whole plan, and three-year total cost for scoring. Here are the equipment numbers, in thousands of dollars, and remember they are illustrative. Custom is forty to start and six a year. The packaged tool is thirty to start and twelve a year. Over three years custom totals fifty-eight and the packaged tool totals sixty-six. The tool is cheaper on day one and dearer by the third year. The ordering flipped with the horizon. Pulse expects to run this system for far longer than three years, so the flip would only grow.
TRANSITION: Cut.

### Scene 23  ·  22:48 to 23:45  ·  56 sec  ·  ~136 words
VISUAL: [chart] The equipment scoring table builds: five criteria with weights, three option columns, weighted sums sixty-six, fifty-nine and fifty-two, and scores three point eight eight, three point four seven and three point zero six.
MOTION: Weighted products appear row by row on "five times five"; sums appear on "sixty-six"; the winner column highlights on "custom wins".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "three point eight eight", "three point four seven" and "three point zero six".
NARRATION: Let's score equipment tracking. All three options pass the screens, so all three get scored. Custom. Fit five, times weight five, is twenty-five. Speed three times three is nine. Cost over three years, a four, times four is sixteen. Risk, a four, times three is twelve. Upkeep, a two, times two is four. Total sixty-six, divided by seventeen, three point eight eight. The packaged tool. Fit three gives fifteen, speed five gives fifteen, cost three gives twelve, risk three gives nine, upkeep four gives eight. Total fifty-nine, which is three point four seven. Outsourced totals fifty-two, three point zero six. Custom wins by forty-one hundredths of a point. Is that a comfortable lead or a thin one? A single number cannot tell you. For that you need a sensitivity check, and that is the next scene.
TRANSITION: Push.

### Scene 24  ·  23:45 to 24:45  ·  60 sec  ·  ~145 words
VISUAL: [diagram-build] A balance with custom and packaged tool as pans. Three weight dials, fit, speed and upkeep, each tipping the balance only after a four-point move. A second panel shows custom's risk score dropping from four to two and the totals sixty versus fifty-nine.
MOTION: Dials turn on "fit", "speed" and "upkeep"; the balance tips on "four-point move"; the second panel slides in on "risk falls to two".
AVATAR: Picture-in-picture bottom-right, thoughtful.
CAPTION NOTES: Spell "sensitivity analysis".
NARRATION: Sensitivity analysis asks how far an input must move before the winner changes. Start with weights. The winner flips only if the weight on fit falls from five to one, or the weight on speed rises from three to seven, or the weight on upkeep rises from two to six. Each is a four-point move, so the ranking is steady against ordinary disagreement about weights. Now move a score instead. Custom's risk score of four assumes Pulse can staff a small build. Suppose that score falls to two. Custom's total becomes sixty over seventeen, three point five three, against three point four seven for the packaged tool. Still custom, but only just. That is the finding worth reporting. Weights rarely break a decision. An assumption does. The analyst's job is to name which assumption, and the sponsor's job is to decide whether she believes it.
TRANSITION: Dissolve.

### Scene 25  ·  24:45 to 25:02  ·  18 sec  ·  ~43 words
VISUAL: [slide] Recap card: score only survivors; cost on two axes; weights before scores; test the assumption, not just the weights.
MOTION: Lines appear on "survivors", "two axes" and "assumption".
AVATAR: Picture-in-picture bottom-right, brisk.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Recap. Score only survivors, with weights set before scoring. Use one-time cost for the budget screen and three-year cost for the score. Then run a sensitivity check, and report which assumption the decision rests on. Next, what each strategy really asks of Pulse.
TRANSITION: Cut.

## SEGMENT 7 [content]: What each strategy means for Pulse
### Scene 26  ·  25:02 to 26:03  ·  60 sec  ·  ~146 words
VISUAL: [slide] A card titled "Custom" with three columns: what Pulse gets, what Pulse takes on, where it fits. Pulse examples fill in: exact Elite rules; design, defects, upkeep; equipment and reporting.
MOTION: The three columns fill on "exactness", "everything" and "small, specific modules".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "exactness".
NARRATION: A comparison score hides what each option asks of you, so let's read each strategy against the case. Custom delivery first. What Pulse gets is exactness. Instructors worry that a new system will disrupt their regulars, and a custom system can encode exactly the priority rules Pulse wants. What Pulse takes on is everything. The design, the defects, the upgrades, and the people who understand the code. Pulse has no developers, so the team it assembles disbands after go-live, and someone still has to change the module in year two. That is why the decision record must name an owner and an operating budget line for upkeep. Custom is also the longest road, so for the booking core it fails the month eight screen. It suits small, specific modules where the need is unusual and the work is well understood. Equipment tracking is the textbook case.
TRANSITION: Push.

### Scene 27  ·  26:03 to 27:00  ·  57 sec  ·  ~137 words
VISUAL: [diagram-build] A packaged platform box with three labeled attachments: Configuration, Workaround, Legacy integration. Legacy integration shows ClassSpot booking history and FitBill billing arrows feeding in.
MOTION: Attachments appear one at a time on "configuration", "workaround" and "legacy integration"; the data arrows run on "booking history".
AVATAR: Picture-in-picture bottom-right, practical.
CAPTION NOTES: Spell "ClassSpot" and "FitBill". Spell "workaround".
NARRATION: Packaged software gives Pulse speed and a lower starting price, and asks Pulse to adapt. The three ideas from lecture eight A all apply. Configuration is safe, because it uses the vendor's own settings. A workaround is a small program Pulse writes to cover a gap, and it has to be maintained as the product changes. And legacy integration is the hard part. ClassSpot's booking history has to be converted, and the platform has to take over what ClassSpot and FitBill do today, with card processing still handled by the existing payment gateway. Members must not lose reservations on go-live day, so the conversion must be phased or run in parallel, never a single flip. People underestimate this part every time. The sticker price covers the product. It does not cover getting your own history into it.
TRANSITION: Dissolve.

### Scene 28  ·  27:00 to 27:58  ·  59 sec  ·  ~142 words
VISUAL: [timeline] A short timeline: ClassSpot launched, ClassSpot announces the end of its small-business tier, Pulse project starts. Below it, a checklist: notice before support ends, price protection for added studios, data export at exit.
MOTION: The timeline draws on "ClassSpot"; the red marker lands on "discontinued"; the checklist items tick in on "notice", "price protection" and "export".
AVATAR: Picture-in-picture bottom-right, candid.
CAPTION NOTES: Spell "lock-in".
NARRATION: Two risks deserve a name. The first is the vendor's future. Think about why Pulse is running this project at all. ClassSpot is discontinuing its small-business tier. Pulse has already lived the central risk of packaged software, which is depending on someone else's roadmap. You cannot remove that risk, but you can negotiate defenses into the contract. Written notice before support ends. Price protection when you add studios. And the right to export your data in a usable format when you leave. Dependence on a vendor that is costly to leave has a name, lock-in, and the export clause is your insurance against it. Ask each vendor three questions before you sign. When does support end? What does a fifth studio cost, in writing? And how do I get my data out? A vendor who hesitates on these has told you something.
TRANSITION: Cut.

### Scene 29  ·  27:58 to 29:02  ·  64 sec  ·  ~155 words
VISUAL: [side-by-side] Left, a requirement list with FR three highlighted. Right, the product's capability list with a three-way mark: fit, partial, gap. The Elite waitlist row is marked partial; four closing options appear beside it.
MOTION: Marks appear on "fit", "partial" and "gap"; the four closing options slide in on "configure", "workaround", "change the process" and "drop it".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Say "functional requirement three". Spell "workaround".
NARRATION: The second risk is fit, and the tool for it is fit and gap analysis. List each requirement, and mark it against the product as fit, partial or gap. Then decide how each gap closes. You can configure it, add a workaround, change Pulse's own process, or drop the requirement. At Pulse, the likely partial fit is functional requirement three, promote the next member in line, with the Elite tier ahead of the others. The in-house add-on that would close it is a workaround. In the decision tool, that workaround costs twenty-five thousand dollars more up front and one more month, and it adds an add-on Pulse must maintain. Notice that your analysis models did not vanish when you chose to buy. They became the yardstick. The use cases and the state machine are the script for the demonstration, and the class model becomes a map from Pulse's concepts onto the product's own data model.
TRANSITION: Dissolve.

### Scene 30  ·  29:02 to 30:07  ·  64 sec  ·  ~155 words
VISUAL: [side-by-side] Two price tags. Left, "Fixed price: defined scope" with a lock. Right, "Time and materials: open total" with a running meter. Below, a combined option: fixed baseline plus capped allowance.
MOTION: Tags appear on "fixed price" and "variable"; the meter runs on "open"; the combined bar builds on "fixed baseline".
AVATAR: Picture-in-picture bottom-right, practical.
CAPTION NOTES: Say "time and materials".
NARRATION: Outsourcing gives Pulse a contract instead of code. Remember that the firm might build custom software or might configure a package, so outsourcing is a way of delivering either of the other two. What changes is who holds the design decisions. The money has two shapes. A fixed price for a defined scope gives predictability. But every change to the scope is priced as an extra, so the vendor builds risk into the price, and your requirements need to be firm before you sign. A variable price, time and materials, bends to change, but leaves the total open, and Pulse carries the uncertainty. The usual compromise is a fixed baseline with a capped allowance for changes. Which should Pulse prefer? For the stable parts of the requirements, fixed. For the parts still moving, such as the waitlist rule, a capped variable allowance. Mixing them is not indecision. It matches the price shape to the certainty.
TRANSITION: Push.

### Scene 31  ·  30:07 to 31:10  ·  64 sec  ·  ~154 words
VISUAL: [side-by-side] Left, a fixed-price contract with a change-order stamp on an added requirement. Right, the same change in a custom project shown as an afternoon of team time and a shrinking slack bar.
MOTION: The stamp lands on "extra" on the left; the slack bar shrinks on "lost time" on the right; both costs are labeled on "who sees the cost first".
AVATAR: Picture-in-picture bottom-right, a little wry.
CAPTION NOTES: Spell "change order".
NARRATION: Here is a short Pulse story about why firm requirements matter under a fixed price. Imagine Pulse signs a fixed price for the equipment module with an outsourcing firm. The requirement says, log an equipment issue. Three weeks in, a studio manager asks that every treadmill issue also notify the facilities coordinator at that studio. The firm says that was not in the scope, and quotes an extra. Nobody is being dishonest. The requirement was loose, and the loose part has become a priced change order. Compare the same change on a custom module that Pulse directs. It costs an afternoon of the team's time, and it also costs the schedule slack Pulse needed. Neither is free. The difference is who sees the cost first, and when. Under a fixed price you see it as a quote, early and in writing. Under custom you see it as lost time, late, in a missed date.
TRANSITION: Dissolve.

### Scene 32  ·  31:10 to 32:11  ·  61 sec  ·  ~147 words
VISUAL: [slide] A vendor-management checklist: named contact on each side, regular demonstrations, acceptance tests taken from the analysis models, who holds the code, documents and data at the end. A comparison table of the three strategies fades in beneath.
MOTION: Checklist items appear on "named contact", "acceptance tests" and "who holds"; the comparison table fades in on "side by side".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "vendor management".
NARRATION: Vendor management matters as much as the price. A named contact on each side. Regular demonstrations, so surprises show up early. Acceptance tests taken from your analysis models, so done means what you wrote it to mean. And a clear answer to who holds the code, the documents and the data when the engagement ends. Outsourcing also stretches connascence to its limit. The vendor's team sits at the greatest distance from yours, so the agreement between you must be as explicit as a written, typed, documented interface. Loose requirements become change orders. Side by side, then. Custom gives control and slow speed. Packaged gives speed and asks you to test claims and manage a vendor. Outsourced gives you a contract, and asks you to write precise requirements and manage a vendor. In our exercise numbers, outsourcing the booking core needs five months, so it fails the date.
TRANSITION: Cut.

### Scene 33  ·  32:11 to 32:29  ·  18 sec  ·  ~43 words
VISUAL: [slide] Recap card: custom means control and upkeep; packaged means speed, fit gaps and vendor dependence; outsourced means a contract and vendor management.
MOTION: Lines appear on "control", "vendor dependence" and "a contract".
AVATAR: Picture-in-picture bottom-right, brisk.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Recap. Custom gives control and puts upkeep on Pulse. Packaged gives speed, asks you to close fit gaps and tie down the vendor's future. Outsourced gives you a contract and a vendor to manage. Now let's put the pieces together into a plan.
TRANSITION: Dissolve.

## SEGMENT 8 [content]: The hybrid recommendation and the decision record
### Scene 34  ·  32:29 to 33:26  ·  58 sec  ·  ~139 words
VISUAL: [screen-recording] The strategy-decision widget with Booking core selected and default weights. The three option cards show custom and outsourced screened out, packaged highlighted at three point eight eight.
MOTION: The cursor selects the Booking core button on "booking core"; the red cards appear on "screened out"; the plan panel at the bottom glows on "hybrid plan".
AVATAR: Picture-in-picture bottom-right, demonstrating.
CAPTION NOTES: Name the widget: the strategy decision tool.
NARRATION: Time to use the strategy decision tool. This is the interactive element on the lecture page, so open it alongside me. Pick the booking core and leave the weights at the defaults. The tool applies the screens first. Custom is marked fail on the month eight screen, seven months against a window of four. Outsourced fails too, at five months. Packaged passes, so it is the only survivor and its score of three point eight eight is shown, though no weight can change the result now. Now switch to equipment tracking, and then reporting. In both, custom wins the scoring. Look at the plan panel at the bottom. It reads hybrid plan. That is the recommendation the numbers produce. Buy the platform for booking, waitlist and membership. Build the equipment and reporting modules ourselves, on the platform's shared records.
TRANSITION: Cut.

### Scene 35  ·  33:26 to 34:25  ·  58 sec  ·  ~141 words
VISUAL: [diagram-build] The hybrid plan diagram builds: the packaged platform, the PlatformData interface, the two custom modules with dashed arrows, the payment gateway, then the legacy systems feeding in.
MOTION: The platform draws on "bought platform"; the interface and arrows draw on "PlatformData"; the legacy arrows run on "migrated".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "PlatformData" as one word with two capitals.
NARRATION: Here is that plan drawn as a component diagram. The bought platform sits at the top, and it exposes an interface we call PlatformData. The reporting module and the equipment module are custom, and both depend on PlatformData through dashed dependency arrows. Reporting also depends on equipment for downtime figures. Notice the direction. The platform depends on no custom module, which is the healthy direction under the rule from lecture eight A, that dependencies point toward the stable side. The platform does depend on the existing payment gateway, which Pulse keeps. ClassSpot and FitBill send migrated data into the platform, and the paper binder sends its records to the equipment module. Now the numbers, in thousands of dollars. Seventy plus forty plus twenty-two is one hundred thirty-two one-time, against the one hundred forty line. Eight to spare. Longest road, three months.
TRANSITION: Dissolve.

### Scene 36  ·  34:25 to 35:24  ·  60 sec  ·  ~144 words
VISUAL: [screen-recording] The widget with the first vendor demonstration checkbox unticked. The booking core card shows no survivors. Then the workaround box is ticked and the plan panel shows one hundred fifty-seven against one hundred forty.
MOTION: The checkbox unticks on "waitlist demonstration"; the no-survivor message appears on "no option survives"; the plan panel turns amber on "seventeen over".
AVATAR: Picture-in-picture bottom-right, concerned.
CAPTION NOTES: Say "seventeen thousand dollars over".
NARRATION: A hybrid is only as strong as its seam, so the recommendation is conditional. Let's break it on purpose. Untick the first vendor demonstration, the one where Elite members must be promoted first. Now the booking core has no survivor. Custom and outsourced already failed the date, and packaged just failed the Elite rule. The tool says do not pick the least bad failure, and take it to the sponsor. Now tick the workaround box. A small add-on closes the gap, and packaged passes again, at ninety-five thousand dollars and four months. But look at the plan panel. The total is now one hundred fifty-seven, which is seventeen thousand over the line. The parts passed, but the combination fails. That is a decision for the sponsor. She might fund it from the twenty-two thousand dollar contingency line, or ask a second vendor to demonstrate.
TRANSITION: Cut.

### Scene 37  ·  35:24 to 36:22  ·  58 sec  ·  ~140 words
VISUAL: [screen-recording] The widget with the data interface checkbox unticked. Equipment and reporting both show no surviving option, with the reason "fourth disconnected tool".
MOTION: The second checkbox unticks on "interface"; both component cards turn red on "fourth disconnected tool"; the third checkbox unticks on "fifth studio".
AVATAR: Picture-in-picture bottom-right, serious.
CAPTION NOTES: Say "fourth disconnected tool".
NARRATION: Now put the first box back and untick the second one, the data interface. Pulse's own modules can no longer read booking, member and studio data from the platform. Switch to equipment tracking. All three options fail, and the tool tells you why. Each would be a fourth disconnected tool. A custom module with its own copy of the studio list is exactly the problem Pulse is trying to leave behind. So the hybrid does not exist until the platform exposes its data. The fix is not a different weight. It is a different platform, or different terms. Last, untick the third box, the written fifth studio price. Now the packaged core fails the Northside screen, and Pulse has no idea what growth costs. Three conditions, then. Each is an evidence-based screen, and each comes straight from the case packet.
TRANSITION: Dissolve.

### Scene 38  ·  36:22 to 37:23  ·  60 sec  ·  ~146 words
VISUAL: [whiteboard] The Pulse whiteboard gains a table: the strategy decision record with nine fields filled in with Pulse entries.
MOTION: Rows appear one at a time on "decision", "conditions before contract" and "triggers to revisit".
AVATAR: Picture-in-picture bottom-right, clear.
CAPTION NOTES: Spell "strategy decision record".
NARRATION: Now write it down. A strategy decision record is short and has a fixed shape. The decision, in one line. The options considered. The screens applied and what each did. The scores. The assumptions, such as the small build that Pulse can staff. The conditions to verify before any contract, which here are the waitlist demonstration, the data interface terms, and the written fifth studio price. The money, one hundred thirty-two thousand dollars one-time against the line, and two hundred seventy-three thousand over three years, with recurring cost in the operating line. The ownership, a named owner and a budget line for each custom module. And the triggers to revisit, such as a failed demonstration, a quote above the line, a sunset notice from the vendor, or a change to the waitlist rule. A future analyst can read this in minutes and see why you chose.
TRANSITION: Push.

### Scene 39  ·  37:23 to 37:41  ·  18 sec  ·  ~43 words
VISUAL: [slide] Recap card: hybrid plan, seam conditions, decision record. A caution line reads "The record recommends. The steering group decides."
MOTION: Lines appear on "hybrid plan", "three conditions" and "the steering group decides".
AVATAR: Picture-in-picture bottom-right, brisk.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Recap. The numbers recommend a hybrid, a bought platform with two custom modules. It holds only if the three seam conditions are verified. The decision record says all that. It recommends, and the steering group decides. Next, the second meeting, the design review.
TRANSITION: Cut.

## SEGMENT 9 [content]: The design-model review workshop
### Scene 40  ·  37:41 to 38:40  ·  59 sec  ·  ~143 words
VISUAL: [side-by-side] Left, a stack of models labeled use case, activity, sequence, state, class. Right, a box labeled "decision record". A double arrow links all of them to a meeting table.
MOTION: The models stack up on "agree with each other"; the decision record slides in on "agree with the decision"; the meeting table appears on "review".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "design-model review".
NARRATION: Now the second meeting. Once the strategy is chosen, the design models have two jobs. They must agree with each other, and they must agree with the decision. A design-model review is the structured meeting that checks both, before construction starts. Where does it sit? Between a casual glance at a colleague's diagram and a formal audit. Think of it as a walkthrough with a checklist and a few firm rules. And keep the scope small. A review that tries to cover the whole design covers none of it. Take one scenario at a time, such as Cancel a Booking, and send the reviewers a package ahead of time. The decision record, the package diagram, and for that scenario the use case description, the activity diagram, the sequence diagram, the state machine and the classes involved. Reviewers who arrive cold waste the meeting.
TRANSITION: Dissolve.

### Scene 41  ·  38:40 to 39:38  ·  59 sec  ·  ~142 words
VISUAL: [diagram-build] The review workshop diagram builds: five process steps in a row, then the four roles beneath them.
MOTION: The steps appear left to right on "package", "prepare" and "walk through"; the four role boxes appear on "facilitator", "presenter", "reviewers" and "scribe".
AVATAR: Picture-in-picture bottom-right, practical.
CAPTION NOTES: Spell "facilitator" and "scribe".
NARRATION: Here is the whole workshop in five steps. Package the models and send them out. Prepare, each reviewer reading alone with the checklist. Walk through one scenario, with the scribe logging. Reach a verdict. Follow up on the fixes. Four roles run it. The facilitator keeps the time and the rules, and stops arguments about fixes. The presenter is the author, who explains the models and answers questions, and does not defend them. The reviewers read beforehand and look for defects in the models, never in the person. The scribe writes every finding in a log, so nothing is decided by memory. The rules are short. Comment on the model, not the modeler. Log the finding and move on, because fixes belong to the owner after the meeting. The review ends with one of three verdicts. Accept. Accept with changes. Or re-review.
TRANSITION: Push.

### Scene 42  ·  39:38 to 40:40  ·  62 sec  ·  ~149 words
VISUAL: [timeline] A reading path with five stops in order: use case, activity, sequence, state machine, decision record, each with a small tick box and a mark for mismatches.
MOTION: Stops light up in turn on "use case", "sequence diagram" and "decision record"; a mismatch mark appears on "mark each mismatch".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "time-boxed".
NARRATION: A word about preparing, because most reviews succeed or fail before the meeting starts. Reviewers read alone, and they read in a particular order. Start with the use case description, because it is the story every other model must tell. Then read the activity diagram against it, step by step. Then the sequence diagram, checking each message against the class model. Then the state machine, asking whether every event it names appears somewhere in the sequences. Mark each mismatch on your own copy, with the check that caught it. Read the decision record last, and ask whether the models you just read match it. Reading in that order turns the checklist into a path instead of a pile. Keep the meeting itself time-boxed, so the facilitator can end it on time, and book a second session if the first one runs out of scenario. A tired review misses things.
TRANSITION: Cut.

### Scene 43  ·  40:40 to 41:37  ·  57 sec  ·  ~138 words
VISUAL: [slide] A three-row table builds with the first three checks: fidelity, balancing, layers. Each row has the question and a Pulse defect.
MOTION: Rows appear on "fidelity", "balancing" and "layers"; a red mark flags the cancel-after-class-starts example on "after class starts".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "releaseSeat" as one word with a capital S. Spell "fidelity" and "balancing".
NARRATION: The checklist turns weeks five to eight into questions. Check one, fidelity. Do the use case, activity, sequence, state and class models tell one story? A Pulse defect. The activity diagram lets a member cancel after class starts, but the Booking state machine allows cancelling only before class start. Two models, two different rules. Check two, balancing. Does every message land on an operation, and every event on a handler? A sequence diagram sends a message called releaseSeat to ClassSession, and ClassSession has no such operation. Check three, layers. Do dependencies point toward the problem domain, with no layer skipped? The Booking class calls the notification gateway directly, so a domain class depends on the physical architecture layer. That is the arrow pointing the wrong way, which lecture eight A taught you to see on a package diagram.
TRANSITION: Cut.

### Scene 44  ·  41:37 to 42:41  ·  64 sec  ·  ~154 words
VISUAL: [slide] The second three rows of the checklist build: coupling and cohesion, connascence, strategy fit, each with a question and a Pulse defect.
MOTION: Rows appear on "coupling and cohesion", "connascence" and "strategy fit"; the strategy fit row is outlined on "the one a generic review lacks".
AVATAR: Picture-in-picture bottom-right, emphatic on the last row.
CAPTION NOTES: Spell "connascence" and "WaitlistService".
NARRATION: Check four, coupling and cohesion. Do the instability arrows run toward the stable side, and does each class have one purpose? A reporting class that also exports a marketing mailing list has a second purpose, and its cohesion drops. Check five, connascence. Are the strong forms confined to short distances? A custom module that reads a vendor table by column position is connascence of position and meaning, stretched across a vendor boundary, the worst place to have it. Check six is strategy fit, and it is the one a generic review lacks. Does every component have a source, and does the model match the decision record? Suppose the sequence diagram draws a custom WaitlistService, but the record says the platform supplies the waitlist. One of them is wrong. Either the vendor does the work and the model should not draw it, or Pulse is building a workaround and the record must show its cost.
TRANSITION: Dissolve.

### Scene 45  ·  42:41 to 43:38  ·  57 sec  ·  ~137 words
VISUAL: [side-by-side] Three columns: bought component, custom component, outsourced component. Under each, what the reviewers examine: configuration, interface and fit-gap list; classes in full; specification and acceptance tests.
MOTION: Columns appear on "bought", "custom" and "outsourced"; the review items slide in on "configuration", "classes" and "acceptance tests".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "fit and gap list".
NARRATION: The strategy changes what you review. That is worth a scene of its own. For a bought component, you do not review its classes, because they belong to the vendor. You review the configuration, the interface that Pulse's own modules use, and the fit and gap list. For a custom component, you review the classes in full, all the checks apply, and the cohesion and layering checks do the most work. For an outsourced component, you review the specification and the acceptance tests, because that is what the contract is made of. If a team brings a thick set of class diagrams for the bought platform, that is a finding too. It means someone is designing what Pulse is not building. A review that ignores the strategy checks a design for a project Pulse is not running.
TRANSITION: Push.

### Scene 46  ·  43:38 to 44:33  ·  55 sec  ·  ~134 words
VISUAL: [slide] A findings log with columns: ID, where, check, finding, severity, repair. Three severity tags: major, minor, question. Below, three verdict buttons: accept, accept with changes, re-review.
MOTION: Columns appear on "identifier", "check" and "repair"; the severity tags appear on "major", "minor" and "question"; the verdict buttons appear on "verdict".
AVATAR: Picture-in-picture bottom-right, clear.
CAPTION NOTES: Spell "severity".
NARRATION: Every finding goes in a log with an identifier, a location, the check that caught it, the finding, a severity and a repair or owner. Three severities are enough. A major finding is a contradiction between models, a broken rule, or a failed screen. A minor finding is wording, naming or layout. A question is something the author must answer before anyone can judge. Any open major finding rules out a plain accept. And the facilitator verifies each major finding after the owner's fix. That last step is what separates a review from a gripe session. Without it, you end with a list that nobody reads. With it, the review closes the loop, and the log becomes a record you can point to when someone asks, how did this contradiction get into the build?
TRANSITION: Cut.

### Scene 47  ·  44:33 to 44:48  ·  15 sec  ·  ~37 words
VISUAL: [slide] Recap card: two jobs, four roles, six checks, three severities.
MOTION: Lines appear on "two jobs", "four roles" and "six checks".
AVATAR: Picture-in-picture bottom-right, brisk.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Recap. A review checks the models against each other and against the decision. It has four roles, a six-part checklist and three severities, and every major finding is verified after the fix. Time to try it yourself.
TRANSITION: Dissolve.

## SEGMENT 10 [pause]: Pause and try: two review findings
### Scene 48  ·  44:48 to 47:06  ·  137 sec  ·  ~42 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] Card titled "Pause and try" with a countdown ring and the question text.
MOTION: The countdown ring starts on "pause the video".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "notifyMember" as one word with a capital M.
PAUSE: 120
QUESTION: A draft Cancel a Booking sequence diagram sends a message called notifyMember from the problem domain class Booking straight to a gateway in the physical architecture layer. The decision record says the platform sends all member notices. Name two findings, the check that catches each, and a severity for each.
REVEAL: Finding one is a layers finding: a problem domain class depends on a physical architecture class, so the dependency points the wrong way. It is major. Finding two is a strategy fit finding: the model draws a notification path of its own while the record says the platform sends notices, so the model or the record is wrong. It is also major. A reviewer could add a question asking the author which is intended.
NARRATION: Pause the video and try this. Read the situation on screen, name two findings, say which check catches each, and give each a severity. You have two minutes. Then press play and we will use the answer to start the worked example.
TRANSITION: Cut.

## SEGMENT 11 [example]: Pulse Fitness worked example: the decision and a review
### Scene 49  ·  47:06 to 48:06  ·  60 sec  ·  ~146 words
VISUAL: [side-by-side] Left, the two findings from the question as log rows. Right, the sequence diagram fragment with the Booking class pointing to a gateway, marked in red.
MOTION: The log rows fill in on "layers finding" and "strategy fit finding"; the red arrow is circled on "wrong way"; a question row appears on "which is intended".
AVATAR: Picture-in-picture bottom-right, conversational.
CAPTION NOTES: Spell "notifyMember".
NARRATION: Here is the answer to the pause. Finding one is a layers finding. A problem domain class, Booking, sends a message to a gateway in the physical architecture layer, so the dependency points away from the domain. That is the architecture upside down, and it is major, because a change of notification provider would now force a change in booking rules. Finding two is a strategy fit finding. The model draws a notification path that Pulse would have to build, while the decision record says the platform sends all member notices. One of them is wrong, which makes it major too. And a good reviewer adds a question to the log. Which one did the author intend? If you wrote those two findings, with checks and severities, you are already running the workshop. Now let's run the whole decision and a full review on one example.
TRANSITION: Dissolve.

### Scene 50  ·  48:06 to 49:03  ·  57 sec  ·  ~138 words
VISUAL: [whiteboard] The Pulse whiteboard shows the screens table: booking core with custom, packaged and outsourced; equipment and reporting with their options. Results are marked pass, fail or conditional.
MOTION: Rows fill on "booking core", "equipment" and "reporting"; failures turn red on "fail"; the word conditional appears on "on conditions".
AVATAR: Picture-in-picture bottom-right, methodical.
CAPTION NOTES: Say "month eight". Spell "conditional".
NARRATION: Step one is the facts and the components. Three components, a month four decision, a month eight go-live, a three hundred ten thousand dollar ceiling with a one hundred forty thousand dollar core line, a gateway to keep, a fifth studio coming, and an Elite waitlist. Step two is the screens. The booking core. Custom, seven months, fails the deadline. Outsourced, five months, fails. Packaged, three months, passes, with the waitlist and fifth studio screens passing only if demonstrated, so it is in on conditions. Equipment tracking. Custom takes three months, the packaged tool two, outsourced four. All pass the deadline. Reporting is the same story, three, two and four. The shared record screen passes for equipment and reporting only if the platform exposes its data. Nothing is removed there yet, but the condition is already written down.
TRANSITION: Push.

### Scene 51  ·  49:03 to 50:08  ·  65 sec  ·  ~157 words
VISUAL: [chart] Score bars for equipment: three point eight eight, three point four seven, three point zero six. Beside them, reporting: four point one two, three point five three, three point zero six. The booking core shows a single bar for packaged.
MOTION: Bars grow on "equipment" and "reporting"; the lone packaged bar appears on "one survivor"; custom bars highlight on "custom wins both".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "four point one two", "three point five three".
NARRATION: Step three, the scores. With the booking core there is one survivor, packaged, so no weight can change that result. Equipment tracking scores three point eight eight for custom, three point four seven for the packaged tool and three point zero six for outsourced. Reporting scores four point one two, three point five three and three point zero six. Custom wins both small components. Why does reporting give custom a bigger lead? Because reporting is where Pulse's own definitions live, fill rate, no-show rate, downtime. A generic tool still needs those definitions built into it, so the fit advantage of custom is real, and the three-year cost of custom, thirty-seven thousand, is lower than the packaged tool's forty-eight. A tidy example of fit and cost pointing the same way. Remember what the sensitivity check told us about equipment, though. The lead is steady against weights and sensitive to one assumption, that Pulse can staff a small build.
TRANSITION: Cut.

### Scene 52  ·  50:08 to 51:02  ·  53 sec  ·  ~129 words
VISUAL: [chart] A plan table with three rows: booking core packaged seventy, equipment custom forty, reporting custom twenty-two; totals one hundred thirty-two one-time, two hundred seventy-three over three years, longest three months. A bar shows one hundred thirty-two against a line at one hundred forty.
MOTION: Rows add up on "seventy" and "forty" and "twenty-two"; the bar fills to one hundred thirty-two on "eight to spare"; the conditions list appears on "three conditions".
AVATAR: Picture-in-picture bottom-right, clear.
CAPTION NOTES: Say "thousands of dollars". Remind viewers these are illustrative.
NARRATION: Step four, the plan. Packaged core, seventy. Custom equipment, forty. Custom reporting, twenty-two. Together, one hundred thirty-two thousand dollars one-time, inside the one hundred forty thousand dollar line, with eight thousand to spare. Over three years, one hundred seventy-eight plus fifty-eight plus thirty-seven, two hundred seventy-three. The longest road is three months after the decision. Step five, the conditions and triggers. The waitlist demonstration, the data interface terms and the written fifth studio price, with a named owner and an operating budget line for the two custom modules. Eight thousand dollars of room is not a comfortable margin. A single surprise on conversion would eat it, and that is something the sponsor should hear from you in your first sentence about the budget, and not discover in month seven.
TRANSITION: Dissolve.

### Scene 53  ·  51:02 to 52:03  ·  61 sec  ·  ~148 words
VISUAL: [slide] Five numbered sentences appear one at a time under the heading "What Renee Okafor hears": recommendation, why it works, cost, conditions, fallback.
MOTION: Sentences appear on "I recommend", "month eight" and "if any one fails".
AVATAR: Full-screen presenter, direct and calm.
CAPTION NOTES: Say "one hundred thirty-two thousand dollars". Spell "Renee Okafor".
NARRATION: Before the review, a moment to say the recommendation the way Renee Okafor needs to hear it. She does not want the tables. She wants five sentences. One. I recommend buying a booking and membership platform and building equipment tracking and reporting ourselves on the platform's data. Two. It is the only booking option that can be live at all four studios by month eight, under our assumptions. Three. It costs one hundred thirty-two thousand dollars up front against a one hundred forty thousand dollar line, and about two hundred seventy-three thousand over three years. Four. It depends on three things we will verify before signing, the waitlist demonstration, the data terms and the written fifth studio price. Five. If any one fails, I will come back to you with options, not with a guess. Practice saying that. It states the assumption, the margin and the failure plan.
TRANSITION: Push.

### Scene 54  ·  52:03 to 53:02  ·  59 sec  ·  ~142 words
VISUAL: [whiteboard] The findings log for the reporting module draft builds with W-1 and W-2. W-1 is red, W-2 is a grey question row. A small state machine sketch beside it highlights the single path to NoShow.
MOTION: Rows appear on "no-show query" and "denominator"; the state machine path lights up on "Confirmed to NoShow"; the question row slides in on "ask the operations lead".
AVATAR: Picture-in-picture bottom-right, methodical.
CAPTION NOTES: Spell "NoShow" as one word with capitals N and S. Spell "classEnds".
NARRATION: Step six is the review. The team examines the draft reporting module and its seam, with the Booking state machine open. Finding W one, a fidelity finding. The no-show query counts Cancelled bookings as no-shows. But in the Booking state machine, a booking becomes NoShow only from Confirmed, on classEnds, when the member never checked in. A Cancelled booking never becomes a NoShow. This matters, because Pulse's current no-show rate is about twelve percent and the target is lower. A report that inflates the number would make the project look worse than it is. Major. Repair, count only bookings in the NoShow state. Finding W two is a question. Which bookings make up the denominator of the no-show rate? Nobody has written it down. The reviewers log it for the corporate operations lead to answer, and the definition goes into the record.
TRANSITION: Push.

### Scene 55  ·  53:02 to 54:01  ·  59 sec  ·  ~143 words
VISUAL: [whiteboard] The log gains W-3, W-4 and W-5, then a verdict stamp "Accept with changes" and a verification checklist for W-1, W-3 and W-5.
MOTION: Rows appear on "column seven", "mailing list" and "no owner"; the verdict stamp lands on "accept with changes"; check boxes appear on "verify".
AVATAR: Picture-in-picture bottom-right, clear and brisk.
CAPTION NOTES: Spell "PlatformData". Say "column seven".
NARRATION: W three, a connascence finding. The module reads the vendor's tables and takes the status from column position seven. That is connascence of position and meaning across a vendor boundary, and an upgrade can break it silently. Major. Repair, read through PlatformData and map to named statuses, which turns position into name. W four, a cohesion finding. The reporting service also exports a member mailing list, a second purpose nobody asked for. Minor. Remove it, or move it to a module that someone requested. W five, a strategy fit finding. The module is custom, but there is no owner and no operating budget line for upkeep when the platform upgrades. Major. The verdict is accept with changes. Three majors are open, so the facilitator verifies W one, W three and W five, and W two must be answered before the report is built.
TRANSITION: Dissolve.

## SEGMENT 12 [mistakes]: Common mistakes
### Scene 56  ·  54:01 to 54:53  ·  52 sec  ·  ~125 words
VISUAL: [slide] Two mistake cards: "constraint as a weight" and "one-time price only", each with a red cross and a fix below.
MOTION: The first card flips on "constraint as a weight"; the second flips on "one-time price"; the fixes slide in on "screen" and "three years".
AVATAR: Picture-in-picture bottom-right, candid.
CAPTION NOTES: None.
NARRATION: Five mistakes to avoid, and you have already met most of them. First, putting a hard constraint into the weights. If you give the deadline a weight of five, a strong fit can buy back a missed date. Constraints that cannot move are screens. Second, comparing only the one-time price. Subscriptions and upkeep recur, and the operating line is separate from the project ceiling, so a cheap start can be the most expensive path over three years. Students make this one because the one-time number is the one on the quote. Ask for the recurring number too, and put both in the table. If a vendor will not give a recurring number, that is information. Treat the missing number as a risk, not as zero.
TRANSITION: Push.

### Scene 57  ·  54:53 to 55:45  ·  52 sec  ·  ~126 words
VISUAL: [side-by-side] Left, a vendor slide deck labeled "claim". Right, the Booking state machine labeled "test". Beside them a seam diagram with a custom module reading a vendor table directly.
MOTION: The deck and the test appear on "claim" and "test"; the direct table read is crossed out on "shared record".
AVATAR: Picture-in-picture bottom-right, serious.
CAPTION NOTES: Spell "brochure".
NARRATION: Third, accepting the vendor's demonstration or brochure as evidence. Script the demonstration from your own models, such as the Booking state machine with an Elite member waiting, and treat anything unscripted as unverified. Fourth, choosing one strategy for the whole system by default, or treating integrated as meaning one vendor. A hybrid needs a shared record, an interface at the seam and an owner for each custom module. The fastest way to build a fourth disconnected tool is to let a custom module keep its own copy of the data because the platform interface felt like extra work. It is extra work. It is also the work the project exists to do. A team that skips it has rebuilt the problem Pulse hired you to remove.
TRANSITION: Dissolve.

### Scene 58  ·  55:45 to 56:38  ·  54 sec  ·  ~130 words
VISUAL: [slide] A review meeting sketch with a crossed-out whiteboard marked "redesign in the room". A checklist and a log sit beside it.
MOTION: The crossed-out whiteboard appears on "rewrite in the room"; the checklist and log slide in on "log it" and "assign it".
AVATAR: Picture-in-picture bottom-right, brisk.
CAPTION NOTES: None.
NARRATION: Fifth, running a review with no scope, no checklist or no roles, or letting it turn into a rewrite in the room. When someone starts redesigning the cancellation flow in the middle of the meeting, the facilitator's move is to log it, assign it, and keep going. And remember the sixth check. A review that only compares models with each other will miss the model that contradicts the decision record, which is how a team ends up designing a waitlist the vendor was already going to supply. Those are the five. If you remember one, remember this. Every one of these mistakes comes from treating a judgment as arithmetic, or an opinion as evidence. The method in this lecture exists to put each of them back in its proper place.
TRANSITION: Cut.

## SEGMENT 13 [summary]: Summary and what comes next
### Scene 59  ·  56:38 to 57:28  ·  50 sec  ·  ~120 words
VISUAL: [slide] A summary card with five lines: component, screens, scores, record, review. Each line has a one-phrase result.
MOTION: Lines appear one at a time on "by component", "screens", "weighted comparison", "decision record" and "review".
AVATAR: Picture-in-picture bottom-right, warm and steady.
CAPTION NOTES: Spell "sensitivity".
NARRATION: Let's pull it together. The strategy decision is made by component, because the right source for a booking core need not be the right source for equipment tracking or reporting. Hard constraints come first, as pass or fail screens. At Pulse the month eight date leaves four months after the month four decision, so the exercise's custom and outsourced booking cores are removed before any scoring. Only survivors are scored, on a weighted comparison that uses three-year cost, and sensitivity analysis shows how far a weight or an assumption must move before the winner changes. Each strategy hands Pulse a different obligation. Control and upkeep for custom. Vendor dependence and fit gaps for packaged. Specification and vendor management for outsourced.
TRANSITION: Dissolve.

### Scene 60  ·  57:28 to 58:25  ·  57 sec  ·  ~137 words
VISUAL: [slide] A closing card with a hybrid plan thumbnail, a review checklist thumbnail, and a preview card reading "Lecture nine A: Midterm review, weeks one to eight".
MOTION: The thumbnails appear on "hybrid" and "review"; the preview card slides in on "lecture nine A".
AVATAR: Full-screen presenter, warm.
CAPTION NOTES: Say "lecture nine A". Spell "midterm".
NARRATION: The recommendation for Pulse is a hybrid, a bought platform with two custom modules, and it is sound only if the demonstration, the data interface and the fifth studio price are verified. It is written in a decision record that recommends, while the steering group decides. Then a design-model review checks the design against its own models and against that record, with four roles, six checks and three severities, and ends with a verified fix for every major finding. Next time, in lecture nine A, is the midterm review for weeks one to eight. You will rehearse the moves you practiced here, screens before scores and reading dependency direction, next to the earlier weeks. The exam page gives the format. Keep your findings log from today's activity, because it is a good checklist for your own work.
TRANSITION: Dissolve.

## ON-SCREEN TEXT INVENTORY
- Title card: Design strategy in depth and design-model review workshop
- Six hard constraints: Month 8, no lost bookings, gateway stays, fifth studio, Elite waitlist order, one-time cost within the line
- Scoring table for Option Q and Option P with the totals 4.00 and 3.83, then 3.40 and 4.07
- Equipment tracking cost table in thousands of dollars: custom 40 and 6 a year, packaged tool 30 and 12, outsourced 55 and 8
- Equipment scoring table: weighted sums 66, 59 and 52 over a weight total of 17, scores 3.88, 3.47 and 3.06
- Plan totals: 132 one-time against the 140 line, 273 over three years, longest road three months
- Strategy decision record with nine fields
- Review checklist: fidelity, balancing, layers, coupling and cohesion, connascence, strategy fit
- Severity labels: major, minor, question; verdicts: accept, accept with changes, re-review
- Findings log W-1 to W-5 for the reporting module draft
- Preview card: Lecture 9A, Midterm review: Weeks 1 to 8

## ASSETS NEEDED
- Export diagram w08b-screen-then-score.svg from the site for the screens flow
- Export diagram w08b-pulse-hybrid-plan.svg from the site for the hybrid plan build
- Export diagram w08b-review-workshop.svg from the site for the review process and roles
- Screen-record the strategy-decision widget: default weights, each vendor demonstration checkbox unticked in turn, and the workaround box ticked
- Slide builds for the Q and P scoring tables and the equipment scoring table
- B-roll ideas: a meeting-room scene with three speakers, a vendor demo screen, a facilitator timing a review with a stopwatch

## CHAPTER LIST
- 00:00 Cold open: Two meetings, one decision
- 01:11 What you will be able to do
- 02:00 Decide by component, not by system
- 07:35 Hard constraints first
- 15:20 Pause and try: screen the highest scorer
- 17:37 Weighted comparison, lifetime cost and sensitivity
- 25:02 What each strategy means for Pulse
- 32:29 The hybrid recommendation and the decision record
- 37:41 The design-model review workshop
- 44:48 Pause and try: two review findings
- 47:06 Pulse Fitness worked example: the decision and a review
- 54:01 Common mistakes
- 56:38 Summary and what comes next

