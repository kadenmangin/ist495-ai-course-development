/*
 * conversion-chart.js: choose a system conversion plan and compare risk, cost and time (IST 420, Week 15 Lecture A).
 *
 * What it teaches: a conversion plan is one choice on each of three axes (style: direct or parallel; location: pilot,
 * phased or simultaneous; modules: whole system or modular). No single plan wins on risk, cost and time at once, and some
 * plans are ruled out by the project's hard rules (for example no single flip).
 *
 * How a student uses it: pick the piece of PBMS being converted, pick one option per axis, set priorities with a preset or
 * sliders and set the weeks available. The widget shows ratings, average bars, an estimated duration and a ranking of all twelve
 * plans, and explains how the chosen plan fares. All ratings, week estimates and multipliers are illustrative.
 *
 * Registration: ISTW.register("conversion-chart", function (root, ctx) {...}) runs when the page loads this file.
 */
/* Conversion chart (IST 420, Week 15 Lecture A).
   A conversion plan is one choice on each of three independent axes: style (direct or parallel),
   location (pilot, phased or simultaneous) and modules (whole system or modular). Each option carries a
   typical risk, cost and time rating. The widget lets the learner:
     1. pick one option per axis and see the profile of the combined plan,
     2. set what matters most (risk, cost, time) and which piece of PBMS is being converted
        (booking, billing or equipment records), because the consequence of an error changes the weight of risk,
     3. see all twelve combinations ranked, after two Pulse hard rules remove the ones that cannot be used:
        no single flip (case packet) and a plan that fits the conversion window.
   The seven ratings follow the textbook comparison. The component-average profile, the week estimates, the
   piece multipliers and the 8-week default window (an illustrative reading of Months 7 and 8) are ILLUSTRATIVE
   assumptions made up for the exercise. The four studios, the Month 8 sunset and the no-single-flip rule come
   from the case packet. */
