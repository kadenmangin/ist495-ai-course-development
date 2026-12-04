/* Feasibility scorecard and business case mini-model (IST 420, Week 3 Lecture A).
   Tab 1, Scorecard: three Pulse Fitness options (do nothing, a booking-only stopgap, the full PBMS) are scored
   1 to 5 on six criteria grouped under the technical, economic and organizational lenses. Learners set the weights,
   add a knockout line, and switch on the charter mitigations, then watch a weighted score and a must-have rule
   disagree. Tab 2, Business case: payback, five-year return and net present value for the full PBMS, built from
   assumptions the learner can change, with a choice of baseline (ClassSpot continues, or booking simply ends).
   Facts from the case packet: about 9,000 members, about 160 classes a week of average capacity 20, a no-show rate
   of about 12 percent with a 6 to 8 percent target, the $310,000 one-time ceiling and the 8-month deadline.
   EVERYTHING ELSE (all 1 to 5 scores, average dues, revenue per refilled seat, hourly cost, running cost, benefit
   volumes, the discount rate and the share of members who would leave) is an ILLUSTRATIVE assumption made up for
   the exercise. */
ISTW.register("feasibility-scorecard", function (root, ctx) {
  var el = ctx.el, svg = ctx.svg;

  ctx.css("feasibility-scorecard",
    ".fsc-tabs{display:flex;flex-wrap:wrap;gap:.4rem;margin:.2rem 0 .7rem}" +
    ".fsc-illus{border:1px dashed var(--partial);background:var(--partial-bg);border-radius:8px;padding:.45rem .7rem;font-size:.82rem;color:var(--ink);margin:.3rem 0 .6rem}" +
    ".fsc-h{font-weight:600;font-size:.84rem;color:var(--ink);margin:.7rem 0 .2rem}" +
    ".fsc-lens{font-size:.72rem;letter-spacing:.08em;text-transform:uppercase;color:var(--accent);font-weight:600;margin:.55rem 0 .1rem}" +
    ".fsc-table{width:100%;border-collapse:collapse;margin:.4rem 0 .6rem;font-size:.8rem}" +
    ".fsc-table th,.fsc-table td{border:1px solid var(--line);padding:.28rem .35rem;text-align:left;vertical-align:top}" +
    ".fsc-table th{background:var(--surface-2);font-weight:600}" +
    ".fsc-table td.fsc-n{text-align:center;white-space:nowrap}" +
    ".fsc-dots{letter-spacing:.08em;color:var(--accent);white-space:nowrap}" +
    ".fsc-out{background:var(--incorrect-bg)}" +
    ".fsc-lead{background:var(--correct-bg)}" +
    ".fsc-bars div.fsc-row{display:flex;flex-wrap:wrap;align-items:center;gap:.4rem;margin:.25rem 0;font-size:.82rem}" +
    ".fsc-bars .fsc-lab{flex:0 0 7.5rem}" +
    ".fsc-track{flex:1 1 8rem;height:.85rem;background:var(--surface-2);border:1px solid var(--line);border-radius:99px;overflow:hidden}" +
    ".fsc-fill{height:100%;background:var(--accent)}" +
    ".fsc-fill-out{background:var(--line-strong)}" +
    ".fsc-note{font-size:.8rem;color:var(--muted);margin:.3rem 0}" +
    ".fsc-why div{margin:.2rem 0;font-size:.84rem}" +
    ".fsc-tag{display:inline-block;font-size:.7rem;border:1px solid var(--line-strong);border-radius:99px;padding:0 .4rem;margin-left:.25rem;color:var(--muted)}" +
    ".fsc-axis{stroke:var(--ink-soft);stroke-width:1.2;fill:none}" +
    ".fsc-grid{stroke:var(--line-strong);stroke-width:1;stroke-dasharray:4 3;fill:none}" +
    ".fsc-line{stroke:var(--accent);stroke-width:2.4;fill:none}" +
    ".fsc-dot{fill:var(--surface);stroke:var(--accent);stroke-width:2}" +
    ".fsc-pb{fill:var(--correct-bg);stroke:var(--correct);stroke-width:2}" +
    ".fsc-t{fill:var(--ink);font:12px system-ui,sans-serif}" +
    ".fsc-tm{fill:var(--muted);font:11px system-ui,sans-serif}");

  /* ------------------------------------------------------------ scorecard data */
  var OPTIONS = [
    { id: "nothing", name: "Do nothing" },
    { id: "stopgap", name: "Stopgap booking app" },
    { id: "full", name: "Full PBMS" }
  ];
  var LENSES = ["Technical", "Economic", "Organizational"];
  /* lens index, label, scores [nothing, stopgap, full] */
  var CRITERIA = [
    { lens: 0, name: "Skills and technology familiarity", s: [5, 4, 2] },
    { lens: 0, name: "Schedule realism for Month 8", s: [5, 4, 3] },
    { lens: 1, name: "One-time cost against the ceiling", s: [5, 4, 3] },
    { lens: 1, name: "Benefits against cost, counting inaction", s: [1, 3, 4] },
    { lens: 2, name: "Strategic fit: deadline, Northside, three tools", s: [1, 2, 5] },
    { lens: 2, name: "Acceptance by instructors and front desk", s: [1, 3, 3] }
  ];
  var WHY = [
    ["Nothing to build or run.",
      "A consumer-style booking app: familiar territory with little integration work.",
      "The case describes no in-house development team, the build, buy or outsource choice is still open, and the payment gateway must be integrated."],
    ["No work means no schedule risk, but the sunset date arrives anyway.",
      "A small migration can plausibly finish well ahead of Month 8.",
      "Large scope across four studios against a date that does not move. Tight, not clearly impossible, if the design strategy is decided by Month 4."],
    ["Close to $0 now.",
      "Small one-time cost (an illustrative assumption: tens of thousands) plus new subscription fees.",
      "About $310,000, the whole ceiling, so the contingency line has to be protected."],
    ["Looks free, but members lose booking at Month 8. The cost of inaction is the largest cost on the table.",
      "Cheap and useful now, but it leaves equipment and the three-tool gap, and it probably needs replacing as Pulse grows.",
      "Benefits plausibly justify the cost, but the dollar benefits rest on assumptions the case packet does not supply."],
    ["Misses the ClassSpot deadline and blocks the Northside opening.",
      "Meets the deadline but does not close the three-tool gap or prepare for more studios.",
      "Answers all four drivers in the case: deadline, booking chaos, equipment visibility and growth."],
    ["Staff and members are left with no booking system at all.",
      "Low disruption, yet instructors still lose ClassSpot and the desk still juggles three tools.",
      "Strong sponsor, but instructors are attached to ClassSpot and desk training time is short."]
  ];
  var WHY_MIT = { 0: "With mitigations: the design strategy is decided on time and a vendor or partner covers the skills gap.",
    5: "With mitigations: a change-management budget line, early instructor involvement and a phased studio-by-studio rollout." };
  var PRESETS = [
    { label: "Balanced steering group", w: [5, 7, 6, 7, 6, 6] },
    { label: "Cost and speed first", w: [3, 9, 9, 4, 2, 4] },
    { label: "Strategy and growth first", w: [4, 5, 3, 8, 10, 7] }
  ];

  var state = {
    tab: 0,
    w: PRESETS[0].w.slice(),
    knock: 1,
    mit: false,
    showOpt: 2,
    cost: 310, run: 50, members: 90, seats: 80, hours: 100, rate: 8, base: 0, leave: 10
  };

  /* ------------------------------------------------------------- helpers */
  function usd(n) {
    var s = String(Math.abs(Math.round(n)));
    s = s.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return (n < 0 ? "-$" : "$") + s;
  }
  function dots(n) {
    var s = "";
    for (var i = 1; i <= 5; i++) s += i <= n ? "●" : "○";
    return s;
  }
  function score(ci, oi) {
    var v = CRITERIA[ci].s[oi];
    if (state.mit && oi === 2 && (ci === 0 || ci === 5)) v += 1;
    return v;
  }
  function setSlider(lab, v) {
    var inp = lab.querySelector("input");
    var out = lab.querySelector(".widget-val");
    inp.value = v;
    if (out) out.textContent = String(v);
  }

  /* -------------------------------------------------------------- frame */
  var title = el("p", { "class": "widget-title", text: "Feasibility scorecard and business case" });
  var help = el("p", { "class": "widget-help", text: "Tab 1: weight six criteria, set a knockout line and compare three Pulse Fitness options. Tab 2: change the assumptions behind the PBMS business case and watch payback move." });
  var tabBtns = [];
  var tabBar = el("div", { "class": "fsc-tabs", role: "group", "aria-label": "Widget sections" });
  ["1  Scorecard", "2  Business case"].forEach(function (label, i) {
    var b = ctx.button(label, function () { state.tab = i; showTab(); }, { "aria-pressed": i === 0 ? "true" : "false" });
    tabBtns.push(b);
    tabBar.appendChild(b);
  });
  var panel1 = el("div", { "class": "fsc-p1" });
  var panel2 = el("div", { "class": "fsc-p2" });
  var out = el("div", { "class": "widget-out", "aria-live": "polite" });

  function showTab() {
    panel1.style.display = state.tab === 0 ? "" : "none";
    panel2.style.display = state.tab === 1 ? "" : "none";
    tabBtns.forEach(function (b, i) { b.setAttribute("aria-pressed", String(i === state.tab)); });
    if (state.tab === 0) renderScore(); else renderCase();
  }

  /* ------------------------------------------------------ tab 1: scorecard */
  var wLabels = [];
  var presetRow = el("div", { "class": "widget-controls" });
  PRESETS.forEach(function (p) {
    presetRow.appendChild(ctx.button(p.label, function () {
      state.w = p.w.slice();
      wLabels.forEach(function (lab, i) { setSlider(lab, state.w[i]); });
      renderScore();
    }));
  });
  var weightBox = el("div", null);
  var lastLens = -1;
  CRITERIA.forEach(function (c, i) {
    if (c.lens !== lastLens) {
      weightBox.appendChild(el("div", { "class": "fsc-lens", text: LENSES[c.lens] + " lens" }));
      lastLens = c.lens;
    }
    var lab = ctx.slider("Weight: " + c.name, 0, 10, state.w[i], function (v) { state.w[i] = v; renderScore(); });
    wLabels.push(lab);
    weightBox.appendChild(el("div", { "class": "widget-controls" }, lab));
  });
  var knockLab = ctx.slider("Knockout line: rule out an option scoring this or lower on any criterion (0 = no knockout)", 0, 3, state.knock,
    function (v) { state.knock = v; renderScore(); });
  var mitInput = el("input", { type: "checkbox", id: ctx.uid("fsc-mit") });
  mitInput.addEventListener("change", function () { state.mit = !!mitInput.checked; renderScore(); });
  var mitLabel = el("label", { "for": mitInput.getAttribute("id") }, [mitInput, " Apply the charter mitigations to the full PBMS (design strategy on time, change-management line, early instructor involvement, phased rollout)"]);
  var scoreOut = el("div", null);
  var whySel = el("select", { "aria-label": "Show the reasoning for" });
  OPTIONS.forEach(function (o, i) { whySel.appendChild(el("option", { value: String(i), text: o.name })); });
  whySel.value = String(state.showOpt);
  whySel.addEventListener("change", function () { state.showOpt = Number(whySel.value); renderWhy(); });
  var whyBox = el("div", { "class": "fsc-why" });

  panel1.appendChild(el("div", { "class": "fsc-illus", text: "All 1 to 5 scores are illustrative judgments for the exercise (5 = most feasible). Your steering group might score differently, and that is the point of making the reasoning visible." }));
  panel1.appendChild(el("div", { "class": "fsc-h", text: "Weights (0 to 10)" }));
  panel1.appendChild(presetRow);
  panel1.appendChild(weightBox);
  panel1.appendChild(el("div", { "class": "fsc-h", text: "Must-have rule and mitigations" }));
  panel1.appendChild(el("div", { "class": "widget-controls" }, knockLab));
  panel1.appendChild(el("div", { "class": "widget-controls" }, mitLabel));
  panel1.appendChild(scoreOut);
  panel1.appendChild(el("div", { "class": "fsc-h", text: "Why these scores" }));
  panel1.appendChild(el("div", { "class": "widget-controls" }, el("label", null, ["Show the reasoning for ", whySel])));
  panel1.appendChild(whyBox);

  function evaluate() {
    var total = 0;
    state.w.forEach(function (w) { total += w; });
    return OPTIONS.map(function (o, oi) {
      var sum = 0, flags = [];
      CRITERIA.forEach(function (c, ci) {
        var s = score(ci, oi);
        sum += state.w[ci] * s;
        if (state.knock > 0 && s <= state.knock) flags.push(c.name);
      });
      return { oi: oi, avg: total > 0 ? sum / total : 0, flags: flags, out: flags.length > 0 };
    });
  }

  function renderScore() {
    var res = evaluate();
    var eligible = res.filter(function (r) { return !r.out; }).sort(function (a, b) { return b.avg - a.avg; });
    var raw = res.slice().sort(function (a, b) { return b.avg - a.avg; });
    var leader = eligible.length ? eligible[0].oi : -1;

    ctx.clear(scoreOut);
    var head = el("tr", null, [el("th", { text: "Criterion" }), el("th", { text: "Weight" })]);
    OPTIONS.forEach(function (o) { head.appendChild(el("th", { text: o.name })); });
    var tbody = el("tbody");
    var lastL = -1;
    CRITERIA.forEach(function (c, ci) {
      if (c.lens !== lastL) {
        tbody.appendChild(el("tr", null, el("th", { colspan: "5", text: LENSES[c.lens] + " feasibility" })));
        lastL = c.lens;
      }
      var tr = el("tr", null, [el("td", { text: c.name }), el("td", { "class": "fsc-n", text: String(state.w[ci]) })]);
      OPTIONS.forEach(function (o, oi) {
        var v = score(ci, oi);
        var cls = "fsc-n" + (state.knock > 0 && v <= state.knock ? " fsc-out" : "");
        tr.appendChild(el("td", { "class": cls }, el("span", { "class": "fsc-dots", "aria-label": v + " of 5", text: dots(v) })));
      });
      tbody.appendChild(tr);
    });
    var trs = el("tr", null, [el("td", { text: "Weighted score (out of 5)" }), el("td", { "class": "fsc-n", text: "" })]);
    res.forEach(function (r) {
      trs.appendChild(el("td", { "class": "fsc-n" + (r.oi === leader ? " fsc-lead" : ""), text: r.avg.toFixed(2) }));
    });
    tbody.appendChild(trs);
    var trk = el("tr", null, [el("td", { text: "Must-have check" }), el("td", { "class": "fsc-n", text: "" })]);
    res.forEach(function (r) {
      trk.appendChild(el("td", { "class": "fsc-n" + (r.out ? " fsc-out" : ""), text: state.knock === 0 ? "off" : (r.out ? "ruled out (" + r.flags.length + ")" : "passes") }));
    });
    tbody.appendChild(trk);
    scoreOut.appendChild(el("table", { "class": "fsc-table" }, [el("thead", null, head), tbody]));

    var bars = el("div", { "class": "fsc-bars" });
    res.forEach(function (r) {
      var pct = Math.max(0, Math.min(100, r.avg / 5 * 100));
      bars.appendChild(el("div", { "class": "fsc-row" }, [
        el("span", { "class": "fsc-lab", text: OPTIONS[r.oi].name }),
        el("span", { "class": "fsc-track" }, el("span", { "class": "fsc-fill" + (r.out ? " fsc-fill-out" : ""), style: { display: "block", width: pct.toFixed(0) + "%" } })),
        el("span", { text: r.avg.toFixed(2) + (r.out ? " (out)" : "") })
      ]));
    });
    scoreOut.appendChild(bars);

    var msg;
    if (leader === -1) {
      msg = "Every option is ruled out by a knockout line of " + state.knock + ". A gate this strict is not a decision rule. Keep knockouts for true must-haves such as the deadline, or fund mitigations that lift the failing scores.";
    } else {
      msg = "Leading eligible option: " + OPTIONS[leader].name + " at " + res[leader].avg.toFixed(2) + " of 5.";
      if (raw[0].oi !== leader) {
        msg += " The highest raw score belongs to " + OPTIONS[raw[0].oi].name + " (" + raw[0].avg.toFixed(2) + "), but it is ruled out: it scores " + state.knock + " or lower on " + raw[0].flags.length + " criterion" + (raw[0].flags.length === 1 ? "" : "s") + ". An average can hide a fatal flaw.";
      } else if (state.knock === 0) {
        var gap = raw.length > 1 ? raw[0].avg - raw[1].avg : 0;
        msg += " With no knockout line the lead over the next option is only " + gap.toFixed(2) + ", so a small weight change could flip it.";
      }
    }
    out.textContent = msg;
    renderWhy();
  }

  function renderWhy() {
    ctx.clear(whyBox);
    CRITERIA.forEach(function (c, ci) {
      var oi = state.showOpt;
      var text = WHY[ci][oi];
      if (state.mit && oi === 2 && WHY_MIT[ci]) text += " " + WHY_MIT[ci];
      var v = score(ci, oi);
      whyBox.appendChild(el("div", null, [el("b", { text: c.name }), el("span", { "class": "fsc-tag", text: v + " of 5" }), el("br"), text]));
    });
  }

  /* -------------------------------------------------- tab 2: business case */
  var DUES = 12 * 70;       /* illustrative: $70 a month average dues */
  var SEAT_REV = 12;        /* illustrative: $12 average revenue per refilled seat */
  var HOUR_COST = 18;       /* illustrative: $18 an hour of desk time */
  var MEMBERS = 9000;       /* case packet: roughly 9,000 active members */

  var sCost = ctx.slider("One-time cost ($ thousand)", 200, 400, state.cost, function (v) { state.cost = v; renderCase(); }, 5);
  var sRun = ctx.slider("Running cost ($ thousand a year)", 0, 100, state.run, function (v) { state.run = v; renderCase(); }, 5);
  var sMem = ctx.slider("Members retained a year", 0, 300, state.members, function (v) { state.members = v; renderCase(); }, 5);
  var sSeat = ctx.slider("Extra seats filled a week (waitlist and reminders)", 0, 160, state.seats, function (v) { state.seats = v; renderCase(); }, 5);
  var sHour = ctx.slider("Desk and manager hours saved a month", 0, 250, state.hours, function (v) { state.hours = v; renderCase(); }, 5);
  var sRate = ctx.slider("Discount rate (percent)", 0, 15, state.rate, function (v) { state.rate = v; renderCase(); });
  var baseSel = el("select", { "aria-label": "Compare the full PBMS with" });
  baseSel.appendChild(el("option", { value: "0", text: "ClassSpot continues as it is" }));
  baseSel.appendChild(el("option", { value: "1", text: "Doing nothing: booking ends at the sunset" }));
  baseSel.addEventListener("change", function () { state.base = Number(baseSel.value); renderCase(); });
  var sLeave = ctx.slider("If booking ends: percent of members who would leave", 0, 25, state.leave, function (v) { state.leave = v; renderCase(); });
  var caseOut = el("div", null);

  panel2.appendChild(el("div", { "class": "fsc-illus", text: "From the case packet: about 9,000 members, about 160 classes a week of average capacity 20, a no-show rate near 12 percent with a 6 to 8 percent target, a $310,000 one-time ceiling. Illustrative assumptions made up for this exercise: $70 a month average dues, $12 per refilled seat, $18 an hour of desk time, the running cost, every benefit volume and the share of members who would leave." }));
  panel2.appendChild(el("div", { "class": "widget-controls" }, sCost));
  panel2.appendChild(el("div", { "class": "widget-controls" }, sRun));
  panel2.appendChild(el("div", { "class": "widget-controls" }, sMem));
  panel2.appendChild(el("div", { "class": "widget-controls" }, sSeat));
  panel2.appendChild(el("div", { "class": "widget-controls" }, sHour));
  panel2.appendChild(el("div", { "class": "widget-controls" }, sRate));
  panel2.appendChild(el("div", { "class": "widget-controls" }, el("label", null, ["Compare the full PBMS with ", baseSel])));
  panel2.appendChild(el("div", { "class": "widget-controls" }, sLeave));
  panel2.appendChild(caseOut);

  function renderCase() {
    var cost = state.cost * 1000, run = state.run * 1000;
    var b1 = state.members * DUES;
    var b2 = state.seats * SEAT_REV * 52;
    var b3 = state.hours * HOUR_COST * 12;
    var b4 = state.base === 1 ? Math.round(MEMBERS * state.leave / 100) * DUES : 0;
    sLeave.querySelector("input").disabled = state.base !== 1;
    var ben = b1 + b2 + b3 + b4;
    var net = ben - run;
    var r = state.rate / 100;
    var npv = -cost, t;
    for (t = 1; t <= 5; t++) npv += net / Math.pow(1 + r, t);
    var roi = (5 * net - cost) / cost;
    var payback = net > 0 ? cost / net : Infinity;
    var pbText = !isFinite(payback) ? "no payback: the net benefit is zero or negative"
      : (payback > 10 ? "more than 10 years" : payback.toFixed(1) + " years (about " + Math.round(payback * 12) + " months)");
    var need18 = cost / 1.5;
    var other = b2 + b3 + b4;
    var neededMembers = Math.max(0, Math.ceil(((cost / 5 + run) - other) / DUES));

    ctx.clear(caseOut);
    var rows = [
      ["Retained members: " + state.members + " x $840 a year", usd(b1)],
      ["Extra seats filled: " + state.seats + " a week x $12 x 52", usd(b2)],
      ["Desk time saved: " + state.hours + " hours x $18 x 12", usd(b3)]
    ];
    if (state.base === 1) rows.push(["Avoided loss if booking ends: " + Math.round(MEMBERS * state.leave / 100) + " members x $840 a year", usd(b4)]);
    rows.push(["Total yearly benefit", usd(ben)], ["Less running cost", usd(-run)], ["Net benefit a year", usd(net)]);
    var tb = el("tbody");
    rows.forEach(function (rw, i) {
      var strong = i >= rows.length - 3;
      tb.appendChild(el("tr", null, [el("td", { text: rw[0] }), el("td", { "class": "fsc-n", text: rw[1] })]));
      if (strong) tb.lastChild.style.fontWeight = "600";
    });
    caseOut.appendChild(el("table", { "class": "fsc-table" }, [el("thead", null, el("tr", null, [el("th", { text: "Yearly benefit line" }), el("th", { text: "Amount" })])), tb]));

    var sum = el("tbody");
    [["Payback", pbText],
      ["Five-year return on investment", (roi * 100).toFixed(0) + " percent"],
      ["Five-year net present value at " + state.rate + " percent", usd(npv)]].forEach(function (rw) {
      sum.appendChild(el("tr", null, [el("td", { text: rw[0] }), el("td", { text: rw[1] })]));
    });
    caseOut.appendChild(el("table", { "class": "fsc-table" }, [el("thead", null, el("tr", null, [el("th", { text: "Measure" }), el("th", { text: "Result" })])), sum]));

    /* cumulative cash chart */
    var vals = [];
    for (t = 0; t <= 5; t++) vals.push(-cost + net * t);
    var lo = Math.min.apply(null, vals.concat([0])), hi = Math.max.apply(null, vals.concat([0]));
    if (hi - lo < 1) { hi = lo + 1; }
    var pad = (hi - lo) * 0.12; lo -= pad; hi += pad;
    var W = 360, H = 170, L = 52, R = 14, T = 12, B = 30;
    function X(i) { return L + (W - L - R) * i / 5; }
    function Y(v) { return T + (hi - v) * (H - T - B) / (hi - lo); }
    var chart = svg("svg", { viewBox: "0 0 " + W + " " + H, role: "img", "aria-label": "Line chart of cumulative net cash over five years for the full PBMS" });
    chart.appendChild(svg("line", { "class": "fsc-axis", x1: L, y1: Y(0), x2: W - R, y2: Y(0) }));
    chart.appendChild(svg("line", { "class": "fsc-axis", x1: L, y1: T, x2: L, y2: H - B }));
    [lo + pad, 0, hi - pad].forEach(function (g) {
      var label = (g < 0 ? "-" : "") + "$" + Math.abs(Math.round(g / 1000)) + "K";
      chart.appendChild(svg("text", { "class": "fsc-tm", x: L - 5, y: Y(g) + 4, "text-anchor": "end" }, label));
    });
    for (t = 0; t <= 5; t++) chart.appendChild(svg("text", { "class": "fsc-tm", x: X(t), y: H - 10, "text-anchor": "middle" }, t === 0 ? "Start" : "Yr " + t));
    var d = "";
    vals.forEach(function (v, i) { d += (i ? " L" : "M") + X(i).toFixed(1) + " " + Y(v).toFixed(1); });
    chart.appendChild(svg("path", { "class": "fsc-line", d: d }));
    vals.forEach(function (v, i) { chart.appendChild(svg("circle", { "class": "fsc-dot", cx: X(i).toFixed(1), cy: Y(v).toFixed(1), r: 3.5 })); });
    if (isFinite(payback) && payback <= 5) chart.appendChild(svg("circle", { "class": "fsc-pb", cx: X(payback).toFixed(1), cy: Y(0).toFixed(1), r: 6 }));
    caseOut.appendChild(el("div", { "class": "fsc-h", text: "Cumulative net cash" }));
    caseOut.appendChild(chart);
    caseOut.appendChild(el("p", { "class": "fsc-note", text: "To pay back in 18 months, the net benefit would have to be about " + usd(need18) + " a year. To pay back within five years with the other lines as set, about " + neededMembers + " members a year must be retained." }));

    var msg = "Net benefit " + usd(net) + " a year; payback " + pbText + ".";
    if (state.base === 1) msg += " Against doing nothing, most of the benefit is the loss avoided. A stopgap app would avoid that loss too, so the choice between the stopgap and the full PBMS rests on the benefits beyond it.";
    else if (net > 0 && payback > 5) msg += " Payback is longer than five years: the case then rests on benefits the model does not count, or on the cost of inaction.";
    else if (net > 0) msg += " The result depends heavily on the retained-members line. Move it and watch.";
    out.textContent = msg;
  }

  root.appendChild(el("div", null, [title, help, tabBar, panel1, panel2, out]));
  showTab();
});
