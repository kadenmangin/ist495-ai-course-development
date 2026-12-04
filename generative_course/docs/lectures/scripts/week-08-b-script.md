# Week 08 · Lecture B script: Design strategy in depth and design-model review workshop

STATUS: gap-filled, review needed
WORDS: 8059
RUNTIME: 58:55

## SEGMENT 1 [cold-open]: Four months left and three confident answers
### Scene 1  ·  00:00 to 01:14  ·  74 sec  ·  ~180 words
VISUAL: [slide] Title card "Design strategy in depth", then a meeting-room table with three speech bubbles reading "Build it", "Buy it" and "Outsource it", and a calendar showing eight months with four of them shaded.
MOTION: The title builds in on "Pulse Fitness"; the three bubbles appear one at a time on "three people"; the calendar shades on "four months left".
AVATAR: Full-screen presenter for the first two sentences, then picture-in-picture bottom-right. Warm and a little wry.
CAPTION NOTES: Spell "Pulse Fitness" and "ClassSpot" exactly. Spell "Renee Okafor". Say the project name as "Pulse Fitness".
NARRATION: It is month four of the Pulse Fitness project, and the steering group is sitting in a meeting room. Renee Okafor, the owner, has one question on the table in front of her. Do we build the new system, buy one, or hire someone to build it? Three people have three answers, and all three are sure. The studio manager from Uptown wants to buy, because she has seen a booking product that looked wonderful in a demo. The corporate operations lead wants to build, because nothing she has seen tracks equipment the way Pulse needs. A third person says to outsource it and stop worrying. Each of them is right about something. But the calendar is on nobody's side. ClassSpot, the booking app Pulse uses today, ends its small-business tier eight months after kickoff, and about four of those months are left. Today you learn how an analyst turns that argument into evidence. Then, in the second half, we point the same discipline at our own work and review a whole set of models before anyone builds from them.
TRANSITION: Dissolve.

## SEGMENT 2 [objectives]: What you will be able to do
### Scene 2  ·  01:14 to 02:10  ·  55 sec  ·  ~134 words
VISUAL: [slide] Five numbered objectives appear one at a time on a clean card, with small badges for "strategy" on the first three and "model review" on the last two.
MOTION: Each objective builds in on its number; the badges slide in on "strategy" and "model review".
AVATAR: Picture-in-picture bottom-right, steady and encouraging.
CAPTION NOTES: Spell "RFP" as the letters R, F, P on first mention and expand it as "request for proposal". Spell "ClassSpot".
NARRATION: By the end of this lecture you should be able to do five things. First, compare custom, packaged, outsourced and hybrid strategies for Pulse Fitness on control and fit, time to value, total cost, lock-in, integration, risk and skills, and name the hidden costs on each side. Second, apply hard-constraint screens before scoring options in a weighted matrix, and explain what a weighted sum cannot represent. Third, describe what a request for proposal contains, and design a scripted demonstration that tests a vendor against Pulse scenarios. Fourth, review a set of analysis models for agreement between the use-case, activity, sequence, class and state models, and trace every requirement to a model element and back. Fifth, give every class a layer and a package, and spot coupling and cohesion smells, including a cycle between packages.
TRANSITION: Cut.

## SEGMENT 3 [content]: The decision in context
### Scene 3  ·  02:10 to 03:20  ·  70 sec  ·  ~169 words
VISUAL: [timeline] A project timeline with eight month marks. Analysis ends around month four and a flag reads "design strategy decision". Later phases build to the right: design, construction, conversion.
MOTION: The flag drops onto month four on "design strategy decision"; the next phases fill in on "architecture" and "construction"; a red line is drawn at month eight on "does not move".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "ClassSpot". Say "month four" and "month eight".
NARRATION: Start with where this decision sits. By month four the Pulse analysis team has finished describing what the system must do and what it must know. The use cases, the class model and the behavior models say nothing about who builds it or how. The first design question is therefore not a database or a screen. It is how the system will be acquired at all. That choice shapes everything after it, because a design for software Pulse will build is different from a design for a product Pulse will configure. In the case packet, the decision falls in month four, after analysis and before architecture, data and interface design. The packet also fixes what happens next. Construction and testing run through months five to seven, and installation and conversion happen studio by studio in months seven and eight. So when the steering group votes, roughly four months of working time remain before the first studio has to go live, and every option has to fit inside that window.
TRANSITION: Push.

### Scene 4  ·  03:20 to 04:23  ·  63 sec  ·  ~153 words
VISUAL: [diagram-build] Three columns build in turn: "Custom: Pulse designs and builds", "Packaged: Pulse licenses and configures", "Outsourced: a firm builds to Pulse's specification". A fourth column, "Hybrid", appears dashed.
MOTION: Each column drops in on "custom", "packaged" and "outsourced"; the dashed fourth column fades in on "mix them".
AVATAR: Picture-in-picture bottom-right, clear and unhurried.
CAPTION NOTES: Spell "commercial off-the-shelf" if spoken, abbreviated C-O-T-S. Spell "hybrid".
NARRATION: Here are the options, each in one sentence. Custom development means Pulse designs and builds the software to its own models, using its own staff or contractors working under its direction, and Pulse owns the code and every decision about it. Packaged software, often called commercial off-the-shelf software, means Pulse licenses an existing product made for a category of business, such as fitness studios, and configures it. Outsourcing means an outside firm builds custom software to Pulse's specification. The software is bespoke, but the building is done by someone else under a contract. And then there is a fourth thing, which is not a pure option at all. You can mix them. Nothing in the case packet says the whole system must be acquired one way, and the system has parts that are very different in kind. Keep that in mind, because the mix turns out to matter a great deal for Pulse.
TRANSITION: Dissolve.

### Scene 5  ·  04:23 to 05:27  ·  64 sec  ·  ~155 words
VISUAL: [side-by-side] Three labelled cards. Left: "Configuration: change the product with its own settings". Middle: "Customization: change the product with new code". Right: "Workaround: a separate add-on beside it". Each has a small Pulse example.
MOTION: Each card builds on "configuration", "customization" and "workaround"; a small waitlist icon moves to the first card on "waitlist rules".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "customization" with a z. Say "workaround" as one word.
NARRATION: One distinction trips people up, and it matters for cost. When you buy a package, three different things can happen to a requirement it does not match perfectly. Configuration means you change how the product behaves using the settings it already offers. Suppose the platform lets you choose how many hours before class a member may cancel. That is configuration, and it is cheap and safe, because the vendor supports it and it survives upgrades. Customization means changing the product with new code, usually written by the vendor or a partner. It costs money, and it may break when the product is upgraded. A workaround means leaving the product alone and adding a separate tool beside it to cover the gap. A spreadsheet that tracks equipment next to a booking platform is a workaround. When a vendor says a requirement is supported, ask which of the three they mean. The word hides very different bills.
TRANSITION: Push.

### Scene 6  ·  05:27 to 06:35  ·  67 sec  ·  ~163 words
VISUAL: [chart] A constraints table builds one row at a time: deadline, one-time ceiling, month-four decision, no disruption to bookings, Northside in about ten months, three disconnected tools, no developers on staff. Each row has its source tag "case packet".
MOTION: Rows appear on "deadline", "ceiling", "Northside" and "three disconnected tools"; a lock icon closes on the first two rows on "do not move".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "three hundred ten thousand dollars". Spell "Northside". Spell "FitBill".
NARRATION: Now the facts Pulse brings to the table, all from the case packet. The deadline is hard. Booking must be live at all four studios before ClassSpot's small-business tier ends, and that date does not move. The one-time budget ceiling is three hundred ten thousand dollars, with hosting and subscription costs in a separate operating line. No active booking may be disrupted at go-live, so conversion is phased or runs in parallel, and the new system must be ready before the old one can be switched off. The Northside studio opens in about ten months, so whatever is chosen must add a fifth location without a redesign. Pulse today runs three disconnected tools: FitBill for billing, ClassSpot for booking, and paper for equipment. The strategy must close that gap, not just replace one tool. And the corporate team has no developers on staff. Notice what the packet does not say. It does not prefer building or buying. The constraints will have to decide.
TRANSITION: Dissolve.

### Scene 7  ·  06:35 to 06:57  ·  22 sec  ·  ~54 words
VISUAL: [slide] Three-line recap card: "The decision is how to acquire PBMS. Three pure options plus a mix. The constraints are fixed before any vendor is called."
MOTION: Lines build on "acquire", "mix" and "constraints".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Expand PBMS as "Pulse Booking and Membership System" on first spoken use if said.
ROLE: recap
NARRATION: Quick recap. The first design decision is how the system will be acquired. There are three pure options, build, buy and outsource, and a mix of them. The case packet fixes the deadline, the budget ceiling, the conversion plan and the three-tool gap before any vendor is called, and those facts decide the choice.
TRANSITION: Dissolve.