ISTW.register("conversion-chart", function (root, ctx) {
  // Shortcuts to the host helpers: el builds HTML elements, svg builds SVG elements.
  var el = ctx.el, svg = ctx.svg;

  // Widget styles (prefix cvc-): green/amber/red rating cells, the outline for chosen options, text styles, score bars, and the ranking table.
  ctx.css("conversion-chart",
    ".cvc-h{font-weight:600;font-size:.84rem;color:var(--ink);margin:.7rem 0 .2rem}" +
    ".cvc-illus{border:1px dashed var(--partial);background:var(--partial-bg);border-radius:8px;padding:.45rem .7rem;font-size:.82rem;color:var(--ink);margin:.3rem 0 .6rem}" +
    ".cvc-g{fill:var(--correct-bg);stroke:var(--correct);stroke-width:1.3}" +
    ".cvc-w{fill:var(--partial-bg);stroke:var(--partial);stroke-width:1.3}" +
    ".cvc-b{fill:var(--incorrect-bg);stroke:var(--incorrect);stroke-width:1.3}" +
    ".cvc-sel{fill:none;stroke:var(--accent);stroke-width:3}" +
    ".cvc-t{fill:var(--ink);font:12px system-ui,sans-serif}" +
    ".cvc-tb{fill:var(--ink);font:600 12px system-ui,sans-serif}" +
    ".cvc-tm{fill:var(--muted);font:11px system-ui,sans-serif}" +
    ".cvc-bar{fill:var(--accent)}" +
    ".cvc-track{fill:var(--surface-2);stroke:var(--line-strong);stroke-width:1}" +
    ".cvc-table{width:100%;border-collapse:collapse;margin:.4rem 0 .6rem;font-size:.8rem}" +
    ".cvc-table th,.cvc-table td{border:1px solid var(--line);padding:.25rem .35rem;text-align:left;vertical-align:middle}" +
    ".cvc-table th{background:var(--surface-2);font-weight:600}" +
    ".cvc-table td.cvc-n{text-align:center;white-space:nowrap}" +
    ".cvc-table tr.cvc-pass td.cvc-rule{background:var(--correct-bg)}" +
    ".cvc-table tr.cvc-fail td.cvc-rule{background:var(--incorrect-bg)}" +
    ".cvc-table tr.cvc-chosen td{font-weight:600;box-shadow:inset 0 0 0 9999px color-mix(in srgb,var(--accent) 12%,transparent)}" +
    ".cvc-note{font-size:.8rem;color:var(--muted);margin:.3rem 0}" +
    ".cvc-scroll{overflow-x:auto}");

  /* ------------------------------------------------------------------ data */
  // Words for the 1 to 3 ratings. Index 0 is unused. For risk and cost, 1 (Low) is the good end.
  var WORDS_RC = ["", "Low", "Medium", "High"];       /* risk and cost: 1 = good */
  // Words for the time rating: 1 (Short) is the good end.
  var WORDS_T = ["", "Short", "Medium", "Long"];      /* time: 1 = good */
  // Number of studios (from the case packet). Used to estimate how long a one-studio-at-a-time rollout takes.
  var STUDIOS = 4;                                    /* case packet: four studios */

  // The three axes of a conversion plan and their options. Each option has r, c and t = risk, cost and time ratings
  // (1 best to 3 worst) and a note explaining the trade-off. 2 x 3 x 2 gives twelve possible plans.
  var AXES = [
    { id: "style", name: "Style", ask: "How do the old and new systems overlap?", opts: [
      { id: "direct", name: "Direct", r: 3, c: 1, t: 1, note: "New on, old off at the same moment. Cheap and fast, but anything testing missed hits everyone with no fallback." },
      { id: "parallel", name: "Parallel", r: 1, c: 3, t: 3, note: "Old and new both run on the same real work until the new one is trusted. Safe, but everything is done twice." }
    ] },
    { id: "location", name: "Location", ask: "Which studios move, and when?", opts: [
      { id: "pilot", name: "Pilot", r: 1, c: 2, t: 2, note: "One studio first as a real test, then the rest if it passes. Studios run different systems for a while." },
      { id: "phased", name: "Phased", r: 2, c: 2, t: 3, note: "Studios in sequence, set by set, until all are done. Same temporary mismatch as a pilot, and it takes longer." },
      { id: "simultaneous", name: "Simultaneous", r: 3, c: 3, t: 1, note: "All studios on one date. Fast, and all the risk lands on one day." }
    ] },
    { id: "modules", name: "Modules", ask: "How much of PBMS moves at once?", opts: [
      { id: "whole", name: "Whole system", r: 3, c: 2, t: 1, note: "Everything installed in one step. Simple to understand, hard on users when the system is large." },
      { id: "modular", name: "Modular", r: 2, c: 3, t: 3, note: "One self-contained module at a time. Less to learn at once, a longer timeline and temporary interfaces." }
    ] }
  ];

  /* ILLUSTRATIVE multiplier on the weight of risk: what an error costs depends on the piece being converted. */
  // The three parts of PBMS that could be converted. mult is an illustrative multiplier on how much risk matters:
  // billing mistakes cost more (x3), equipment record mistakes cost less (x0.5).
  var PIECES = [
    { id: "booking", name: "Booking and check-in", mult: 1, why: "A wrong seat count or a lost reservation is annoying and fixable at the desk." },
    { id: "billing", name: "Membership billing", mult: 3, why: "A wrong charge costs members money and trust, so risk counts triple." },
    { id: "equipment", name: "Equipment records", mult: 0.5, why: "A wrong record is an inconvenience, so risk counts half." }
  ];

  // Priority presets. w = importance weights for [risk, cost, time], each 0 to 10 (higher means that low value matters more).
  var PRESETS = {
    bal: { label: "Balanced steering group", w: [5, 5, 5] },
    safe: { label: "Safety first", w: [10, 3, 4] },
    cheap: { label: "Cheapest", w: [4, 10, 3] },
    fast: { label: "Fastest", w: [3, 4, 10] }
  };

  // Widget state: piece = index into PIECES, pick = chosen option index on each axis, w = the three weights, win = weeks available,
  // ruleFlip and ruleWin = whether each Pulse hard rule is switched on.
  var state = { piece: 0, pick: [0, 0, 0], w: PRESETS.bal.w.slice(), win: 8, ruleFlip: true, ruleWin: true };

  /* --------------------------------------------------------------- model */
  /**
   * Return the three chosen option objects for a pick such as [0, 2, 1].
   */
  function comps(pick) { return AXES.map(function (a, i) { return a.opts[pick[i]]; }); }
  /**
   * Average one rating (key = r, c or t) over the three chosen options. Returns a number from 1 to 3.
   */
  function mean(pick, key) { var s = 0, c = comps(pick); for (var i = 0; i < c.length; i++) s += c[i][key]; return s / c.length; }

  /* ILLUSTRATIVE duration model, in weeks: a wave is one cutover (1 week direct, 3 weeks with a 2-week parallel run). */
  /**
   * Estimate how many weeks a plan takes. Pick order is [style, location, modules].
   * A parallel run makes each cutover wave 3 weeks instead of 1. Simultaneous = one wave; pilot = a pilot wave, a 2-week review, then the other
   * studios together; phased = one wave per studio. Modular plans take 50 percent longer (rounded up). Returns whole weeks.
   */
  function weeks(pick) {
    var wave = pick[0] === 1 ? 3 : 1;
    var loc = AXES[1].opts[pick[1]].id;
    var base;
    if (loc === "simultaneous") base = wave;
    else if (loc === "pilot") base = 2 * wave + 2;     /* pilot wave, a 2-week review, then the other studios together */
    else base = STUDIOS * wave;                         /* one studio per wave, one after another */
    return pick[2] === 1 ? Math.ceil(base * 1.5) : base;
  }

  /**
   * Weighted score of a plan for the current priorities (lower is better). Risk weight is multiplied by the piece multiplier.
   * Returns the weighted average of the mean risk, cost and time; 2 (neutral) if all weights are zero.
   */
  function score(pick) {
    var m = PIECES[state.piece].mult, wr = state.w[0] * m, wc = state.w[1], wt = state.w[2];
    var tot = wr + wc + wt;
    if (tot <= 0) return 2;
    return (wr * mean(pick, "r") + wc * mean(pick, "c") + wt * mean(pick, "t")) / tot;
  }

  /**
   * List the Pulse hard rules a plan breaks: the single flip (direct style with simultaneous location) and exceeding the
   * available weeks. Returns an array of short reasons, empty if the plan is allowed.
   */
  function failures(pick) {
    var f = [];
    if (state.ruleFlip && pick[0] === 0 && pick[1] === 2) f.push("single flip");
    if (state.ruleWin && weeks(pick) > state.win) f.push("over " + state.win + " weeks");
    return f;
  }

  /**
   * Readable plan name such as "Direct + Pilot + Modular".
   */
  function planName(pick) { return comps(pick).map(function (o) { return o.name; }).join(" + "); }

  /**
   * Build all twelve plans with their ratings, weeks, score and rule failures, then sort them: passing plans first,
   * then by lower score, then by fewer weeks. Returns the sorted array.
   */
  function allPlans() {
    var list = [];
    for (var a = 0; a < 2; a++) for (var b = 0; b < 3; b++) for (var c = 0; c < 2; c++) {
      var pick = [a, b, c];
      list.push({ pick: pick, name: planName(pick), r: mean(pick, "r"), c: mean(pick, "c"), t: mean(pick, "t"),
        wk: weeks(pick), s: score(pick), f: failures(pick) });
    }
    // Sort order: plans that pass both rules before those that do not; ties within 1e-9 on score fall back to fewer weeks.
    list.sort(function (x, y) {
      var fx = x.f.length ? 1 : 0, fy = y.f.length ? 1 : 0;
      if (fx !== fy) return fx - fy;
      if (Math.abs(x.s - y.s) > 1e-9) return x.s - y.s;
      return x.wk - y.wk;
    });
    return list;
  }

  /**
   * True if two picks are the same plan.
   */
  function same(a, b) { return a[0] === b[0] && a[1] === b[1] && a[2] === b[2]; }
  /**
   * Format a number with one decimal place.
   */
  function f1(n) { return n.toFixed(1); }

  /* ------------------------------------------------------------ controls */
  // Static text and the live explanation area (announced to screen readers).
  var title = el("p", { "class": "widget-title", text: "Conversion chart: risk, cost and time" });
  var help = el("p", { "class": "widget-help", text: "A plan is one option on each of three axes. Pick yours, say what matters most, and see which of the twelve combinations survive the Pulse rules and how they rank." });
  var out = el("div", { "class": "widget-out", "aria-live": "polite" });

  // Drop-down for the piece of PBMS being converted.
  var pieceSel = el("select", { "aria-label": "Piece of PBMS being converted" });
  PIECES.forEach(function (p, i) { pieceSel.appendChild(el("option", { value: String(i), text: p.name })); });
  pieceSel.addEventListener("change", function () { state.piece = Number(pieceSel.value) || 0; update(); });

  // One drop-down per axis for choosing an option.
  var axisSels = AXES.map(function (a, ai) {
    var sel = el("select", { "aria-label": a.name + ": " + a.ask });
    a.opts.forEach(function (o, oi) { sel.appendChild(el("option", { value: String(oi), text: o.name })); });
    sel.addEventListener("change", function () { state.pick[ai] = Number(sel.value) || 0; update(); });
    return sel;
  });

  // Priority preset drop-down. Moving a slider switches it to Custom priorities.
  var presetSel = el("select", { "aria-label": "Priority preset" });
  Object.keys(PRESETS).forEach(function (k) { presetSel.appendChild(el("option", { value: k, text: PRESETS[k].label })); });
  presetSel.appendChild(el("option", { value: "custom", text: "Custom priorities" }));

  /**
   * Set a slider (inside the label element made by ctx.slider) to value v and update its number display.
   */
  function setSlider(labelEl, v) {
    var inp = labelEl.querySelector("input");
    inp.value = v;
    var o = labelEl.querySelector(".widget-val");
    if (o) o.textContent = String(v);
  }
  // Three sliders, one for each of risk, cost and time importance (0 to 10).
  var NAMES = ["risk", "cost", "time"];
  var wLabels = NAMES.map(function (n, i) {
    return ctx.slider("Importance of low " + n, 0, 10, state.w[i], function (v) { state.w[i] = v; presetSel.value = "custom"; update(); });
  });
  presetSel.addEventListener("change", function () {
    var p = PRESETS[presetSel.value];
    if (!p) return;
    state.w = p.w.slice();
    wLabels.forEach(function (l, i) { setSlider(l, state.w[i]); });
    update();
  });
  // Slider for the weeks available (2 to 20, step 1).
  var winSl = ctx.slider("Weeks available for conversion", 2, 20, state.win, function (v) { state.win = v; update(); }, 1);

  /**
   * Build a checkbox (on by default) that switches state[key] on or off, for the two Pulse rules.
   */
  function check(label, key) {
    var id = ctx.uid("cvc");
    var box = el("input", { type: "checkbox", id: id });
    box.checked = true;
    box.addEventListener("change", function () { state[key] = box.checked; update(); });
    return el("label", { "for": id }, [box, label]);
  }
  var cFlip = check("Rule: no single flip (direct and simultaneous together)", "ruleFlip");
  var cWin = check("Rule: must fit the weeks available", "ruleWin");

  // Two SVG drawings and the table: grid = the seven options with their rating cells, bars = average ratings of the chosen plan,
  // table = all twelve plans ranked.
  var grid = svg("svg", { viewBox: "0 0 560 322", role: "img", "aria-label": "Risk, cost and time ratings for the seven conversion options. Your three choices are outlined." });
  var bars = svg("svg", { viewBox: "0 0 560 96", role: "img", "aria-label": "Average risk, cost and time of your plan on a scale from one to three, lower is better" });
  var table = el("table", { "class": "cvc-table" });
  var tableWrap = el("div", { "class": "cvc-scroll" }, table);
  var axisNote = el("div", { "class": "cvc-note" });

  /* -------------------------------------------------------------- render */
  /**
   * Pick the cell color class for a rating: 3 red, 2 amber, 1 green.
   */
  function ratingClass(v) { return v === 3 ? "cvc-b" : (v === 2 ? "cvc-w" : "cvc-g"); }

  /**
   * Draw the rating grid: one row per option, three colored cells (risk, cost, time), with an outline on the chosen options.
   * xs = left edges of the three columns, cw = column width.
   */
  function renderGrid() {
    ctx.clear(grid);
    var xs = [196, 322, 448], cw = 108;
    ["Risk", "Cost", "Time"].forEach(function (h, i) {
      grid.appendChild(svg("text", { "class": "cvc-tb", x: xs[i] + cw / 2, y: 16, "text-anchor": "middle" }, h));
    });
    var y = 26;
    AXES.forEach(function (a, ai) {
      grid.appendChild(svg("text", { "class": "cvc-tb", x: 6, y: y + 14 }, a.name + ": " + a.ask));
      y += 20;
      a.opts.forEach(function (o, oi) {
        grid.appendChild(svg("text", { "class": "cvc-t", x: 10, y: y + 19 }, o.name));
        var vals = [[o.r, WORDS_RC[o.r]], [o.c, WORDS_RC[o.c]], [o.t, WORDS_T[o.t]]];
        vals.forEach(function (v, i) {
          grid.appendChild(svg("rect", { "class": ratingClass(v[0]), x: xs[i], y: y + 2, width: cw, height: 24, rx: 4 }));
          grid.appendChild(svg("text", { "class": "cvc-t", x: xs[i] + cw / 2, y: y + 19, "text-anchor": "middle" }, v[1]));
        });
        if (state.pick[ai] === oi) {
          grid.appendChild(svg("rect", { "class": "cvc-sel", x: 4, y: y, width: 552, height: 28, rx: 5 }));
        }
        y += 30;
      });
      y += 4;
    });
    grid.appendChild(svg("text", { "class": "cvc-tm", x: 6, y: 316 }, "Green is better for the organization, red is worse. Outlined rows are your plan."));
  }

  /**
   * Draw three bars for the average risk, cost and time of the chosen plan. The bar length maps rating 1 to 3 onto the track
   * width (maxw), with a small minimum so the best rating is still visible.
   */
  function renderBars() {
    ctx.clear(bars);
    var pick = state.pick, x0 = 150, maxw = 340;
    var rows = [["Risk", mean(pick, "r")], ["Cost", mean(pick, "c")], ["Time", mean(pick, "t")]];
    rows.forEach(function (r, i) {
      var y = 8 + i * 28;
      bars.appendChild(svg("text", { "class": "cvc-t", x: 6, y: y + 15 }, "Plan " + r[0].toLowerCase()));
      bars.appendChild(svg("rect", { "class": "cvc-track", x: x0, y: y, width: maxw, height: 20, rx: 3 }));
      bars.appendChild(svg("rect", { "class": "cvc-bar", x: x0, y: y, width: Math.max(2, maxw * (r[1] - 1) / 2 + 2), height: 20, rx: 3 }));
      bars.appendChild(svg("text", { "class": "cvc-t", x: x0 + maxw + 8, y: y + 15 }, f1(r[1])));
    });
    bars.appendChild(svg("text", { "class": "cvc-tm", x: x0, y: 93 }, "1 is the best rating, 3 the worst. Illustrative average of the three options."));
  }

  /**
   * Draw the ranking table for the sorted list of plans. Plans that break a rule show "none" instead of a rank and the reason.
   * Each row has a Use button that selects that plan.
   */
  function renderTable(list) {
    ctx.clear(table);
    table.appendChild(el("thead", null, el("tr", null, ["Rank", "Plan", "Risk", "Cost", "Time", "Weeks", "Pulse rules", ""].map(function (h) { return el("th", { text: h }); }))));
    var body = el("tbody"), rank = 0;
    list.forEach(function (p) {
      var ok = !p.f.length;
      if (ok) rank++;
      var chosen = same(p.pick, state.pick);
      var btn = ctx.button("Use", function () {
        state.pick = p.pick.slice();
        axisSels.forEach(function (s, i) { s.value = String(state.pick[i]); });
        update();
      }, { "aria-label": "Use the plan " + p.name });
      body.appendChild(el("tr", { "class": (ok ? "cvc-pass" : "cvc-fail") + (chosen ? " cvc-chosen" : "") }, [
        el("td", { "class": "cvc-n", text: ok ? String(rank) : "none" }),
        el("td", { text: p.name + (chosen ? " (yours)" : "") }),
        el("td", { "class": "cvc-n", text: f1(p.r) }),
        el("td", { "class": "cvc-n", text: f1(p.c) }),
        el("td", { "class": "cvc-n", text: f1(p.t) }),
        el("td", { "class": "cvc-n", text: String(p.wk) }),
        el("td", { "class": "cvc-n cvc-rule", text: ok ? "Passes" : "Out: " + p.f.join(", ") }),
        el("td", { "class": "cvc-n" }, btn)
      ]));
    });
    table.appendChild(body);
  }

  /**
   * Show the note for each of the three chosen options.
   */
  function renderAxisNote() {
    ctx.clear(axisNote);
    comps(state.pick).forEach(function (o, i) {
      axisNote.appendChild(el("div", null, [el("b", { text: AXES[i].name + ", " + o.name + ": " }), o.note]));
    });
  }

  /**
   * Replace the explanation area with the given parts (a mix of elements and plain text).
   */
  function put(parts) {
    ctx.clear(out);
    parts.forEach(function (p) { out.appendChild(p && p.nodeType ? p : document.createTextNode(p)); });
  }

  /**
   * Find the passing plan with the lowest value of key (r, c or t) in the list. Returns it, or null if none pass.
   */
  function best(list, key) {
    var b = null;
    list.forEach(function (p) { if (!p.f.length && (b === null || p[key] < b[key] - 1e-9)) b = p; });
    return b;
  }

  /**
   * Write the explanation for the chosen plan: its ratings, whether it passes the rules and why, its rank among passing plans,
   * the best-fit plan for the priorities, and the best plan on each single measure.
   */
  function explain(list) {
    var mine = null, rank = 0, passing = list.filter(function (p) { return !p.f.length; });
    list.forEach(function (p) { if (same(p.pick, state.pick)) mine = p; });
    passing.forEach(function (p, i) { if (same(p.pick, state.pick)) rank = i + 1; });
    var piece = PIECES[state.piece], parts = [];
    parts.push(el("b", { text: "Your plan: " + mine.name + " (" + piece.name.toLowerCase() + "). " }));
    parts.push("Average ratings out of 3, lower is better: risk " + f1(mine.r) + ", cost " + f1(mine.c) + ", time " + f1(mine.t) + ". Estimated " + mine.wk + " weeks against " + state.win + " available. ");
    if (mine.f.length) {
      parts.push(el("span", { "class": "widget-bad", text: "It fails a Pulse rule: " + mine.f.join(" and ") + ". " }));
      parts.push(mine.f.indexOf("single flip") >= 0
        ? "Direct and simultaneous together is the single flip the case packet forbids: if it fails, every studio and every active booking is exposed at once with no fallback. "
        : "A plan that needs more calendar time than the sunset allows is not a plan, however safe it is. ");
    } else {
      parts.push(el("span", { "class": "widget-ok", text: "It passes both rules. " }));
      parts.push("Among the " + passing.length + " plans that pass, it ranks " + rank + " for these priorities. ");
    }
    if (!passing.length) {
      parts.push(el("span", { "class": "widget-bad", text: "No plan passes. " }));
      parts.push("A real analyst would go back to the sponsor: widen the window, drop a module from the first release, or agree a stopgap, instead of choosing the least-bad failure.");
      put(parts); return;
    }
    var top = passing[0];
    if (!same(top.pick, state.pick)) parts.push(el("b", { text: "Best fit for your priorities: " + top.name + " (score " + top.s.toFixed(2) + "). " }));
    else parts.push(el("b", { text: "That is also the best fit for these priorities. " }));
    var br = best(passing, "r"), bc = best(passing, "c"), bt = best(passing, "t");
    parts.push("Lowest risk among passing plans: " + br.name + " (" + f1(br.r) + "). Lowest cost: " + bc.name + " (" + f1(bc.c) + "). Shortest time: " + bt.name + " (" + f1(bt.t) + "). ");
    if (br.name !== bc.name || bc.name !== bt.name) parts.push("No single plan wins all three, which is the point of the chart. ");
    parts.push(piece.why + " Switch the piece to billing or equipment records and watch the best plan move. All week counts, multipliers and averages are illustrative.");
    put(parts);
  }

  /**
   * Recompute the plans and redraw every part of the widget.
   */
  function update() {
    var list = allPlans();
    renderGrid(); renderBars(); renderAxisNote(); renderTable(list); explain(list);
  }

  // Assemble the page: numbered steps 1 to 4, then draw the first view.
  /* -------------------------------------------------------------- layout */
  root.appendChild(el("div", null, [
    title, help,
    el("div", { "class": "cvc-illus" }, [el("b", { text: "Illustrative model. " }),
      "The seven risk, cost and time ratings follow the textbook comparison. The four studios, the Month 8 sunset and the no-single-flip rule come from the case packet. The averages, week estimates, piece multipliers and the 8-week default window are assumptions made up for this exercise."]),
    el("div", { "class": "cvc-h", text: "1. What is being converted?" }),
    el("div", { "class": "widget-controls" }, [el("label", null, ["Piece", pieceSel])]),
    el("div", { "class": "cvc-h", text: "2. Pick one option on each axis" }),
    el("div", { "class": "widget-controls" }, AXES.map(function (a, i) { return el("label", null, [a.name, axisSels[i]]); })),
    grid,
    bars,
    axisNote,
    el("div", { "class": "cvc-h", text: "3. What matters most, and the Pulse rules" }),
    el("div", { "class": "widget-controls" }, [el("label", null, ["Priorities", presetSel])]),
    el("div", { "class": "widget-controls" }, wLabels),
    el("div", { "class": "widget-controls" }, [winSl]),
    el("div", { "class": "widget-controls" }, [cFlip, cWin]),
    el("div", { "class": "cvc-h", text: "4. All twelve plans, ranked" }),
    tableWrap,
    out
  ]));
  // Draw the first view.
  update();
});
