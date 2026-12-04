/*
 * feasibility-scorecard.js: weigh three Pulse Fitness options and test a business case (IST 420, Week 3 Lecture A).
 *
 * What it teaches: feasibility has several lenses (technical, economic, organizational) plus fit with the problems, and the "best" option
 * depends on how you weight them. A ranking can be fragile. The second tab shows how payback depends on benefit assumptions.
 *
 * How a student uses it: Tab 1 (Scorecard) lets them change weights (sliders or presets), turn on a rule that screens out any option scoring
 * a 1, and read the reasoning behind each score. Tab 2 (Business case model) uses sliders for the benefit assumptions and shows the payback
 * month and a 36-month cash chart. All benefit figures are illustrative assumptions; the one-time cost comes from the case packet.
 *
 * Registration: ISTW.register("feasibility-scorecard", function (root, ctx) {...}) runs when the page loads this file.
 */
/* Feasibility scorecard and Pulse Fitness business case mini-model (IST 420, Week 3 Lecture A).
   Tab 1: weight three feasibility lenses plus strategic fit, score three Pulse options, and see how the
          ranking depends on weights and on a "screen out any score of 1" rule.
   Tab 2: a payback model for the full PBMS option. The one-time cost comes from the case packet;
          every benefit figure is an ILLUSTRATIVE assumption the learner can change. */