## SEGMENT 4 [content]: Six trade-offs that separate the options
### Scene 8  ·  06:57 to 08:05  ·  67 sec  ·  ~163 words
VISUAL: [slide] A heading "Control and fit" with two panes. Left: a Booking state machine fragment with the Waitlisted state and an Elite priority note. Right: a vendor feature list with a question mark beside "Elite priority".
MOTION: The state machine fragment draws on "Waitlisted"; the question mark pulses on "designed for the whole market".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "Elite". Say "state machine".
NARRATION: Six trade-offs, one at a time, with cost to follow in its own section. First, control and fit. A custom system fits by construction. The Booking state machine you drew in week seven, with its Waitlisted state and the priority rule for Elite members, can be implemented exactly as modelled. A package fits the market its vendor had in mind. For classes, bookings, waitlists and check-in, that is usually a good fit, because many fitness businesses need the same things. Where Pulse is unusual, the fit degrades into settings, customization and workarounds. Equipment tracking, with a condition status and a maintenance history for each of about thirty-five machines per studio, is the likely gap, since it is not a booking function. Control is the other half. A custom roadmap is Pulse's roadmap. A package's roadmap belongs to its vendor. The honest question is whether control is worth paying for in each capability. A booking calendar is not what makes a boutique studio special.
TRANSITION: Push.

### Scene 9  ·  08:05 to 09:11  ·  66 sec  ·  ~160 words
VISUAL: [chart] A horizontal bar chart of months for each option measured from the month-four decision: custom five and a half months, packaged two, outsourced four and a half, hybrid two and four tenths. A vertical line at month seven. A label reads "illustrative estimates".
MOTION: Bars grow left to right on "custom", "packaged" and "outsourced"; the line at month seven draws on "month seven"; the label appears on "illustrative".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "illustrative estimates". Say "five and a half months", "two months", "four and a half months" and "two point four months".
NARRATION: Second, time to value. This is how soon real members and staff get use from the system, and at Pulse it is not a preference, it is a gate. Look at the bars. They are illustrative estimates I made up for this lecture, of the months of work on the booking critical path after the decision. A custom build, at about five and a half months, starts from nothing. Architecture, construction and testing are all still ahead. A package, at about two months, starts from a working product, and the work is configuration, loading data and connecting to other systems. Outsourcing, at about four and a half, includes the weeks it takes to pick a firm and sign a contract before anyone writes a line of code. Now draw the line. Decision in month four, conversion starting around month seven. That leaves three months. Anything whose bar crosses that line is not a slower option. It is a failed option.
TRANSITION: Dissolve.

### Scene 10  ·  09:11 to 10:08  ·  57 sec  ·  ~138 words
VISUAL: [flow-animation] Three boxes labelled FitBill, ClassSpot and "paper binder" with red broken links between them. Then the links become green through a single central box labelled "PBMS data model".
MOTION: The broken links flash on "re-enter"; the central box appears on "one data model"; the links turn green on "close the gap".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "FitBill" and "ClassSpot". Say "paper binder".
NARRATION: Third, integration. Pulse's pain is not only that ClassSpot is going away. It is that front-desk staff re-enter the same member information in two systems, and corporate cannot see what equipment is broken. So judge each option by how much of the gap it closes. A packaged booking platform replaces ClassSpot, and it usually connects to billing and the payment gateway through interfaces the vendor publishes. But unless it includes equipment tracking, the paper binder stays, and one of the three tools is as disconnected as before. A custom build can use one data model across booking, membership and equipment, which closes the gap most cleanly. Pulse also chooses how the connections to FitBill and the payment gateway work. An outsourced build can do the same, but only as well as Pulse describes the interfaces in the specification.
TRANSITION: Push.

### Scene 11  ·  10:08 to 11:08  ·  60 sec  ·  ~145 words
VISUAL: [side-by-side] Three risk panels. Custom: a developer icon with a question mark and a "key person leaves" tag. Packaged: a product box with "fit gap found late" and "vendor changes terms". Outsourced: a contract with "late delivery lands on members".
MOTION: The panels build on "construction risk", "fit risk" and "contract"; the tags fade in on "key person" and "vendor".
AVATAR: Picture-in-picture bottom-right, serious but calm.
CAPTION NOTES: Say "key-person dependence".
NARRATION: Fourth, risk, and the rule is that every option moves risk rather than removing it. Custom development puts construction risk on Pulse, which means estimating errors, defects, security, and key-person dependence, the danger that the one or two people who understand the code leave. A package carries far less construction risk, because it already runs in daily use elsewhere, but it brings fit risk, a gap discovered late, and vendor risk, which means the supplier changes its terms, is bought or fails. Outsourcing shifts some construction risk to the firm on paper, yet if the firm delivers late or badly, the members and the front desk still feel it, and the contract is slow to correct. So do not ask which option is least risky. Ask which risks Pulse is equipped to manage. A company with no developers is badly equipped for the first one.
TRANSITION: Dissolve.

### Scene 12  ·  11:08 to 12:10  ·  62 sec  ·  ~151 words
VISUAL: [slide] Two cards. Left: "In-house skills: the case lists an owner, two operations staff and a bookkeeper at corporate, no developers". Right: "Lock-in: the cost of leaving", with ClassSpot's sunset as the example and three protections listed: data export, change notice, exit help.
MOTION: The left card builds on "no developers"; the right card builds on "ClassSpot"; the three protections tick in on "data export", "notice" and "exit".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "lock-in" as written. Spell "ClassSpot".
NARRATION: Fifth, skills. The case describes a corporate team of an owner, two operations staff and a bookkeeper. There is no development group. Building in-house therefore starts with hiring or contracting, which blurs the line with outsourcing. A package needs configuration skill and vendor management, which operations staff can learn. Outsourcing needs strong specification and contract skills, because the firm builds exactly what is written and charges for changes. Sixth, lock-in, which is the cost of leaving. Pulse already holds a live example. ClassSpot is withdrawing a tier and Pulse has no say. Packaged software can recreate that exposure with a new vendor, unless the contract guarantees data export in a usable format, notice before price or feature changes, and help with an exit. Custom code removes vendor lock-in and creates key-person lock-in. Outsourced code can lock Pulse in to the firm that holds the knowledge, even when Pulse legally owns it.
TRANSITION: Push.

### Scene 13  ·  12:10 to 12:36  ·  25 sec  ·  ~61 words
VISUAL: [slide] Three-line recap card: "Fit and control. Time, integration, risk. Skills and lock-in. Each option moves risk, none removes it."
MOTION: Lines build on "fit", "time" and "skills".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling "lock-in".
ROLE: recap
NARRATION: Quick recap. Custom fits best and costs the most time. A package is fastest and fits the mainstream, with a likely gap at equipment. Integration, risk and skills each point to a different mix of strengths. Every option moves risk rather than removing it, and lock-in has a different face for each: a vendor, a firm, or a few key people.
TRANSITION: Dissolve.

## SEGMENT 5 [content]: Total cost of ownership, with hidden costs on both sides
### Scene 14  ·  12:36 to 13:32  ·  56 sec  ·  ~136 words
VISUAL: [slide] A price tag labelled "first invoice" next to a larger iceberg labelled "total cost of ownership" with items below the waterline: maintenance, per-studio fees, integration upkeep, change orders, exit.
MOTION: The iceberg rises on "total cost of ownership"; the underwater items appear one by one on "below the waterline".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Expand "TCO" as total cost of ownership on first use.
NARRATION: Now cost, where the most mistakes are made. The first number everybody asks for is the price. The first mistake is treating that number as the cost. Total cost of ownership, usually shortened to TCO, counts everything an option will cost across its life. That includes the build or license cost, the running cost, support, change, and what it costs to leave. For Pulse there is a second reason to look past the first invoice. The case packet sets a one-time ceiling of three hundred ten thousand dollars and puts hosting and subscription costs in a separate operating line. So a decision judged only against the ceiling is blind to the running cost. A cheap license with a rich subscription passes the ceiling and quietly costs more every year. Total cost is how you see it.
TRANSITION: Push.

### Scene 15  ·  13:32 to 14:32  ·  60 sec  ·  ~146 words
VISUAL: [chart] A table builds: option, core line, one-time total, running cost per year, core plus five years of running cost. Custom, packaged, outsourced and hybrid rows fill in with the illustrative numbers. A banner reads "illustrative assumptions".
MOTION: Rows fill in on "custom", "packaged", "outsourced" and "hybrid"; the one-time total column pulses against a line at three hundred ten on "the ceiling".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say each amount in words. Say "illustrative assumptions". The ceiling is three hundred ten thousand dollars.
NARRATION: Here are the numbers, and I want to be clear that every one apart from the ceiling is an illustrative assumption made up for this lecture. The packet's indicative cost picture puts the core build-or-license line at one hundred forty thousand dollars, and the other one-time lines, analysis, migration, hardware, testing, training, management and contingency, at one hundred seventy thousand together. I keep those other lines fixed, which is a simplification, and swap in an estimate for the core line. Custom is two hundred fifteen thousand, so a one-time total of three hundred eighty-five thousand, which breaks the ceiling. Packaged is seventy-five thousand, total two hundred forty-five. Outsourced is one hundred ninety thousand, total three hundred sixty, over the ceiling again. Hybrid is one hundred twenty thousand, total two hundred ninety. Running costs run from forty-eight to fifty-eight thousand a year. These are shapes, not forecasts.
TRANSITION: Dissolve.

