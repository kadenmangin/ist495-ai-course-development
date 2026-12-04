/* Strategy decision tool (IST 420, Week 8 Lecture B).
   Four ways to acquire PBMS: custom build, packaged, outsourced, and a hybrid (buy booking, build equipment tracking).
   Step 1: weight seven criteria and see the weighted-matrix ranking on its own.
   Step 2: switch on hard-constraint screens (deadline, one-time budget ceiling, every in-scope capability) that a
           weighted sum cannot express, and watch the recommendation change.
   The $310,000 ceiling, the $140,000 core line, the 8-month ClassSpot deadline, the Month 4 decision point and the
   Months 7 to 8 phased conversion come from the case packet. Every option estimate, score and slip value is an
   ILLUSTRATIVE assumption made up for the exercise. */
// HOW TO USE: move the seven weight sliders (or pick a preset) and read the weighted-matrix table, the
// score bars and the timeline chart. Then tick or untick the three hard-constraint screens (deadline,
// budget ceiling, scope) and use the slip, deadline-month and overrun sliders to see which options are
// screened out and how the recommendation changes. A text summary explains the result, says how
// fragile it is, and a drop-down shows the reasoning behind each option's scores.
// HOW IT REGISTERS: ISTW.register(name, function (root, ctx)) is supplied by the shared widget runtime,
// which calls the function with root (DOM node to fill) and ctx (helpers: el and svg build elements,
// css injects a stylesheet once, uid makes unique ids, clear empties a node, slider builds a labelled
// slider). Money amounts are in thousands of dollars ($K). All figures are teaching assumptions.
ISTW.register("strategy-decision", function (root, ctx) {
  var el = ctx.el, svg = ctx.svg;

  // Inject this widget's stylesheet (sdt- prefix keeps the class names unique).
  ctx.css("strategy-decision",
    ".sdt-note{font-size:.8rem;color:var(--muted);margin:.3rem 0}" +
    ".sdt-illus{border:1px dashed var(--partial);background:var(--partial-bg);border-radius:8px;padding:.45rem .7rem;font-size:.82rem;color:var(--ink);margin:.3rem 0 .6rem}" +
    ".sdt-table{width:100%;border-collapse:collapse;margin:.4rem 0 .6rem;font-size:.82rem}" +
    ".sdt-table th,.sdt-table td{border:1px solid var(--line);padding:.3rem .4rem;text-align:left;vertical-align:top}" +
    ".sdt-table th{background:var(--surface-2);font-weight:600}" +
    ".sdt-table td.sdt-n{text-align:center;white-space:nowrap}" +
    ".sdt-dots{letter-spacing:.1em;color:var(--accent);white-space:nowrap}" +
    ".sdt-out{background:var(--incorrect-bg)}" +
    ".sdt-pass{background:var(--correct-bg)}" +
    ".sdt-tag{display:inline-block;font-size:.7rem;border:1px solid var(--line-strong);border-radius:99px;padding:0 .4rem;margin-left:.25rem;color:var(--muted)}" +
    ".sdt-bar{fill:var(--accent)}" +
    ".sdt-bar-out{fill:var(--line-strong)}" +
    ".sdt-bar-bad{fill:var(--incorrect)}" +
    ".sdt-axis{stroke:var(--ink-soft);stroke-width:1.2;fill:none}" +
    ".sdt-grid{stroke:var(--line-strong);stroke-width:1;stroke-dasharray:4 3;fill:none}" +
    ".sdt-limit{stroke:var(--incorrect);stroke-width:2;fill:none}" +
    ".sdt-t{fill:var(--ink);font:12px system-ui,sans-serif}" +
    ".sdt-tm{fill:var(--muted);font:11px system-ui,sans-serif}" +
    ".sdt-h{font-weight:600;font-size:.84rem;color:var(--ink);margin:.7rem 0 .2rem}" +
    ".sdt-why div{margin:.15rem 0}");

  // Data and constants.
  /* ------------------------------------------------------------------ data */
  var DECISION_MONTH = 4;      /* case packet timeline: design-strategy decision in Month 4 */
  var OTHER_ONE_TIME = 170;    /* $K: the case packet's one-time lines other than the core build-or-license line (310 - 140) */
  var CEILING = 310;           /* $K, case packet */

  // ILLUSTRATIVE estimates. work = months of work on the booking critical path after the decision.
  // core = one-time cost of the core build-or-license line ($K); annual = yearly running cost ($K);
  // covers = whether the option delivers every in-scope capability (packaged does not cover equipment tracking).
  /* ILLUSTRATIVE estimates. work = months of work on the booking critical path after the decision. */
  var OPTIONS = [
    { id: "custom", name: "Custom build", core: 215, annual: 52, work: 5.5, covers: true,
      sub: "all functions built by Pulse's own project team" },
    { id: "packaged", name: "Packaged", core: 75, annual: 48, work: 2.0, covers: false,
      sub: "booking platform only; equipment stays on paper" },
    { id: "outsourced", name: "Outsourced build", core: 190, annual: 50, work: 4.5, covers: true,
      sub: "fixed-price contract with an outside firm" },
    { id: "hybrid", name: "Hybrid", core: 120, annual: 58, work: 2.4, covers: true,
      sub: "buy booking, build equipment tracking" }
  ];

  // The seven weighted criteria; ask = the question shown to explain what each one measures.
  var CRITERIA = [
    { id: "fit", name: "Fit to requirements", ask: "How completely does it deliver the use cases, the Booking lifecycle with the Elite priority waitlist, and equipment tracking?" },
    { id: "time", name: "Time to value", ask: "How soon can members and staff actually use it?" },
    { id: "tco", name: "Five-year total cost", ask: "One-time cost plus five years of running cost, counting the hidden costs on both sides. Not like for like when an option leaves a requirement unmet." },
    { id: "integ", name: "Integration, three-tool gap", ask: "Does it close the gap between booking, billing and equipment records, and connect to FitBill and the payment gateway?" },
    { id: "lock", name: "Control, low lock-in", ask: "Who controls the roadmap, the prices and the data? A high score means Pulse does." },
    { id: "risk", name: "Delivery risk (high = safe)", ask: "How likely is it that the work arrives late, over cost or defective?" },
    { id: "skills", name: "Match to in-house skills", ask: "Does the option need skills Pulse has? The case describes no in-house development team." }
  ];

  // SCORES[criterion][option], 1 (poor) to 5 (strong). Option order: custom, packaged, outsourced, hybrid.
  /* SCORES[criterion][option], 1 (poor) to 5 (strong). Option order: custom, packaged, outsourced, hybrid. */
  var SCORES = [
    [5, 3, 4, 4],
    [1, 5, 2, 4],
    [1, 4, 2, 3],
    [5, 2, 4, 3],
    [5, 2, 3, 3],
    [1, 4, 2, 3],
    [1, 4, 3, 3]
  ];
  // WHY[criterion][option] = the sentence explaining each score (same order as SCORES), shown in the reasoning panel.
  var WHY = [
    ["Built exactly to the Booking state machine, the Elite priority rule and the equipment model.",
      "Booking, membership and check-in are mainstream features. Equipment tracking is not supported, and some Pulse rules may need workarounds.",
      "A vendor can build to Pulse's models, but anything missing from the specification becomes a change order.",
      "A package covers the booking core and a custom module covers equipment. Some booking rules still need configuration."],
    ["Every feature starts from zero. About 5.5 months of work after the decision means it cannot be ready when conversion starts.",
      "Configuration, data load and integration take an estimated 2 months after the decision.",
      "Choosing a firm and signing a contract takes weeks before any building starts. Estimated 4.5 months including that.",
      "Booking follows the packaged path, with a little extra for the seam. Equipment tracking is built in parallel and may arrive later."],
    ["An estimated $215K against a $140K core line, plus about $52K a year for hosting, fixes and a maintainer. Maintenance never stops.",
      "About $75K one-time and $48K a year. Hidden costs: per-studio fees that grow with Northside, integration upkeep, a workaround for equipment.",
      "About $190K fixed price plus $50K a year. Pulse also pays for contract management, change orders and knowledge transfer.",
      "About $120K one-time and $58K a year: a subscription plus a small custom module to run."],
    ["One data model across booking, membership and equipment closes the gap, and Pulse chooses how FitBill and the gateway connect.",
      "Connects through the vendor's interfaces, but equipment records stay on paper, so one of the three tools is still disconnected.",
      "Can be specified to integrate everything, but quality depends on how well Pulse states the interfaces.",
      "Booking and equipment are joined by a seam Pulse builds and owns. It closes the gap, but the seam must be maintained."],
    ["Pulse owns the code and the roadmap. The catch is key-person dependence: the people who know it can leave.",
      "The vendor sets roadmap, prices and shutdown dates. ClassSpot is the live example.",
      "Pulse can own the code if the contract says so, but the firm holds the knowledge of how it works.",
      "Locked in to the vendor for booking and free for equipment. Data export is a contract term to negotiate."],
    ["All construction risk is Pulse's: estimates, defects, security, and a team it does not have.",
      "A product already in daily use elsewhere carries far less construction risk. Remaining risk: fit gaps found late and vendor viability.",
      "Risk shifts partly to the firm on paper, but late or poor delivery still lands on members and the front desk.",
      "The deadline-critical work is the proven product. The riskier custom piece is off the critical path."],
    ["The case describes no in-house development team. This option needs one.",
      "Needs configuration and vendor-management skills that operations staff can learn. No developers required.",
      "No developers needed, but strong specification and contract skills are, and the analyst and sponsor must supply them.",
      "Needs configuration skills plus a small build team or a contractor for one module."]
  ];

  // Weight presets: seven weights (0 to 10) in the order of CRITERIA.
  var PRESETS = {
    wish: { label: "Control-and-fit wish list", w: [10, 2, 3, 9, 8, 3, 2] },
    bal: { label: "Balanced steering group", w: [7, 6, 6, 6, 4, 6, 4] },
    speed: { label: "Speed and cost first", w: [3, 10, 8, 3, 2, 7, 5] },
    integ: { label: "Close the three-tool gap", w: [6, 4, 3, 10, 4, 6, 3] }
  };

  // state = the sliders and switches: weights, slip (percent), limit (month), over (percent), the three screen
  // switches (sDead, sBudget, sCover) and opt = the option shown in the reasoning panel.
  var state = {
    weights: PRESETS.wish.w.slice(),
    slip: 0,          /* percent slip on remaining work */
    limit: 7,         /* latest month booking can be ready for phased conversion */
    over: 0,          /* percent overrun on the core line */
    sDead: true, sBudget: true, sCover: true,
    opt: 0
  };

  // The model.
  /* ---------------------------------------------------------------- model */
  // Weighted average score (1 to 5) of option oi for the weights w; 0 when every weight is zero.
  function weighted(oi, w) {
    var s = 0, t = 0;
    for (var c = 0; c < CRITERIA.length; c++) { s += w[c] * SCORES[c][oi]; t += w[c]; }
    return t > 0 ? s / t : 0;
  }
  // Project month in which option oi has booking ready: the decision month plus its work duration stretched by slip percent.
  function ready(oi, slip) { return DECISION_MONTH + OPTIONS[oi].work * (1 + slip / 100); }
  // One-time total ($K) for option oi: the other one-time lines plus the core line increased by over percent.
  function total(oi, over) { return OTHER_ONE_TIME + OPTIONS[oi].core * (1 + over / 100); }
  // Five-year cost ($K) of option oi: the (overrun-adjusted) core line plus five years of running cost.
  function tco5(oi) { return OPTIONS[oi].core * (1 + state.over / 100) + 5 * OPTIONS[oi].annual; }
  // List the hard-constraint screens option oi fails in settings s: deadline, budget and/or scope.
  // The 1e-9 below guards against floating-point rounding when a value sits exactly on the limit.
  function failures(oi, s) {
    var f = [];
    if (s.sDead && ready(oi, s.slip) > s.limit + 1e-9) f.push("deadline");
    if (s.sBudget && total(oi, s.over) > CEILING + 1e-9) f.push("budget");
    if (s.sCover && !OPTIONS[oi].covers) f.push("scope");
    return f;
  }
  // Index of the best-scoring option for weights w. With useScreens true, options that fail a screen are skipped.
  // Returns -1 when all weights are zero or every option is screened out. Ties keep the earlier option.
  function leader(w, s, useScreens) {
    var best = -1, bv = -1, tot = w.reduce(function (a, b) { return a + b; }, 0);
    if (tot === 0) return -1;
    for (var o = 0; o < OPTIONS.length; o++) {
      if (useScreens && failures(o, s).length) continue;
      var v = weighted(o, w);
      if (v > bv + 1e-9) { bv = v; best = o; }
    }
    return best;
  }
  // Format a $K amount as text, for example 215 becomes $215K.
  function money(k) { return "$" + Math.round(k) + "K"; }
  // Plain-language reasons why option oi failed the screens in list f.
  function reasonText(f, oi) {
    var s = state;
    return f.map(function (x) {
      if (x === "deadline") return "ready about Month " + ready(oi, s.slip).toFixed(1) + ", after the Month " + s.limit + " limit";
      if (x === "budget") return "one-time total " + money(total(oi, s.over)) + " against the $310K ceiling";
      return "does not deliver equipment tracking, which is in scope";
    }).join("; ");
  }
  // Five-character score picture: filled circles up to n, then empty circles.
  function dots(n) { var s = ""; for (var i = 1; i <= 5; i++) s += i <= n ? "●" : "○"; return s; }

  // Controls.
  /* ---------------------------------------------------------------- controls */
  var title = el("p", { "class": "widget-title", text: "Strategy decision tool: custom, packaged, outsourced or hybrid" });
  var help = el("p", { "class": "widget-help", text: "Pick weights, then switch the hard-constraint screens on and off. The matrix ranks by score; the screens remove options that cannot meet the deadline, the budget ceiling or the scope." });
  var out = el("div", { "class": "widget-out", "aria-live": "polite" });

  var presetSel = el("select", { "aria-label": "Weight preset" });
  Object.keys(PRESETS).forEach(function (k) { presetSel.appendChild(el("option", { value: k, text: PRESETS[k].label })); });
  presetSel.appendChild(el("option", { value: "custom", text: "Custom weights" }));

  // Weight sliders, one per criterion. Moving one switches the preset menu to Custom weights.
  var weightLabels = [];
  // Set a slider and its displayed value without firing its change handler (used when a preset is loaded).
  function setSlider(labelEl, v) {
    var inp = labelEl.querySelector("input");
    inp.value = v;
    var o = labelEl.querySelector(".widget-val");
    if (o) o.textContent = String(v);
  }
  CRITERIA.forEach(function (c, ci) {
    weightLabels.push(ctx.slider("Weight: " + c.name, 0, 10, state.weights[ci], function (v) {
      state.weights[ci] = v; presetSel.value = "custom"; update();
    }));
  });
  presetSel.addEventListener("change", function () {
    var p = PRESETS[presetSel.value];
    if (!p) return;
    state.weights = p.w.slice();
    weightLabels.forEach(function (l, i) { setSlider(l, state.weights[i]); });
    update();
  });

  // Sliders for slip (0 to 60 percent), the latest ready month (5 to 8) and the core-cost overrun (0 to 40 percent); the last argument is the step.
  var slipSl = ctx.slider("Slip on remaining work, percent", 0, 60, state.slip, function (v) { state.slip = v; update(); }, 5);
  var limitSl = ctx.slider("Latest month booking can be conversion-ready", 5, 8, state.limit, function (v) { state.limit = v; update(); }, 1);
  var overSl = ctx.slider("Overrun on the core cost line, percent", 0, 40, state.over, function (v) { state.over = v; update(); }, 5);

  // Build one screen checkbox (checked by default) that writes state[key] and redraws.
  function check(label, key) {
    var id = ctx.uid("sdt");
    var box = el("input", { type: "checkbox", id: id });
    box.checked = true;
    box.addEventListener("change", function () { state[key] = box.checked; update(); });
    return el("label", { "for": id }, [box, label]);
  }
  var cDead = check("Screen: ready in time for phased conversion", "sDead");
  var cBudget = check("Screen: one-time total within the $310K ceiling", "sBudget");
  var cCover = check("Screen: delivers every in-scope capability", "sCover");

  var optSel = el("select", { "aria-label": "Show the reasoning behind one option" });
  OPTIONS.forEach(function (o, i) { optSel.appendChild(el("option", { value: String(i), text: o.name })); });
  optSel.addEventListener("change", function () { state.opt = Number(optSel.value) || 0; update(); });

  var table = el("table", { "class": "sdt-table" });
  var barSvg = svg("svg", { viewBox: "0 0 420 150", role: "img", "aria-label": "Weighted matrix score for each option out of five" });
  var timeSvg = svg("svg", { viewBox: "0 0 420 170", role: "img", "aria-label": "Month at which booking is ready for phased conversion, for each option, against the latest acceptable month" });
  var whyBox = el("div", { "class": "sdt-why sdt-note" });

  // Render functions.
  /* ---------------------------------------------------------------- render */
  // Redraw the matrix table: scores as dots, then rows for weighted score, ready month, one-time total, five-year cost and screen result.
  function renderTable() {
    ctx.clear(table);
    var w = state.weights;
    var head = el("tr", null, [el("th", { text: "Criterion" })].concat(OPTIONS.map(function (o) { return el("th", { text: o.name }); })));
    table.appendChild(el("thead", null, head));
    var body = el("tbody");
    CRITERIA.forEach(function (c, ci) {
      var cells = [el("td", null, [c.name, el("span", { "class": "sdt-tag", text: "weight " + w[ci] })])];
      OPTIONS.forEach(function (o, oi) {
        cells.push(el("td", { "class": "sdt-n" }, el("span", { "class": "sdt-dots", role: "img", "aria-label": SCORES[ci][oi] + " out of 5", text: dots(SCORES[ci][oi]) })));
      });
      body.appendChild(el("tr", null, cells));
    });
    var tot = w.reduce(function (a, b) { return a + b; }, 0);
    body.appendChild(el("tr", null, [el("th", { text: "Weighted score (out of 5)" })].concat(OPTIONS.map(function (o, oi) {
      return el("td", { "class": "sdt-n", style: { fontWeight: "600" }, text: tot > 0 ? weighted(oi, w).toFixed(2) : "no weights" });
    }))));
    body.appendChild(el("tr", null, [el("th", { text: "Booking ready, project month" })].concat(OPTIONS.map(function (o, oi) {
      return el("td", { "class": "sdt-n", text: ready(oi, state.slip).toFixed(1) });
    }))));
    body.appendChild(el("tr", null, [el("th", { text: "One-time total (ceiling $310K)" })].concat(OPTIONS.map(function (o, oi) {
      return el("td", { "class": "sdt-n", text: money(total(oi, state.over)) });
    }))));
    body.appendChild(el("tr", null, [el("th", { text: "Five-year cost (illustrative)" })].concat(OPTIONS.map(function (o, oi) {
      return el("td", { "class": "sdt-n", text: money(tco5(oi)) });
    }))));
    body.appendChild(el("tr", null, [el("th", { text: "Screen result" })].concat(OPTIONS.map(function (o, oi) {
      var f = failures(oi, state);
      return el("td", { "class": "sdt-n " + (f.length ? "sdt-out" : "sdt-pass"), text: f.length ? "Out: " + f.join(", ") : "Passes" });
    }))));
    table.appendChild(body);
  }

  // Redraw the weighted-score bar chart; screened-out options are greyed and the recommendation is labelled.
  function renderBars() {
    ctx.clear(barSvg);
    var w = state.weights, tot = w.reduce(function (a, b) { return a + b; }, 0);
    var rec = leader(w, state, true), raw = leader(w, state, false);
    // x0 = left edge of the bars, maxw = bar width that stands for a score of 5 (SVG units).
    var x0 = 120, maxw = 230;
    barSvg.appendChild(svg("line", { "class": "sdt-axis", x1: x0, y1: 6, x2: x0, y2: 124 }));
    [1, 2, 3, 4, 5].forEach(function (g) {
      var gx = x0 + maxw * g / 5;
      barSvg.appendChild(svg("line", { "class": "sdt-grid", x1: gx, y1: 6, x2: gx, y2: 124 }));
      barSvg.appendChild(svg("text", { "class": "sdt-tm", x: gx, y: 140, "text-anchor": "middle" }, String(g)));
    });
    OPTIONS.forEach(function (o, oi) {
      var y = 10 + oi * 28, f = failures(oi, state), v = tot > 0 ? weighted(oi, w) : 0, bw = Math.max(1, maxw * v / 5);
      barSvg.appendChild(svg("text", { "class": "sdt-t", x: x0 - 8, y: y + 15, "text-anchor": "end" }, o.name));
      barSvg.appendChild(svg("rect", { "class": f.length ? "sdt-bar-out" : "sdt-bar", x: x0, y: y, width: bw, height: 20, rx: 3 }));
      var label = tot > 0 ? v.toFixed(2) : "no weights";
      if (f.length) label += "  screened out";
      else if (oi === rec) label += "  recommended";
      if (oi === raw && raw !== rec) label += "  (matrix leader)";
      barSvg.appendChild(svg("text", { "class": "sdt-t", x: Math.min(x0 + bw + 6, 250), y: y + 15 }, label));
    });
  }

  // Redraw the timeline chart: a bar from the decision month to the month booking is ready, red when later than the limit.
  function renderTime() {
    ctx.clear(timeSvg);
    // Chart geometry: X0 and X1 = left and right pixel positions for month 0 and month 12; X(m) converts a month to a position.
    var X0 = 110, X1 = 408, months = 12;
    function X(m) { return X0 + (X1 - X0) * m / months; }
    timeSvg.appendChild(svg("line", { "class": "sdt-axis", x1: X0, y1: 8, x2: X0, y2: 130 }));
    [0, 2, 4, 6, 8, 10, 12].forEach(function (m) {
      timeSvg.appendChild(svg("line", { "class": "sdt-grid", x1: X(m), y1: 8, x2: X(m), y2: 130 }));
      timeSvg.appendChild(svg("text", { "class": "sdt-tm", x: X(m), y: 144, "text-anchor": "middle" }, String(m)));
    });
    timeSvg.appendChild(svg("text", { "class": "sdt-tm", x: (X0 + X1) / 2, y: 162, "text-anchor": "middle" }, "Project month (decision at Month 4; ClassSpot sunset at Month 8)"));
    OPTIONS.forEach(function (o, oi) {
      var y = 14 + oi * 29, r = Math.min(ready(oi, state.slip), months), late = ready(oi, state.slip) > state.limit + 1e-9;
      timeSvg.appendChild(svg("text", { "class": "sdt-t", x: X0 - 8, y: y + 15, "text-anchor": "end" }, o.name));
      timeSvg.appendChild(svg("rect", { "class": late ? "sdt-bar-bad" : "sdt-bar", x: X(DECISION_MONTH), y: y, width: Math.max(2, X(r) - X(DECISION_MONTH)), height: 20, rx: 3 }));
      timeSvg.appendChild(svg("text", { "class": "sdt-t", x: Math.min(X(r) + 5, 380), y: y + 15 }, ready(oi, state.slip).toFixed(1)));
    });
    timeSvg.appendChild(svg("line", { "class": "sdt-limit", x1: X(state.limit), y1: 4, x2: X(state.limit), y2: 132 }));
    timeSvg.appendChild(svg("text", { "class": "sdt-tm", x: X(state.limit) + 3, y: 12 }, "limit " + state.limit));
  }

  // Fill the reasoning panel for the chosen option: its description and the reason behind each criterion score.
  function renderWhy() {
    ctx.clear(whyBox);
    var oi = state.opt;
    whyBox.appendChild(el("b", { text: OPTIONS[oi].name + ": " }));
    whyBox.appendChild(document.createTextNode(OPTIONS[oi].sub + ". Estimates are illustrative."));
    CRITERIA.forEach(function (c, ci) {
      whyBox.appendChild(el("div", null, [el("b", { text: c.name + " (" + SCORES[ci][oi] + "): " }), WHY[ci][oi]]));
    });
  }

  // Replace the result text with the given parts (strings or DOM nodes).
  function put(parts) {
    ctx.clear(out);
    parts.forEach(function (p) { out.appendChild(p && p.nodeType ? p : document.createTextNode(p)); });
  }

  // Write the result summary: matrix leader, options screened out, recommendation, margin, how much slip or overrun the
  // recommendation tolerates, and which single weight change would flip the pick (fragile or robust).
  function explain() {
    var w = state.weights, tot = w.reduce(function (a, b) { return a + b; }, 0);
    if (tot === 0) { put([el("b", { text: "All weights are zero. " }), "Give at least one criterion a weight above zero."]); return; }
    var raw = leader(w, state, false), rec = leader(w, state, true), parts = [];
    parts.push(el("b", { text: "Matrix alone: " + OPTIONS[raw].name + " leads at " + weighted(raw, w).toFixed(2) + ". " }));
    var gone = [];
    OPTIONS.forEach(function (o, oi) {
      var f = failures(oi, state);
      if (f.length) gone.push(o.name + " (" + reasonText(f, oi) + ")");
    });
    if (rec < 0) {
      parts.push(el("span", { "class": "widget-bad", text: "Every option fails a screen. " }));
      parts.push("Screened out: " + gone.join("; ") + ". A real analyst would go back to the sponsor and relax one constraint, for example by agreeing a stopgap for booking only, rather than pick the least-bad failure.");
      put(parts); return;
    }
    if (gone.length) parts.push("Screened out: " + gone.join("; ") + ". ");
    else parts.push("No screen removes anyone at these settings. ");
    parts.push(el("b", { text: "Recommendation: " + OPTIONS[rec].name + " at " + weighted(rec, w).toFixed(2) + ". " }));
    if (rec !== raw) {
      parts.push("The matrix and the screens disagree. " + OPTIONS[raw].name + " scores higher, but a weighted sum lets strengths such as fit or control offset a failure that cannot be offset, so a hard constraint has to be tested before the scores are compared. ");
    } else {
      parts.push("The matrix leader also passes every active screen, so the screens did not change the answer here. ");
    }
    var ranked = [];
    OPTIONS.forEach(function (o, oi) { if (!failures(oi, state).length) ranked.push({ o: oi, v: weighted(oi, w) }); });
    ranked.sort(function (a, b) { return b.v - a.v; });
    if (ranked.length > 1) parts.push("Margin over " + OPTIONS[ranked[1].o].name + ": " + (ranked[0].v - ranked[1].v).toFixed(2) + ". ");
    // tolerance of the recommended option
    /* tolerance of the recommended option */
    var o = OPTIONS[rec];
    // Percent slip the recommended option can absorb before missing the deadline month, and percent overrun before passing the ceiling.
    var slipTol = Math.floor(((state.limit - DECISION_MONTH) / o.work - 1) * 100);
    var overTol = Math.floor(((CEILING - OTHER_ONE_TIME) / o.core - 1) * 100);
    parts.push("It stays inside the deadline until the remaining work slips by about " + Math.max(slipTol, 0) + "% and inside the ceiling until the core line overruns by about " + Math.max(overTol, 0) + "%. ");
    // Fragility test: set each weight to 0 and to 10 in turn and note whether a different option would then win.
    var flips = [];
    for (var c = 0; c < CRITERIA.length; c++) {
      [0, 10].forEach(function (val) {
        if (val === w[c]) return;
        var w2 = w.slice(); w2[c] = val;
        var l2 = leader(w2, state, true);
        if (l2 !== rec && l2 >= 0) flips.push("weight on " + CRITERIA[c].name.toLowerCase() + " at " + val + " makes " + OPTIONS[l2].name + " the pick");
      });
    }
    if (flips.length) parts.push(el("span", { "class": "widget-bad", text: "Fragile on weights: " }), flips.slice(0, 2).join("; ") + ". ");
    else parts.push(el("span", { "class": "widget-ok", text: "Robust on weights: " }), "no single weight change alters the pick. ");
    parts.push("Not in any cell: vendor viability, instructors' attachment to ClassSpot, and whether the scores and estimates are right. All figures are illustrative.");
    put(parts);
  }

  // Redraw every part of the widget after any change.
  function update() {
    renderTable(); renderBars(); renderTime(); renderWhy(); explain();
  }

  // Layout: assemble the page from the controls and the output pieces, then draw the first state.
  /* ---------------------------------------------------------------- layout */
  root.appendChild(el("div", null, [
    title, help,
    el("div", { "class": "sdt-illus" }, [el("b", { text: "Illustrative model. " }),
      "The $310,000 ceiling, the $140,000 core build-or-license line, the Month 4 decision, the Month 8 deadline and phased conversion in Months 7 to 8 come from the case packet. The cost, schedule and score estimates for each option are assumptions made up for this exercise."]),
    el("div", { "class": "sdt-h", text: "1. Weights" }),
    el("div", { "class": "widget-controls" }, [el("label", null, ["Preset", presetSel])]),
    el("div", { "class": "widget-controls" }, weightLabels),
    el("div", { "class": "sdt-h", text: "2. Hard-constraint screens and uncertainty" }),
    el("div", { "class": "widget-controls" }, [cDead, cBudget, cCover]),
    el("div", { "class": "widget-controls" }, [slipSl, limitSl, overSl]),
    table,
    barSvg,
    timeSvg,
    el("div", { "class": "widget-controls" }, [el("label", null, ["Reasoning for", optSel])]),
    whyBox,
    out
  ]));
  update();
});
