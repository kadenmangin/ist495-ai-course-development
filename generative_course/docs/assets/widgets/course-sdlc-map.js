/*
 * course-sdlc-map.js: the whole-course systems development life cycle (SDLC) map for Pulse Fitness (IST 420, Lecture 15B).
 *
 * What it teaches: the course artifacts (fourteen of them, grouped into four SDLC phases) are linked, so a late change travels back to the earliest
 * affected artifact, and a short ripple is the sign of a design that absorbed the change. It also shows where the seven social informatics ideas bite.
 *
 * How a student uses it: Plain map mode: click an artifact to see the question it answers, what it produces, a Pulse example and what it is built from
 * and feeds. Apply a change mode: choose a change, click the artifacts you predict must change, then reveal a model answer and compare.
 * Seven ideas mode: choose an idea to see where it bites hardest and the analyst move for each place.
 *
 * Registration: ISTW.register("course-sdlc-map", function (root, ctx) {...}) runs when the page loads this file. Week labels come from
 * window.ISTW_PLAN, which the page builder injects from the course plan.
 */
/* Lecture 15B widget: the whole-course SDLC map for Pulse Fitness.
   One map of fourteen artifacts, grouped by SDLC phase, each tagged with the weeks that taught it.
   Three ways to use it:
     1. Plain map: click an artifact to see the question it answers, what it produces, a Pulse example
        and what it is built from and feeds.
     2. Apply a change: pick a Pulse change, predict which artifacts must change, reveal a model
        answer and compare. It teaches that artifacts are linked, that a late change travels back to
        the earliest affected artifact, and that a short ripple is the sign of a design that absorbed it.
     3. Seven ideas: pick one social informatics idea and see the artifacts where it bites hardest,
        with the analyst move for each.
   Week labels come from window.ISTW_PLAN. The effects in the change scenarios are an analyst's
   reasoning for discussion (gap-filled lecture, instructor review); all numbers come from the case packet. */