### Scene 16  ·  14:32 to 15:35  ·  63 sec  ·  ~152 words
VISUAL: [side-by-side] Left: "Hidden costs of building" with five items. Right: "Hidden costs of buying" with six items. A seesaw icon in the middle is level.
MOTION: Left items appear on "maintenance never ends", "key people" and "reinventing"; right items appear on "per-studio fees", "integration upkeep" and "exit".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "per-studio". Say "Northside".
NARRATION: Now the hidden costs, and the point is that both sides have them. When you build, maintenance never ends. Fixes, security updates, hosting and small changes to business rules all fall on Pulse. The knowledge lives in a few heads, and replacing them is slow. You spend effort reinventing commodity features, such as calendars, accounts and notifications, that give Pulse no advantage. And you test it all yourself, while a package arrives already tested by other customers. When you buy, per-studio fees that look small at four locations grow when Northside opens and again for a sixth. Every requirement the product cannot cover costs money, as customization or as a workaround. The connections to FitBill and the payment gateway need upkeep whenever either side changes. Prices move at renewal. And exit has a cost, because getting your data out in a usable form may be hard. Neither side is cheap in disguise.
TRANSITION: Push.

### Scene 17  ·  15:35 to 16:41  ·  66 sec  ·  ~159 words
VISUAL: [side-by-side] Left: the outsourcing cost list: vendor management time, change orders, knowledge transfer, warranty and support. Right: a bar chart of "core plus five years" for the four options: four hundred seventy-five, three hundred fifteen, four hundred forty, four hundred ten, with a footnote on the packaged bar: "leaves equipment on paper".
MOTION: The list builds on "vendor management", "change orders" and "knowledge transfer"; the bars grow on "five years"; the footnote appears on "not like for like".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "not like for like". Say the four totals in words.
NARRATION: Outsourcing has its own hidden costs. Someone at Pulse has to direct the firm, review its work and approve milestones. Every gap in the specification becomes a priced change order, so a vague requirement is cheap to write and expensive to fix. When the firm leaves, Pulse needs documentation and a handover, or it pays again for the knowledge. And a fixed price usually covers delivery only, so fixes after go-live often need a separate support agreement. Now look at five years. Counting the core line plus five years of running cost, custom comes to four hundred seventy-five thousand, packaged three hundred fifteen, outsourced four hundred forty, hybrid four hundred ten. But the packaged bar is not like for like. It is cheaper partly because it does less. Equipment stays on paper, and the cost of that is real but sits in a spreadsheet nobody has priced. Compare costs only after you have said what each option leaves unmet.
TRANSITION: Dissolve.

### Scene 18  ·  16:41 to 17:01  ·  20 sec  ·  ~49 words
VISUAL: [slide] Three-line recap card: "TCO beats price. Hidden costs on every side. Compare like with like, and say what is left unmet."
MOTION: Lines build on "TCO", "hidden" and "like with like".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "total cost of ownership".
ROLE: recap
NARRATION: Quick recap. Total cost of ownership counts running, change and exit costs, not only the first invoice. Building, buying and outsourcing all have hidden costs, just in different places. A cost comparison is fair only when each option does the same job, so state what an option leaves unmet.
TRANSITION: Dissolve.

## SEGMENT 6 [pause]: Pause and try: how much overrun can the hybrid absorb?
### Scene 19  ·  17:01 to 19:10  ·  129 sec  ·  ~70 words  ·  includes 100 sec silent pause
VISUAL: [pause-card] A card with three small questions about the hybrid: the one-time total, the effect of a twenty percent overrun on the core line, and the largest overrun it can absorb. A countdown ring is shown.
MOTION: The three questions appear one at a time on "three questions"; the countdown ring fills over the pause on "one hundred seconds".
AVATAR: Voice-only, then silent.
CAPTION NOTES: Say the amounts in words. The ceiling is three hundred ten thousand dollars.
NARRATION: Pause the video and try this. The hybrid option has a core line of one hundred twenty thousand dollars. The other one-time lines add up to one hundred seventy thousand. The ceiling is three hundred ten thousand. One, what is the one-time total? Two, if the core line overruns by twenty percent, does the total still fit? Three, roughly how much overrun can it absorb? You have one hundred seconds.
PAUSE: 100
QUESTION: The hybrid option has a core line of $120K and the other one-time lines total $170K, against a $310K ceiling. (1) What is the one-time total? (2) Does it still fit if the core line overruns by 20 percent? (3) About how much overrun can the core line absorb before the ceiling is broken?
REVEAL: (1) $120K plus $170K is $290K, so $20K of headroom. (2) A 20 percent overrun adds $24K, giving $314K, which is $4K over the ceiling, so it does not fit. (3) $20K of headroom on a $120K line is about 16.7 percent, so roughly 16 percent. The hybrid is feasible but not safe.
TRANSITION: Dissolve.

### Scene 20  ·  19:10 to 20:18  ·  67 sec  ·  ~163 words
VISUAL: [whiteboard] The running Pulse Fitness whiteboard starts: a horizontal ceiling line at three hundred ten, a stacked bar for the hybrid at two hundred ninety, and a shaded twenty thousand dollar gap. Then a twenty percent overrun slice is added and pokes through the line.
MOTION: The bar builds on "two hundred ninety"; the headroom shades on "twenty thousand"; the overrun slice pokes through the line on "four thousand over".
AVATAR: Picture-in-picture bottom-right, approving.
CAPTION NOTES: Say "sixteen percent" and "twenty percent". Spell "headroom".
NARRATION: Here is how that comes apart. The one-time total for the hybrid is one hundred twenty plus one hundred seventy, which is two hundred ninety thousand, so there are twenty thousand dollars of headroom. Now suppose the core line overruns by twenty percent. Twenty percent of one hundred twenty thousand is twenty-four thousand, so the total becomes three hundred fourteen thousand, which is four thousand over the ceiling. So no, it does not fit. And twenty thousand of headroom on a one hundred twenty thousand dollar line is about sixteen and two thirds percent, so call it sixteen percent of room. That is the real finding. The hybrid is feasible, not safe. An analyst who says it fits and stops has hidden the most important fact, which is how little slack there is. Say it in the memo, and say what you would do about it, such as a price cap in the contract, or a smaller first release for the custom module.
TRANSITION: Cut.

## SEGMENT 7 [content]: The hybrid option, RFPs and vendor evaluation
### Scene 21  ·  20:18 to 21:18  ·  61 sec  ·  ~147 words
VISUAL: [diagram-build] The diagram w08b-hybrid-components.svg builds: the bought platform in blue on the left, then the built equipment tracking in amber on the right, then the built reporting component below.
MOTION: The blue platform draws on "buy the booking platform"; the amber components draw on "build equipment tracking" and "reporting"; the dashed seam frame draws on "the seam".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "equipment tracking". Say "UML component diagram" if mentioned: expand UML as Unified Modeling Language.
NARRATION: Now the option nobody at the meeting suggested. Look at what PBMS actually contains. Booking and membership management are mainstream functions, which mature products handle well, and Pulse gains nothing from writing another booking calendar. Equipment tracking is a smaller, Pulse-shaped need. There are about thirty-five major items in each studio, each with a condition status and a maintenance history, and corporate wants downtime reported across studios. Most booking platforms do not offer that. A hybrid buys the first and builds the second. In the diagram, the bought platform is blue, and the equipment tracking and cross-studio reporting components are amber, built by or for Pulse. The platform keeps its dependence on the external payment gateway, so Pulse still does not rebuild payment processing, exactly as the case packet says. The hybrid gets a package's speed where speed matters and a custom system's fit where fit matters.
TRANSITION: Push.

### Scene 22  ·  21:18 to 22:19  ·  60 sec  ·  ~146 words
VISUAL: [diagram-build] The dependency arrows of the hybrid diagram draw in one at a time: "studio and staff directory", "booking export", "equipment status". The dashed seam frame highlights.
MOTION: The three arrows draw on "directory", "booking export" and "equipment status"; the frame pulses on "yours to maintain".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "seam". Say "dependency".
NARRATION: But a hybrid has a price, and the diagram shows it. The dashed frame is the seam, the place where the bought part meets the built part, and Pulse owns and maintains everything inside it. Read the arrows. Equipment tracking needs the studio and staff directory from the platform, so it knows which studio a machine belongs to and who the coordinator is. Reporting needs the platform's booking export and the equipment status. Each arrow is an interface that can change on the vendor's schedule, not Pulse's. That makes the interfaces the first thing to test, before price. If the chosen platform has no directory interface and no usable export, the seam would have to be built from screen scraping and spreadsheets, and the hybrid collapses into a tangle. So when you write the request for proposal, make the interfaces a mandatory requirement, not a nice-to-have.
TRANSITION: Dissolve.

