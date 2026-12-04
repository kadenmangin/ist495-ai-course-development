/* Test-type finder. Two tabs, one idea: every test has a stage and a type, and the stage and
   type follow from three questions (how much of the system is involved, who runs the test,
   which model the plan comes from).
   Tab 1, "Name that test": a Pulse Fitness testing scenario is shown; the learner picks the
   stage (unit, integration, system, acceptance) and then the type within it (13 types).
   Tab 2, "Cover a feature": pick a Pulse feature and see the test it gets at each pyramid level,
   with the defect that only that level finds cheaply. No network. */
// HOW TO USE: on the "Name that test" tab the student reads one of 14 testing scenarios (shuffled), picks the
// stage (unit, integration, system, acceptance) and then the type of test within that stage. A hint button
// gives a clue, and after each answer the widget explains the reasoning. A final screen shows the score and
// the mix-ups. On the "Cover a feature" tab the student picks a Pulse Fitness feature and a pyramid level
// to read the test that level applies and the defect only that level finds cheaply.
// The best score is kept on the same device only (browser storage through the shared helper).
// HOW IT REGISTERS: ISTW.register(name, function (root, ctx)) is supplied by the shared widget runtime,
// which calls the function with root (DOM node to fill) and ctx (helpers: el and svg build elements,
// css injects a stylesheet once, clear empties a node, button builds a button, store.get and store.set
// read and write the saved best score).
ISTW.register("test-type-finder", function (root, ctx) {
  var el = ctx.el, svg = ctx.svg;
  // Inject this widget's stylesheet (ttf- prefix keeps the class names unique).
  ctx.css("test-type-finder",
    ".ttf-tabs{display:flex;flex-wrap:wrap;gap:.4rem;margin:0 0 .7rem}" +
    ".ttf-card{border:2px solid var(--ink-soft);border-radius:10px;background:var(--surface-2);padding:.85rem 1rem;margin:.3rem 0 .7rem;font-size:1rem;line-height:1.45;color:var(--ink)}" +
    ".ttf-meta{font-size:.74rem;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);margin:0 0 .25rem}" +
    ".ttf-step{font-size:.84rem;color:var(--ink-soft);margin:.5rem 0 .25rem;font-weight:600}" +
    ".ttf-opts{display:grid;grid-template-columns:repeat(auto-fit,minmax(8.5rem,1fr));gap:.45rem}" +
    ".ttf-opts button{min-height:2.5rem;font-weight:600}" +
    ".ttf-opts button.ttf-right{border-color:var(--correct);background:var(--correct-bg)}" +
    ".ttf-opts button.ttf-wrong{border-color:var(--incorrect);background:var(--incorrect-bg)}" +
    ".ttf-opts button[disabled]{opacity:.92;cursor:default}" +
    ".ttf-dots{display:flex;flex-wrap:wrap;gap:.25rem;margin:.2rem 0 .5rem}" +
    ".ttf-dot{width:14px;height:14px;border-radius:50%;border:1.5px solid var(--ink-soft);background:var(--surface)}" +
    ".ttf-dot.ok{background:var(--correct);border-color:var(--correct)}" +
    ".ttf-dot.bad{background:var(--incorrect);border-color:var(--incorrect)}" +
    ".ttf-dot.now{border-color:var(--accent);box-shadow:0 0 0 2px var(--accent)}" +
    ".ttf-score{font-size:.9rem;margin:.2rem 0 .4rem;color:var(--ink-soft)}" +
    ".ttf-fb p{margin:.3rem 0}" +
    ".ttf-tip{color:var(--muted);font-size:.84rem}" +
    ".ttf-band{fill:var(--surface-2);stroke:var(--ink-soft);stroke-width:1.4}" +
    ".ttf-band.ttf-on{fill:color-mix(in srgb,var(--accent) 22%,var(--surface));stroke:var(--accent);stroke-width:2.4}" +
    ".ttf-bt{fill:var(--ink);font-weight:600}" +
    ".ttf-table{width:100%;border-collapse:collapse;margin:.5rem 0 0}" +
    ".ttf-table th,.ttf-table td{border-bottom:1px solid var(--line);padding:.35rem .4rem;text-align:left;vertical-align:top;font-size:.84rem}" +
    ".ttf-table tr.ttf-sel td{background:color-mix(in srgb,var(--accent) 14%,var(--surface));font-weight:600}" +
    ".ttf-pyr{max-width:15rem;margin:0 auto}" +
    ".ttf-select{display:flex;flex-wrap:wrap;align-items:center;gap:.5rem;margin:.2rem 0 .6rem;font-size:.86rem;color:var(--ink-soft)}");

  // The four test stages from smallest to largest; q = the question that defines each stage.
  var LEVELS = [
    { k: "unit", n: "Unit", q: "one class or method on its own" },
    { k: "integration", n: "Integration", q: "separately tested parts working together" },
    { k: "system", n: "System", q: "the whole system against its requirements" },
    { k: "acceptance", n: "Acceptance", q: "users deciding whether they accept the system" }
  ];
  // Stage key to stage name (for example unit to Unit).
  var LNAME = {};
  LEVELS.forEach(function (l) { LNAME[l.k] = l.n; });

  // The 13 test types: id, lv = its stage key, n = name, src = the model the test plan comes from,
  // when = when it is used, checks = what it checks.
  var TYPES = [
    { id: "ubb", lv: "unit", n: "Black-box test", src: "CRC cards, class diagram and contracts", when: "normal unit testing",
      checks: "whether a class meets its specification, using only inputs and outputs" },
    { id: "uwb", lv: "unit", n: "White-box test", src: "method specifications and the code", when: "complexity is high",
      checks: "the inside of a method, so that its branches run and hidden assumptions show" },
    { id: "iui", lv: "integration", n: "User interface test", src: "interface design", when: "normal integration testing",
      checks: "every menu item, screen and control, moved through top-down or bottom-up" },
    { id: "iuc", lv: "integration", n: "Use case test", src: "use cases", when: "the interface is important",
      checks: "each use case, main flow and alternate flows, end to end" },
    { id: "iin", lv: "integration", n: "Interaction test", src: "class and sequence diagrams", when: "the system does a lot of data processing",
      checks: "classes added one at a time to a set of stubs, with results compared to known-good data" },
    { id: "isy", lv: "integration", n: "System interface test", src: "use-case and deployment diagrams", when: "the system exchanges data with other systems",
      checks: "the automated exchange of data with another system" },
    { id: "sre", lv: "system", n: "Requirements test", src: "system design, unit tests and integration tests", when: "normal system testing",
      checks: "whether each business requirement is met, and that earlier fixes created no new errors" },
    { id: "sus", lv: "system", n: "Usability test", src: "interface design and use cases", when: "the interface is important",
      checks: "how convenient the system is for real people to use" },
    { id: "ssc", lv: "system", n: "Security test", src: "infrastructure design", when: "the system is important",
      checks: "unauthorized access and disaster recovery" },
    { id: "spf", lv: "system", n: "Performance test", src: "the system proposal and performance targets", when: "load or stakes are high",
      checks: "behavior under high volumes of transactions" },
    { id: "sdo", lv: "system", n: "Documentation test", src: "help system, procedures and tutorials", when: "normal system testing",
      checks: "whether every step and example in the documentation works as written" },
    { id: "aal", lv: "acceptance", n: "Alpha test", src: "the system tests", when: "normal acceptance testing",
      checks: "whether internal users, working on test data, accept the system" },
    { id: "abe", lv: "acceptance", n: "Beta test", src: "no formal plan", when: "the system is important",
      checks: "how real users with real data fare, and what nobody planned for" }
  ];
  // Look-up of test types by id.
  var TBY = {};
  TYPES.forEach(function (t) { TBY[t.id] = t; });

  // The 14 quiz scenarios: a = id of the correct test type, cue = short phrase used for the hint,
  // t = the scenario text, why = the reasoning shown after answering.
  var S = [
    { a: "ubb", cue: "the specification only, one class",
      t: "A developer reads the ClassSession contract: checkCapacity() returns true while fewer than 20 seats are booked. Without opening the code, she writes cases at 0, 19, 20 and 21 bookings.",
      why: "The cases come from the contract alone and the class is treated as a closed box. That is black-box unit testing. The edges 19 and 20 are where defects cluster." },
    { a: "uwb", cue: "reading the code to make every branch run",
      t: "A reviewer opens the cancel() method, notices that one else branch catches five different statuses, and adds cases so that every branch and the start-time comparison execute.",
      why: "The cases are designed from the inside of the method, to exercise its structure. That is white-box unit testing, and it suits code with many branches." },
    { a: "iui", cue: "moving through every menu item and control",
      t: "A tester taps through every item of the front-desk console, Roster, Walk-in and PT sessions, from the top menu down to each control, to confirm that each one responds.",
      why: "Walking through every item of the interface is a user interface test, drawn from the interface design." },
    { a: "iuc", cue: "following a use case from start to finish",
      t: "A tester follows the main flow of Check In at Front Desk and then the frozen-membership alternate flow, from the roster to the final confirmation message.",
      why: "A test script built from the flows of one use case is a use case test. It is often combined with the interface test, because the interface test alone does not cover every path." },
    { a: "iin", cue: "stubs replaced by real classes one at a time",
      t: "The team replaces the stub for NotificationService with the real class, reruns the cancellation sequence, compares the output with known-good test data, then swaps in the next real class.",
      why: "Adding real classes to a set of stubs one at a time and rerunning is an interaction test. It follows the class and sequence diagrams." },
    { a: "isy", cue: "data exchanged with another system",
      t: "The booking service sends renewal requests to the payment gateway's test mode, and the team checks approved, declined, timeout and duplicate replies.",
      why: "The risk is the automated exchange with an outside system, which nobody watches by hand. That is a system interface test." },
    { a: "sre", cue: "all business requirements, plus regression",
      t: "After integration fixes, the team reruns the end-to-end checks of every functional requirement, and a tester deliberately types a letter into a number field to see that it is rejected.",
      why: "Checking the original business requirements, repeating earlier tests to catch new errors and acting like an uninformed user is a requirements test." },
    { a: "sus", cue: "how easy it is for newcomers",
      t: "Five new associates, each after a 15-minute walkthrough, check in five members while an analyst watches and times them. The target is requirement N7.",
      why: "Watching real people to see how convenient the system is to use is a usability test." },
    { a: "ssc", cue: "unauthorized access and recovery",
      t: "A specialist signs in as a Member and tries to open another member's booking list by changing a number in the web address, then promotes the standby database to see how recovery behaves.",
      why: "Attempting forbidden access and exercising disaster recovery is a security test, usually done by an infrastructure specialist or a professional firm." },
    { a: "spf", cue: "volume and speed under load",
      t: "A tool fires sixty simultaneous requests at a twenty-seat class at 6:00 a.m. to see whether exactly twenty bookings are Confirmed and responses stay within the 2-second target.",
      why: "Generating high volumes to see how the system behaves is a performance test, run with special-purpose tools." },
    { a: "sdo", cue: "following the help text word for word",
      t: "A tester follows each step of the help-page procedure for handling a frozen membership exactly as written and finds that one step names a button that was renamed during construction.",
      why: "Checking that every item and example in the documentation works is a documentation test, part of system testing." },
    { a: "aal", cue: "internal users on test data",
      t: "Two associates and a studio manager run a scripted Friday at the Riverside studio on test data, repeating earlier system tests to decide whether they accept the system.",
      why: "Internal users repeating earlier tests on test data is an alpha test, the first half of acceptance testing." },
    { a: "abe", cue: "real users, real data, no script",
      t: "Riverside runs PBMS for one week with real members and real bookings. Staff watch for errors and useful improvements, and there is no formal script.",
      why: "Real users on real data with close monitoring and no formal plan is a beta test." },
    { a: "ubb", cue: "the specification only, one class",
      t: "Equipment.markNeedsMaintenance() is called twice on one item, and a tester checks that two MaintenanceRecords exist. She uses only the specification, which says that records are only appended.",
      why: "The expected result comes from the specification and the unit is treated as a closed box, so this is a black-box unit test." }
  ];

  // The five Pulse Fitness features for the 'Cover a feature' tab. Each has four rows, one per level in
  // LEVELS order (unit, integration, system, acceptance): tid = test type id, test = the test applied,
  // catches = a defect that level finds cheaply.
  var F = [
    { n: "Waitlist promotion (a seat opens)", rows: [
      { tid: "ubb", test: "Send spotOpened to a Waitlisted Booking twice: once with [next in line] true, once false. The first becomes Confirmed and the second stays Waitlisted.", catches: "A guard written backwards inside Booking." },
      { tid: "iin", test: "Cancel a Confirmed booking through the real Booking, ClassSession and waitlist classes. The first waitlisted member becomes Confirmed and the class still holds 20.", catches: "ClassSession frees the seat but never tells the waitlist, although both classes pass their own unit tests." },
      { tid: "spf", test: "Sixty members request a 20-seat class at the same moment. Exactly 20 are Confirmed, 40 are Waitlisted, and nobody appears twice.", catches: "A race that overbooks the class, which appears only under simultaneous load." },
      { tid: "aal", test: "Two associates and a manager run the full Friday cycling class script on test data and read what the roster and the messages say.", catches: "A flow that is correct but does not match how the front desk talks to members." }
    ] },
    { n: "Front-desk check-in", rows: [
      { tid: "uwb", test: "Run check-in with a Confirmed booking on class day, after the class has ended, and with a booking that is not Confirmed, so every branch runs.", catches: "A branch nobody ran, such as a Confirmed booking checked in after class end." },
      { tid: "iui", test: "Tap through Roster, Walk-in and PT sessions. The Check in button is enabled on Confirmed rows and blocked on Waitlisted rows.", catches: "A button that is live in a state where the action is illegal." },
      { tid: "sus", test: "Five new associates check in five members each after a 15-minute walkthrough, unaided and timed (requirement N7).", catches: "A screen the team understands and a newcomer cannot use." },
      { tid: "abe", test: "Riverside uses the console for a week with real members. Staff report anything that slows the 6:00 a.m. rush.", catches: "Surprises that no script predicted, such as two associates checking in the same member." }
    ] },
    { n: "Membership renewal and the payment gateway", rows: [
      { tid: "ubb", test: "Call renew() with a gateway result of Declined. The tier and end date must not change.", catches: "A renewal that extends the membership before payment is confirmed." },
      { tid: "isy", test: "Send renewals to the gateway's test mode and replay approved, declined, timeout and duplicate replies. Each renewal is recorded once.", catches: "A duplicate reply that renews or charges twice." },
      { tid: "ssc", test: "Search the database, the logs and the tablet cache for card-number patterns (requirement N4). None may appear.", catches: "A debug log line that wrote a card number." },
      { tid: "aal", test: "The bookkeeper runs a month-end renewal batch on test data and compares the totals with her own spreadsheet.", catches: "Totals that are technically right but cannot be reconciled." }
    ] },
    { n: "Equipment issue logging", rows: [
      { tid: "ubb", test: "Call markNeedsMaintenance() twice on one item. The status is NeedsMaintenance and two MaintenanceRecords exist, because records are only appended.", catches: "A second report that overwrites the first record." },
      { tid: "iuc", test: "Follow the Log an Equipment Issue main flow and its alternate flows, then check the status and the record in the database.", catches: "A form that saves a record but never changes the equipment status." },
      { tid: "sre", test: "A coordinator logs an issue on a tablet in under two minutes (FR-08), and a manager at another studio sees it (FR-06).", catches: "A requirement met on one studio's screen and missed across studios." },
      { tid: "abe", test: "One coordinator uses the module on the gym floor for a week, on real equipment.", catches: "Practical problems such as gloves, glare or weak Wi-Fi near the free weights." }
    ] },
    { n: "Utilization report", rows: [
      { tid: "uwb", test: "Run the fill-rate calculation with a zero-capacity class, a zero-booking class and a full class so that each branch of the arithmetic executes.", catches: "A division by zero hiding in the branch nobody ran." },
      { tid: "iin", test: "Run ReportingService against the real data access layer and compare its totals with a hand count of one sample week.", catches: "A report that reads the right tables but joins them wrongly." },
      { tid: "sre", test: "Add a fifth studio of test data. The report shows five studios with no code change (requirement N6).", catches: "A hard-coded list of four studios." },
      { tid: "aal", test: "The corporate ops lead uses the report on test data to answer her real questions about fill rate and equipment downtime.", catches: "A report that is accurate but does not answer the question corporate actually asks." }
    ] }
  ];

  // st = widget state: tab, order = shuffled scenario order, i = position in it, level = chosen stage, picks = answers given,
  // answered / done flags, hinted = scenarios where a hint was used, feat and lvl = chosen feature and level on tab 2.
  var st = { tab: "name", order: [], i: 0, level: null, picks: [], answered: false, done: false, hinted: {}, feat: 0, lvl: 0 };
  // node = references to the DOM pieces built in build().
  var node = {};

  // Return the numbers 0 to n-1 in random order (Fisher-Yates shuffle); n is the number of scenarios.
  function shuffled(n) {
    var a = [], i, j, t;
    for (i = 0; i < n; i++) a.push(i);
    for (i = a.length - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  // Start a new quiz: reshuffle the scenarios and clear every answer.
  function freshQuiz() {
    st.order = shuffled(S.length); st.i = 0; st.level = null; st.picks = []; st.answered = false; st.done = false; st.hinted = {};
  }
  // The scenario currently on screen.
  function cur() { return S[st.order[st.i]]; }
  // Number of scenarios answered correctly so far.
  function score() { return st.picks.filter(function (p) { return p && p.ok; }).length; }

  // Layout.
  /* ------------------------------------------------------------ layout */
  // Build the title, the two tab buttons, the quiz tab (progress dots, scenario card, stage buttons, type buttons, controls)
  // and the feature tab (feature menu, pyramid drawing, level buttons, table).
  function build() {
    ctx.clear(root);
    var title = el("p", { "class": "widget-title", text: "Test-type finder" });
    var help = el("p", { "class": "widget-help", text: "Tab 1: read a Pulse Fitness testing situation and name its stage and type. Tab 2: choose a feature and see how each level of the pyramid tests it." });
    node.tabName = ctx.button("Name that test", function () { setTab("name"); }, { "aria-pressed": "true" });
    node.tabCover = ctx.button("Cover a feature", function () { setTab("cover"); }, { "aria-pressed": "false" });
    var tabs = el("div", { "class": "ttf-tabs", role: "group", "aria-label": "Choose an activity" }, [node.tabName, node.tabCover]);

    // tab 1
    /* tab 1 */
    node.dots = el("div", { "class": "ttf-dots", "aria-hidden": "true" });
    node.meta = el("p", { "class": "ttf-meta" });
    node.card = el("div", { "class": "ttf-card" });
    node.step1 = el("p", { "class": "ttf-step", text: "Step 1: which stage is this?" });
    node.lvBox = el("div", { "class": "ttf-opts", role: "group", "aria-label": "Choose a stage" });
    node.lvBtns = {};
    LEVELS.forEach(function (l) {
      var b = ctx.button(l.n, function () { pickLevel(l.k); }, { "data-k": l.k, "aria-pressed": "false" });
      node.lvBtns[l.k] = b; node.lvBox.appendChild(b);
    });
    node.step2 = el("p", { "class": "ttf-step", text: "Step 2: which type of test?" });
    node.tyBox = el("div", { "class": "ttf-opts", role: "group", "aria-label": "Choose a test type" });
    node.hintBtn = ctx.button("Hint", showHint);
    node.nextBtn = ctx.button("Next scenario", advance, { "class": "on" });
    node.restartBtn = ctx.button("Start over", function () { freshQuiz(); renderQuiz(); });
    node.qControls = el("div", { "class": "widget-controls" }, [node.hintBtn, node.nextBtn, node.restartBtn]);
    node.score = el("p", { "class": "ttf-score" });
    node.qOut = el("div", { "class": "widget-out ttf-fb", "aria-live": "polite" });
    node.pName = el("div", null, [node.dots, node.meta, node.card, node.step1, node.lvBox, node.step2, node.tyBox, node.qControls, node.score, node.qOut]);

    // tab 2
    /* tab 2 */
    node.sel = el("select", { "aria-label": "Feature" });
    F.forEach(function (f, n) { node.sel.appendChild(el("option", { value: String(n), text: f.n })); });
    node.sel.addEventListener("change", function () { st.feat = Number(node.sel.value) || 0; renderCover(); });
    node.cvBtns = [];
    var cvBox = el("div", { "class": "ttf-opts", role: "group", "aria-label": "Choose a pyramid level" });
    LEVELS.forEach(function (l, n) {
      var b = ctx.button(l.n, function () { st.lvl = n; renderCover(); }, { "aria-pressed": "false" });
      node.cvBtns.push(b); cvBox.appendChild(b);
    });
    // Pyramid drawing: four stacked trapezoids, widest at the bottom (unit) and narrowest at the top (acceptance).
    node.pyr = svg("svg", { viewBox: "0 0 300 168", role: "img", "aria-label": "A four-level test pyramid: unit at the base, then integration, system and acceptance at the top. The selected level is highlighted." });
    node.bands = [];
    // Pyramid geometry in SVG units: yTop = top edge, bh = band height, gp = gap between bands, hw0 and hw1 = half-width
    // at the top and bottom, tot = total height. half(y) gives the half-width at height y.
    var yTop = 8, bh = 36, gp = 4, hw0 = 34, hw1 = 128, tot = 4 * bh + 3 * gp;
    function half(y) { return hw0 + (hw1 - hw0) * (y - yTop) / tot; }
    // Draw from the top band (acceptance) to the bottom band (unit); row counts down from the top.
    [3, 2, 1, 0].forEach(function (li, row) {
      var y1 = yTop + row * (bh + gp), y2 = y1 + bh;
      var pts = [150 - half(y1), y1, 150 + half(y1), y1, 150 + half(y2), y2, 150 - half(y2), y2].join(" ");
      var poly = svg("polygon", { "class": "ttf-band", points: pts });
      node.bands[li] = poly;
      node.pyr.appendChild(poly);
      node.pyr.appendChild(svg("text", { "class": "ttf-bt", x: 150, y: y1 + bh / 2 + 5, "text-anchor": "middle", "font-size": 14, text: LEVELS[li].n }));
    });
    node.cvTable = el("table", { "class": "ttf-table" });
    node.cvOut = el("div", { "class": "widget-out ttf-fb", "aria-live": "polite" });
    node.pCover = el("div", null, [
      el("label", { "class": "ttf-select" }, ["Feature", node.sel]),
      el("div", { "class": "widget-row" }, [
        el("div", { "class": "widget-col" }, [el("div", { "class": "ttf-pyr" }, node.pyr)]),
        el("div", { "class": "widget-col" }, [el("p", { "class": "ttf-step", text: "Pick a level to read its test" }), cvBox])
      ]),
      node.cvTable, node.cvOut
    ]);

    root.appendChild(el("div", null, [title, help, tabs, node.pName, node.pCover]));
    setTab("name");
  }

  // Switch between the two tabs and redraw the one now shown.
  function setTab(t) {
    st.tab = t;
    node.tabName.setAttribute("aria-pressed", String(t === "name"));
    node.tabCover.setAttribute("aria-pressed", String(t === "cover"));
    node.pName.style.display = t === "name" ? "" : "none";
    node.pCover.style.display = t === "cover" ? "" : "none";
    if (t === "name") renderQuiz(); else renderCover();
  }

  // tab 1
  /* ------------------------------------------------------------ tab 1 */
  // Progress dots, one per scenario: green when right, red when wrong, outlined for the current one.
  function renderDots() {
    ctx.clear(node.dots);
    S.forEach(function (_, n) {
      var cls = "ttf-dot";
      if (st.picks[n]) cls += st.picks[n].ok ? " ok" : " bad";
      else if (n === st.i && !st.done) cls += " now";
      node.dots.appendChild(el("span", { "class": cls }));
    });
  }
  // Reset the four stage buttons to their normal look.
  function resetLevelButtons() {
    LEVELS.forEach(function (l) {
      var b = node.lvBtns[l.k];
      b.className = ""; b.disabled = false; b.setAttribute("aria-pressed", String(st.level === l.k));
    });
  }
  // Show the type buttons for the chosen stage; after answering, mark the right type green and a wrong pick red. answerId = correct type id.
  function renderTypes(answerId) {
    ctx.clear(node.tyBox);
    if (!st.level) { node.step2.style.display = "none"; node.tyBox.style.display = "none"; return; }
    node.step2.style.display = ""; node.tyBox.style.display = "";
    TYPES.filter(function (t) { return t.lv === st.level; }).forEach(function (t) {
      var b = ctx.button(t.n, function () { answer(t.id); }, { "data-id": t.id });
      if (st.answered) {
        b.disabled = true;
        if (t.id === answerId) b.className = "ttf-right";
        else if (st.picks[st.i] && st.picks[st.i].pick === t.id) b.className = "ttf-wrong";
      }
      node.tyBox.appendChild(b);
    });
  }
  // Redraw tab 1: the scenario, progress, buttons and score line (or the final summary when done).
  function renderQuiz() {
    renderDots();
    ctx.clear(node.qOut);
    if (st.done) { renderSummary(); return; }
    var sc = cur();
    node.meta.textContent = "Scenario " + (st.i + 1) + " of " + S.length;
    node.card.textContent = sc.t;
    node.step1.style.display = "";
    node.lvBox.style.display = "";
    resetLevelButtons();
    renderTypes(sc.a);
    node.hintBtn.style.display = st.answered ? "none" : "";
    node.hintBtn.disabled = !!st.hinted[st.i];
    node.nextBtn.style.display = st.answered ? "" : "none";
    node.nextBtn.textContent = st.i === S.length - 1 ? "See results" : "Next scenario";
    node.score.textContent = "Score so far: " + score() + " of " + (st.answered ? st.i + 1 : st.i);
    if (!st.answered) {
      node.qOut.appendChild(el("p", { "class": "ttf-tip", text: "Ask three things: how much of the system is involved, who is running the test, and which model the plan comes from." }));
    }
  }
  // The student chose a stage: remember it and show that stage's type buttons with a one-line reminder of what the stage covers.
  function pickLevel(k) {
    if (st.answered || st.done) return;
    st.level = k;
    resetLevelButtons();
    renderTypes(cur().a);
    ctx.clear(node.qOut);
    node.qOut.appendChild(el("p", { "class": "ttf-tip", text: LNAME[k] + " testing is about " + levelQ(k) + ". Now choose the type." }));
  }
  // The defining question of a stage key, or an empty string.
  function levelQ(k) { for (var i = 0; i < LEVELS.length; i++) if (LEVELS[i].k === k) return LEVELS[i].q; return ""; }
  // Hint button: shows the cue for this scenario (only once per scenario).
  function showHint() {
    if (st.answered || st.done) return;
    st.hinted[st.i] = true;
    node.hintBtn.disabled = true;
    ctx.clear(node.qOut);
    node.qOut.appendChild(el("p", null, [el("b", { text: "Hint: " }), "think about " + cur().cue + "."]));
  }
  // The student chose a test type id: record it, colour the buttons, and explain the right answer and why.
  function answer(id) {
    if (st.answered || st.done || !st.level) return;
    var sc = cur(), right = TBY[sc.a], chosen = TBY[id];
    var levelOk = st.level === right.lv, ok = id === sc.a;
    st.picks[st.i] = { ok: ok, pick: id, level: st.level, sc: st.order[st.i], hinted: !!st.hinted[st.i], levelOk: levelOk };
    st.answered = true;
    renderDots();
    LEVELS.forEach(function (l) {
      var b = node.lvBtns[l.k]; b.disabled = true;
      if (l.k === right.lv) b.className = "ttf-right";
      else if (l.k === st.level) b.className = "ttf-wrong";
    });
    renderTypes(sc.a);
    node.hintBtn.style.display = "none";
    ctx.clear(node.qOut);
    if (ok) {
      node.qOut.appendChild(el("p", null, el("span", { "class": "widget-ok", text: "Correct: " + right.n + " (" + right.lv + " stage)." })));
    } else {
      var msg = levelOk ? "Right stage, wrong type. " : "Not quite. ";
      node.qOut.appendChild(el("p", null, [el("span", { "class": "widget-bad", text: msg }),
        "A " + chosen.n.toLowerCase() + " (" + chosen.lv + ") checks " + chosen.checks + ". This scenario is about " + sc.cue + ", so the answer is the ",
        el("b", { text: right.n + " (" + right.lv + ")" }), "."]));
    }
    node.qOut.appendChild(el("p", { text: "Reasoning: " + sc.why }));
    node.qOut.appendChild(el("p", { "class": "ttf-tip", text: "Plan comes from: " + right.src + ". Use it when " + right.when + "." }));
    node.score.textContent = "Score so far: " + score() + " of " + (st.i + 1);
    node.nextBtn.style.display = "";
    node.nextBtn.textContent = st.i === S.length - 1 ? "See results" : "Next scenario";
  }
  // Next scenario or See results; after the last one the best score is saved if it beats the stored best (stored default 0).
  function advance() {
    if (!st.answered) return;
    if (st.i >= S.length - 1) { st.done = true; var best = ctx.store.get("test-type-finder-best", 0); if (score() > best) ctx.store.set("test-type-finder-best", score()); }
    else { st.i += 1; st.level = null; st.answered = false; }
    renderQuiz();
  }
  // Final screen: score, number with the right stage but wrong type, best on this device, and the list of mix-ups.
  function renderSummary() {
    var s = score(), n = S.length;
    var stageOnly = st.picks.filter(function (p) { return p && !p.ok && p.levelOk; }).length;
    node.meta.textContent = "Finished";
    node.card.textContent = "You named the right type in " + s + " of " + n + " scenarios. " + stageOnly + " more had the right stage but the wrong type.";
    node.step1.style.display = "none"; node.lvBox.style.display = "none"; node.step2.style.display = "none"; node.tyBox.style.display = "none";
    node.hintBtn.style.display = "none"; node.nextBtn.style.display = "none";
    node.score.textContent = "Score: " + s + " of " + n;
    var best = ctx.store.get("test-type-finder-best", s);
    node.qOut.appendChild(el("p", null, el("b", { text: "Best on this device: " + Math.max(best, s) + " of " + n + "." })));
    var miss = st.picks.filter(function (p) { return p && !p.ok; });
    if (!miss.length) {
      node.qOut.appendChild(el("p", { text: "No misses. On an exam this appears as a short scenario and a list of test types: name the stage first, then the type." }));
    } else {
      node.qOut.appendChild(el("p", { text: "Mix-ups to revisit:" }));
      var ul = el("ul", null);
      miss.forEach(function (p) {
        ul.appendChild(el("li", { text: "You chose " + TBY[p.pick].n + " where the answer was " + TBY[S[p.sc].a].n + "." }));
      });
      node.qOut.appendChild(ul);
    }
    node.qOut.appendChild(el("p", { "class": "ttf-tip", text: "Takeaway: unit tests look at one class, integration tests at connections, system tests at the whole against requirements, and acceptance tests at whether users accept it. Beta is the only type with no formal plan." }));
  }

  // tab 2
  /* ------------------------------------------------------------ tab 2 */
  // Redraw tab 2: highlight the chosen pyramid band, list the feature's four tests in a table and explain the chosen level.
  function renderCover() {
    var f = F[st.feat], row = f.rows[st.lvl], type = TBY[row.tid];
    node.sel.value = String(st.feat);
    node.cvBtns.forEach(function (b, n) { b.setAttribute("aria-pressed", String(n === st.lvl)); });
    node.bands.forEach(function (b, n) { b.setAttribute("class", n === st.lvl ? "ttf-band ttf-on" : "ttf-band"); });
    ctx.clear(node.cvTable);
    var thead = el("thead", null, el("tr", null, [el("th", { text: "Level" }), el("th", { text: "Type" }), el("th", { text: "Test for this feature" })]));
    var tb = el("tbody", null);
    f.rows.forEach(function (r, n) {
      tb.appendChild(el("tr", { "class": n === st.lvl ? "ttf-sel" : "" }, [el("td", { text: LEVELS[n].n }), el("td", { text: TBY[r.tid].n }), el("td", { text: r.test })]));
    });
    node.cvTable.appendChild(thead); node.cvTable.appendChild(tb);
    ctx.clear(node.cvOut);
    node.cvOut.appendChild(el("p", null, [el("b", { text: LEVELS[st.lvl].n + ": " + type.n + ". " }), row.test]));
    node.cvOut.appendChild(el("p", null, [el("b", { text: "A defect this level finds cheaply: " }), row.catches]));
    node.cvOut.appendChild(el("p", { "class": "ttf-tip", text: "Plan comes from: " + type.src + ". Use it when " + type.when + ". Check the other three levels: each one sees a different defect in the same feature." }));
  }

  // Start with a shuffled quiz and build the page.
  freshQuiz();
  build();
});