ISTW.register("course-sdlc-map", function (root, ctx) {
  // Shortcut to the host helper that builds HTML elements.
  var el = ctx.el;

  // Widget styles (prefix cmw-): the phase bands, artifact chips (with states for late weeks, predicted, must change, needs review,
  // unaffected, idea highlight and selected), the detail panel and badges.
  ctx.css("course-sdlc-map",
    ".cmw-band{margin:.55rem 0}" +
    ".cmw-bandh{font-size:.74rem;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:var(--muted);margin:0 0 .25rem}" +
    ".cmw-row{display:flex;flex-wrap:wrap;gap:.4rem}" +
    ".cmw-chip{flex:1 1 8.5rem;min-width:8rem;max-width:100%;text-align:left;font:inherit;font-size:.8rem;line-height:1.3;padding:.4rem .55rem;border-radius:8px;border:1.5px solid var(--line-strong);background:var(--surface-2);color:var(--ink);cursor:pointer}" +
    ".cmw-chip:hover{border-color:var(--accent)}" +
    ".cmw-n{display:block;font-weight:600}" +
    ".cmw-w{display:block;font-size:.72rem;color:var(--muted)}" +
    ".cmw-chip.cmw-late{border-left-width:6px;border-left-color:var(--accent)}" +
    ".cmw-chip.cmw-pred{border-style:dashed;border-color:var(--accent);background:color-mix(in srgb,var(--accent) 12%,var(--surface))}" +
    ".cmw-chip.cmw-l2{background:var(--incorrect-bg);border-color:var(--incorrect);border-style:solid}" +
    ".cmw-chip.cmw-l1{background:var(--partial-bg);border-color:var(--partial);border-style:solid}" +
    ".cmw-chip.cmw-l0{opacity:.72}" +
    ".cmw-chip.cmw-lens{background:color-mix(in srgb,var(--accent) 18%,var(--surface));border-color:var(--accent);border-style:solid}" +
    ".cmw-chip.cmw-sel{outline:2.5px solid var(--accent);outline-offset:1px}" +
    ".cmw-panel{border:1px solid var(--line);border-radius:8px;background:var(--surface);padding:.65rem .8rem;margin:.7rem 0 0}" +
    ".cmw-panel h4{margin:0 0 .3rem;font-size:.98rem}" +
    ".cmw-panel p{margin:.28rem 0;font-size:.86rem;line-height:1.5}" +
    ".cmw-k{font-weight:600;color:var(--accent)}" +
    ".cmw-badge{display:inline-block;font-size:.72rem;font-weight:700;padding:.05rem .45rem;border-radius:99px;margin-right:.35rem;border:1px solid var(--line-strong)}" +
    ".cmw-badge.cmw-l2{background:var(--incorrect-bg);border-color:var(--incorrect);color:var(--incorrect)}" +
    ".cmw-badge.cmw-l1{background:var(--partial-bg);border-color:var(--partial);color:var(--partial)}" +
    ".cmw-scn{font-size:.86rem;color:var(--ink-soft);margin:.4rem 0 .2rem}" +
    ".cmw-legend{font-size:.76rem;color:var(--muted);margin:.35rem 0 0}");

  /* ---------------------------------------------------------------- data */
  // The four SDLC phases, in order. Each artifact (node) refers to a phase by its index here.
  var BANDS = ["Planning and context", "Analysis", "Design", "Implementation and operation"];

  // The fourteen artifacts of the map. For each: id; band = index of its phase in BANDS; short and name = labels;
  // lec = lecture ids that taught it (such as "3a" for Week 3 Lecture A); q = the question it answers; art = what it produces;
  // pulse = a Pulse Fitness example; up = ids of the artifacts it is built from.
  var NODES = [
    { id: "ctx", band: 0, short: "Context and stakeholders", name: "Context and stakeholders", lec: ["1b", "2a", "2b"],
      q: "Who and what surrounds the system, and who gains or loses?",
      art: "System boundary, stakeholder list, winners and losers view.",
      pulse: "Four studios, about 9,000 members, instructors loyal to ClassSpot, a front desk with high turnover.", up: [] },
    { id: "plan", band: 0, short: "Business case and feasibility", name: "Business case and feasibility", lec: ["3a", "3b"],
      q: "Is this worth doing, and can we do it?",
      art: "Business case, three feasibility lenses, project charter.",
      pulse: "A hard month 8 deadline, a $310,000 one-time ceiling and a payback that depends on members retained.", up: ["ctx"] },
    { id: "req", band: 1, short: "Requirements and traceability", name: "Requirements and traceability", lec: ["4a", "4b", "5a"],
      q: "What must the system do, and how well?",
      art: "Requirement list with quality targets and a traceability matrix.",
      pulse: "FR-03: auto-promote the next waitlisted member. FR-04: a real-time booking list at the desk.", up: ["plan"] },
    { id: "uc", band: 1, short: "Use-case model", name: "Use-case model", lec: ["5b"],
      q: "What can each actor do with the system?",
      art: "Use-case diagram and fully dressed descriptions.",
      pulse: "Book a Class, Join Waitlist (extends Book a Class), Check In at Front Desk.", up: ["req"] },
    { id: "cls", band: 1, short: "Class model", name: "Class model", lec: ["6a", "6b"],
      q: "What must the system know, and how are the things related?",
      art: "Class diagram with attributes, operations, associations and multiplicity.",
      pulse: "Member, Membership, Booking, ClassSession, Studio, Equipment and the rest of the eleven classes.", up: ["req", "uc"] },
    { id: "beh", band: 1, short: "Behavioral models", name: "Behavioral models", lec: ["7a", "7b"],
      q: "What happens in what order, and how does an object's life run?",
      art: "Activity, sequence and state machine diagrams.",
      pulse: "Booking from Requested to Completed, with Waitlisted to Confirmed on spotOpened when the member is next in line.", up: ["uc", "cls"] },
    { id: "strat", band: 2, short: "Design strategy and layers", name: "Design strategy and layers", lec: ["8a", "8b"],
      q: "Build, buy or outsource, and how is the design layered?",
      art: "Verified models, package diagram, strategy recommendation.",
      pulse: "Hybrid: buy a booking and membership platform, build equipment tracking and reporting.", up: ["plan", "cls", "beh"] },
    { id: "spec", band: 2, short: "Class and method design", name: "Class and method design", lec: ["10a", "10b"],
      q: "How exactly does each class behave, and which proven patterns help?",
      art: "Method specifications, contracts, pattern choices.",
      pulse: "promoteNext with preconditions and postconditions; an adapter at the payment gateway boundary.", up: ["cls", "beh", "strat"] },
    { id: "data", band: 2, short: "Data and access layers", name: "Data and access layers", lec: ["11a", "11b"],
      q: "How is the data stored and reached?",
      art: "Storage choice, schema, data access layer.",
      pulse: "Relational tables for members and bookings; waitlist order kept as tier and time of joining.", up: ["cls", "spec"] },
    { id: "ui", band: 2, short: "Screens and wireframes", name: "Screens and wireframes", lec: ["12a", "12b"],
      q: "How will people actually use it?",
      art: "Navigation structure, wireframes, input validation rules.",
      pulse: "A class-full screen with join waitlist and position; a fast front-desk console.", up: ["req", "uc"] },
    { id: "arch", band: 2, short: "Physical architecture", name: "Physical architecture", lec: ["13a", "13b"],
      q: "Where does it run, and how well must it hold up?",
      art: "Measurable nonfunctional targets, deployment diagram, decision log.",
      pulse: "Cloud application and database, tablets with an offline roster, gateway and notifications outside the boundary.", up: ["req", "strat"] },
    { id: "test", band: 3, short: "Construction and testing", name: "Construction and testing", lec: ["14a", "14b"],
      q: "Does it do what we specified?",
      art: "Code, documentation, test plan, defect log.",
      pulse: "Cancel a booking in a full class and check that the first member in line is confirmed.", up: ["spec", "data", "ui", "arch"] },
    { id: "conv", band: 3, short: "Conversion and change plan", name: "Conversion and change plan", lec: ["15a"],
      q: "How do the people and the data move over?",
      art: "Conversion strategy, training plan, change management plan.",
      pulse: "Phased by studio so no active booking is lost; different training for desk staff, instructors and managers.", up: ["ctx", "test"] },
    { id: "ops", band: 3, short: "Operation and review", name: "Operation and review", lec: ["15a", "15b"],
      q: "Is it working, and what has it changed?",
      art: "Support process, maintenance backlog, post-implementation review.",
      pulse: "Watch complaints against a target of under 40 a month and no-shows against 6 to 8 percent; review all seven ideas at 90 days.", up: ["plan", "conv"] }
  ];
  // Look-up table from artifact id to node. Each node also gets its position i and a down list (the artifacts it feeds), built by reversing the up links.
  var BYID = {};
  NODES.forEach(function (n, i) { n.i = i; BYID[n.id] = n; });
  NODES.forEach(function (n) { n.down = []; });
  NODES.forEach(function (n) { n.up.forEach(function (u) { BYID[u].down.push(n.id); }); });

  // The seven social informatics ideas. n = number, name and def = what it says, ask = the question to put to a project,
  // hits = list of [artifact id, analyst move] pairs where the idea bites hardest.
  var IDEAS = [
    { n: 1, name: "Context shapes meaning", def: "The setting of use changes what a system means and does.",
      ask: "Where will this be used, by whom and under what pressures?",
      hits: [["req", "Interview the groups that may lose as carefully as the ones that gain."],
             ["ui", "Test screens with part-time front-desk staff, not only with managers."],
             ["conv", "Fit training to each studio's shift pattern and staff turnover."],
             ["ops", "Visit a busy desk after launch and watch what people really do."]] },
    { n: 2, name: "Not value-neutral", def: "Design choices favor some people over others, so use creates winners and losers.",
      ask: "Who benefits, who pays and who decided?",
      hits: [["ctx", "List groups with their gains, costs and power, and revisit the list when the design changes."],
             ["req", "Write rules such as waitlist order as explicit requirements with an owner."],
             ["strat", "Check whether a package's defaults carry someone else's values."],
             ["spec", "Keep an ordering rule in one visible, replaceable place."]] },
    { n: 3, name: "Paradoxical effects", def: "Use produces mixed outcomes, some of them the opposite of the purpose.",
      ask: "What will a reasonable person do in response, and does it still serve the goal?",
      hits: [["plan", "Name the assumption the business case depends on and how you will check it."],
             ["beh", "Look for incentives that a rule or a measure creates."],
             ["test", "Test rules against clever but reasonable misuse."],
             ["ops", "Review outcomes against the business case after go-live."]] },
    { n: 4, name: "Ethical aspects", def: "Building and using systems raises questions of rights, privacy and access.",
      ask: "Do we need it, who sees it, what is it for and how long do we keep it?",
      hits: [["req", "Record the purpose for each item of personal data, or drop the item."],
             ["data", "Collect and keep the minimum; a column never created cannot leak."],
             ["ui", "Show people what is collected about them, in plain words."],
             ["arch", "Control and log who can read sensitive records."],
             ["conv", "Be honest about monitoring in training and policy."]] },
    { n: 5, name: "Configurable, with options", def: "Systems are assembled from components, so each organization ends up with a unique configuration.",
      ask: "What did we choose, what did we configure, and who owns each setting?",
      hits: [["strat", "Record what is bought, built and configured, and the alternatives you gave up."],
             ["spec", "Put an interface, such as an adapter, at each component boundary."],
             ["arch", "Draw the real configuration, including what other parties run."],
             ["conv", "Give every setting an owner and a change process."],
             ["ops", "Keep a configuration inventory that matches reality."]] },
    { n: 6, name: "Follows trajectories", def: "Each component evolves through versions, so history and future constrain today's choices.",
      ask: "Where is each component heading, and what does that do to our plans?",
      hits: [["plan", "Budget operating costs across versions, not only the one-time project cost."],
             ["strat", "Ask vendors for roadmaps, support dates and data export rights."],
             ["spec", "Wrap outside components so a new version touches one place."],
             ["data", "Prefer formats and keys that can be exported and migrated."],
             ["ops", "Track end-of-support dates and keep a maintenance budget."]] },
    { n: 7, name: "Co-evolution", def: "Design, development and use shape each other, so the system in use differs from the one delivered.",
      ask: "How will we hear what use teaches us, and who decides what changes?",
      hits: [["req", "Treat early feedback as discovery, and keep traceability so changes can be judged."],
             ["beh", "Keep the models current after launch, not only at sign-off."],
             ["test", "Keep tests as the memory of agreed behavior."],
             ["conv", "Plan a channel for requests and a rule for deciding them."],
             ["ops", "Hold a 90-day review and keep a change queue with an owner."]] }
  ];

  // SCEN = the six change scenarios. For each: id, label, ideas = which of the seven ideas it shows, story = what happens, move = the analyst's advice,
  // fx = effect on every artifact as [level, reason] (level 2 must change, 1 review, 0 unaffected).
  /* Change scenarios. effects: node id -> [level, reason]; level 2 must change, 1 review, 0 unaffected. */
  var SCEN = [
    { id: "prio", label: "Sponsor extends the priority waitlist from Elite to Premium", ideas: [2, 7],
      story: "Renee Okafor asks that Premium members, as well as Elite members, jump ahead of Basic members when a seat opens.",
      move: "Revisit the winners and losers view before building anything, change FR-03 first, then let the change flow forward and pay attention to the trace links.",
      fx: {
        ctx: [1, "Basic members, and instructors whose regulars are Basic, lose ground. Refresh the winners and losers view."],
        plan: [1, "The retention benefit assumed in the business case may move for Basic members."],
        req: [2, "FR-03 and its wording change, and every trace link from it must be rechecked."],
        uc: [1, "Check that the Join Waitlist description states the ordering rule."],
        cls: [1, "Tier is already an attribute of Membership, so the structure holds. Confirm that ordering can use it."],
        beh: [2, "The guard next in line needs a new definition in the Booking machine and the sequence diagrams."],
        strat: [1, "Repeat the vendor demonstration: the platform must support two priority tiers."],
        spec: [2, "The ordering rule inside promoteNext and its postcondition change."],
        data: [1, "Waitlist queries sort by tier rank and then time of joining. Check the indexes."],
        ui: [1, "The position shown to a member means something different now. Check the wording."],
        arch: [0, "No node, artifact or path changes."],
        test: [2, "Ordering test cases change. Add cases with mixed tiers."],
        conv: [1, "Members and desk staff must hear the new rule before it applies."],
        ops: [1, "Track Basic member complaints and cancellations after the change."] } },
    { id: "north", label: "Northside opens as a fifth studio", ideas: [5],
      story: "About ten months in, Pulse opens Northside. The growth requirement said a fifth studio must arrive without a redesign.",
      move: "A short ripple is the result of earlier design choices. Put your effort into the few cells that do light up: rollout and support.",
      fx: {
        ctx: [1, "New staff and a new local member base to understand."],
        plan: [1, "Recurring licence and hosting costs grow. They sit in the operating line, not the one-time budget."],
        req: [0, "No new function. The growth requirement already existed."],
        uc: [0, "Actors and use cases are unchanged."],
        cls: [0, "Studio is a class, and Northside is one more object, not a new class."],
        beh: [0, "Booking and membership life cycles are unchanged."],
        strat: [1, "Check the platform's price and limits for a fifth studio, a condition set at contract time."],
        spec: [0, "No method depends on there being four studios."],
        data: [1, "Add studio, room and equipment rows. No schema change if the design held."],
        ui: [1, "Studio pickers and reports must list five studios cleanly."],
        arch: [1, "Northside's router, Wi-Fi and tablets, plus a capacity check on the shared deployment."],
        test: [1, "Regression and load tests with five studios."],
        conv: [2, "A new rollout wave: training for new hires and a go-live plan for Northside."],
        ops: [2, "Support cover and cross-studio reports now span five studios."] } },
    { id: "gate", label: "The payment gateway retires its current interface version", ideas: [6],
      story: "The gateway announces that the interface version PBMS calls will stop working on a fixed date.",
      move: "Isolate the change behind the adapter and schedule the work before the retirement date, because the date belongs to someone else.",
      fx: {
        ctx: [0, "No new stakeholders and no change in who gains or loses."],
        plan: [1, "Add the migration to the operating budget and the risk list."],
        req: [0, "Pulse still needs to take payments, so the requirement stands."],
        uc: [0, "The Payment Gateway stays a supporting actor."],
        cls: [0, "Domain classes do not know which interface version the gateway uses."],
        beh: [1, "Message names in the renew membership sequence may change."],
        strat: [1, "Check what the contract promised about roadmaps and support dates."],
        spec: [2, "The payment adapter changes. Its callers should not."],
        data: [0, "Card numbers stay with the gateway, so stored data does not change."],
        ui: [0, "Screens are unaffected when the adapter hides the change."],
        arch: [1, "The labeled path to the gateway names a protocol version. Update the diagram."],
        test: [2, "Integration tests against the new interface, plus regression on renewals."],
        conv: [1, "Schedule the release so no studio's billing is disrupted."],
        ops: [2, "This is maintenance work with a deadline set by an outside party."] } },
    { id: "pin", label: "Instructors ask to pin seats for their regulars after launch", ideas: [1, 7],
      story: "Two months after go-live, instructors say they need to hold seats for regulars, the exact worry the case packet recorded.",
      move: "Treat it as a new requirement and run a full lap of the lifecycle, starting with a winners and losers check, instead of a quiet patch.",
      fx: {
        ctx: [2, "Instructors gain, and members who relied on open seats lose. The request reveals a use the design did not anticipate."],
        plan: [1, "Is it in scope? That is a sponsor decision, not a quiet change."],
        req: [2, "A new requirement with an owner and a trace to the instructor concern."],
        uc: [2, "A new use case, for example Hold a Seat, with an actor and flows."],
        cls: [2, "A pinned flag or a reservation idea on Booking or ClassSession."],
        beh: [2, "Seat promotion must skip pinned seats: a new guard in the Booking machine."],
        strat: [1, "Does the platform support holds, or must Pulse build this?"],
        spec: [2, "promoteNext gains a precondition about pinned seats."],
        data: [2, "A new column or table, and a migration for live data."],
        ui: [2, "An instructor screen to pin and release seats."],
        arch: [0, "Same nodes and paths."],
        test: [2, "New cases, plus regression of waitlist promotion."],
        conv: [1, "Instructors need training and a rule about when pinned seats are released."],
        ops: [1, "Watch whether pinned seats go unused, which pushes no-shows up."] } },
    { id: "hedge", label: "Members join several waitlists as a hedge and no-shows stay high", ideas: [3, 7],
      story: "Three months after launch, waitlists are long and the no-show rate has barely moved from the 12 percent baseline.",
      move: "Look at the incentive before blaming members. Adjust the rule or the message, then measure again.",
      fx: {
        ctx: [1, "Member behavior is a reasonable response to the rule, not misbehavior."],
        plan: [1, "The no-show target in the business case is at risk."],
        req: [2, "A new rule, such as a limit on simultaneous waitlists or a confirm window, needs a requirement."],
        uc: [1, "Join Waitlist may gain a precondition or an alternate flow."],
        cls: [0, "No new structure is needed."],
        beh: [2, "A confirm-by-time transition or guard in the Booking machine."],
        strat: [0, "The strategy decision is unaffected."],
        spec: [1, "promoteNext needs timing rules."],
        data: [1, "Store when an offer was made."],
        ui: [1, "Message wording: what a promotion means and how to decline it."],
        arch: [0, "Timers run on the existing server."],
        test: [1, "Time-based behavior needs new tests."],
        conv: [1, "Tell members about the new rule."],
        ops: [2, "Measure no-shows before and after. This is the post-implementation review at work."] } },
    { id: "rank", label: "Corporate asks to rank front-desk associates by check-in speed", ideas: [4, 2],
      story: "Corporate wants a weekly report that names each associate and ranks them by average check-in time.",
      move: "Ask need, access, purpose and retention before building. Offer a narrower alternative, such as studio-level timings with no names.",
      fx: {
        ctx: [2, "Front-desk associates have little power and carry the cost. The stakeholder view must hear them."],
        plan: [0, "Not a scope or cost change."],
        req: [2, "State the purpose and who may see the report, or decline the requirement."],
        uc: [1, "Generate Utilization Report may extend to a staff report."],
        cls: [1, "The check-in record would need to identify the associate."],
        beh: [0, "Life cycles are unchanged."],
        strat: [0, "Strategy is unaffected."],
        spec: [0, "No method specification changes."],
        data: [2, "Retention, access and who is identifiable in stored records."],
        ui: [1, "A report that names people needs access controls on screen."],
        arch: [1, "Role-based access and a log of who viewed the report."],
        test: [1, "Test that only permitted roles see it."],
        conv: [2, "Policy revision and honest communication with staff before launch."],
        ops: [2, "Paradox risk: associates may rush check-ins and make more errors."] } }
  ];

  // Week labels: the schedule (window.ISTW_PLAN, injected by the page builder) says which week each lecture falls in.
  // If it is missing, the week labels are simply left blank.
  /* ---------------------------------------------------------------- week labels from the plan */
  var PLAN = window.ISTW_PLAN || null;
  // lectureWeek maps a lecture id to its week number. lateFrom = the first of the late weeks the final exam emphasizes (null if unknown).
  var lectureWeek = {};
  if (PLAN && PLAN.weeks) {
    PLAN.weeks.forEach(function (w) { (w.lectures || []).forEach(function (l) { lectureWeek[l.id] = w.n; }); });
  }
  var lateFrom = (PLAN && PLAN.final_late_weeks && PLAN.final_late_weeks.length) ? PLAN.final_late_weeks[0] : null;
  /**
   * List of distinct week numbers in which artifact n was taught (in lecture order).
   */
  function weeksOf(n) {
    var seen = [], out = [];
    n.lec.forEach(function (id) { var w = lectureWeek[id]; if (w != null && seen.indexOf(w) < 0) { seen.push(w); out.push(w); } });
    return out;
  }
  /**
   * Text such as "Week 4" or "Weeks 4, 5" for artifact n, or an empty string if the weeks are unknown.
   */
  function weeksLabel(n) {
    var w = weeksOf(n);
    if (!w.length) return "";
    return (w.length > 1 ? "Weeks " : "Week ") + w.join(", ");
  }
  /**
   * True if artifact n was taught in one of the late weeks that the final emphasizes.
   */
  function isLate(n) {
    if (lateFrom == null) return false;
    return weeksOf(n).some(function (w) { return w >= lateFrom; });
  }
  // True when the late-weeks option can be offered (the plan data gave a first late week).
  var canLate = lateFrom != null;

  // st = widget state: mode (map, change or lens), sel = selected artifact id, scn = selected change scenario, idea = selected idea,
  // pred = artifacts the student predicted would change, revealed = model answer shown, late = late weeks marked.
  /* ---------------------------------------------------------------- state */
  var st = { mode: "map", sel: null, scn: 0, idea: 0, pred: {}, revealed: false, late: false };

  // Create the page parts: title, help, mode buttons, scenario and idea drop-downs, Reveal and Clear buttons, the late-weeks checkbox,
  // the map of chips grouped by phase, a legend, the detail panel and the result line.
  /* ---------------------------------------------------------------- build the DOM */
  var title = el("p", { "class": "widget-title", text: "The whole course on one SDLC map" });
  var help = el("p", { "class": "widget-help", text: "Select an artifact to see what it answers. Use Apply a change to predict the ripple before the model answer, or Seven ideas to see where each social informatics idea bites." });
  var out = el("div", { "class": "widget-out", "aria-live": "polite" });
  var panel = el("div", { "class": "cmw-panel" });
  var legend = el("p", { "class": "cmw-legend" });

  // Mode buttons. setMode switches mode and clears any predictions and the revealed answer.
  var modeBtns = {};
  function setMode(m) {
    st.mode = m;
    st.revealed = false;
    st.pred = {};
    refresh();
  }
  var modeRow = el("div", { "class": "widget-controls", role: "group", "aria-label": "Map mode" });
  [["map", "Plain map"], ["change", "Apply a change"], ["lens", "Seven ideas"]].forEach(function (m) {
    var b = ctx.button(m[1], function () { setMode(m[0]); }, { "aria-pressed": "false" });
    modeBtns[m[0]] = b;
    modeRow.appendChild(b);
  });

  var scnSel = el("select", { "aria-label": "Choose a change" });
  SCEN.forEach(function (s, i) { scnSel.appendChild(el("option", { value: String(i), text: s.label })); });
  scnSel.addEventListener("change", function () {
    st.scn = Number(scnSel.value) || 0; st.revealed = false; st.pred = {}; refresh();
  });
  var scnLabel = el("label", null, ["Change ", scnSel]);

  var ideaSel = el("select", { "aria-label": "Choose a social informatics idea" });
  IDEAS.forEach(function (d, i) { ideaSel.appendChild(el("option", { value: String(i), text: d.n + ". " + d.name })); });
  ideaSel.addEventListener("change", function () { st.idea = Number(ideaSel.value) || 0; refresh(); });
  var ideaLabel = el("label", null, ["Idea ", ideaSel]);

  var revealBtn = ctx.button("Reveal the ripple", function () { st.revealed = true; refresh(); });
  var clearBtn = ctx.button("Clear my marks", function () { st.pred = {}; st.revealed = false; refresh(); });

  var lateBox = el("input", { type: "checkbox", id: ctx.uid("cmw-late") });
  lateBox.addEventListener("change", function () { st.late = !!lateBox.checked; refresh(); });
  var lateLabel = el("label", { "for": lateBox.getAttribute("id") }, [lateBox, "Mark the late weeks the final emphasizes"]);

  var ctlRow = el("div", { "class": "widget-controls" }, [scnLabel, ideaLabel, revealBtn, clearBtn]);
  var lateRow = el("div", { "class": "widget-controls" }, canLate ? [lateLabel] : []);
  var scnNote = el("p", { "class": "cmw-scn" });

  var mapEl = el("div", { role: "group", "aria-label": "SDLC map: fourteen artifacts in four phases" });
  // One clickable chip per artifact, grouped into the four phase bands. Each shows its short name and the weeks that taught it.
  var chips = {};
  BANDS.forEach(function (bn, bi) {
    var row = el("div", { "class": "cmw-row" });
    NODES.forEach(function (n) {
      if (n.band !== bi) return;
      var c = el("button", { type: "button", "class": "cmw-chip" }, [
        el("span", { "class": "cmw-n", text: n.short }),
        el("span", { "class": "cmw-w", text: weeksLabel(n) })
      ]);
      c.addEventListener("click", function () { onChip(n.id); });
      chips[n.id] = c;
      row.appendChild(c);
    });
    mapEl.appendChild(el("div", { "class": "cmw-band" }, [el("p", { "class": "cmw-bandh", text: bn }), row]));
  });

  root.appendChild(el("div", null, [title, help, modeRow, ctlRow, lateRow, scnNote, mapEl, legend, panel, out]));

  // Behavior: the click handler, small helpers, and the functions that repaint the map, the detail panel and the result line.
  /* ---------------------------------------------------------------- behavior */
  /**
   * Handle a click on artifact id: select it and, in Apply a change mode before the answer is revealed, toggle the student's prediction mark.
   */
  function onChip(id) {
    st.sel = id;
    if (st.mode === "change" && !st.revealed) {
      if (st.pred[id]) delete st.pred[id]; else st.pred[id] = true;
    }
    refresh();
  }

  /**
   * Join the short names of a list of artifact ids, or return "none" if the list is empty.
   */
  function names(ids) { return ids.map(function (i) { return BYID[i].short; }).join(", ") || "none"; }
  /**
   * Effect level of the current scenario on artifact id: 2 must change, 1 needs review, 0 unaffected.
   */
  function level(id) { var f = SCEN[st.scn].fx[id]; return f ? f[0] : 0; }
  /**
   * Words for an effect level.
   */
  function levelWord(l) { return l === 2 ? "must change" : (l === 1 ? "needs review" : "unaffected"); }
  /**
   * Label such as "2 Not value-neutral" for idea number n.
   */
  function ideaTag(n) { return n + " " + IDEAS[n - 1].name; }
  /**
   * The analyst move for artifact id under the selected idea, or null if the idea does not bite there.
   */
  function lensMove(id) {
    var d = IDEAS[st.idea];
    for (var i = 0; i < d.hits.length; i++) if (d.hits[i][0] === id) return d.hits[i][1];
    return null;
  }
  /**
   * Number of keys in an object.
   */
  function count(obj) { return Object.keys(obj).length; }

  /**
   * Restyle every chip for the current mode (selected, predicted, effect level, idea highlight, late weeks) and update its accessible label.
   */
  function paintChips() {
    NODES.forEach(function (n) {
      var c = chips[n.id];
      var cls = ["cmw-chip"];
      var desc = n.name + (weeksLabel(n) ? ", " + weeksLabel(n) : "");
      if (st.late && isLate(n)) { cls.push("cmw-late"); desc += ", late weeks"; }
      if (st.sel === n.id) cls.push("cmw-sel");
      if (st.mode === "change") {
        if (!st.revealed && st.pred[n.id]) { cls.push("cmw-pred"); desc += ", marked as must change"; }
        if (st.revealed) {
          var l = level(n.id);
          cls.push("cmw-l" + l);
          desc += ", " + levelWord(l);
          if (st.pred[n.id]) desc += ", you marked it";
        }
      } else if (st.mode === "lens") {
        if (lensMove(n.id)) { cls.push("cmw-lens"); desc += ", the idea bites here"; }
      }
      c.setAttribute("class", cls.join(" "));
      c.setAttribute("aria-label", desc);
      if (st.sel === n.id) c.setAttribute("aria-current", "true"); else c.removeAttribute("aria-current");
    });
  }

  /**
   * Fill the detail panel for the selected artifact: weeks, question, product, Pulse example, what it is built from and feeds,
   * and mode-specific text (the model-answer effect, or the idea's analyst move).
   */
  function paintPanel() {
    ctx.clear(panel);
    var n = st.sel ? BYID[st.sel] : null;
    if (!n) {
      panel.appendChild(el("p", { text: "No artifact selected. Each box is something an analyst produces or checks, tagged with the weeks that taught it." }));
      return;
    }
    panel.appendChild(el("h4", { text: n.name }));
    if (weeksLabel(n)) panel.appendChild(el("p", null, [el("span", { "class": "cmw-k", text: "Taught in: " }), weeksLabel(n) + (st.late && isLate(n) ? " (late weeks, heavier on the final)" : "")]));
    panel.appendChild(el("p", null, [el("span", { "class": "cmw-k", text: "Answers: " }), n.q]));
    panel.appendChild(el("p", null, [el("span", { "class": "cmw-k", text: "Produces: " }), n.art]));
    panel.appendChild(el("p", null, [el("span", { "class": "cmw-k", text: "Pulse Fitness: " }), n.pulse]));
    panel.appendChild(el("p", null, [el("span", { "class": "cmw-k", text: "Built from: " }), names(n.up)]));
    panel.appendChild(el("p", null, [el("span", { "class": "cmw-k", text: "Feeds: " }), names(n.down)]));
    if (st.mode === "change") {
      if (st.revealed) {
        var f = SCEN[st.scn].fx[n.id];
        var l = f ? f[0] : 0;
        panel.appendChild(el("p", null, [el("span", { "class": "cmw-badge cmw-l" + l, text: levelWord(l) }), f ? f[1] : "No effect expected here."]));
      } else {
        panel.appendChild(el("p", { text: st.pred[n.id] ? "You marked this artifact as one that must change. Select it again to remove the mark." : "Select it again to mark it as one that must change." }));
      }
    } else if (st.mode === "lens") {
      var mv = lensMove(n.id);
      panel.appendChild(el("p", null, [el("span", { "class": "cmw-k", text: "Idea " + IDEAS[st.idea].n + " move: " }), mv || "This idea bites less here. Look at the highlighted artifacts."]));
    }
  }

  /**
   * Write the summary line for the current mode. In Apply a change mode after the reveal it compares the student's marks with the model answer:
   * counts of must-change, review and unaffected artifacts, the earliest affected artifact, any missed ones, and whether the ripple was short (3 or fewer) or wide.
   */
  function paintOut() {
    var s = SCEN[st.scn];
    if (st.mode === "map") {
      out.textContent = st.sel ? BYID[st.sel].name + ": " + BYID[st.sel].q : "Select an artifact. Fourteen artifacts, four phases, one project.";
      return;
    }
    if (st.mode === "lens") {
      var d = IDEAS[st.idea];
      out.textContent = "Idea " + d.n + ", " + d.name + ": " + d.def + " Ask: " + d.ask + " It bites hardest at " + d.hits.length + " artifacts, highlighted on the map.";
      return;
    }
    if (!st.revealed) {
      out.textContent = "Predict first. You have marked " + count(st.pred) + " artifact" + (count(st.pred) === 1 ? "" : "s") + " as must change. Mark every artifact you think this change forces someone to rewrite, then press Reveal the ripple.";
      return;
    }
    var must = [], rev = [], none = [];
    NODES.forEach(function (n) { var l = level(n.id); (l === 2 ? must : (l === 1 ? rev : none)).push(n.id); });
    var first = must.length ? must[0] : (rev.length ? rev[0] : null);
    var hit2 = 0, hit1 = 0, hit0 = 0;
    Object.keys(st.pred).forEach(function (id) { var l = level(id); if (l === 2) hit2++; else if (l === 1) hit1++; else hit0++; });
    var missed = must.filter(function (id) { return !st.pred[id]; });
    var txt = "Model answer: " + must.length + " must change, " + rev.length + " need review, " + none.length + " unaffected." +
      (first ? " The earliest artifact that " + (must.length ? "must change" : "needs review") + " is " + BYID[first].short + "." : "") +
      " You marked " + count(st.pred) + ": " + hit2 + " must change, " + hit1 + " need review, " + hit0 + " unaffected." +
      (missed.length ? " Must-change artifacts you missed: " + names(missed) + "." : " You found every must-change artifact.") +
      " Ideas at work: " + s.ideas.map(ideaTag).join(" and ") + ". " +
      (must.length <= 3 ? "A short ripple means earlier design choices absorbed the change." : "A wide ripple is normal when a change starts from use: it is another lap of the lifecycle.") +
      " Analyst move: " + s.move;
    out.textContent = txt;
  }

  /**
   * Update everything for the current state: which controls are visible, the scenario story, the legend, then repaint the chips, panel and result line.
   */
  function refresh() {
    Object.keys(modeBtns).forEach(function (k) { modeBtns[k].setAttribute("aria-pressed", String(st.mode === k)); });
    scnLabel.style.display = st.mode === "change" ? "" : "none";
    revealBtn.style.display = st.mode === "change" ? "" : "none";
    clearBtn.style.display = st.mode === "change" ? "" : "none";
    ideaLabel.style.display = st.mode === "lens" ? "" : "none";
    ctlRow.style.display = st.mode === "map" ? "none" : "";
    scnNote.style.display = st.mode === "change" ? "" : "none";
    scnNote.textContent = st.mode === "change" ? SCEN[st.scn].story : "";
    revealBtn.disabled = st.revealed;
    var lg = [];
    if (st.mode === "change") lg.push(st.revealed ? "Red: must change. Amber: needs review. Faded: unaffected." : "Dashed outline: marked by you as must change.");
    if (st.mode === "lens") lg.push("Shaded: where idea " + IDEAS[st.idea].n + " bites hardest.");
    if (st.late && canLate) lg.push("Heavy left edge: taught in the late weeks that the final emphasizes.");
    legend.textContent = lg.join(" ");
    paintChips();
    paintPanel();
    paintOut();
  }

  // Draw the first view.
  refresh();
});