### Scene 23  ·  22:19 to 23:26  ·  67 sec  ·  ~163 words
VISUAL: [slide] A numbered list builds, one item at a time: background and goals; scope; mandatory requirements; desirable requirements; pricing format; evaluation method; supplier information; timeline.
MOTION: Items appear on "scope", "mandatory", "pricing" and "evaluation method"; a calendar icon marks the timeline item with "month four".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Expand RFP as "request for proposal". Mention RFI as "request for information" and RFQ as "request for quote".
NARRATION: How does Pulse get comparable answers from several suppliers? With a request for proposal, an RFP, which asks each of them the same questions in the same format. Lighter tools exist. A request for information just learns what is on the market. A request for quote asks for a price on a defined item. For a decision this size, an RFP is the usual tool, and a good one has eight parts. Background and goals. Scope, copied from the case packet, so nobody bids on payment processing. Mandatory requirements, stated as pass or fail, such as ready for phased conversion by month seven and able to add a fifth studio without a redesign. Desirable requirements, the numbered functional and nonfunctional requirements, each answered as supported, configurable, workaround or not supported. A pricing format that separates one-time from recurring costs and names the price for a fifth studio. The evaluation method, stated in advance. Supplier information. And a timeline that ends inside month four.
TRANSITION: Push.

### Scene 24  ·  23:26 to 24:27  ·  61 sec  ·  ~147 words
VISUAL: [chart] A fit-gap table for an illustrative packaged platform with rows FR-01 to FR-10 grouped as supported, configurable, workaround, not supported. FR-06 and FR-08 are in the red "not supported" group.
MOTION: The rows sort into four groups on "fit-gap"; the two red rows highlight on "equipment visibility" and "log an issue".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "F R zero six" and "F R zero eight". Say "functional requirement".
NARRATION: Then comes evidence. A brochure says what a product can do. A fit-gap analysis says what it does for Pulse. Take the numbered functional requirements from your requirements table and mark the product against each. In an illustrative case, booking, the waitlist, the front-desk list, the instructor roster and status display come back supported. Auto-promotion with Elite priority and the membership changes come back configurable, to be proved. Reporting is a workaround for the equipment downtime measure. And cross-studio equipment visibility and logging an equipment issue come back not supported. That one table already tells the story of the hybrid. Then remove the gloss with a scripted demonstration. Pulse writes the scenario and the vendor performs it live. An Elite member and a Premium member are both waitlisted for a full cycling class, a confirmed member cancels, and the vendor must show who is promoted and why.
TRANSITION: Dissolve.

### Scene 25  ·  24:27 to 25:26  ·  58 sec  ·  ~141 words
VISUAL: [side-by-side] Left: "Fixed price: clear scope, supplier carries estimating risk; padded bids if scope is vague". Right: "Time and materials: flexible, no cost ceiling". A bottom banner: "Tie payment to acceptance tests from the use cases".
MOTION: The left card builds on "fixed price"; the right card builds on "time and materials"; the banner appears on "acceptance tests".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "fixed price" and "time and materials".
NARRATION: Contracts matter whether Pulse buys a platform or hires a firm for the equipment module. A fixed-price contract suits work whose scope is clear, because the supplier carries the cost of its own estimating error. It suits uncertain scope badly, because suppliers pad their bids and then argue over what the specification meant. Time and materials suits uncertain scope, but it gives the buyer no cost ceiling, which clashes with a fixed budget like Pulse's. Whichever you choose, tie payments to acceptance tests that come straight from your use cases, so that done means the main flow and the alternate flows work. Agree who owns the code and the data. And require help with an exit, because every supplier relationship ends one day. These are the protections that turn the lock-in we discussed earlier from a worry into a managed risk.
TRANSITION: Push.

### Scene 26  ·  25:26 to 25:46  ·  21 sec  ·  ~50 words
VISUAL: [slide] Three-line recap card: "Hybrid: buy the mainstream, build the Pulse-shaped. The seam is yours. RFP, fit-gap, scripted demo."
MOTION: Lines build on "mainstream", "seam" and "scripted demo".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Expand RFP on screen as request for proposal.
ROLE: recap
NARRATION: Quick recap. A hybrid buys the mainstream capability and builds the Pulse-shaped one, and the seam between them is Pulse's to own. An RFP gives suppliers the same questions. A fit-gap analysis and a scripted demonstration turn claims into evidence. Contracts should tie payment to acceptance tests and protect exit.
TRANSITION: Dissolve.

## SEGMENT 8 [content]: The weighted decision matrix, and what it cannot capture
### Scene 27  ·  25:46 to 26:53  ·  67 sec  ·  ~161 words
VISUAL: [chart] The matrix table builds: seven criteria down the side with weights seven, six, six, six, four, six and four; four options across; scores one to five in each cell; a bottom row of weighted scores.
MOTION: Rows fill in on "fit", "time to value" and "five-year total cost"; the weighted score row appears on "weighted score".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "weighted decision matrix". The textbook calls it an alternative matrix. Say "three point three three" and "three point four six".
NARRATION: Now the tool most analysts reach for, the weighted decision matrix. The textbook calls it an alternative matrix. List criteria down the side and options across the top. Give each criterion a weight for its importance and each cell a score from one to five. Then add up weight times score for each option and divide by the total weight. In my version there are seven criteria. In the cost row a high score means cheap, and in the risk row a high score means safe, so higher is always better. These weights come from an imagined balanced steering group, and every score is an illustrative judgment. Take the hybrid. Seven times four is twenty-eight, six times four is twenty-four, then eighteen, eighteen, twelve, eighteen and twelve. The sum is one hundred thirty, divided by thirty-nine, which gives three point three three. The package sums to one hundred thirty-five, or three point four six. On the matrix alone, the package wins.
TRANSITION: Push.

### Scene 28  ·  26:53 to 27:54  ·  61 sec  ·  ~147 words
VISUAL: [whiteboard] The whiteboard shows a custom build with fit "five" and time to value "one". A seesaw balances them with a heavy weight on fit. A calendar on the side flips past month eight.
MOTION: The seesaw tips toward fit on "enough weight on fit"; the calendar flips on "while the deadline passes".
AVATAR: Picture-in-picture bottom-right, a little emphatic.
CAPTION NOTES: Spell "compensatory". Define it on screen: a high score offsets a low one.
NARRATION: But there is a trap, and the package that tops the matrix has already fallen into it. A weighted sum is compensatory. A strong score on one criterion can buy back a weak score on another. For soft preferences, that is what you want. For a hard constraint it is wrong, because a hard constraint is pass or fail. Imagine a custom build that scores five on fit and one on time to value. Put enough weight on fit and the matrix averages them into a respectable score, while the calendar quietly passes month eight and ClassSpot shuts down with nothing to replace it. A good score on fit cannot undo a missed date. The package has the mirror problem. It scores well on speed and cost, but it has no equipment tracking, which is in scope, so it cannot be the answer however well it averages.
TRANSITION: Dissolve.

### Scene 29  ·  27:54 to 28:56  ·  62 sec  ·  ~151 words
VISUAL: [diagram-build] The diagram w08b-screens-before-scores.svg builds row by row. Custom: red deadline cell, red budget cell, green scope cell, "Out". Packaged: green, green, red, "Out". Outsourced: red, red, green, "Out". Hybrid: green, green, green, "Scored next".
MOTION: Each row builds on "custom", "packaged", "outsourced" and "hybrid"; the result cells stamp on "any single fail".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "screens before scores". Say "illustrative estimates".
NARRATION: So test the hard constraints first, as screens, and score only the survivors. This figure shows three screens and four options. The deadline screen asks whether booking is ready by about month seven. The budget screen asks whether the one-time total stays within three hundred ten thousand dollars. The scope screen asks whether every in-scope capability is delivered. Custom fails the deadline and the budget. Packaged passes the first two and fails scope. Outsourced fails the deadline and the budget. Hybrid passes all three. Any single failure removes an option, however well it would score on fit or control. The ceiling, the deadline and the conversion months come from the case packet, and the estimates against them are mine. Under these figures only the hybrid survives, so the matrix has nothing to rank. That is an honest result. The constraints decided, and the matrix confirms that the survivor is also competitive.
TRANSITION: Push.

### Scene 30  ·  28:56 to 30:01  ·  65 sec  ·  ~157 words
VISUAL: [chart] A small sensitivity chart. Left: bars for the wish-list weights, custom three point nine two at the top, with the word "screened out". Right: bars for speed-first weights, packaged three point nine two at the top, also screened out. The hybrid remains as the survivor in both.
MOTION: Bars grow on "wish list" and "speed first"; the "screened out" stamps fall on "both leaders"; a shaded band marks a plus or minus score move on "one point".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "plus or minus". Say "sensitivity". Say "three point nine two".
NARRATION: Weights are opinions and scores are estimates, so test how fragile the answer is. That is sensitivity analysis. Give heavy weight to fit, integration and control, a wish list, and custom leads the matrix at about three point nine two. Give heavy weight to speed and cost, and the package leads at about three point nine two. In both cases the screens remove the leader, and the hybrid is left. Scores move too. One point on one criterion shifts an option's total by that criterion's weight divided by thirty-nine, roughly a tenth to nearly two tenths here. The gap between the package and the hybrid under balanced weights is only about thirteen hundredths, which is smaller than that. And the screens have tolerances. The hybrid needs about two point four months of work against three available, so about twenty-five percent schedule slip breaks the deadline, and roughly sixteen percent overrun breaks the ceiling. Always report those margins.
TRANSITION: Dissolve.

