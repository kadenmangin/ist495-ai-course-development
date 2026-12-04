/* Conversion strategy chart (IST 420, Week 15 Lecture A).
   The course compares seven conversion strategies in three groups: style (direct, parallel), location
   (pilot, phased, simultaneous) and modules (whole system, modular). Each is rated Low / Medium / High on
   three measures: risk, cost and time (time is Short / Medium / Long). Lower is better on every measure.
   Idea taught: no strategy wins on all three measures, so the best choice depends on how much each measure
   matters for the thing being converted, and the three groups are three separate decisions that combine.
   The learner picks what is being converted (each choice sets weights for risk, cost and time), can move the
   weights, and can switch on a hard rule from the case packet that screens out an option no matter how well
   it scores. The ratings are the course's relative ratings, not measurements. The scenario weights are
   ILLUSTRATIVE assumptions made up for the exercise. The hard rule (live bookings must not be converted in a
   single flip: conversion is phased or parallel-run) comes from the Pulse Fitness case packet. */
ISTW.register("conversion-chart", function (root, ctx) {
  var el = ctx.el;

  ctx.css("conversion-chart",
    ".cvc-note{font-size:.8rem;color:var(--muted);margin:.3rem 0}" +
    ".cvc-weights{display:flex;flex-wrap:wrap;gap:.4rem 1.2rem;margin:.5rem 0}" +
    ".cvc-weights label{font-size:.84rem;color:var(--ink-soft);display:flex;align-items:center;gap:.4rem}" +
    ".cvc-weights .widget-val{min-width:1.4rem;text-align:right;color:var(--ink)}" +
    ".cvc-group{margin:.7rem 0 .2rem}" +
    ".cvc-gh{font-weight:600;font-size:.88rem;color:var(--ink);margin:0}" +
    ".cvc-gs{font-size:.78rem;color:var(--muted);margin:0 0 .25rem}" +
    ".cvc-table{width:100%;border-collapse:collapse;font-size:.8rem;table-layout:fixed}" +
    ".cvc-table th,.cvc-table td{border:1px solid var(--line);padding:.3rem .3rem;text-align:left;vertical-align:middle;overflow-wrap:anywhere}" +
    ".cvc-table th{background:var(--surface-2);font-weight:600}" +
    ".cvc-table th.cvc-opt,.cvc-table td.cvc-opt{width:30%}" +
    ".cvc-best td{background:var(--correct-bg)}" +
    ".cvc-out td{background:var(--surface-2);color:var(--muted)}" +
    ".cvc-tag{display:inline-block;font-size:.68rem;border:1px solid var(--line-strong);border-radius:99px;padding:0 .35rem;margin-left:.25rem;color:var(--muted);white-space:nowrap}" +
    ".cvc-meter{display:inline-flex;gap:2px;vertical-align:middle;margin-right:.3rem}" +
    ".cvc-meter i{display:inline-block;width:.7rem;height:.7rem;border:1px solid var(--line-strong);border-radius:2px;background:var(--surface)}" +
    ".cvc-meter i.l1{background:var(--correct);border-color:var(--correct)}" +
    ".cvc-meter i.l2{background:var(--partial);border-color:var(--partial)}" +
    ".cvc-meter i.l3{background:var(--incorrect);border-color:var(--incorrect)}" +
    ".cvc-word{font-size:.74rem;color:var(--ink-soft);white-space:nowrap}" +
    ".cvc-bar{display:block;height:.55rem;background:var(--accent);border-radius:3px;min-width:2px}" +
    ".cvc-out .cvc-bar{background:var(--line-strong)}" +
    ".cvc-score{font-size:.74rem;color:var(--ink-soft)}" +
    ".cvc-result{margin:.7rem 0 .2rem;padding:.5rem .7rem;border:1px solid var(--line-strong);border-radius:8px;background:var(--surface-2);font-size:.86rem}" +
    ".cvc-result p{margin:.25rem 0}" +
    ".cvc-flag{border-color:var(--incorrect);background:var(--incorrect-bg)}");

  /* ---------------------------------------------------------------- data */
  /* r = risk, c = cost, t = time; 1 = Low / Low / Short, 2 = Medium, 3 = High / High / Long. Lower is better. */
  var GROUPS = [
    { id: "style", title: "Style: how the old and new systems overlap",
      sub: "Decided for each piece of the system, in time.",
      opts: [
        { id: "direct", name: "Direct", r: 3, c: 1, t: 1,
          means: "Switch the new system on and the old one off together. Simple and quick, but any defect that escaped testing hits live work with no fallback." },
        { id: "parallel", name: "Parallel", r: 1, c: 3, t: 3,
          means: "Run both systems side by side and compare. Problems are caught while the old system still carries the work, but Pulse pays to operate two systems and staff do double entry." }
      ] },
    { id: "location", title: "Location: which sites switch, and when",
      sub: "Decided across the four studios.",
      opts: [
        { id: "pilot", name: "Pilot", r: 1, c: 2, t: 2,
          means: "Convert one studio or one group first and learn from it. The chart rates the pilot step alone: the other studios then follow in waves or together." },
        { id: "phased", name: "Phased", r: 2, c: 2, t: 3,
          means: "Convert the studios in sequence, a set at a time. Each wave benefits from the last, but different studios run different versions for a while." },
        { id: "simult", name: "Simultaneous", r: 3, c: 3, t: 1,
          means: "Convert every studio on the same date. It is the quickest, and every site carries any defect on the same day." }
      ] },
    { id: "modules", title: "Modules: how much of the system moves at once",
      sub: "Decided across the parts of PBMS.",
      opts: [
        { id: "whole", name: "Whole system", r: 3, c: 2, t: 1,
          means: "Install everything at one time. It is the simplest to explain, but there is a lot to learn and a lot that can go wrong in one step." },
        { id: "modular", name: "Modular", r: 2, c: 3, t: 3,
          means: "Convert one distinct module at a time, for example billing, then booking, then equipment. Each step needs less training, but temporary links between old and new parts must be built and removed." }
      ] }
  ];

  /* ILLUSTRATIVE weights (0 to 10) for risk, cost and time. */
  var SCENARIOS = [
    { id: "billing", label: "Membership billing records", w: [9, 3, 2],
      why: "A wrong charge costs money and member trust, and a mistake can go unseen for a whole billing cycle, so risk dominates." },
    { id: "booking", label: "Class booking at one studio", w: [7, 4, 6],
      why: "A booking error is visible and fixable the same day, and members wait at the desk while it is fixed, so time matters about as much as risk." },
    { id: "equip", label: "Equipment records (paper binder to system)", w: [2, 6, 5],
      why: "A slip in an equipment record rarely strands a member, so cost and speed count for more than caution." },
    { id: "rush", label: "Deadline squeeze: speed first", w: [2, 3, 10],
      why: "Suppose the date is fixed and nothing else matters as much as finishing in time. This is the situation that tempts teams into a single flip." },
    { id: "custom", label: "Custom weights", w: null, why: "You set the weights." }
  ];
  var MEASURES = [
    { key: "r", name: "Risk", words: ["", "Low", "Medium", "High"] },
    { key: "c", name: "Cost", words: ["", "Low", "Medium", "High"] },
    { key: "t", name: "Time", words: ["", "Short", "Medium", "Long"] }
  ];

  var state = { sc: "booking", w: [7, 4, 6], rule: false };

  /* --------------------------------------------------------------- model */
  function burden(o, w) {
    var tot = w[0] + w[1] + w[2];
    if (tot === 0) return null;
    return (w[0] * o.r + w[1] * o.c + w[2] * o.t) / tot;
  }
  function screened(g, o) { return state.rule && o.id === "simult"; }
  function rank(g) {
    var rows = g.opts.map(function (o) { return { o: o, b: burden(o, state.w), out: screened(g, o) }; });
    var live = rows.filter(function (r) { return !r.out && r.b !== null; });
    live.sort(function (a, b) { return a.b - b.b; });
    return { rows: rows, live: live };
  }
  function f2(x) { return x.toFixed(2); }

  /* ------------------------------------------------------------ elements */
  var title = el("p", { "class": "widget-title", text: "Conversion strategy chart: risk, cost and time" });
  var help = el("p", { "class": "widget-help",
    text: "Choose what is being converted. Its weights for risk, cost and time pick the best option in each group. Move the weights, or switch on the case rule, and watch the best option change." });
  var out = el("div", { "class": "widget-out", "aria-live": "polite" });

  var sel = el("select", { "aria-label": "What is being converted" });
  SCENARIOS.forEach(function (s) { sel.appendChild(el("option", { value: s.id, text: s.label })); });
  sel.value = state.sc;
  var selLabel = el("label", null, ["What is being converted ", sel]);

  var ruleBox = el("input", { type: "checkbox", "aria-label": "Apply the case rule: no single flip for live bookings" });
  var ruleLabel = el("label", null, [ruleBox, "Case rule: no single flip for live bookings (screens out Simultaneous)"]);

  var resetBtn = ctx.button("Reset", function () {
    state.sc = "booking"; state.w = [7, 4, 6]; state.rule = false;
    sel.value = state.sc; ruleBox.checked = false; syncSliders(); render();
  });

  var sliders = MEASURES.map(function (m, i) {
    var val = el("span", { "class": "widget-val", text: String(state.w[i]) });
    var inp = el("input", { type: "range", min: 0, max: 10, step: 1, value: state.w[i], "aria-label": "Weight for " + m.name.toLowerCase() });
    inp.addEventListener("input", function () {
      state.w[i] = Number(inp.value);
      val.textContent = inp.value;
      state.sc = "custom"; sel.value = "custom";
      render();
    });
    return { m: m, inp: inp, val: val, label: el("label", null, [m.name + " matters", inp, val]) };
  });
  function syncSliders() {
    sliders.forEach(function (s, i) { s.inp.value = state.w[i]; s.val.textContent = String(state.w[i]); });
  }

  sel.addEventListener("change", function () {
    state.sc = sel.value;
    var sc = SCENARIOS.filter(function (s) { return s.id === state.sc; })[0];
    if (sc && sc.w) { state.w = sc.w.slice(); syncSliders(); }
    render();
  });
  ruleBox.addEventListener("change", function () { state.rule = ruleBox.checked; render(); });

  var chartBox = el("div", { "class": "cvc-chart" });
  var resultBox = el("div", { "class": "cvc-result" });
  var note = el("p", { "class": "cvc-note",
    text: "Ratings are the course's relative ratings (lower is better on every measure; for time, Short is better than Long). They are not measurements. The weights are illustrative choices for this exercise. The burden score is the weighted average of the three ratings, from 1 (best) to 3 (worst)." });

  root.appendChild(el("div", null, [
    title, help,
    el("div", { "class": "widget-controls" }, [selLabel, ruleLabel, resetBtn]),
    el("div", { "class": "cvc-weights" }, sliders.map(function (s) { return s.label; })),
    chartBox, resultBox, out, note
  ]));

  /* -------------------------------------------------------------- render */
  function meter(level, words) {
    var m = el("span", { "class": "cvc-meter", "aria-hidden": "true" });
    for (var i = 1; i <= 3; i++) m.appendChild(el("i", { "class": i <= level ? "l" + level : "" }));
    return el("td", null, [m, el("span", { "class": "cvc-word", text: words[level] })]);
  }

  function renderGroup(g, rk) {
    var best = rk.live.length ? rk.live[0] : null;
    var wrap = el("div", { "class": "cvc-group" });
    wrap.appendChild(el("p", { "class": "cvc-gh", text: g.title }));
    wrap.appendChild(el("p", { "class": "cvc-gs", text: g.sub }));
    var head = el("tr", null, [
      el("th", { "class": "cvc-opt", scope: "col", text: "Option" }),
      el("th", { scope: "col", text: "Risk" }),
      el("th", { scope: "col", text: "Cost" }),
      el("th", { scope: "col", text: "Time" }),
      el("th", { scope: "col", text: "Burden" })
    ]);
    var table = el("table", { "class": "cvc-table" }, [el("thead", null, head)]);
    var body = el("tbody");
    rk.rows.forEach(function (r) {
      var cls = r.out ? "cvc-out" : (best && r.o === best.o ? "cvc-best" : "");
      var tag = r.out ? el("span", { "class": "cvc-tag", text: "screened out" }) :
        (best && r.o === best.o ? el("span", { "class": "cvc-tag", text: "best fit" }) : null);
      var pct = r.b === null ? 0 : Math.round(((r.b - 1) / 2) * 100);
      var bar = el("span", { "class": "cvc-bar", style: { width: Math.max(pct, 4) + "%" } });
      var cell = el("td", null, [bar, el("span", { "class": "cvc-score", text: r.b === null ? "n/a" : f2(r.b) })]);
      body.appendChild(el("tr", { "class": cls }, [
        el("td", { "class": "cvc-opt" }, [r.o.name, tag]),
        meter(r.o.r, MEASURES[0].words),
        meter(r.o.c, MEASURES[1].words),
        meter(r.o.t, MEASURES[2].words),
        cell
      ]));
    });
    table.appendChild(body);
    wrap.appendChild(table);
    return wrap;
  }

  function render() {
    ctx.clear(chartBox);
    ctx.clear(resultBox);
    resultBox.className = "cvc-result";
    var picks = [];
    var close = [];
    var ranks = GROUPS.map(function (g) {
      var rk = rank(g);
      chartBox.appendChild(renderGroup(g, rk));
      var best = rk.live.length ? rk.live[0] : null;
      picks.push(best ? best.o : null);
      if (rk.live.length > 1 && rk.live[1].b - rk.live[0].b < 0.15) close.push(g.title.split(":")[0]);
      return rk;
    });
    var sc = SCENARIOS.filter(function (s) { return s.id === state.sc; })[0];
    var total = state.w[0] + state.w[1] + state.w[2];

    if (total === 0) {
      resultBox.appendChild(el("p", { text: "All three weights are zero, so nothing can be ranked. Give at least one measure a weight above zero." }));
      out.textContent = "No ranking: all weights are zero.";
      return;
    }

    resultBox.appendChild(el("p", { text: "Why these weights: " + sc.why }));
    var parts = picks.map(function (o, i) { return GROUPS[i].id.charAt(0).toUpperCase() + GROUPS[i].id.slice(1) + ": " + o.name; });
    resultBox.appendChild(el("p", { text: "Best fit by group. " + parts.join(". ") + "." }));
    picks.forEach(function (o) { resultBox.appendChild(el("p", { text: o.name + ": " + o.means })); });

    var flag = false;
    if (picks[0].id === "direct" && picks[1].id === "simult") {
      flag = true;
      resultBox.appendChild(el("p", { text: "Warning: Direct style plus Simultaneous location is a single flip, the old system off everywhere on one day. The Pulse case packet rules that out for live bookings." }));
    }
    if (picks[1].id === "pilot") {
      resultBox.appendChild(el("p", { text: "A pilot is a first step, not a whole plan. Decide in advance how the remaining studios follow, and what result from the pilot will release them." }));
    }
    if (flag) resultBox.className = "cvc-result cvc-flag";
    if (close.length) {
      resultBox.appendChild(el("p", { text: "Close call in: " + close.join(", ") + ". The scores are within 0.15, so a hard constraint or local knowledge should decide." }));
    }
    out.textContent = "Best fit for " + sc.label.toLowerCase() + ": " + picks.map(function (o) { return o.name; }).join(", ") +
      (state.rule ? ". The no-single-flip rule is on." : ".") + (flag ? " Warning: this combination is a single flip." : "");
  }

  syncSliders();
  render();
});