ISTW.register("feasibility-scorecard", function (root, ctx) {
  // Shortcuts to the host helpers: el builds HTML elements, svg builds SVG elements.
  var el = ctx.el, svg = ctx.svg;

  // Widget styles (prefix fsc-): tabs, the scorecard table with dot ratings, bar chart and line chart parts, and the money table.
  ctx.css("feasibility-scorecard",
    ".fsc-tabs{display:flex;flex-wrap:wrap;gap:.4rem;margin:.2rem 0 .8rem}" +
    ".fsc-table{width:100%;border-collapse:collapse;margin:.4rem 0 .6rem}" +
    ".fsc-table th,.fsc-table td{border:1px solid var(--line);padding:.35rem .5rem;text-align:left;vertical-align:top}" +
    ".fsc-table th{background:var(--surface-2);font-weight:600}" +
    ".fsc-sub{display:block;font-weight:400;font-size:.76rem;color:var(--muted)}" +
    ".fsc-dots{letter-spacing:.12em;color:var(--accent);white-space:nowrap}" +
    ".fsc-note{font-size:.8rem;color:var(--muted);margin:.3rem 0}" +
    ".fsc-label{font-weight:600;font-size:.84rem;color:var(--ink);margin:.7rem 0 .2rem}" +
    ".fsc-bar{fill:var(--accent)}" +
    ".fsc-bar-out{fill:var(--line-strong)}" +
    ".fsc-axis{stroke:var(--ink-soft);stroke-width:1.2;fill:none}" +
    ".fsc-grid{stroke:var(--line-strong);stroke-width:1;stroke-dasharray:4 3;fill:none}" +
    ".fsc-curve{stroke:var(--accent);stroke-width:2.6;fill:none}" +
    ".fsc-curve-weak{stroke:var(--ink-soft);stroke-width:2;stroke-dasharray:6 4;fill:none}" +
    ".fsc-dot{fill:var(--surface);stroke:var(--accent);stroke-width:2.4}" +
    ".fsc-t{fill:var(--ink);font:12px system-ui,sans-serif}" +
    ".fsc-tm{fill:var(--muted);font:11px system-ui,sans-serif}" +
    ".fsc-tag{display:inline-block;font-size:.72rem;border:1px solid var(--line-strong);border-radius:99px;padding:0 .45rem;margin-left:.3rem;color:var(--muted)}" +
    ".fsc-illus{border:1px dashed var(--partial);background:var(--partial-bg);border-radius:8px;padding:.45rem .7rem;font-size:.82rem;color:var(--ink);margin:.3rem 0 .6rem}" +
    ".fsc-lines{width:100%;border-collapse:collapse;font-size:.84rem;margin:.4rem 0}" +
    ".fsc-lines td{padding:.15rem .4rem;border-bottom:1px solid var(--line)}" +
    ".fsc-lines td:last-child{text-align:right;white-space:nowrap}");

  /* ------------------------------------------------------------------ data */
  // The three options Pulse can choose between, with a rough cost shown under each name.
  var OPTIONS = [
    { name: "Do nothing", cost: "about $0 now" },
    { name: "Stopgap app swap", cost: "about $20K to $30K" },
    { name: "Full PBMS", cost: "about $310K one-time" }
  ];
  // The four criteria each option is scored on: three feasibility lenses (technical, economic, organizational) and one selection criterion (fit
  // with the problems). ask = the question each criterion answers.
  var CRITERIA = [
    { id: "tech", name: "Technical feasibility", tag: "lens", ask: "Can it be built or bought, with obtainable skills, in time?" },
    { id: "econ", name: "Economic feasibility", tag: "lens", ask: "Do benefits plausibly justify the cost?" },
    { id: "org", name: "Organizational feasibility", tag: "lens", ask: "Will sponsors and users accept and use it?" },
    { id: "fit", name: "Fit with the problems", tag: "selection criterion", ask: "Does it address the deadline, booking chaos, equipment visibility and growth?" }
  ];
  // Row order matches CRITERIA, column order matches OPTIONS. For example SCORES[0][2] is Full PBMS on technical feasibility (3).
  /* SCORES[criterion][option], 1 (poor) to 5 (strong). Analyst judgments for the exercise. */
  var SCORES = [[5, 5, 3], [2, 3, 4], [1, 3, 3], [1, 2, 5]];
  // The reasoning for each score, in the same [criterion][option] order as SCORES. Shown when the student picks a criterion in the reasoning drop-down.
  var WHY = [
    ["Nothing to build, so it is technically trivial. That is why it looks attractive.",
      "Swapping one consumer booking app for another needs very little integration.",
      "Real but manageable risk: the build-or-buy decision is still open and the payment gateway integration is unproven."],
    ["Near zero spend now, but no benefits, and the booking system disappears at Month 8.",
      "Cheap now, but the cost is deferred rather than avoided: it likely needs replacing as Pulse grows to five or six studios.",
      "About $310,000 one-time. Payback is plausible only if the benefit estimates hold, which is the biggest assumption."],
    ["Fails the moment ClassSpot shuts off: front desk, instructors and members have no way to book.",
      "Low disruption in the short term, but the front desk still juggles disconnected tools.",
      "The sponsor is committed, but instructors are attached to ClassSpot and front-desk turnover makes training a real constraint. A change budget and phased rollout help."],
    ["Addresses none of the four problems: the deadline, booking chaos, equipment visibility or growth.",
      "Handles the deadline for booking only. Equipment visibility and the three-tool problem remain.",
      "Addresses the deadline, booking chaos, equipment visibility and the Northside growth constraint."]
  ];
  // Weight presets. w = the weight (0 to 10) for each criterion in CRITERIA order (technical, economic, organizational, fit).
  var PRESETS = {
    equal: { label: "Equal weights", w: [5, 5, 5, 5] },
    tech: { label: "Technical-first view", w: [9, 4, 2, 1] },
    adopt: { label: "Adoption-first view", w: [3, 3, 9, 5] },
    fit: { label: "Problem-fit-first view", w: [2, 4, 3, 9] }
  };

  // Widget state: tab = which view is open, weights = current criterion weights, screen = whether the "screen out any 1" rule is on,
  // why = criterion index shown in the reasoning box. The last line holds the business case inputs (illustrative except the case cost).
  var state = {
    tab: "score",
    weights: PRESETS.equal.w.slice(),
    screen: false,
    why: 0,
    /* model inputs (illustrative except the case cost) */
    kept: 150, dues: 95, noshow: 7, hours: 45, real: 100, over: 0, host: 3000
  };

  /* ---------------------------------------------------------------- helpers */
  /**
   * Format a number as dollars with thousands separators, for example 12345 becomes "$12,345" and negative numbers get a leading minus.
   * The regex inserts a comma before every group of three digits that is followed by nothing but more digits.
   */
  function money(n) {
    var r = Math.round(n), s = Math.abs(r).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return (r < 0 ? "-$" : "$") + s;
  }
  /**
   * Draw a rating as five circles, n of them filled (for example 3 becomes three filled and two empty).
   */
  function dots(n) {
    var s = "";
    for (var i = 1; i <= 5; i++) s += i <= n ? "●" : "○";
    return s;
  }
  /**
   * Set a slider (inside the label element made by ctx.slider) to value v and update its number display.
   */
  function setSlider(labelEl, v) {
    var inp = labelEl.querySelector("input");
    inp.value = v;
    var out = labelEl.querySelector(".widget-val");
    if (out) out.textContent = String(v);
  }

  /* ------------------------------------------------------------- scorecard */
  /**
   * Weighted average score (1 to 5) of option oi for the weights w. Returns 0 if all weights are zero.
   */
  function weighted(oi, w) {
    var sum = 0, tot = 0;
    for (var c = 0; c < CRITERIA.length; c++) { sum += w[c] * SCORES[c][oi]; tot += w[c]; }
    return tot > 0 ? sum / tot : 0;
  }
  /**
   * True if option oi scores a 1 on any criterion (it would be screened out by the screening rule).
   */
  function screened(oi) {
    for (var c = 0; c < CRITERIA.length; c++) if (SCORES[c][oi] === 1) return true;
    return false;
  }
  /**
   * Index of the option with the highest weighted score. If screen is true, screened-out options are skipped.
   * Returns -1 when all weights are zero or every option is screened out. The 1e-9 keeps an earlier option in a tie.
   */
  function leader(w, screen) {
    var tot = w.reduce(function (a, b) { return a + b; }, 0);
    if (tot === 0) return -1;
    var best = -1, bv = -1;
    for (var o = 0; o < OPTIONS.length; o++) {
      if (screen && screened(o)) continue;
      var v = weighted(o, w);
      if (v > bv + 1e-9) { bv = v; best = o; }
    }
    return best;
  }

  // Build the scorecard tab: the table of dot ratings, the weight preset and slider controls, the screening checkbox, the bar chart and the reasoning drop-down.
  var scoreWrap = el("div");
  var weightLabels = [];
  var presetSel = el("select", { "aria-label": "Weight preset" });
  Object.keys(PRESETS).forEach(function (k) { presetSel.appendChild(el("option", { value: k, text: PRESETS[k].label })); });
  presetSel.appendChild(el("option", { value: "custom", text: "Custom weights" }));
  var screenBox = el("input", { type: "checkbox", id: ctx.uid("fsc-screen") });
  var whySel = el("select", { "aria-label": "Show the reasoning behind one criterion" });
  CRITERIA.forEach(function (c, i) { whySel.appendChild(el("option", { value: String(i), text: c.name })); });

  var table = el("table", { "class": "fsc-table" });
  var head = el("tr", null, [el("th", { text: "Criterion" })].concat(OPTIONS.map(function (o) {
    return el("th", null, [o.name, el("span", { "class": "fsc-sub", text: o.cost })]);
  })));
  table.appendChild(el("thead", null, head));
  var tbody = el("tbody");
  CRITERIA.forEach(function (c, ci) {
    var cells = [el("td", null, [c.name, el("span", { "class": "fsc-tag", text: c.tag })])];
    OPTIONS.forEach(function (o, oi) {
      cells.push(el("td", null, el("span", { "class": "fsc-dots", role: "img", "aria-label": SCORES[ci][oi] + " out of 5", text: dots(SCORES[ci][oi]) })));
    });
    tbody.appendChild(el("tr", null, cells));
  });
  table.appendChild(tbody);

  var whyBox = el("div", { "class": "fsc-note" });
  var barSvg = svg("svg", { viewBox: "0 0 420 150", role: "img", "aria-label": "Weighted score for each option out of five" });

  /**
   * Draw one bar per option for its weighted score (out of 5). Screened-out options get a grey bar. The leader is marked.
   */
  function renderBars() {
    ctx.clear(barSvg);
    var w = state.weights, tot = w.reduce(function (a, b) { return a + b; }, 0);
    var lead = leader(w, state.screen);
    var x0 = 130, maxw = 240;
    barSvg.appendChild(svg("line", { "class": "fsc-axis", x1: x0, y1: 8, x2: x0, y2: 120 }));
    [1, 2, 3, 4, 5].forEach(function (g) {
      var gx = x0 + maxw * g / 5;
      barSvg.appendChild(svg("line", { "class": "fsc-grid", x1: gx, y1: 8, x2: gx, y2: 120 }));
      barSvg.appendChild(svg("text", { "class": "fsc-tm", x: gx, y: 136, "text-anchor": "middle" }, String(g)));
    });
    OPTIONS.forEach(function (o, oi) {
      var y = 14 + oi * 36, out = state.screen && screened(oi);
      var v = tot > 0 ? weighted(oi, w) : 0;
      barSvg.appendChild(svg("text", { "class": "fsc-t", x: x0 - 8, y: y + 17, "text-anchor": "end" }, o.name));
      barSvg.appendChild(svg("rect", { "class": out ? "fsc-bar-out" : "fsc-bar", x: x0, y: y, width: Math.max(1, maxw * v / 5), height: 24, rx: 3 }));
      var label = out ? "screened out" : (tot > 0 ? v.toFixed(2) : "no weights");
      if (oi === lead) label += "  (leader)";
      barSvg.appendChild(svg("text", { "class": "fsc-t", x: x0 + Math.max(1, maxw * v / 5) + 6, y: y + 17 }, label));
    });
  }

  /**
   * Build the text under the chart: the leader and its margin, which options were screened out, and a fragility test.
   * The test tries setting each single weight to 0 and to 10; if any such change makes a different option the leader, the ranking is called fragile.
   * Returns an array of elements and strings.
   */
  function scoreOut() {
    var w = state.weights, tot = w.reduce(function (a, b) { return a + b; }, 0);
    var out = [];
    if (tot === 0) return [el("b", { text: "All weights are zero. " }), "Give at least one criterion a weight above zero."];
    var lead = leader(w, state.screen);
    if (lead < 0) return [el("b", { text: "Every option was screened out. " }), "A real analyst would rescope an option rather than accept that outcome."];
    var ranked = [];
    for (var o = 0; o < OPTIONS.length; o++) if (!(state.screen && screened(o))) ranked.push({ o: o, v: weighted(o, w) });
    ranked.sort(function (a, b) { return b.v - a.v; });
    out.push(el("b", { text: "Leader: " + OPTIONS[lead].name + " at " + ranked[0].v.toFixed(2) + " out of 5. " }));
    if (ranked.length > 1) out.push("Margin over " + OPTIONS[ranked[1].o].name + ": " + (ranked[0].v - ranked[1].v).toFixed(2) + ". ");
    if (state.screen) {
      var gone = OPTIONS.filter(function (o, i) { return screened(i); }).map(function (o) { return o.name; });
      if (gone.length) out.push("Screened out for scoring a 1: " + gone.join(", ") + ". ");
    }
    var flips = [];
    for (var c = 0; c < CRITERIA.length; c++) {
      [0, 10].forEach(function (val) {
        if (val === w[c]) return;
        var w2 = w.slice(); w2[c] = val;
        var l2 = leader(w2, state.screen);
        if (l2 !== lead && l2 >= 0) flips.push("weight on " + CRITERIA[c].name.toLowerCase() + " at " + val + " makes " + OPTIONS[l2].name + " the leader");
      });
    }
    if (flips.length) out.push(el("span", { "class": "widget-bad", text: "Fragile ranking: " }), flips.slice(0, 2).join("; ") + ".");
    else out.push(el("span", { "class": "widget-ok", text: "Robust ranking: " }), "no single weight change moves the lead.");
    return out;
  }

  /**
   * Redraw the scorecard tab: bars, the reasoning for the chosen criterion and the result text.
   */
  function renderScore() {
    renderBars();
    var wc = state.why;
    ctx.clear(whyBox);
    whyBox.appendChild(el("b", { text: CRITERIA[wc].name + ": " }));
    whyBox.appendChild(document.createTextNode(CRITERIA[wc].ask));
    OPTIONS.forEach(function (o, oi) {
      whyBox.appendChild(el("div", null, [el("b", { text: o.name + " (" + SCORES[wc][oi] + "): " }), WHY[wc][oi]]));
    });
    setOut(scoreOut());
  }

  /**
   * Switch the preset drop-down to Custom weights (called when a slider is moved).
   */
  function markCustom() { presetSel.value = "custom"; }
  CRITERIA.forEach(function (c, ci) {
    var lab = ctx.slider("Weight: " + c.name, 0, 10, state.weights[ci], function (v) {
      state.weights[ci] = v; markCustom(); update();
    });
    weightLabels.push(lab);
  });
  presetSel.addEventListener("change", function () {
    var p = PRESETS[presetSel.value];
    if (!p) return;
    state.weights = p.w.slice();
    weightLabels.forEach(function (l, i) { setSlider(l, state.weights[i]); });
    update();
  });
  screenBox.addEventListener("change", function () { state.screen = screenBox.checked; update(); });
  whySel.addEventListener("change", function () { state.why = Number(whySel.value) || 0; update(); });

  scoreWrap.appendChild(el("p", { "class": "fsc-note", text: "Scores are the analyst's judgments from the case packet (1 is poor, 5 is strong). The weights are the decision you control." }));
  scoreWrap.appendChild(table);
  scoreWrap.appendChild(el("div", { "class": "widget-controls" }, [el("label", null, ["Weights", presetSel])]));
  scoreWrap.appendChild(el("div", { "class": "widget-controls" }, weightLabels));
  scoreWrap.appendChild(el("div", { "class": "widget-controls" }, [el("label", { "for": screenBox.id }, [screenBox, "Screen out any option that scores a 1 on any criterion"])]));
  scoreWrap.appendChild(barSvg);
  scoreWrap.appendChild(el("div", { "class": "widget-controls" }, [el("label", null, ["Reasoning for", whySel])]));
  scoreWrap.appendChild(whyBox);

  // Constants for the business case. The first and last two come from the case packet; the value of a refilled seat and the desk labor rate are made-up assumptions.
  /* ------------------------------------------------------------ model tab */
  var SEATS_PER_WEEK = 3200;        /* about 160 classes a week at an average capacity of 20 (case packet) */
  var BASE_NOSHOW = 12;             /* current no-show rate, case packet */
  var SEAT_VALUE = 6;               /* illustrative: value of one refilled seat */
  var DESK_RATE = 20;               /* illustrative: loaded cost per front-desk hour */
  var ONE_TIME = 310000;            /* case packet one-time budget ceiling */

  /**
   * Compute the monthly benefits and the payback for the current slider values.
   * realPct = percent of the estimated benefits that actually arrive.
   * Benefits per month: dues from members kept (kept x dues), seats refilled by a working waitlist (seats freed by a lower no-show rate x value per seat,
   * converted from weeks to months by 52/12), and front-desk time saved. The net benefit subtracts monthly hosting; payback = one-time cost / net benefit.
   * Returns an object with each figure; payback is Infinity when the net benefit is not positive.
   */
  function compute(realPct) {
    var s = state;
    var retained = s.kept * s.dues;
    var seats = SEATS_PER_WEEK * Math.max(0, BASE_NOSHOW - s.noshow) / 100;
    var noshow = seats * SEAT_VALUE * 52 / 12;
    var desk = s.hours * DESK_RATE * 52 / 12;
    var gross = (retained + noshow + desk) * realPct / 100;
    var net = gross - s.host;
    var cost = ONE_TIME * (1 + s.over / 100);
    return { retained: retained, noshow: noshow, desk: desk, gross: gross, net: net, cost: cost,
      payback: net > 0 ? cost / net : Infinity, real: realPct };
  }

  // Build the business case tab: a line chart of cumulative net cash and a table of monthly figures. The sliders change the assumptions.
  var modelWrap = el("div");
  var chart = svg("svg", { viewBox: "0 0 420 190", role: "img", "aria-label": "Cumulative net cash over 36 months after go-live" });
  var lines = el("table", { "class": "fsc-lines" });
  // One slider per assumption: members kept, average dues, no-show rate, desk hours saved, share of benefits arriving, cost overrun, monthly hosting.
  var modelSliders = [
    ctx.slider("Members kept who would have left", 0, 400, state.kept, function (v) { state.kept = v; update(); }, 10),
    ctx.slider("Average monthly dues in dollars", 60, 140, state.dues, function (v) { state.dues = v; update(); }, 5),
    ctx.slider("No-show rate after PBMS in percent", 5, 12, state.noshow, function (v) { state.noshow = v; update(); }),
    ctx.slider("Front-desk hours saved per week", 0, 100, state.hours, function (v) { state.hours = v; update(); }, 5),
    ctx.slider("Share of benefits that arrive in percent", 30, 100, state.real, function (v) { state.real = v; update(); }, 5),
    ctx.slider("One-time cost overrun in percent", 0, 40, state.over, function (v) { state.over = v; update(); }, 5),
    ctx.slider("Monthly hosting and subscription in dollars", 0, 8000, state.host, function (v) { state.host = v; update(); }, 250)
  ];

  /**
   * Draw the cumulative cash line for the current assumptions (solid) and for the case where only 60 percent of benefits arrive (dashed),
   * over 36 months, plus the table of monthly figures. X and Y convert months and dollars to drawing coordinates.
   */
  function renderModel() {
    var r = compute(state.real);
    var weak = compute(60);
    var months = 36;
    var vals = [-r.cost, -r.cost + r.net * months, -weak.cost + weak.net * months, 0];
    var lo = Math.min.apply(null, vals), hi = Math.max.apply(null, vals);
    var pad = (hi - lo) * 0.08 || 1; lo -= pad; hi += pad;
    var X0 = 52, X1 = 408, Y0 = 12, Y1 = 150;
    function X(m) { return X0 + (X1 - X0) * m / months; }
    function Y(v) { return Y1 - (Y1 - Y0) * (v - lo) / (hi - lo); }
    ctx.clear(chart);
    chart.appendChild(svg("line", { "class": "fsc-grid", x1: X0, y1: Y(0), x2: X1, y2: Y(0) }));
    chart.appendChild(svg("line", { "class": "fsc-axis", x1: X0, y1: Y0, x2: X0, y2: Y1 }));
    chart.appendChild(svg("line", { "class": "fsc-axis", x1: X0, y1: Y1, x2: X1, y2: Y1 }));
    chart.appendChild(svg("text", { "class": "fsc-tm", x: X0 - 5, y: Y(0) + 4, "text-anchor": "end" }, "$0"));
    chart.appendChild(svg("text", { "class": "fsc-tm", x: X0 - 5, y: Y(vals[1]) + 4, "text-anchor": "end" }, money(vals[1] / 1000).replace(/,/g, "") + "K"));
    [0, 12, 24, 36].forEach(function (m) {
      chart.appendChild(svg("text", { "class": "fsc-tm", x: X(m), y: Y1 + 14, "text-anchor": "middle" }, String(m)));
    });
    chart.appendChild(svg("text", { "class": "fsc-tm", x: (X0 + X1) / 2, y: Y1 + 30, "text-anchor": "middle" }, "Months after go-live (illustrative)"));
    chart.appendChild(svg("line", { "class": "fsc-curve-weak", x1: X(0), y1: Y(-weak.cost), x2: X(months), y2: Y(-weak.cost + weak.net * months) }));
    chart.appendChild(svg("line", { "class": "fsc-curve", x1: X(0), y1: Y(-r.cost), x2: X(months), y2: Y(-r.cost + r.net * months) }));
    if (isFinite(r.payback) && r.payback <= months)
      chart.appendChild(svg("circle", { "class": "fsc-dot", cx: X(r.payback), cy: Y(0), r: 5 }));
    chart.appendChild(svg("text", { "class": "fsc-tm", x: X1, y: Y1 + 30, "text-anchor": "end" }, "dashed: only 60% of benefits"));

    ctx.clear(lines);
    function row(a, b, bold) {
      lines.appendChild(el("tr", null, [el("td", bold ? { style: { fontWeight: "600" } } : null, a), el("td", bold ? { style: { fontWeight: "600" } } : null, b)]));
    }
    row("Dues kept (members kept x dues), per month", money(r.retained));
    row("Seats refilled by a working waitlist, per month", money(r.noshow));
    row("Front-desk time saved, per month", money(r.desk));
    row("Benefits that arrive (" + state.real + "%), per month", money(r.gross));
    row("Hosting and subscription, per month", "-" + money(state.host).replace("-", ""));
    row("Net benefit per month", money(r.net), true);
    row("One-time cost (case $310,000 plus overrun)", money(r.cost));
  }

  /**
   * Build the text under the model: payback in months and net after 36 months, how believable the members-kept figure is
   * (as a share of about 9,000 members), and the 60 percent case. Returns an array of elements and strings.
   */
  function modelOut() {
    var r = compute(state.real), weak = compute(60);
    var pct = (state.kept / 9000 * 100).toFixed(1);
    var out = [];
    if (isFinite(r.payback)) {
      out.push(el("b", { text: "Payback about " + r.payback.toFixed(1) + " months after go-live. " }));
      out.push("Net after 36 months: " + money(-r.cost + r.net * 36) + ". ");
    } else {
      out.push(el("b", { "class": "widget-bad", text: "No payback: " }), "monthly net benefit is zero or negative. ");
    }
    out.push("Keeping " + state.kept + " members is " + pct + "% of about 9,000, so judge whether that is believable. ");
    if (state.real !== 60) {
      out.push(isFinite(weak.payback) ? "If only 60% of benefits arrive, payback stretches to " + weak.payback.toFixed(1) + " months. " : "If only 60% of benefits arrive, there is no payback. ");
    }
    out.push("All benefit figures are illustrative assumptions.");
    return out;
  }

  modelWrap.appendChild(el("div", { "class": "fsc-illus" }, [el("b", { text: "Illustrative model. " }),
    "The $310,000 one-time cost, the 12% no-show rate, about 160 classes a week, average capacity of 20 and about 9,000 members come from the case packet. " +
    "Dues, the value of a refilled seat ($6), desk labor ($20 an hour) and every slider value are assumptions made up for this exercise."]));
  modelWrap.appendChild(el("div", { "class": "widget-controls" }, modelSliders));
  modelWrap.appendChild(chart);
  modelWrap.appendChild(lines);

  // The shell: title, tab buttons, the panel that shows one tab at a time and the shared result area.
  /* ------------------------------------------------------------------ shell */
  var title = el("p", { "class": "widget-title", text: "Feasibility scorecard and PBMS business case" });
  var help = el("p", { "class": "widget-help" });
  var out = el("div", { "class": "widget-out", "aria-live": "polite" });
  var panel = el("div");
  var tabScore = ctx.button("1. Scorecard", function () { state.tab = "score"; update(); }, { "aria-pressed": "true" });
  var tabModel = ctx.button("2. Business case model", function () { state.tab = "model"; update(); }, { "aria-pressed": "false" });

  /**
   * Replace the result text with the given parts (a mix of elements and plain text).
   */
  function setOut(parts) {
    ctx.clear(out);
    parts.forEach(function (p) { out.appendChild(p && p.nodeType ? p : document.createTextNode(p)); });
  }

  /**
   * Redraw for the current tab: update tab button states and help text, put the right panel in place and refresh its content.
   */
  function update() {
    var s = state.tab === "score";
    tabScore.setAttribute("aria-pressed", String(s));
    tabModel.setAttribute("aria-pressed", String(!s));
    help.textContent = s ?
      "Change the weights, try a preset, and tick the screening rule. Watch whether the leading option holds." :
      "Move the sliders and watch the payback month move. The benefit figures are assumptions, so test how fragile they are.";
    ctx.clear(panel);
    panel.appendChild(s ? scoreWrap : modelWrap);
    if (s) renderScore(); else { renderModel(); setOut(modelOut()); }
  }

  root.appendChild(el("div", null, [title, help, el("div", { "class": "fsc-tabs", role: "group", "aria-label": "Choose a view" }, [tabScore, tabModel]), panel, out]));
  // Show the first tab.
  update();
});