### Scene 31  ·  30:01 to 30:58  ·  57 sec  ·  ~138 words
VISUAL: [screen-recording] Screen recording of the strategy-decision widget. The presenter picks the wish-list preset, sees custom lead the matrix, switches the three screens on, and watches the recommendation change to hybrid. Then the slip slider is dragged up until the hybrid fails the deadline.
MOTION: The preset menu opens on "wish list"; the screens toggle on "deadline", "budget" and "scope"; the slip slider is dragged on "slip".
AVATAR: Voice-only over the recording.
CAPTION NOTES: Name the widget "strategy decision tool". Spell "slip".
NARRATION: You can try this yourself in the strategy decision tool that comes with this lecture. I will pick the control and fit wish list. Custom leads the matrix, just as we computed. Now I switch on the deadline screen, then the budget screen, then the scope screen. Custom drops out, then outsourced, then the package, and the recommendation changes to the hybrid. The explanation below the chart says why. A strength like fit or control cannot offset a failure that cannot be offset. Next I drag the slip slider upward. The hybrid holds, holds, and then fails when the work slips past about a quarter. Try the other presets, and try turning off one screen at a time, to see which constraint is doing the work. Notice that the tool repeats, every time, that its numbers are illustrative.
TRANSITION: Push.

### Scene 32  ·  30:58 to 32:00  ·  62 sec  ·  ~150 words
VISUAL: [slide] Four cards: "Vendor viability", "People and resistance", "Estimate quality", "Criteria nobody listed". Below, a decision tree: "Every option fails a screen? Go back to the sponsor."
MOTION: Cards appear on "viability", "people", "estimates" and "nobody listed"; the decision tree draws on "go back to the sponsor".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "viability".
NARRATION: Finally, what no matrix holds. Vendor viability. A product that scores well today is worth little if its maker is gone in two years, and ClassSpot is the live example. People. Instructors with personal followings on the current app may resist the change, which is a change-management risk and not a cell in a table. Estimate quality. The matrix inherits every error in its inputs and makes them look precise. And any criterion nobody listed has weight zero by default. What if every option fails a screen? A real analyst does not pick the least bad failure. The analyst goes back to the sponsor with the facts and asks which constraint can change, for example whether a booking-only first release, with equipment tracking in a later phase, is acceptable. That is a decision for Renee Okafor, not for the analyst. The matrix informs the decision. It does not make it.
TRANSITION: Dissolve.

### Scene 33  ·  32:00 to 32:21  ·  20 sec  ·  ~49 words
VISUAL: [slide] Three-line recap card: "Screens first, scores second. A weighted sum lets strengths hide a fatal failure. Report sensitivity, and what the matrix cannot see."
MOTION: Lines build on "screens", "weighted sum" and "sensitivity".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling "sensitivity".
ROLE: recap
NARRATION: Quick recap. Test hard constraints as screens before scoring. A weighted sum is compensatory, so it must never be allowed to average away a missed deadline or a missing capability. Report how sensitive the answer is to weights, scores and estimates, and say plainly what the matrix cannot see.
TRANSITION: Dissolve.

## SEGMENT 9 [pause]: Pause and try: the speed-first steering group
### Scene 34  ·  32:21 to 34:32  ·  131 sec  ·  ~76 words  ·  includes 100 sec silent pause
VISUAL: [pause-card] A card: "Speed and cost first weights. Matrix: packaged three point nine two, hybrid three point three four, outsourced two point five, custom one point eight four. The package has no equipment tracking." A countdown ring is shown.
MOTION: The four scores appear on "speed and cost first"; the countdown ring fills over the pause on "one hundred seconds".
AVATAR: Voice-only, then silent.
CAPTION NOTES: Say all scores in words with "point".
NARRATION: Pause the video and try this. A steering group puts most of its weight on speed and cost. The matrix scores the package three point nine two, the hybrid three point three four, outsourced two point five and custom one point eight four. The package has no equipment tracking, and equipment tracking is in scope. What do you recommend, and why? What would have to change for your answer to change? You have one hundred seconds.
PAUSE: 100
QUESTION: Under speed-and-cost-first weights the matrix gives the package 3.92 and the hybrid 3.34, but the package has no equipment tracking, which is in scope. What do you recommend, why, and what would have to change for the answer to change?
REVEAL: Recommend the hybrid. The package fails the scope screen, and a weighted sum cannot offset a missing in-scope capability. The answer would change only if the sponsor agreed to defer equipment tracking to a later phase, which relaxes a constraint, or if a package with equipment tracking passed all screens.
TRANSITION: Dissolve.

### Scene 35  ·  34:32 to 35:34  ·  62 sec  ·  ~151 words
VISUAL: [side-by-side] Left: the matrix bar chart with the package on top, a red "fails scope" stamp. Right: a sponsor email draft with the subject "Can equipment tracking move to phase two?" and two bullet options.
MOTION: The stamp falls on "fails the scope screen"; the email draft appears on "ask the sponsor".
AVATAR: Picture-in-picture bottom-right, approving.
CAPTION NOTES: Say "scope screen".
NARRATION: Here is how that comes apart. You should recommend the hybrid. The package scores highest under speed and cost first weights, but it fails the scope screen, and no amount of weight on speed can pay for a capability the system does not have. Notice also what the weights did. They changed the ranking, but not the answer, because the screens come first. Now the second half of the question. What would change your recommendation? Two things could. One is that the sponsor agrees to defer equipment tracking to a later phase. That relaxes the scope constraint, so the package passes. But that is Renee Okafor's decision, and the analyst's job is to put the choice in front of her with the consequences. The other is that a different package turns up that does include equipment tracking and passes every screen. Both are legitimate. Quietly letting the weights decide is not.
TRANSITION: Cut.

## SEGMENT 10 [content]: Design-model review: fidelity and traceability
### Scene 36  ·  35:34 to 36:37  ·  62 sec  ·  ~151 words
VISUAL: [diagram-build] The diagram w08b-model-fidelity.svg builds: requirements, the use-case model, the sequence model, then the activity, state machine and class models, each pair joined by a labelled arrow.
MOTION: The boxes appear on "use-case", "sequence" and "class"; the arrows draw on "agree"; the bottom band slides in on "cross-cutting checks".
AVATAR: Picture-in-picture bottom-right, shifting to a new, workshop tone.
CAPTION NOTES: Say "design-model review". Say "fidelity" and "balancing" as separate words. Expand UML as Unified Modeling Language if mentioned.
NARRATION: Now the second half of the lecture, and a change of mood. The strategy decision is made. Whatever Pulse buys or builds, it starts from the models you have drawn since week five. A use-case model, activity diagrams, sequence diagrams, a class model with eleven classes and the Booking state machine. Each was drawn by a different person at a different time, and each answers a different question. A design-model review asks whether, together, they describe one system. Lecture eight A introduced the ideas, fidelity and balancing, and today they become a checklist. Fidelity means two models tell the same story, so a fact in one is present and consistent in the other. Balancing is the work of confirming that. Look at the figure. Every arrow is a question a reviewer asks about a pair of models, and a band along the bottom lists the checks that apply to every model.
TRANSITION: Push.

### Scene 37  ·  36:37 to 37:46  ·  70 sec  ·  ~168 words
VISUAL: [side-by-side] Left: a requirement row "FR-03 auto-promote next waitlisted member" with an arrow to a use case flow step. Right: the activity diagram and sequence diagram for Check In at Front Desk, with matching step numbers.
MOTION: The arrow from the requirement draws on "every requirement"; the step numbers on both diagrams light up in order on "same steps in the same order".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "F R zero three". Spell "swimlanes".
NARRATION: Start at the top. Requirements to use cases. Does every requirement appear in at least one use case flow, and does every use case serve a requirement? Take F R zero three, which says the system promotes the next waitlisted member automatically when a spot opens. If it lives only in the requirements list and no flow ever performs a promotion, it is uncovered. Next, use cases to activity diagrams. Each flow, main or alternate, should be a path through the activity diagram, and the actors of the use case become the swimlanes. The alternate flow where a member has no booking for today must be a branch on the diagram, not an omission. Then use cases to sequence diagrams. Each scenario needs an interaction, and the sequence diagram should show the same steps in the same order as the activity diagram. If the activity diagram checks the membership before checking the booking and the sequence diagram does it the other way round, one of them is wrong.
TRANSITION: Dissolve.

### Scene 38  ·  37:46 to 38:48  ·  62 sec  ·  ~149 words
VISUAL: [diagram-build] A sequence diagram fragment: Front-desk screen sends checkIn() to Booking, and Booking sends promoteNextWaitlisted() to ClassSession. Beside it, the ClassSession class box listing its operations without promoteNextWaitlisted. A red arrow joins the message to the missing operation.
MOTION: The two messages draw on "checkIn" and "promote next waitlisted"; the red arrow draws on "no such operation".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "checkIn" and "promoteNextWaitlisted" as code words. Say "ClassSession".
NARRATION: Now sequence to class, the check that finds the most mistakes. Every participant in a sequence diagram must be a class. And every message sent to a participant must be an operation on that participant's class. Suppose the sequence diagram shows the front-desk screen sending checkIn to a Booking. Fine, if Booking has a checkIn operation. In the course's class model it does. Now suppose the same diagram shows Booking sending promoteNextWaitlisted to a ClassSession, and the ClassSession class lists only a capacity check and an operation to add a booking. The message has nowhere to go. That is a review finding, and the repair is a decision. Either ClassSession gains the operation, which makes sense because the session knows who is waiting, or the message is redirected. The finding costs nothing to fix on paper, and it would cost an argument between two developers once it is code.
TRANSITION: Push.

