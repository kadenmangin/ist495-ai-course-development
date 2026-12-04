/* Methodology picker (IST 420, Week 4 Lecture A).
   Move five sliders (requirements clarity, uncertainty, schedule pressure, team size, user availability) and two
   switches (frequent live releases, formal phase sign-off). The widget scores eight development approaches against
   that situation, shows a recommendation with reasons and warnings, and then replays the recommendation against a
   plain waterfall plan on an eight-month timeline, with an optional requirement change in month 5.

   This is a TEACHING MODEL. The fit scores come from a simple rule (how far each slider sits from the value an
   approach works best at, weighted by how much that factor matters to the approach), not from the textbook's own
   comparison table and not from any measurement. Eight months is the ClassSpot cut-off in the Pulse Fitness case
   packet. Every month count on the timeline, every team-size band, and every preset value is an ILLUSTRATIVE
   assumption made up for the exercise. */
ISTW.register("methodology-picker", function (root, ctx) {
  var el = ctx.el, svg = ctx.svg;

  ctx.css("methodology-picker",
    ".mpk-note{font-size:.8rem;color:var(--muted);margin:.3rem 0}" +
    ".mpk-pre{display:flex;flex-wrap:wrap;gap:.5rem;align-items:center;margin:.4rem 0}" +
    ".mpk-pre select{font:inherit;max-width:100%}" +
    ".mpk-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(15rem,1fr));gap:.5rem .9rem;margin:.5rem 0}" +
    ".mpk-slider{display:block;font-size:.86rem}" +
    ".mpk-slider input[type=range]{width:100%;margin:.15rem 0}" +
    ".mpk-lab{font-weight:600}" +
    ".mpk-lvl{display:block;font-size:.8rem;color:var(--accent)}" +
    ".mpk-ends{display:flex;justify-content:space-between;font-size:.72rem;color:var(--muted)}" +
    ".mpk-sw{display:flex;flex-wrap:wrap;gap:.3rem 1.2rem;margin:.3rem 0;font-size:.86rem}" +
    ".mpk-sw label{display:flex;gap:.35rem;align-items:flex-start}" +
    ".mpk-h{font-weight:600;font-size:.88rem;color:var(--ink);margin:.8rem 0 .25rem}" +
    ".mpk-pick{border:1px solid var(--accent);background:color-mix(in srgb,var(--accent) 10%,var(--surface));border-radius:8px;padding:.5rem .7rem;margin:.4rem 0}" +
    ".mpk-pick b{font-size:1rem}" +
    ".mpk-why{margin:.2rem 0 .2rem;padding-left:1.1rem;font-size:.84rem}" +
    ".mpk-why li{margin:.15rem 0}" +
    ".mpk-fit{color:var(--correct)}" +
    ".mpk-strain{color:var(--incorrect)}" +
    ".mpk-warn{border:1px dashed var(--partial);background:var(--partial-bg);border-radius:8px;padding:.35rem .6rem;font-size:.82rem;margin:.3rem 0}" +
    ".mpk-row{display:flex;align-items:center;gap:.5rem;margin:.18rem 0;font-size:.82rem}" +
    ".mpk-name{flex:0 0 9.2rem;min-width:0}" +
    ".mpk-track{flex:1 1 auto;height:.7rem;background:var(--surface-2);border:1px solid var(--line);border-radius:99px;overflow:hidden}" +
    ".mpk-bar{display:block;height:100%;background:var(--line-strong)}" +
    ".mpk-top .mpk-bar{background:var(--accent)}" +
    ".mpk-score{flex:0 0 2rem;text-align:right;font-variant-numeric:tabular-nums}" +
    ".mpk-tl-ctl{display:flex;flex-wrap:wrap;gap:.4rem .8rem;align-items:center;margin:.4rem 0}" +
    ".mpk-tl-ctl label{display:flex;gap:.35rem;align-items:center;font-size:.84rem}" +
    ".mpk-seg{stroke:var(--ink-soft);stroke-width:1.2}" +
    ".mpk-k-plan{fill:var(--surface-2)}" +
    ".mpk-k-req{fill:color-mix(in srgb,var(--accent) 14%,var(--surface))}" +
    ".mpk-k-design{fill:color-mix(in srgb,var(--accent) 28%,var(--surface))}" +
    ".mpk-k-build{fill:color-mix(in srgb,var(--accent) 44%,var(--surface))}" +
    ".mpk-k-ship{fill:var(--correct-bg)}" +
    ".mpk-k-proto{fill:var(--partial-bg);stroke-dasharray:4 3}" +
    ".mpk-rework{fill:var(--incorrect-bg);stroke:var(--incorrect);stroke-width:1.3}" +
    ".mpk-t{fill:var(--ink);font:12px system-ui,sans-serif}" +
    ".mpk-tm{fill:var(--muted);font:12px system-ui,sans-serif}" +
    ".mpk-tb{fill:var(--ink);font:700 13px system-ui,sans-serif}" +
    ".mpk-dot{fill:var(--ink)}" +
    ".mpk-dot-on{fill:var(--correct);stroke:var(--ink);stroke-width:1}" +
    ".mpk-cursor{stroke:var(--accent);stroke-width:2.2;fill:none}" +
    ".mpk-tick{stroke:var(--ink-soft);stroke-width:1.2}" +
    ".mpk-chg{fill:var(--incorrect);stroke:var(--ink);stroke-width:1}");

  /* ---------------------------------------------------------------- data */
  var FACTORS = [
    { id: "clarity", name: "Requirements clarity", lo: "fuzzy", hi: "clear and stable",
      levels: ["Very fuzzy", "Fuzzy", "Partly clear", "Clear", "Clear and stable"] },
    { id: "risk", name: "Uncertainty and technical risk", lo: "familiar", hi: "new and unproven",
      levels: ["Familiar and proven", "Mostly familiar", "Some unknowns", "Many unknowns", "New and unproven"] },
    { id: "schedule", name: "Schedule pressure", lo: "relaxed", hi: "hard date, early value",
      levels: ["Relaxed", "Comfortable", "Firm", "Tight", "Hard date, early value needed"] },
    { id: "team", name: "Team size", lo: "small", hi: "large",
      levels: ["2 to 5 people", "6 to 10 people", "11 to 20 people", "21 to 50 people", "Over 50 people"] },
    { id: "users", name: "User availability", lo: "rarely", hi: "daily",
      levels: ["Rarely available", "A few hours a month", "Weekly", "Several times a week", "Available daily"] }
  ];
  var IDS = FACTORS.map(function (f) { return f.id; });

  /* ideal = the slider value where the approach works best; w = how much that factor matters to it (0 = ignore);
     needs = a plain statement of what the approach asks of that factor. */
  var METHODS = [
    { id: "waterfall", name: "Waterfall", short: "Waterfall", family: "Structured, predictive",
      ideal: { clarity: 5, risk: 1, schedule: 1, team: 3, users: 1 },
      w: { clarity: 3, risk: 2, schedule: 2, team: 0, users: 1 },
      needs: {
        clarity: "it fixes requirements during analysis, so they must be clear and stable before design starts",
        risk: "it leaves no room to learn by building, so the technology and solution should be familiar",
        schedule: "nothing usable appears until the end, so the date has to be relaxed",
        team: "its phase handoffs work for any team size, with formal sign-offs as it grows",
        users: "users are needed mainly at the start and the end, so low availability is tolerable" },
      change: { rework: 1.5, text: "Approved analysis and design documents must be reopened and re-approved before building can continue." },
      segs: [[0, 1, "Plan", "Plan", "plan"], [1, 3, "Analysis", "Anl", "req"], [3, 5, "Design", "Des", "design"],
        [5, 7, "Build and test", "Build", "build"], [7, 8, "Install", "Ins", "ship"]],
      ships: [8] },
    { id: "parallel", name: "Parallel development", short: "Parallel", family: "Structured, predictive",
      ideal: { clarity: 5, risk: 2, schedule: 4, team: 4, users: 2 },
      w: { clarity: 3, risk: 2, schedule: 2, team: 2, users: 1 },
      needs: {
        clarity: "it needs a complete general design to split the system into independent pieces, so requirements must be clear",
        risk: "an unknown in one piece can break the others at integration, so risk should be low to moderate",
        schedule: "running subprojects at the same time shortens the calendar when time is tight",
        team: "it needs enough people to staff several subprojects at once",
        users: "users confirm the shared design but are not needed continuously" },
      change: { rework: 1, text: "The shared design changes, so every parallel track is affected and integration has to be replanned." },
      segs: [[0, 1, "Plan", "Plan", "plan"], [1, 2.5, "Analysis", "Anl", "req"], [2.5, 3.5, "General design", "Des", "design"],
        [3.5, 6, "Parallel tracks", "Tracks", "build"], [6, 7, "Integrate", "Int", "build"], [7, 8, "Install", "Ins", "ship"]],
      ships: [8] },
    { id: "phased", name: "Phased development", short: "Phased", family: "RAD",
      ideal: { clarity: 3, risk: 2, schedule: 5, team: 3, users: 3 },
      w: { clarity: 2, risk: 1, schedule: 3, team: 1, users: 1 },
      needs: {
        clarity: "it needs enough clarity to rank features into versions, and each version can sharpen the next",
        risk: "version 1 tests the core idea early, so moderate unknowns are acceptable",
        schedule: "the first version ships early, which helps when something is needed by a date",
        team: "versions are built one after another, so a medium team is enough",
        users: "users review each version, so they must be reachable between versions" },
      change: { rework: 0, text: "The change goes into a later version. The current version is only disturbed if the change is critical." },
      segs: [[0, 3, "Version 1", "V1", "build"], [3, 5.5, "Version 2", "V2", "build"], [5.5, 8, "Version 3", "V3", "build"]],
      ships: [3, 5.5, 8] },
    { id: "evolutionary", name: "Evolutionary prototyping", short: "Evolutionary", family: "RAD",
      ideal: { clarity: 2, risk: 3, schedule: 4, team: 2, users: 5 },
      w: { clarity: 3, risk: 2, schedule: 2, team: 2, users: 3 },
      needs: {
        clarity: "it is built for requirements that only become clear when users react to working software",
        risk: "refining one prototype tolerates some unknowns but not wholly unproven technology",
        schedule: "a working system appears quickly, so a tight date is manageable",
        team: "its fast, informal cycles work best with a small team",
        users: "it depends on users trying every prototype and reacting to it" },
      change: { rework: 0, text: "The change is absorbed in the next refinement of the prototype." },
      segs: [[0, 1.5, "Prototype", "Pro", "proto"], [1.5, 3, "Refine 1", "R1", "build"], [3, 4.5, "Refine 2", "R2", "build"],
        [4.5, 6, "Refine 3", "R3", "build"], [6, 7, "Refine 4", "R4", "build"], [7, 8, "Harden", "Har", "ship"]],
      ships: [1.5, 3, 4.5, 6, 8] },
    { id: "throwaway", name: "Throwaway prototyping", short: "Throwaway", family: "RAD",
      ideal: { clarity: 1, risk: 5, schedule: 2, team: 2, users: 4 },
      w: { clarity: 3, risk: 3, schedule: 2, team: 1, users: 2 },
      needs: {
        clarity: "it exists to clear up very fuzzy requirements and design questions before the real build",
        risk: "disposable prototypes test risky ideas cheaply before anyone commits to them",
        schedule: "the exploration before the real build needs some slack",
        team: "a small group can build the throwaway models, and the real build follows normal staffing",
        users: "users must react to each prototype, so they need to be available during analysis" },
      change: { rework: 1, text: "Once the prototypes are discarded the real system is built in sequence, so a change now means rework." },
      segs: [[0, 0.5, "Plan", "Pl", "plan"], [0.5, 3, "Analysis with prototypes", "Anl", "proto"], [3, 5, "Design", "Des", "design"],
        [5, 7, "Build and test", "Build", "build"], [7, 8, "Install", "Ins", "ship"]],
      ships: [8] },
    { id: "agile", name: "Agile (Scrum or XP)", short: "Agile", family: "Agile",
      ideal: { clarity: 2, risk: 4, schedule: 4, team: 2, users: 5 },
      w: { clarity: 3, risk: 2, schedule: 2, team: 3, users: 3 },
      needs: {
        clarity: "it expects requirements to change and treats change as normal",
        risk: "short iterations expose unproven technology and wrong assumptions within weeks",
        schedule: "it delivers in small slices and holds the date fixed while the scope flexes",
        team: "Scrum and XP work best with a small cross-functional team",
        users: "it needs frequent collaboration with the people who will use the system" },
      change: { rework: 0, text: "The change joins the backlog, is ordered against everything else, and can enter a coming iteration." },
      segs: [[0, 1, "Iteration 1", "It1", "build"], [1, 2, "Iteration 2", "It2", "build"], [2, 3, "Iteration 3", "It3", "build"],
        [3, 4, "Iteration 4", "It4", "build"], [4, 5, "Iteration 5", "It5", "build"], [5, 6, "Iteration 6", "It6", "build"],
        [6, 7, "Iteration 7", "It7", "build"], [7, 8, "Iteration 8", "It8", "build"]],
      ships: [1, 2, 3, 4, 5, 6, 7, 8] },
    { id: "up", name: "Unified Process (UP)", short: "UP", family: "Object-oriented, iterative",
      ideal: { clarity: 3, risk: 4, schedule: 3, team: 4, users: 3 },
      w: { clarity: 2, risk: 3, schedule: 1, team: 3, users: 1 },
      needs: {
        clarity: "it refines partly known requirements across iterations of use-case driven work",
        risk: "elaboration is designed to attack the biggest risks and prove the architecture early",
        schedule: "its phases add structure and some overhead, so the date can be firm but not frantic",
        team: "defined phases, workflows and documents help coordinate larger teams",
        users: "users review at the end of phases and iterations, not every day" },
      change: { rework: 0.5, text: "The change is assessed at the next iteration. Construction continues while architecture decisions are rechecked." },
      segs: [[0, 1, "Inception", "Inc", "plan"], [1, 3, "Elaboration", "Ela", "design"], [3, 6.5, "Construction", "Construction", "build"],
        [6.5, 8, "Transition", "Trans", "ship"]],
      ships: [3, 5, 6.5, 8] },
    { id: "devops", name: "Agile with DevOps", short: "DevOps", family: "Agile plus operations",
      ideal: { clarity: 2, risk: 3, schedule: 4, team: 3, users: 4 },
      w: { clarity: 2, risk: 2, schedule: 2, team: 2, users: 2 },
      needs: {
        clarity: "it expects requirements to keep changing, as plain agile does",
        risk: "automated tests, monitoring and logging expose problems quickly in the live system",
        schedule: "small automated releases keep value flowing to users every few days",
        team: "it needs developers and operations staff working as one team, which suits a small to medium group",
        users: "it relies on feedback from real users of the live system" },
      change: { rework: 0, text: "The change is a backlog item, built and pushed through the automated pipeline within days." },
      segs: [[0, 1, "Pipeline setup", "Setup", "plan"], [1, 8, "Iterate, test and release continuously", "Iterate and release", "build"]],
      ships: [2, 2.5, 3, 3.5, 4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8] }
  ];

  var MODS = {
    rel: { label: "The system must be released to live users often (weekly or faster)",
      d: { devops: 14, agile: 5, waterfall: -8, parallel: -4, up: -2, phased: -3, evolutionary: -6, throwaway: -8 } },
    sign: { label: "A contract or regulator requires signed-off documents at every phase",
      d: { waterfall: 12, parallel: 8, up: 8, phased: 4, agile: -6, devops: -6, evolutionary: -6 } }
  };

  /* Pulse Fitness presets. Every value is an illustrative assumption for the exercise. */
  var PRESETS = [
    { id: "booking", label: "PBMS booking core: fixed cut-off, rules partly known",
      v: { clarity: 3, risk: 3, schedule: 5, team: 2, users: 4 }, rel: false, sign: false },
    { id: "equipment", label: "Equipment tracking that replaces the paper binder",
      v: { clarity: 4, risk: 1, schedule: 2, team: 1, users: 3 }, rel: false, sign: false },
    { id: "checkin", label: "A new phone check-in idea nobody has tried",
      v: { clarity: 1, risk: 5, schedule: 2, team: 1, users: 5 }, rel: false, sign: false },
    { id: "program", label: "A big multi-vendor program with fixed contracts",
      v: { clarity: 5, risk: 2, schedule: 3, team: 5, users: 2 }, rel: false, sign: true },
    { id: "live", label: "Weekly improvements to the live booking system after launch",
      v: { clarity: 2, risk: 3, schedule: 4, team: 2, users: 5 }, rel: true, sign: false }
  ];

  var TOTAL = 8; /* months, the ClassSpot cut-off in the case packet */
  var state = { v: {}, rel: false, sign: false, month: 0, change: false, preset: "booking" };
  var timer = null;

  /* --------------------------------------------------------------- model */
  /* Penalty weights per factor, by direction. Example: more user availability than an approach needs never hurts
     (up: 0), but less than it needs does (down: 1). Being clearer than an iterative approach needs is a small waste. */
  var K = { clarity: { up: 0.4, down: 1 }, risk: { up: 1, down: 0.4 }, schedule: { up: 1, down: 0.4 },
    team: { up: 1, down: 1 }, users: { up: 0, down: 1 } };
  function fitOf(m, id, value) {
    var diff = value - m.ideal[id];
    var k = diff > 0 ? K[id].up : K[id].down;
    return Math.max(0, 1 - Math.abs(diff) * k / 4);
  }
  function score(m) {
    var num = 0, den = 0;
    IDS.forEach(function (id) { num += m.w[id] * fitOf(m, id, state.v[id]); den += m.w[id]; });
    var s = (den ? num / den : 0) * 80 + 10;
    if (state.rel && MODS.rel.d[m.id]) s += MODS.rel.d[m.id];
    if (!state.rel && m.id === "devops") s -= 12; /* DevOps pays off when releases to a live system are frequent */
    if (state.sign && MODS.sign.d[m.id]) s += MODS.sign.d[m.id];
    return Math.max(0, Math.min(100, Math.round(s)));
  }
  function ranked() {
    return METHODS.map(function (m) { return { m: m, s: score(m) }; }).sort(function (a, b) { return b.s - a.s; });
  }
  function reasons(m) {
    var rows = IDS.filter(function (id) { return m.w[id] > 0; }).map(function (id) {
      var f = fitOf(m, id, state.v[id]);
      return { id: id, f: f, weight: m.w[id], impact: m.w[id] * f };
    });
    var good = rows.filter(function (r) { return r.f >= 0.75; }).sort(function (a, b) { return b.impact - a.impact; }).slice(0, 3);
    var bad = rows.filter(function (r) { return r.f <= 0.5; }).sort(function (a, b) { return (b.weight * (1 - b.f)) - (a.weight * (1 - a.f)); }).slice(0, 2);
    return { good: good, bad: bad };
  }
  function factor(id) { return FACTORS[IDS.indexOf(id)]; }
  function warnings(top) {
    var v = state.v, w = [], id = top.m.id;
    var predictive = id === "waterfall" || id === "parallel";
    if (v.clarity <= 2 && v.schedule >= 4 && predictive) w.push("Fuzzy requirements plus a hard date is the classic trap for a sequential plan: the gaps surface late, when changing them is most expensive. Consider phased development so something real ships by the date.");
    if (v.clarity >= 4 && v.risk >= 4) w.push("Clear requirements but a very uncertain solution: build a throwaway technical prototype first to settle the unknown, then plan the real build.");
    if (v.team >= 4 && (id === "agile" || id === "evolutionary" || id === "devops")) w.push("Agile practices were shaped around small teams. At this size you would split into several teams and add a scaling framework or a Unified Process style structure.");
    if (v.users <= 2 && (id === "agile" || id === "evolutionary" || id === "throwaway" || id === "devops")) w.push("This choice leans on feedback from users, and the sliders say users are scarce. Name a product owner or a user proxy who can answer within a day, or the loop stalls.");
    if (v.schedule >= 4 && (id === "throwaway" || id === "up")) w.push("A tight date leaves little slack for exploration. Time-box the prototypes or the early phase hard.");
    if (state.sign && (id === "agile" || id === "devops" || id === "evolutionary")) w.push("Formal sign-offs do not rule out iteration. Agree which documents are produced at which review, and keep each review short.");
    return w;
  }
  function segAt(m, month) {
    var last = m.segs[m.segs.length - 1];
    for (var i = 0; i < m.segs.length; i++) {
      var s = m.segs[i];
      if (month >= s[0] && month < s[1]) return s;
    }
    return last;
  }
  function shipsBy(m, month) {
    return m.ships.filter(function (t) { return t <= month; }).length;
  }

  /* ---------------------------------------------------------------- build */
  var title = el("p", { "class": "widget-title", text: "Methodology picker: match the approach to the project" });
  var help = el("p", { "class": "widget-help",
    text: "Pick a Pulse Fitness situation or move the sliders. The picker ranks eight approaches and explains why. Then press Play or move the month slider to compare the pick with a plain waterfall plan." });
  var note = el("p", { "class": "mpk-note",
    text: "Teaching model: scores come from a simple fit rule, and all months, team bands and presets are illustrative assumptions, not case facts." });

  var presetSel = el("select", { "aria-label": "Pulse Fitness situation" });
  PRESETS.forEach(function (p) { presetSel.appendChild(el("option", { value: p.id, text: p.label })); });
  presetSel.appendChild(el("option", { value: "custom", text: "Custom (your own sliders)" }));
  var pre = el("div", { "class": "mpk-pre" }, [el("label", null, ["Situation: ", presetSel])]);

  var sliderEls = {}, levelEls = {};
  var grid = el("div", { "class": "mpk-grid" });
  FACTORS.forEach(function (f) {
    var id = ctx.uid("mpk");
    var lvl = el("span", { "class": "mpk-lvl", "aria-hidden": "true" });
    var inp = el("input", { type: "range", id: id, min: 1, max: 5, step: 1, value: 3, "aria-label": f.name });
    inp.addEventListener("input", function () {
      state.v[f.id] = Number(inp.value);
      state.preset = "custom"; presetSel.value = "custom";
      refresh(true);
    });
    sliderEls[f.id] = inp; levelEls[f.id] = lvl;
    grid.appendChild(el("label", { "class": "mpk-slider", "for": id }, [
      el("span", { "class": "mpk-lab", text: f.name }), lvl, inp,
      el("span", { "class": "mpk-ends" }, [el("span", { text: f.lo }), el("span", { text: f.hi })])
    ]));
  });

  var boxes = {};
  var sw = el("div", { "class": "mpk-sw" });
  Object.keys(MODS).forEach(function (k) {
    var cb = el("input", { type: "checkbox", "aria-label": MODS[k].label });
    cb.addEventListener("change", function () {
      state[k] = cb.checked; state.preset = "custom"; presetSel.value = "custom"; refresh(true);
    });
    boxes[k] = cb;
    sw.appendChild(el("label", null, [cb, el("span", { text: MODS[k].label })]));
  });

  var pickBox = el("div", { "class": "mpk-pick" });
  var whyList = el("ul", { "class": "mpk-why" });
  var warnBox = el("div");
  var bars = el("div", { "aria-label": "Fit score for each approach" });
  var out = el("div", { "class": "widget-out", "aria-live": "polite" });

  /* timeline */
  var tlWrap = el("div");
  var monthInp = el("input", { type: "range", min: 0, max: TOTAL, step: 1, value: 0, "aria-label": "Month on the timeline" });
  var monthVal = el("span", { "class": "widget-val", text: "0" });
  monthInp.addEventListener("input", function () { stopPlay(); state.month = Number(monthInp.value); drawTimeline(); });
  var playBtn = ctx.button("Play months 1 to 8", function () { startPlay(); });
  var stepBtn = ctx.button("Next month", function () { stopPlay(); state.month = state.month >= TOTAL ? 0 : state.month + 1; drawTimeline(); });
  var resetBtn = ctx.button("Reset", function () { stopPlay(); state.month = 0; drawTimeline(); });
  var chgBox = el("input", { type: "checkbox", "aria-label": "A major requirement changes in month 5" });
  chgBox.addEventListener("change", function () { state.change = chgBox.checked; drawTimeline(); });
  var tlCtl = el("div", { "class": "mpk-tl-ctl" }, [
    el("label", null, ["Month ", monthInp, monthVal]),
    stepBtn, resetBtn,
    el("label", null, [chgBox, el("span", { text: "A major requirement changes in month 5" })])
  ]);
  if (!ctx.reduced) tlCtl.insertBefore(playBtn, tlCtl.children[1]);
  var tlOut = el("div", { "class": "widget-out", "aria-live": "polite" });

  root.appendChild(el("div", null, [
    title, help, note, pre, grid, sw,
    el("div", { "class": "mpk-h", text: "Recommendation" }), pickBox, whyList, warnBox,
    el("div", { "class": "mpk-h", text: "Fit score for every approach (0 to 100)" }), bars, out,
    el("div", { "class": "mpk-h", text: "Timeline: plain waterfall against the recommendation" }), tlCtl, tlWrap, tlOut
  ]));

  /* ------------------------------------------------------------- render */
  function drawBars(r) {
    ctx.clear(bars);
    r.forEach(function (row, i) {
      bars.appendChild(el("div", { "class": "mpk-row" + (i === 0 ? " mpk-top" : "") }, [
        el("span", { "class": "mpk-name", text: row.m.name }),
        el("span", { "class": "mpk-track" }, el("span", { "class": "mpk-bar", style: { width: row.s + "%" } })),
        el("span", { "class": "mpk-score", text: String(row.s) })
      ]));
    });
  }

  function drawReasons(top) {
    var m = top.m, rs = reasons(m);
    ctx.clear(pickBox);
    pickBox.appendChild(el("div", null, [el("b", { text: m.name }), " (" + m.family + "), fit " + top.s + " of 100"]));
    var second = ranked()[1];
    pickBox.appendChild(el("div", { "class": "mpk-note", text: "Runner-up: " + second.m.name + ", fit " + second.s + ". " + (top.s - second.s <= 5 ? "The gap is small, so the sliders do not strongly separate these two; consider a mix." : "") }));
    ctx.clear(whyList);
    rs.good.forEach(function (r) {
      var f = factor(r.id);
      whyList.appendChild(el("li", { "class": "mpk-fit" }, [el("strong", { text: "Fits. " }), f.name + " (" + f.levels[state.v[r.id] - 1].toLowerCase() + ") suits this approach, because " + m.needs[r.id] + "."]));
    });
    rs.bad.forEach(function (r) {
      var f = factor(r.id);
      whyList.appendChild(el("li", { "class": "mpk-strain" }, [el("strong", { text: "Strain. " }), f.name + " (" + f.levels[state.v[r.id] - 1].toLowerCase() + ") is far from the " + f.levels[m.ideal[r.id] - 1].toLowerCase() + " this approach works best with, because " + m.needs[r.id] + "."]));
    });
    if (!rs.good.length && !rs.bad.length) whyList.appendChild(el("li", { text: "No single slider dominates. The ranking comes from several mid-range fits." }));
    ctx.clear(warnBox);
    warnings(top).forEach(function (t) { warnBox.appendChild(el("div", { "class": "mpk-warn", text: t })); });
  }

  /* timeline geometry */
  var VBW = 660, LEFT = 100, RIGHT = 648, UNIT = (RIGHT - LEFT) / TOTAL;
  function X(mth) { return LEFT + mth * UNIT; }

  function laneBlocks(g, m, y, h) {
    m.segs.forEach(function (s) {
      var x = X(s[0]), w = (s[1] - s[0]) * UNIT;
      g.appendChild(svg("rect", { "class": "mpk-seg mpk-k-" + s[4], x: x + 1, y: y, width: Math.max(w - 2, 1), height: h, rx: 4 }));
      var cap = Math.floor((w - 8) / 6.4);
      var label = s[2].length <= cap ? s[2] : (s[3].length <= cap ? s[3] : "");
      if (label) g.appendChild(svg("text", { "class": "mpk-t", x: x + w / 2, y: y + h / 2 + 4, "text-anchor": "middle" }, label));
    });
  }

  function drawTimeline() {
    var topM = ranked()[0].m;
    var A = METHODS[0];
    var B = topM.id === "waterfall" ? METHODS[5] : topM;
    var H = 224;
    var d = svg("svg", { viewBox: "0 0 " + VBW + " " + H, role: "img", "aria-label": "Timeline of " + A.name + " and " + B.name + " over eight months", style: { width: "100%", height: "auto" } });
    for (var t = 0; t <= TOTAL; t++) {
      d.appendChild(svg("line", { "class": "mpk-tick", x1: X(t), y1: 20, x2: X(t), y2: 28 }));
      d.appendChild(svg("text", { "class": "mpk-tm", x: X(t), y: 14, "text-anchor": "middle" }, String(t)));
    }
    d.appendChild(svg("text", { "class": "mpk-tm", x: LEFT - 8, y: 14, "text-anchor": "end" }, "Month"));
    var lanes = [{ m: A, y: 38 }, { m: B, y: 122 }];
    lanes.forEach(function (ln, idx) {
      var nameLines = idx === 0 ? [A.short, "(baseline)"] : [B.short, topM.id === "waterfall" ? "(contrast)" : "(pick)"];
      d.appendChild(svg("text", { "class": "mpk-tb", x: LEFT - 8, y: ln.y + 18, "text-anchor": "end" }, nameLines[0]));
      d.appendChild(svg("text", { "class": "mpk-tm", x: LEFT - 8, y: ln.y + 34, "text-anchor": "end" }, nameLines[1]));
      laneBlocks(d, ln.m, ln.y, 40);
      /* working-software dots */
      ln.m.ships.forEach(function (s) {
        d.appendChild(svg("circle", { "class": s <= state.month && state.month > 0 ? "mpk-dot-on" : "mpk-dot", cx: X(s), cy: ln.y + 54, r: 5 }));
      });
      /* change marker and rework band */
      if (state.change) {
        d.appendChild(svg("path", { "class": "mpk-chg", d: "M" + X(5) + " " + (ln.y - 4) + " l6 6 l-6 6 l-6 -6 z" }));
        var rw = ln.m.change.rework;
        if (rw > 0) d.appendChild(svg("rect", { "class": "mpk-rework", x: X(5), y: ln.y + 62, width: rw * UNIT, height: 14, rx: 3 }));
        d.appendChild(svg("text", { "class": "mpk-tm", x: X(5) + (rw > 0 ? rw * UNIT + 4 : 8), y: ln.y + 73, "text-anchor": "start" }, rw > 0 ? "rework" : "absorbed"));
      }
    });
    d.appendChild(svg("text", { "class": "mpk-tm", x: LEFT, y: H - 6, "text-anchor": "start" }, "Dots: working software in users' hands (illustrative). Filled green once reached."));
    if (state.month > 0) d.appendChild(svg("line", { "class": "mpk-cursor", x1: X(state.month), y1: 30, x2: X(state.month), y2: 204 }));
    ctx.clear(tlWrap); tlWrap.appendChild(d);
    monthInp.value = state.month; monthVal.textContent = String(state.month);

    function status(m) {
      var s = segAt(m, state.month);
      var n = shipsBy(m, state.month);
      var t = m.name + ": " + (state.month === 0 ? "starting up" : "in " + s[2].toLowerCase()) + "; working software shown to users so far: " + n + ".";
      if (state.change && state.month >= 5) t += " Change in month 5: " + m.change.text;
      return t;
    }
    tlOut.textContent = "Month " + state.month + ". " + status(A) + " " + status(B);
  }

  function stopPlay() { if (timer) { clearInterval(timer); timer = null; } playBtn.textContent = "Play months 1 to 8"; }
  function startPlay() {
    if (timer) { stopPlay(); return; }
    state.month = 0; drawTimeline();
    playBtn.textContent = "Stop";
    timer = setInterval(function () {
      if (state.month >= TOTAL) { stopPlay(); return; }
      state.month += 1; drawTimeline();
    }, 900);
  }

  function refresh() {
    FACTORS.forEach(function (f) {
      sliderEls[f.id].value = state.v[f.id];
      sliderEls[f.id].setAttribute("aria-valuetext", f.levels[state.v[f.id] - 1]);
      levelEls[f.id].textContent = state.v[f.id] + " of 5: " + f.levels[state.v[f.id] - 1];
    });
    boxes.rel.checked = state.rel; boxes.sign.checked = state.sign;
    var r = ranked();
    drawBars(r); drawReasons(r[0]);
    out.textContent = "Best fit: " + r[0].m.name + " (" + r[0].s + "), then " + r[1].m.name + " (" + r[1].s + "), then " + r[2].m.name + " (" + r[2].s + ").";
    drawTimeline();
  }

  function applyPreset(id) {
    var p = PRESETS.filter(function (x) { return x.id === id; })[0];
    if (!p) return;
    IDS.forEach(function (k) { state.v[k] = p.v[k]; });
    state.rel = p.rel; state.sign = p.sign; state.preset = id;
    refresh();
  }
  presetSel.addEventListener("change", function () {
    if (presetSel.value === "custom") { state.preset = "custom"; return; }
    applyPreset(presetSel.value);
  });

  applyPreset("booking");
});
