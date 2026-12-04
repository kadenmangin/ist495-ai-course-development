/* Methodology picker (IST 420, Week 4 Lecture A).
   Part 1: five sliders and one checkbox describe a project; the widget scores seven
   methodologies by how close the project sits to each method's "sweet spot" and explains
   the ranking in words. Part 2: a waterfall versus agile timeline that plays out when
   users first see working software and what a late-discovered requirement costs.
   Everything is illustrative teaching logic, not measured data. No network, no libraries. */
// HOW TO USE: Part 1 - pick a Pulse Fitness workstream preset or move the five sliders (and the
// documents checkbox); a ranked bar list shows which of seven development methodologies fits best,
// with reasons. Part 2 - press Play, Step or Reset on the timeline to compare when users first see
// working software under waterfall and agile, and change the agile sprint length.
// HOW IT REGISTERS: the whole file is wrapped in an immediately-invoked function so its variables
// stay private. ISTW.register(name, function (root, ctx)) (from the shared widget runtime) calls
// back with root (the DOM node to fill) and ctx (helpers: el, svg, css, uid, clear, button, reduced).
// The last line also exports score and explain for Node, so the scoring can be unit tested.
(function () {
  "use strict";

  /* ----------------------------------------------------------------- model ---
     Factors, in order: clarity of requirements, risk, schedule pressure, team size,
     user availability. Each is 1 to 5. A method has an ideal value and a weight for
     each factor; fit = 100 minus the weighted distance from the ideal, scaled to 0..100. */
  // Factor definitions. lo / hi label the slider ends; words[0..4] describe slider values 1..5 in plain language.
  var FACTORS = [
    { key: "clarity", name: "Requirements clarity", lo: "fuzzy", hi: "stable",
      words: ["fuzzy", "mostly unclear", "partly settled", "fairly clear", "stable and clear"] },
    { key: "risk", name: "Risk and novelty", lo: "routine", hi: "high",
      words: ["routine", "modest", "moderate", "high", "very high"] },
    { key: "schedule", name: "Schedule pressure", lo: "relaxed", hi: "severe",
      words: ["relaxed", "mild", "moderate", "strong", "severe"] },
    { key: "team", name: "Team size", lo: "tiny", hi: "huge",
      words: ["1 to 4 people", "5 to 9 people", "10 to 20 people", "21 to 50 people", "more than 50 people"] },
    { key: "users", name: "User availability", lo: "rarely", hi: "embedded",
      words: ["rarely available", "seldom available", "sometimes available", "often available", "embedded with the team"] }
  ];

  // Seven methodologies. ideal = the slider value (1 to 5) each method likes best, per factor.
  // w = how much that factor matters to the method (higher weight, bigger penalty for a mismatch).
  // doc = bonus or penalty applied when signed documents are required (plan-driven methods gain, adaptive lose).
  // says = the assumption behind each factor, quoted back to the student in the explanation.
  var METHODS = [
    { id: "waterfall", name: "Waterfall", family: "structured design",
      ideal: [5, 2, 2, 3, 2], w: [3, 2, 1, 1, 1], doc: 6,
      says: [
        "requirements stable enough to freeze and sign off before any code is written",
        "few surprises, because a surprise found late is expensive to fix",
        "a date far enough away to allow a long path before anything ships",
        "a team big enough that written hand-offs between roles matter",
        "users who review documents at approval gates instead of working beside the team"] },
    { id: "parallel", name: "Parallel development", family: "structured design",
      ideal: [5, 2, 5, 4, 2], w: [3, 1, 3, 2, 1], doc: 6,
      says: [
        "requirements stable enough to split the system into independent pieces",
        "low risk that the separately built pieces will fail to fit together",
        "strong pressure to shorten delivery by building several pieces at once",
        "enough people to staff several sub-teams",
        "users who are not needed every day"] },
    { id: "phased", name: "Phased development", family: "rapid application development",
      ideal: [4, 2, 4, 3, 3], w: [2, 1, 3, 1, 2], doc: 0,
      says: [
        "a core of requirements clear enough to rank into versions",
        "modest risk, because every early version has to be usable",
        "pressure to put something useful in front of the business early",
        "a mid-sized team that can build one version while planning the next",
        "some users who can try each version and report back"] },
    { id: "evolutionary", name: "Evolutionary prototyping", family: "rapid application development",
      ideal: [3, 2, 4, 1, 5], w: [1, 1, 2, 3, 3], doc: -4,
      says: [
        "requirements clear enough to start but expected to be refined by use",
        "modest risk, since the prototype itself grows into the product",
        "pressure to get a working system in front of users quickly",
        "a very small team that can build and revise in days",
        "users who can try each revision and say what to change"] },
    { id: "throwaway", name: "Throwaway prototyping", family: "rapid application development",
      ideal: [1, 4, 2, 2, 5], w: [3, 2, 1, 1, 3], doc: -4,
      says: [
        "fuzzy requirements that a quick mock-up can clarify",
        "real uncertainty about the interface or feasibility that is cheaper to test than to argue about",
        "enough room in the schedule to build something and then discard it",
        "a small team, because prototypes are fast and disposable",
        "users who can react to a prototype every few days"] },
    { id: "agile", name: "Agile (Scrum with XP practices)", family: "adaptive",
      ideal: [2, 3, 4, 2, 5], w: [2, 1, 2, 2, 3], doc: -4,
      says: [
        "requirements that are expected to emerge and change",
        "moderate risk that short feedback loops can keep under control",
        "pressure to deliver value early and often",
        "one team of about ten people or fewer",
        "a product owner or users reachable almost every day"] },
    { id: "up", name: "Unified Process", family: "object-oriented",
      ideal: [3, 5, 3, 4, 3], w: [1, 3, 1, 2, 1], doc: 6,
      says: [
        "requirements that are partly settled, with the hardest parts still ahead",
        "high technical or business risk that deserves attention in the first iterations",
        "moderate pressure, with room for an elaboration phase before heavy building",
        "a large team that benefits from a shared architecture and shared vocabulary",
        "users who join at the review of each iteration"] }
  ];

  // One-click starting points: v = the five slider values; doc = whether signed documents are required.
  var PRESETS = [
    { id: "booking", label: "Member booking experience", v: [2, 3, 4, 2, 5], doc: false },
    { id: "billing", label: "Billing and payment integration", v: [5, 3, 3, 2, 2], doc: true },
    { id: "equipment", label: "Equipment tracking", v: [4, 1, 2, 1, 5], doc: false },
    { id: "program", label: "Whole PBMS program", v: [3, 4, 5, 3, 3], doc: false }
  ];

  // Score every method for project profile v (five values 1 to 5) and doc (true if signed documents are required).
  // Returns an array of {m, fit, raw, parts} sorted best first: fit is the rounded 0..100 score, raw the unrounded one,
  // parts the per-factor distance and cost used later for the explanation.
  function score(v, doc) {
    return METHODS.map(function (m) {
      var dist = 0, wsum = 0, parts = [];
      // Weighted distance: the largest possible distance per factor is 4 (1 versus 5), hence the 4 * wsum below.
      for (var i = 0; i < 5; i++) {
        var d = Math.abs(v[i] - m.ideal[i]);
        dist += m.w[i] * d; wsum += m.w[i];
        parts.push({ i: i, d: d, cost: m.w[i] * d, w: m.w[i] });
      }
      // Convert the weighted distance to a 0..100 percentage (100 = perfect match).
      var fit = 100 * (1 - dist / (4 * wsum));
      // Apply the signed-documents bonus or penalty, then clamp to the 0..100 range.
      if (doc) fit += m.doc;
      fit = Math.max(0, Math.min(100, fit));
      return { m: m, fit: Math.round(fit), raw: fit, parts: parts };
    }).sort(function (a, b) { return b.raw - a.raw; });
  }

  // Build the plain-language reasons for the winning method.
  // Inputs: ranked = output of score(), v = slider values, doc = documents checkbox.
  // Returns a list of {kind, text}: ok = factors that match, warn = biggest mismatches, note = documents rule or close call.
  function explain(ranked, v, doc) {
    var top = ranked[0], second = ranked[1];
    // Up to three matching factors (distance 0 or 1), most heavily weighted first.
    var good = top.parts.filter(function (p) { return p.d <= 1; })
      .sort(function (a, b) { return b.w - a.w || a.d - b.d; }).slice(0, 3);
    // Up to two worst mismatches (distance 2 or more), most costly first.
    var bad = top.parts.filter(function (p) { return p.d >= 2; })
      .sort(function (a, b) { return b.cost - a.cost; }).slice(0, 2);
    var lines = [];
    good.forEach(function (p) {
      lines.push({ kind: "ok", text: FACTORS[p.i].name + " is " + FACTORS[p.i].words[v[p.i] - 1] +
        ", and " + top.m.name + " fits that: it assumes " + top.m.says[p.i] + "." });
    });
    bad.forEach(function (p) {
      lines.push({ kind: "warn", text: "Stretch: " + FACTORS[p.i].name.toLowerCase() + " is " +
        FACTORS[p.i].words[v[p.i] - 1] + ", but " + top.m.name + " works best with " + top.m.says[p.i] + "." });
    });
    if (doc) {
      var adj = top.m.doc > 0 ? "plan-driven methods get a bonus when signed documents are required, and this one is plan-driven." :
        top.m.doc < 0 ? "signed-document requirements cost adaptive methods some points, so expect friction with the contract or regulator unless the documents are produced alongside the increments." :
          "signed-document requirements leave this method neutral.";
      lines.push({ kind: "note", text: "Documents rule: " + adj });
    }
    // If the top two methods are within 6 points, tell the student it is a close call (hybrid approach).
    var gap = top.raw - second.raw;
    if (gap < 6) {
      lines.push({ kind: "note", text: "Close call: " + top.m.name + " and " + second.m.name +
        " are within " + Math.max(1, Math.round(gap)) + " points. Treat that as a signal to split the work and use each where it fits (a hybrid)." });
    }
    return lines;
  }

  /* --------------------------------------------------------------- timeline --- */
  // Sprint lengths in weeks offered by the sprint slider (slider value 1..3 maps to index 0..2).
  var SPRINTS = [1, 2, 4];
  var TOTAL_WEEKS = 32;       /* eight months of four weeks, ending at the sunset date */
  var WF_REWORK = 6;          /* illustrative assumption: late rework in the waterfall lane */
  var WF_PHASES = [["Plan", 4], ["Analyze", 8], ["Design", 8], ["Build", 8], ["Test", 4]];

  ISTW.register("methodology-picker", function (root, ctx) {
    var el = ctx.el, svg = ctx.svg;
    // Inject this widget's stylesheet (mp- prefix keeps the class names unique).
    ctx.css("methodology-picker",
      ".mp-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(14rem,1fr));gap:.55rem .9rem;margin:.5rem 0}" +
      ".mp-ctl{display:flex;flex-direction:column;gap:.15rem;font-size:.84rem;color:var(--ink-soft)}" +
      ".mp-ctl input[type=range]{width:100%;min-width:0}" +
      ".mp-val{font-size:.8rem;color:var(--ink)}" +
      ".mp-presets{display:flex;flex-wrap:wrap;gap:.35rem;margin:.4rem 0}" +
      ".mp-check{display:flex;align-items:center;gap:.45rem;font-size:.84rem;color:var(--ink-soft);margin:.5rem 0}" +
      ".mp-row{display:grid;grid-template-columns:minmax(7rem,12rem) 1fr 2.6rem;gap:.5rem;align-items:center;margin:.25rem 0;font-size:.84rem}" +
      ".mp-track{height:.7rem;border-radius:99px;background:var(--surface-2);border:1px solid var(--line)}" +
      ".mp-fill{height:100%;border-radius:99px;background:var(--line-strong)}" +
      ".mp-top .mp-fill{background:var(--accent)}" +
      ".mp-top .mp-name{font-weight:600;color:var(--ink)}" +
      ".mp-pct{text-align:right;font-variant-numeric:tabular-nums}" +
      ".mp-why{margin:.4rem 0 0;padding-left:1.1rem}" +
      ".mp-why li{margin:.25rem 0}" +
      ".mp-ok::marker{color:var(--correct)}.mp-warn::marker{color:var(--partial)}" +
      ".mp-sub{font-family:\"Fraunces\",Georgia,serif;font-weight:600;font-size:.98rem;margin:1.1rem 0 .3rem}" +
      ".mp-ph{fill:var(--surface-2);stroke:var(--ink-soft);stroke-width:1.2}" +
      ".mp-prog{fill:color-mix(in srgb,var(--accent) 30%,var(--surface));stroke:none}" +
      ".mp-late{fill:var(--incorrect-bg);stroke:var(--incorrect);stroke-width:1.4}" +
      ".mp-fixed{fill:var(--partial-bg);stroke:var(--partial);stroke-width:1.4}" +
      ".mp-now{stroke:var(--ink);stroke-width:1.6}" +
      ".mp-sunset{stroke:var(--incorrect);stroke-width:1.4;stroke-dasharray:6 4}" +
      ".mp-t{fill:var(--ink);font:12px \"Public Sans\",system-ui,sans-serif}" +
      ".mp-tm{fill:var(--muted);font:11px \"Public Sans\",system-ui,sans-serif}" +
      ".mp-tb{fill:var(--ink);font:600 12px \"Public Sans\",system-ui,sans-serif}" +
      ".mp-prof{width:100%;border-collapse:collapse;font-size:.78rem;margin-top:.4rem}" +
      ".mp-prof th,.mp-prof td{border:1px solid var(--line);padding:.2rem .35rem;text-align:left}" +
      "details.mp-details{margin:.7rem 0 0;font-size:.84rem;color:var(--ink-soft)}" +
      "details.mp-details summary{cursor:pointer;color:var(--accent)}");

    // Widget state: v = slider values, doc = documents checkbox, sprintIdx = chosen sprint length index,
    // wk = current timeline week, timer = animation interval handle, evt = index of the last timeline event shown.
    var state = { v: [2, 3, 4, 2, 5], doc: false, sprintIdx: 1, wk: 0, timer: null, evt: -1 };

    // Part 1 controls: title, help text, preset buttons, five sliders and the documents checkbox.
    /* ------------------------------------------------------------- controls --- */
    root.appendChild(el("p", { "class": "widget-title", text: "Methodology picker and delivery timeline" }));
    root.appendChild(el("p", { "class": "widget-help",
      text: "Load a Pulse Fitness workstream or set the sliders yourself. The ranking shows how close your project sits to each method's sweet spot, with reasons. Then press Play to watch when users first see working software." }));

    var presetRow = el("div", { "class": "mp-presets", role: "group", "aria-label": "Pulse Fitness workstream presets" });
    var sliders = [];
    var grid = el("div", { "class": "mp-grid" });

    // Build one labelled slider per factor; moving it updates state and redraws the ranking.
    FACTORS.forEach(function (f, i) {
      var id = ctx.uid("mp-s");
      var val = el("span", { "class": "mp-val" });
      var inp = el("input", { type: "range", min: 1, max: 5, step: 1, value: state.v[i], id: id });
      var lab = el("label", { "for": id, text: f.name + " (1 " + f.lo + ", 5 " + f.hi + ")" });
      // Show the slider value with its plain-language description.
      function show() { val.textContent = inp.value + ": " + f.words[Number(inp.value) - 1]; }
      inp.addEventListener("input", function () { state.v[i] = Number(inp.value); show(); renderPick(); });
      show();
      sliders.push({ inp: inp, show: show });
      grid.appendChild(el("div", { "class": "mp-ctl" }, [lab, inp, val]));
    });

    var cbId = ctx.uid("mp-doc");
    var cb = el("input", { type: "checkbox", id: cbId });
    cb.addEventListener("change", function () { state.doc = cb.checked; renderPick(); });
    var cbRow = el("div", { "class": "mp-check" }, [cb,
      el("label", { "for": cbId, text: "A contract or regulator requires signed-off documents at each stage" })]);

    var bars = el("div", { "class": "mp-bars" });
    var out = el("div", { "class": "widget-out", "aria-live": "polite" });

    // Load a preset: copy its values into state, the sliders and the checkbox, then redraw the ranking.
    function loadPreset(p) {
      state.v = p.v.slice(); state.doc = p.doc; cb.checked = p.doc;
      sliders.forEach(function (s, i) { s.inp.value = state.v[i]; s.show(); });
      renderPick();
    }
    PRESETS.forEach(function (p) {
      presetRow.appendChild(ctx.button(p.label, function () { loadPreset(p); }, { "class": "chipbtn" }));
    });

    // Table inside the 'Show the scoring rules' panel: one row per method with its ideal values, weights and documents bonus.
    var profRows = METHODS.map(function (m) {
      return el("tr", null, [el("td", { text: m.name })].concat(m.ideal.map(function (x, i) {
        return el("td", { text: x + " (weight " + m.w[i] + ")" });
      })).concat([el("td", { text: m.doc > 0 ? "+" + m.doc : String(m.doc) })]));
    });
    var details = el("details", { "class": "mp-details" }, [
      el("summary", { text: "Show the scoring rules" }),
      el("p", { text: "Each method has an ideal value and a weight for every factor. Fit is 100 minus the weighted distance between your slider and the ideal, scaled so a perfect match is 100 and the worst possible mismatch is 0. When the documents box is ticked, plan-driven methods gain points and adaptive ones lose a few." }),
      el("table", { "class": "mp-prof" }, [
        el("thead", null, el("tr", null, ["Method"].concat(FACTORS.map(function (f) { return f.name; })).concat(["Documents bonus"]).map(function (h) { return el("th", { text: h }); }))),
        el("tbody", null, profRows)])
    ]);

    root.appendChild(presetRow);
    root.appendChild(grid);
    root.appendChild(cbRow);
    root.appendChild(bars);
    root.appendChild(out);
    root.appendChild(details);

    // Redraw the ranked bars and the explanation text from the current slider state.
    function renderPick() {
      var ranked = score(state.v, state.doc);
      ctx.clear(bars);
      ranked.forEach(function (r, idx) {
        bars.appendChild(el("div", { "class": "mp-row" + (idx === 0 ? " mp-top" : "") }, [
          el("span", { "class": "mp-name", text: r.m.name }),
          el("div", { "class": "mp-track", "aria-hidden": "true" }, el("div", { "class": "mp-fill", style: { width: r.fit + "%" } })),
          el("span", { "class": "mp-pct", text: r.fit + "%" })]));
      });
      var lines = explain(ranked, state.v, state.doc);
      ctx.clear(out);
      out.appendChild(el("div", null, [el("b", { text: "Best fit: " + ranked[0].m.name }),
        " (" + ranked[0].m.family + ", " + ranked[0].fit + " out of 100). Runner-up: " + ranked[1].m.name + ", " + ranked[1].fit + "."]));
      var ul = el("ul", { "class": "mp-why" });
      lines.forEach(function (l) {
        ul.appendChild(el("li", { "class": l.kind === "ok" ? "mp-ok" : l.kind === "warn" ? "mp-warn" : "", text: l.text }));
      });
      out.appendChild(ul);
    }

    // Part 2: waterfall versus agile timeline.
    /* ------------------------------------------------------------- timeline --- */
    root.appendChild(el("p", { "class": "mp-sub", text: "Timeline: when do users first see working software?" }));
    root.appendChild(el("p", { "class": "widget-help",
      text: "Same eight-month Pulse Fitness project, same fixed sunset date. Midway through, instructors will discover they need to hold spots for their regulars, but nobody can see that until they touch working software. The six-week rework in the waterfall lane is an illustrative assumption." }));

    // Sprint-length slider and the SVG canvas for the timeline.
    var spId = ctx.uid("mp-sp");
    var spVal = el("span", { "class": "mp-val" });
    var spInp = el("input", { type: "range", min: 1, max: 3, step: 1, value: state.sprintIdx + 1, id: spId });
    function spShow() { spVal.textContent = SPRINTS[state.sprintIdx] + (SPRINTS[state.sprintIdx] === 1 ? " week" : " weeks") + " per sprint"; }
    spInp.addEventListener("input", function () {
      state.sprintIdx = Number(spInp.value) - 1; spShow(); state.evt = -1; draw(state.wk);
    });
    spShow();
    var tlOut = el("div", { "class": "widget-out", "aria-live": "polite" });
    var tlSvg = svg("svg", { viewBox: "0 0 640 248", role: "img",
      "aria-label": "Two timelines over thirty-two weeks. Waterfall delivers working software for the first time at the end, at the sunset date. The agile lane delivers an increment every sprint and shows users working software in the first weeks." });
    var playBtn, stepBtn, resetBtn;
    var controls = el("div", { "class": "widget-controls" });
    var sprintCtl = el("div", { "class": "mp-ctl" }, [el("label", { "for": spId, text: "Agile sprint length" }), spInp, spVal]);

    // Key moments on the timeline in weeks: agile users see software after two sprints, waterfall users at the end of the project, then the waterfall rework finishes.
    function events() {
      var L = SPRINTS[state.sprintIdx];
      return [{ wk: 2 * L, id: "agile" }, { wk: TOTAL_WEEKS, id: "wf" }, { wk: TOTAL_WEEKS + WF_REWORK, id: "end" }];
    }
    // Narration for a timeline moment (id agile, wf, end) or the opening text when id is null.
    function message(id) {
      var L = SPRINTS[state.sprintIdx];
      if (id === "agile") return "Week " + (2 * L) + ", agile lane: the second sprint review puts working booking screens in front of instructors. They say they need to hold spots for regulars. The item goes on the backlog and is built in the next sprint, with a lower-priority item moved out to keep the date.";
      if (id === "wf") return "Week " + TOTAL_WEEKS + ", waterfall lane: testing is the first time users touch the system, and instructors raise the same need. Requirements, design and code are all signed off, so the fix reopens all three.";
      if (id === "end") return "Week " + (TOTAL_WEEKS + WF_REWORK) + ": the waterfall fix finishes " + WF_REWORK + " weeks after ClassSpot ends. The agile lane found the same need in week " + (2 * L) + " and absorbed it in one " + L + "-week sprint. Same requirement, different discovery date.";
      return "Press Play or Step. Both teams start at week zero with the same people and the same sunset date.";
    }

    // Layout numbers: X0 = left edge in SVG units, PX = SVG units per week.
    var X0 = 64, PX = 14.7;
    // Convert a week number to an x coordinate in the SVG.
    function xw(w) { return X0 + PX * w; }
    // Create an SVG element, optionally set its text, append it to parent and return it.
    function add(parent, tag, attrs, txt) {
      var n = svg(tag, attrs); if (txt != null) n.textContent = txt; parent.appendChild(n); return n;
    }
    // Draw a phase bar of dur weeks starting at week start, filled in proportion to how far week wk has progressed; optional centred label.
    function bar(parent, start, dur, y, h, cls, wk, label) {
      add(parent, "rect", { "class": "mp-ph", x: xw(start), y: y, width: Math.max(1, dur * PX - 1.5), height: h, rx: 3 });
      var done = Math.max(0, Math.min(1, (wk - start) / dur));
      if (done > 0) add(parent, "rect", { "class": cls || "mp-prog", x: xw(start), y: y, width: Math.max(0, done * (dur * PX - 1.5)), height: h, rx: 3 });
      if (label) add(parent, "text", { "class": "mp-t", x: xw(start) + (dur * PX - 1.5) / 2, y: y + h / 2 + 4, "text-anchor": "middle" }, label);
    }

    // Redraw the whole timeline for week wk: month ticks, the waterfall lane, the agile sprints, the sunset line and a 'now' marker.
    function draw(wk) {
      ctx.clear(tlSvg);
      var L = SPRINTS[state.sprintIdx];
      var g = add(tlSvg, "g", {});
      // Month ticks: eight months of four weeks each.
      for (var mth = 0; mth < 8; mth++) {
        add(g, "text", { "class": "mp-tm", x: xw(mth * 4 + 2), y: 18, "text-anchor": "middle" }, "Month " + (mth + 1));
        add(g, "line", { "class": "dg-line", x1: xw(mth * 4), y1: 24, x2: xw(mth * 4), y2: 30 });
      }
      add(g, "line", { "class": "dg-line", x1: xw(0), y1: 30, x2: xw(TOTAL_WEEKS + WF_REWORK), y2: 30 });
      /* waterfall lane */
      add(g, "text", { "class": "mp-tb", x: X0, y: 52 }, "Waterfall: one phase after another");
      var s = 0;
      WF_PHASES.forEach(function (p) { bar(g, s, p[1], 60, 34, "mp-prog", wk, p[0]); s += p[1]; });
      var wfRework = Math.max(0, Math.min(1, (wk - TOTAL_WEEKS) / WF_REWORK));
      if (wk >= TOTAL_WEEKS) {
        add(g, "rect", { "class": "mp-ph", x: xw(TOTAL_WEEKS), y: 60, width: WF_REWORK * PX, height: 34, rx: 3 });
        add(g, "rect", { "class": "mp-late", x: xw(TOTAL_WEEKS), y: 60, width: wfRework * WF_REWORK * PX, height: 34, rx: 3 });
        add(g, "text", { "class": "mp-t", x: xw(TOTAL_WEEKS + WF_REWORK / 2), y: 81, "text-anchor": "middle" }, "Rework");
        add(g, "text", { "class": "mp-tm", x: xw(TOTAL_WEEKS), y: 108, "text-anchor": "start" }, "First look at working software: week " + TOTAL_WEEKS);
      } else {
        add(g, "text", { "class": "mp-tm", x: X0, y: 108 }, "No user sees working software until testing.");
      }
      /* agile lane */
      add(g, "text", { "class": "mp-tb", x: X0, y: 140 }, "Agile: a working increment every " + L + (L === 1 ? " week" : " weeks"));
      var n = TOTAL_WEEKS / L;
      for (var i = 0; i < n; i++) {
        // The third sprint (index 2) is the one that absorbs the instructors' late request.
        var fixIdx = 2;           /* third sprint absorbs the instructors' request */
        var cls = i === fixIdx ? "mp-fixed" : "mp-prog";
        var start = i * L;
        add(g, "rect", { "class": "mp-ph", x: xw(start) + 0.5, y: 148, width: Math.max(1, L * PX - 1.5), height: 34, rx: 2 });
        var done = Math.max(0, Math.min(1, (wk - start) / L));
        if (done > 0) add(g, "rect", { "class": cls, x: xw(start) + 0.5, y: 148, width: done * Math.max(0, L * PX - 1.5), height: 34, rx: 2 });
      }
      if (L >= 2) add(g, "text", { "class": "mp-t", x: xw(2 * L + L / 2), y: 169, "text-anchor": "middle" }, "Fix");
      add(g, "text", { "class": "mp-tm", x: X0, y: 212 }, "First look at working software: week " + (2 * L) + ", then every sprint.");
      /* markers */
      var ex = xw(2 * L);
      add(g, "path", { "class": wk >= 2 * L ? "dg-accent" : "dg-box", d: "M" + ex + " 184 l5 7 l-5 7 l-5 -7 Z" });
      /* sunset and now */
      add(g, "line", { "class": "mp-sunset", x1: xw(TOTAL_WEEKS), y1: 30, x2: xw(TOTAL_WEEKS), y2: 218 });
      add(g, "text", { "class": "mp-t", x: xw(TOTAL_WEEKS), y: 238, "text-anchor": "middle" }, "ClassSpot sunset (week " + TOTAL_WEEKS + ")");
      if (wk > 0 && wk < TOTAL_WEEKS + WF_REWORK) add(g, "line", { "class": "mp-now", x1: xw(wk), y1: 30, x2: xw(wk), y2: 218 });
    }

    // Return the index of the latest timeline event reached by week wk, or -1 if none.
    function eventFor(wk) {
      var ev = events(), idx = -1;
      for (var i = 0; i < ev.length; i++) if (wk >= ev[i].wk) idx = i;
      return idx;
    }
    // Move the timeline to week wk (clamped to the valid range), redraw, and update the narration when a new event is reached.
    function advance(wk) {
      state.wk = Math.max(0, Math.min(TOTAL_WEEKS + WF_REWORK, wk));
      draw(state.wk);
      var idx = eventFor(state.wk);
      if (idx !== state.evt) {
        state.evt = idx;
        tlOut.textContent = idx < 0 ? message(null) : message(events()[idx].id);
      }
    }
    // Stop the Play animation and reset the button label.
    function stop() {
      if (state.timer) { clearInterval(state.timer); state.timer = null; }
      if (playBtn) { playBtn.textContent = "Play"; playBtn.setAttribute("aria-pressed", "false"); }
    }
    // Play / Pause toggle: advances a quarter week every 60 ms. With reduced-motion preferences it jumps to the next event instead of animating.
    function play() {
      if (state.timer) { stop(); return; }
      if (ctx.reduced) { stepEvent(); return; }
      if (state.wk >= TOTAL_WEEKS + WF_REWORK) advance(0);
      playBtn.textContent = "Pause"; playBtn.setAttribute("aria-pressed", "true");
      state.timer = setInterval(function () {
        advance(state.wk + 0.25);
        if (state.wk >= TOTAL_WEEKS + WF_REWORK) stop();
      }, 60);
    }
    // Jump straight to the next timeline event (or back to the start after the last one).
    function stepEvent() {
      stop();
      var ev = events(), next = null;
      for (var i = 0; i < ev.length; i++) if (ev[i].wk > state.wk) { next = ev[i]; break; }
      advance(next ? next.wk : 0);
      if (!next) { state.evt = -1; tlOut.textContent = message(null); }
    }

    // Create the timeline buttons and put the timeline on the page.
    playBtn = ctx.button("Play", play, { "aria-pressed": "false" });
    stepBtn = ctx.button("Step to next event", stepEvent);
    resetBtn = ctx.button("Reset", function () { stop(); state.evt = -1; advance(0); tlOut.textContent = message(null); });
    controls.appendChild(playBtn); controls.appendChild(stepBtn); controls.appendChild(resetBtn); controls.appendChild(sprintCtl);
    root.appendChild(tlSvg);
    root.appendChild(controls);
    root.appendChild(tlOut);

    renderPick();
    draw(0);
    tlOut.textContent = message(null);
  });

  // Export the pure scoring helpers when loaded under Node (used for tests); ignored in the browser.
  if (typeof module !== "undefined" && module.exports) module.exports = { score: score, explain: explain, METHODS: METHODS, FACTORS: FACTORS, PRESETS: PRESETS };
})();