### Scene 39  ·  38:48 to 39:56  ·  68 sec  ·  ~165 words
VISUAL: [diagram-build] The Booking state machine builds as a compact diagram: Requested, Confirmed, Waitlisted, CheckedIn, Completed, Cancelled, NoShow. Beside it, the Booking class box with a status attribute typed "String" crossed out and replaced with "BookingStatus, seven values".
MOTION: States appear on "seven states"; the attribute is crossed out and replaced on "free string".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell the seven states: Requested, Confirmed, Waitlisted, CheckedIn, Completed, Cancelled, NoShow.
NARRATION: Next, the class model against the state machine. The state machine says a Booking passes through seven states, Requested, Confirmed, Waitlisted, CheckedIn, Completed, Cancelled and NoShow. So the class model must carry a state attribute that can hold exactly those values. In the course's class model the Booking has a status attribute. Typed as a free string, it invites a Waitlisted in one place and a Waiting in another. Typed as an enumeration with the seven names, it cannot drift. Guards are the same kind of check. A guard such as on class day, before class end, needs the session's start and end times, so the data has to exist in the class model. And the arrow runs back too. State machine to use cases. Every flow in a use case that changes a booking's state needs a transition, and every transition needs a trigger that some use case flow supplies. The cancellation flow and the Confirmed to Cancelled transition must describe the same rule.
TRANSITION: Dissolve.

### Scene 40  ·  39:56 to 40:56  ·  59 sec  ·  ~143 words
VISUAL: [chart] A traceability matrix: rows FR-01 to FR-10, columns for use cases, classes and states. Cells filled with dots. Two rows have an empty cell highlighted amber. One column cell on the right has a class with no requirement behind it.
MOTION: The grid fills on "forward"; amber cells pulse on "uncovered"; the orphan class highlights on "backward".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "forward" and "backward" tracing. Say "nonfunctional".
NARRATION: Finally, traceability, in both directions. Forward tracing starts at each requirement and finds the use case, the model elements and later the design elements and tests that satisfy it. A requirement with no trail is uncovered, and nobody will build it. Backward tracing starts at each model element and asks which requirement justifies it. An element with no requirement is either gold plating or a sign that a requirement was never written down. Both are worth a conversation. The rule also covers nonfunctional requirements. Pulse's check-in speed target must land somewhere in the design, for example as a performance goal for the data management and physical architecture layers, and not only as a sentence in a requirements document. The traceability matrix from the course keeps all of this in one grid, and a reviewer uses it as a map for where to look.
TRANSITION: Push.

### Scene 41  ·  40:56 to 41:18  ·  22 sec  ·  ~54 words
VISUAL: [slide] Three-line recap card: "Review pairs of models, not single models. Messages are operations; states are values; flows are transitions. Trace forward and backward."
MOTION: Lines build on "pairs", "messages" and "forward and backward".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Quick recap. A set of models can be right one by one and still contradict each other, so review pairs. Every message must be an operation, every state a value of a state attribute, and every state-changing flow a transition. Trace every requirement forward to model elements, and every element backward to a requirement.
TRANSITION: Dissolve.

## SEGMENT 11 [content]: Naming, layers, packages, coupling and cohesion
### Scene 42  ·  41:18 to 42:21  ·  63 sec  ·  ~152 words
VISUAL: [side-by-side] Left: the same concept under four names across models, "ClassSession", "class", "session", "booking slot", with red marks. Right: a short glossary card with one agreed name, "ClassSession".
MOTION: The four names appear on "four names"; they collapse into one on "one concept, one name".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "ClassSession" as one word. Say "glossary".
NARRATION: Now the cross-cutting checks, starting with the cheapest one, names. One concept gets one name in every model. If the class model says ClassSession, the use cases should not say class in one place, session in another and booking slot in a third. Four names for one thing look harmless on a page, but a developer will build four things, or spend a meeting finding out they are one. Likewise a state called Waitlisted in the state machine should not appear as a waiting list in a sequence diagram as though it were a separate object. The fix is a short glossary, started during analysis and checked in the review, with one agreed spelling for each business term. Classes are singular nouns, operations are verbs, and states are named for the condition the object is in. Naming review takes minutes and prevents the most expensive kind of misunderstanding, the one nobody notices.
TRANSITION: Push.

### Scene 43  ·  42:21 to 43:24  ·  63 sec  ·  ~152 words
VISUAL: [diagram-build] A five-band layer stack builds from the bottom: foundation, data management, problem domain, human-computer interaction, physical architecture shown as a side panel. Pulse classes drop into bands: Booking and Membership into problem domain; booking screen into HCI.
MOTION: Bands build on "foundation", "problem domain" and "human-computer interaction"; the classes drop in on "Booking" and "Membership".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Expand HCI as human-computer interaction. Say "problem domain".
NARRATION: Next, layers. Lecture eight A named five of them. The foundation layer holds general-purpose classes such as dates and strings. The problem-domain layer holds the business classes you have been modelling. The data management layer handles storage. The human-computer interaction layer, usually called HCI, handles screens and input. And the physical architecture layer covers hardware and networks. The review question for every class is simple. Which layer is it in? Booking and Membership sit in the problem domain. They hold business meaning, such as a booking's status and a membership's tier, and they should not contain screen layout or database commands. If a Booking operation builds a message for the front-desk screen, or writes a record directly, the class is doing work for two layers. That is a layer leak, and the fix is to give the screen work to the HCI layer and the storage work to the data management layer.
TRANSITION: Dissolve.

### Scene 44  ·  43:24 to 44:26  ·  62 sec  ·  ~150 words
VISUAL: [diagram-build] The diagram w08b-package-cycle.svg builds. Left half: Booking and Membership packages with two dependency arrows, "verify active" and "check bookings", in red. Right half: one arrow remains; a "membershipFrozen" event label is added in green.
MOTION: The two arrows draw on "verify active" and "check bookings"; the right half builds on "one direction"; the event label appears on "membershipFrozen".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "membershipFrozen" as one word. Say "package diagram".
NARRATION: Then packages. A package is a named group of related classes, and a package diagram shows which groups depend on which. The Pulse classes fall into natural groups. Booking holds ClassSession, Booking and PersonalTrainingSession. Membership holds Member and Membership. Staff holds StaffMember and its two subclasses. Equipment holds Equipment and MaintenanceRecord. Package dependencies should form a tree and not a loop, and the figure shows what a loop looks like. Booking has to verify that a membership is active. Membership has to check upcoming bookings before it allows a freeze. Each package now needs the other. Neither can be understood, tested or changed alone, and a rule change in one can break the other. One repair is for Membership to announce a membershipFrozen event that Booking listens for. Then Membership no longer knows Booking exists, and dependencies run one way. A reviewer finds the cycle. The designer picks the repair.
TRANSITION: Push.

### Scene 45  ·  44:26 to 45:34  ·  68 sec  ·  ~165 words
VISUAL: [chart] A smell table builds, one row at a time: God class, change that ripples, message chain, layer leak, thin class. Each has a Pulse example such as "ClassSession that also formats email" and a short fix.
MOTION: Rows appear on "god class", "ripples", "message chain" and "thin class"; a magnifying glass icon sweeps over the table on "read the diagram".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "coupling" and "cohesion". Spell "god class".
NARRATION: Coupling is how strongly modules depend on each other. Cohesion is how well the contents of one module belong together. We want low coupling and high cohesion, and in a review they show up as smells you can spot by reading diagrams, long before any code exists. A god class is one class with many unrelated operations, such as a ClassSession that also formats email and calculates payroll. Split it by reason to change. A change that ripples is a rule that needs edits in many places, such as a cancellation window that touches Booking, ClassSession, Member and the front-desk screen. Put the rule in one place and let others ask for it. A message chain is a sequence diagram where one class reaches through several others to get a fact. Ask the nearest class one question instead. A thin class has one attribute and no behavior, like a Waitlist class holding a single counter. Fold it into its owner, or find its real responsibilities.
TRANSITION: Dissolve.

### Scene 46  ·  45:34 to 46:33  ·  59 sec  ·  ~142 words
VISUAL: [flow-animation] A meeting table with four role icons: author, reviewer, facilitator, scribe. A findings log builds beside it with columns: id, models compared, finding, severity, repair, owner. Three severity tags appear: blocking, major, minor.
MOTION: Role icons light up on "author", "reviewer", "facilitator" and "scribe"; the log rows appear on "log"; the tags appear on "blocking", "major" and "minor".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "blocking, major and minor".
NARRATION: How do you actually run a review? As a short meeting with roles. The author presents the models and answers questions, but does not defend them. One or two reviewers read the models against the checklist beforehand and bring their findings. A facilitator keeps time. A scribe writes down every finding. The meeting finds problems, and does not fix them on the spot, because design by committee in a meeting room is slow and tends to produce a worse answer than a day of thought. Give each finding a severity. Blocking means design cannot start until it is resolved. Major means it will cause rework if left. Minor means it is cosmetic. Each one gets an owner and a due date, and the output is the log. A review that ends with a pleasant conversation and no log has not happened yet.
TRANSITION: Push.

### Scene 47  ·  46:33 to 46:54  ·  22 sec  ·  ~52 words
VISUAL: [slide] Three-line recap card: "One name per concept. Every class in a layer and a package. Spot cycles and smells by reading diagrams."
MOTION: Lines build on "one name", "layer" and "smells".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Quick recap. Use one name for each concept in every model. Put every class in a layer and a package, and keep package dependencies running one way. Look for god classes, ripples, message chains, layer leaks and thin classes, and record each finding with a severity, an owner and a due date.
TRANSITION: Dissolve.

## SEGMENT 12 [example]: Pulse Fitness worked example: a recommendation and a review log
### Scene 48  ·  46:54 to 47:49  ·  55 sec  ·  ~132 words
VISUAL: [slide] Title "Month four: two deliverables for the steering group". Two cards: "1. Strategy recommendation" and "2. Review log for the analysis models". A small label reads "all estimates illustrative".
MOTION: The two cards build on "recommendation" and "review log"; the label appears on "illustrative".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "Pulse Fitness". Say "illustrative". Expand PBMS as Pulse Booking and Membership System.
NARRATION: Let's put the whole lecture to work on one example. It is month four. The steering group meets, and the analyst brings two deliverables. First, a strategy recommendation for the Pulse Booking and Membership System. Second, a review log from checking the analysis models against each other. Every cost, month and score in the first deliverable is an illustrative assumption made for this lecture. The deadline of eight months, the three hundred ten thousand dollar ceiling, the month four decision and the phased conversion in months seven and eight come from the case packet. The second deliverable uses the course's own Pulse models, so the findings are real disagreements you can look up. Watch how the two connect, because the review will end up changing what we ask the vendors to prove.
TRANSITION: Dissolve.

### Scene 49  ·  47:49 to 48:46  ·  57 sec  ·  ~138 words
VISUAL: [side-by-side] Left: the four options with their screen results as green and red cells, repeating the screens figure in compact form. Right: a short matrix extract, hybrid three point three three and the screened-out package three point four six.
MOTION: The cells fill on "screens"; the two scores appear on "three point three three" and "three point four six".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say the scores in words. Say "scope".
NARRATION: Part one. The analyst applies the screens first. Custom fails the deadline, ready about month nine and a half, and the ceiling, with a one-time total of three hundred eighty-five thousand dollars. Outsourced fails both, at about month eight and a half and three hundred sixty thousand. The package fails scope, because it has no equipment tracking. The hybrid passes all three, at about month six and four tenths and two hundred ninety thousand dollars. Then the matrix. With balanced weights the hybrid scores three point three three. The package, already screened out, scores three point four six and would have led on the matrix alone, and the memo says so openly, because a sponsor who later sees the package's higher score deserves to know why it was set aside. Open reasoning is what makes a recommendation credible.
TRANSITION: Push.

### Scene 50  ·  48:46 to 49:47  ·  61 sec  ·  ~147 words
VISUAL: [slide] A memo card with four lines: "Recommendation: buy a packaged booking and membership platform; build equipment tracking and reporting", "Tolerances: about twenty-five percent schedule slip, about sixteen percent core overrun", "Conditions: Elite waitlist demo, directory and export interfaces, data export and fifth-studio price in the contract", "If conditions fail: ask the sponsor about a booking-only first release".
MOTION: The four lines build on "recommendation", "tolerances", "conditions" and "if conditions fail".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "twenty-five percent" and "sixteen percent". Spell "Elite".
NARRATION: The memo's recommendation is to buy a packaged booking and membership platform and build equipment tracking and cross-studio reporting. But it does not stop there. It states the tolerances, which are about a quarter of schedule slip and about sixteen percent of overrun on the core line. It states the conditions. A scripted demonstration must show the Elite priority waitlist working as modelled. The platform must offer a studio and staff directory and a booking export. And the contract must include data export and a price for a fifth studio, because Northside is coming. And it says what happens if the conditions fail. The analyst returns to the sponsor and asks whether a booking-only first release, with equipment tracking later, is acceptable. A recommendation with conditions and a fallback is something a sponsor can act on. A bare answer is something she can only trust or distrust.
TRANSITION: Dissolve.

### Scene 51  ·  49:47 to 50:56  ·  69 sec  ·  ~166 words
VISUAL: [whiteboard] The running Pulse Fitness whiteboard now shows two things: on the left, the Check In at Front Desk use case with main flow steps and alternate flow 2b; on the right, the Booking state machine's Confirmed to CheckedIn transition with its guard. A double arrow joins them.
MOTION: Step two of the use case highlights on "has not yet started"; the guard highlights on "before class end"; a red spark appears on the double arrow on "they disagree".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "R one" and "R two". Spell "CheckedIn".
NARRATION: Part two, the review. I compare two things the course already contains. The use case Check In at Front Desk from assignment three, and the Booking state machine from lab three. They were written at different times, and read side by side they disagree in two realistic ways. Finding R one. Step two of the use case verifies that the class has not yet started. The state machine's Confirmed to CheckedIn transition is guarded by class day and before class end. So the check-in window differs. Is a member who arrives five minutes after the start of class checked in or not? Severity major. The repair is to ask the studio managers for the rule and state it identically in both models. Finding R two. Alternate flow two b blocks check-in when the membership is frozen or cancelled. The transition has no membership guard at all. Severity major again. Add a guard, or decide that a freeze cancels future bookings, and record the rule in both.
TRANSITION: Push.

### Scene 52  ·  50:56 to 51:59  ·  63 sec  ·  ~153 words
VISUAL: [side-by-side] Left: the Waitlisted to Confirmed transition labelled "spotOpened, next in line" with a question mark. Right: the Booking class attributes bookingId, status, createdAt and the Membership class attribute tier, with an empty slot labelled "waitlist order".
MOTION: The question mark pulses on "next in line"; the empty slot highlights on "no model says how"; a note "FR-03" attaches on "trace".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "R three" and "R four". Say "Elite priority".
NARRATION: Finding R three, and this one is blocking. A Waitlisted booking is promoted when it is next in line. But no model says how the order is set. The case packet gives the Elite tier a priority waitlist, and the class model has a creation time on the booking and a tier on the membership, but nothing that says Elite members go first, or what happens between two Elite members. Design cannot start on the promotion logic until the rule is defined, so the repair is to define the ordering rule, add whatever data it needs, and trace it to requirement F R zero three. Finding R four, minor. Requirement F R ten asks for a cross-studio utilization report, but no class in the model owns it. The repair is to record reporting as a design-layer service that reads the problem-domain classes, so that it has a home without distorting the domain model.
TRANSITION: Dissolve.

### Scene 53  ·  51:59 to 53:01  ·  62 sec  ·  ~149 words
VISUAL: [chart] The completed review log table with six rows, R one to R six, a severity column coloured amber, red or grey. An arrow loops from rows R three and R four back to a box labelled "vendor demonstration script".
MOTION: Rows R five and R six appear on "R five" and "R six"; the severity column colours on "blocking"; the loop arrow draws on "vendor demonstration".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "R five" and "R six". Say "enumeration".
NARRATION: Finding R five, minor. The class model types status as a free string on several classes, while the state machine names exactly seven states. Type the Booking status as an enumeration of the seven names. Finding R six, major. Booking and Membership depend on each other, because booking verifies a membership and a freeze checks upcoming bookings. Break the cycle with a one-way dependency and a membership-frozen event. Now step back and sort the log. One blocking finding, three major and two minor. And notice the loop. R three and R four are exactly the logic Pulse cares most about, the waitlist order and the reporting. That logic must be confirmed against the vendor's platform in the demonstration. So the review does not just clean up the models. It writes the script for the scripted demonstration, and it connects the second half of this lecture back to the first.
TRANSITION: Cut.

### Scene 54  ·  53:01 to 53:56  ·  55 sec  ·  ~134 words
VISUAL: [slide] A closing card for the example: "Screens, then scores. Recommendation with tolerances, conditions and a fallback. Review pairs of models, log with severity, owner and repair."
MOTION: Lines build on "screens", "recommendation" and "review".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
NARRATION: That is the full routine. Screen the options against the hard constraints, score the survivors, and report how fragile the answer is. Write the recommendation with tolerances, conditions and a fallback. Then review the models in pairs, log every disagreement with a severity, an owner and a repair, and let the open findings shape what you ask vendors to prove. Notice that nothing in this routine needed a new diagram or a clever formula. It needed careful reading, and honesty about what the numbers can and cannot tell you. It is also a routine you can reuse. Next time a steering group argues about build versus buy, or someone hands you a stack of diagrams drawn by different people, you already know which questions to ask, in which order, and what to write down.
TRANSITION: Dissolve.

## SEGMENT 13 [mistakes]: Common mistakes
### Scene 55  ·  53:56 to 54:53  ·  57 sec  ·  ~137 words
VISUAL: [side-by-side] Left: a price tag with a red cross and a total-cost iceberg with a tick. Right: a weighted matrix with a "deadline" row given a weight, crossed out and replaced by a screen gate.
MOTION: The tag is crossed out on "price alone"; the deadline row moves out of the matrix and becomes a gate on "screen first".
AVATAR: Picture-in-picture bottom-right, direct.
CAPTION NOTES: Say "like for like". Say "hard constraint".
NARRATION: Let's close with the mistakes that cost the most. First, choosing by price alone, or comparing a one-time license with a five-year build as though the lines were like for like. Count hidden costs on both sides and say what each option leaves unmet. Second, putting a hard constraint into a weighted matrix as one more criterion. A strong score somewhere else can then hide a failure that cannot be offset. A hard constraint is a gate. Test it first, then score what is left. Third, showing matrix results with false precision. Two decimals on scores that came from opinions look scientific. They are not. Show the sensitivity, show the margin between first and second place, and say what the matrix leaves out, such as vendor viability and the feelings of instructors who love the current app.
TRANSITION: Push.

### Scene 56  ·  54:53 to 55:53  ·  60 sec  ·  ~145 words
VISUAL: [side-by-side] Left: a single-color PBMS box labelled "one strategy for everything" with a red cross, beside the hybrid diagram thumbnail with a tick and a note "the seam needs design and upkeep". Right: three separate model boxes each with a tick, joined by red crossed arrows.
MOTION: The single box splits on "hybrid"; the seam frame draws on "owns"; the crossed arrows flash on "contradict each other".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "seam".
NARRATION: Fourth, treating the choice as one strategy for the whole system, or treating a hybrid as free. Parts of PBMS differ in kind, so the best answer may mix. But a hybrid creates a seam that Pulse owns, and the seam needs its own interfaces, its own tests and its own maintenance. Count it in the cost and the risk. Fifth, reviewing each model alone. A use-case model, a class model and a state machine can each pass their own checks and still contradict one another, as the check-in window did. Review the pairs. Trace every requirement forward and every element backward. And give every class a layer and a package, because a class that nobody has placed is a class nobody has thought about. Those five habits are what separate a recommendation a sponsor can use from a pile of diagrams and a score.
TRANSITION: Dissolve.

### Scene 57  ·  55:53 to 56:50  ·  57 sec  ·  ~138 words
VISUAL: [flow-animation] A review meeting where a participant starts redrawing a diagram at the whiteboard while the clock runs out; the scribe's log stays empty. Then a corrected version: findings go into the log with severity tags and owners, and the redrawing happens after the meeting.
MOTION: The marker draws on "redrawing"; the empty log flashes on "no log"; the tags appear on "severity" and "owner".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "severity" and "owner".
NARRATION: A few mistakes belong to the review itself. The first is fixing in the meeting. A group that starts redrawing a diagram at the whiteboard uses its hour on one finding and never reaches the rest. Log the finding, assign an owner and move on. The second is treating every finding as equal. A cosmetic naming slip and a missing waitlist rule are not the same size, and a log without severities hides the one that stops the project. The third is no log at all, which means the review exists only in people's memories. And the fourth is treating the strategy memo as final. It rests on estimates, so when a vendor's price arrives or a demo goes badly, rerun the screens with the new numbers. A recommendation is a living document until the contract is signed.
TRANSITION: Dissolve.

## SEGMENT 14 [summary]: Summary and what comes next
### Scene 58  ·  56:50 to 57:54  ·  64 sec  ·  ~155 words
VISUAL: [slide] A summary card with six lines: options and trade-offs, total cost with hidden costs, hybrid with an RFP and scripted demos, screens before scores, model review pairs, layers packages and smells.
MOTION: Lines build one at a time on "trade-offs", "hybrid", "screens" and "smells".
AVATAR: Full-screen presenter, steady and encouraging.
CAPTION NOTES: Expand RFP as request for proposal.
NARRATION: Let's pull it together. The design strategy for Pulse Fitness is decided by facts before opinions. Custom, packaged, outsourced and hybrid options differ on control and fit, time to value, total cost of ownership, lock-in, integration, risk and skills, and each has hidden costs of its own. The deadline, the ceiling and the required scope are hard constraints, so they are tested as screens before any weighted scoring. Under the illustrative figures only the hybrid survives. Buy the booking and membership platform, build equipment tracking and reporting, and own the seam. An RFP, a fit-gap analysis and a scripted demonstration turn vendor claims into evidence, and a sensitivity check tells the sponsor how fragile the answer is. The design-model review then checks the models in pairs, traces every requirement both ways, enforces one name per concept, places every class in a layer and a package, and catches cycles and smells while they are still drawings.
TRANSITION: Dissolve.

### Scene 59  ·  57:54 to 58:55  ·  61 sec  ·  ~147 words
VISUAL: [slide] Preview card for Lecture 9A "Midterm review: Weeks 1 to 8", showing a timeline of the course so far, from systems and the life cycle through requirements and the three analysis models to design strategy. A badge shows "Midterm, week nine" and another shows "Lab 4 assigned this week".
MOTION: The timeline builds left to right on "systems", "requirements" and "design strategy"; the midterm badge appears on "week nine".
AVATAR: Picture-in-picture bottom-right, encouraging.
CAPTION NOTES: Say "lecture nine A". Say "Lab four". Say the midterm week as a spoken number.
NARRATION: Next time is lecture nine A, the midterm review. The midterm covers weeks one to eight and takes place in week [[plan:midterm_week_word]]. The review walks back through the whole course so far, from systems and the development life cycle, through feasibility, requirements and the three analysis models, to the design material from this week. As you prepare, three things from today are worth keeping. Know how to screen options against a hard constraint before scoring them. Know the hidden costs on each side of build and buy. And know the review questions you ask between pairs of models, because the midterm is full of situations where one model quietly disagrees with another. Lab four, the coupling and cohesion analyzer, is assigned this week, and its due date is on the week overview. Before you submit your class diagram, run today's checklist on it. See you next time.
TRANSITION: Dissolve.

## ON-SCREEN TEXT INVENTORY
- Title card: "Design strategy in depth and design-model review workshop", Week 8 Lecture B
- The three pure options and the hybrid, with one-line definitions of configuration, customization and workaround
- Constraints table: deadline, one-time ceiling, month-four decision, no disruption, Northside, three disconnected tools, no developers on staff, each tagged "case packet"
- Six trade-offs: control and fit, time to value, integration, risk, skills, lock-in
- Illustrative cost table with core line, one-time total, running cost per year, core plus five years, and the banner "illustrative assumptions"
- Hidden costs lists for building, buying and outsourcing
- The eight parts of a request for proposal and the fit-gap categories: supported, configurable, workaround, not supported
- Weighted matrix with seven criteria, weights, scores and totals; the hybrid arithmetic
- Screens grid: deadline, budget, scope, result; and the line "Screens first, scores second"
- Review pair questions between requirements, use cases, activity, sequence, class and state models
- Smell table: god class, change that ripples, message chain, package cycle, layer leak, thin class
- Review log columns: id, models compared, finding, severity, repair; severities blocking, major and minor
- Pause cards for the hybrid overrun question and the speed-first matrix question

## ASSETS NEEDED
- Export the four diagrams from the site: w08b-hybrid-components.svg, w08b-screens-before-scores.svg, w08b-model-fidelity.svg and w08b-package-cycle.svg
- Screen-record the strategy-decision widget: choose the wish-list preset, switch the three screens on, drag the slip slider, then try the speed-first preset and read the explanation line
- Build the running Pulse Fitness whiteboard: the ceiling line and cost bar, the Check In at Front Desk use case beside the Booking state machine guard, and the growing review log
- Chart builds for the month-by-month bar chart, the five-year cost bars, the traceability matrix and the sensitivity bars
- Animated flow for the three disconnected tools merging into one data model, and for the review roles and findings log
- B-roll or illustrations: a steering group around a table, a vendor demo on a laptop, a paper equipment binder at a studio, a front-desk tablet
- Pulse use case card for Check In at Front Desk and the Booking state machine card, for the review scenes

## CHAPTER LIST
- 00:00 Cold open: Four months left and three confident answers
- 01:14 What you will be able to do
- 02:10 The decision in context
- 06:57 Six trade-offs that separate the options
- 12:36 Total cost of ownership, with hidden costs on both sides
- 17:01 Pause and try: how much overrun can the hybrid absorb?
- 20:18 The hybrid option, RFPs and vendor evaluation
- 25:46 The weighted decision matrix, and what it cannot capture
- 32:21 Pause and try: the speed-first steering group
- 35:34 Design-model review: fidelity and traceability
- 41:18 Naming, layers, packages, coupling and cohesion
- 46:54 Pulse Fitness worked example: a recommendation and a review log
- 53:56 Common mistakes
- 56:50 Summary and what comes next

