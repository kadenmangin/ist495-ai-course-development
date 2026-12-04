/* Strategy decision tool (IST 420, Week 8 Lecture B).
   Teaches one idea: a design-strategy decision is made per component, with hard-constraint
   screens applied BEFORE any weighted score, and the result is only as good as the vendor
   demonstration conditions behind it. The learner picks a Pulse Fitness component, sets five
   weights, and toggles three vendor-demonstration results. The tool screens the options, ranks
   the survivors, reports how far one weight must move to change the winner, and totals the
   plan against the case-packet limits (four months left after the Month 4 decision, and the
   $140,000 core build-or-license line).
   Case-packet facts: Month 8 sunset, Month 4 decision, $140,000 core line.
   Everything else (costs, months, scores) is an illustrative assumption for the exercise.
   No network, no libraries. */
(function () {
  "use strict";

  var CRITERIA = [
    { key: "fit", name: "Fit to requirements" },
    { key: "time", name: "Speed to go-live" },
    { key: "cost", name: "Cost over three years (high = cheaper)" },
    { key: "risk", name: "Delivery risk (high = safer)" },
    { key: "keep", name: "Ease of keeping it running (high = lighter)" }
  ];
  var SHORT = ["Fit", "Speed", "Cost", "Risk", "Upkeep"];
  var ORDER = ["custom", "packaged", "outsourced"];
  var STRAT = { custom: "Custom build", packaged: "Packaged", outsourced: "Outsourced" };
  var MONTHS_ALLOWED = 4;   /* decision in Month 4, live at all studios by the end of Month 8 */
  var CORE_LINE = 140;      /* $ thousands: the case packet's core build-or-license line */
  var YEARS = 3;

  /* once = one-time cost, yearly = recurring cost, months = months after the decision to be live
     at all four studios, s = scores 1..5 for [fit, time, cost, risk, keep] (high is good). */
  var COMPONENTS = [
    { id: "core", name: "Booking, waitlist and membership", short: "Booking core", options: {
      custom: { once: 190, yearly: 30, months: 7, s: [5, 1, 1, 2, 2],
        note: "A team Pulse assembles writes all of it. Full control and the best fit, on the longest road." },
      packaged: { once: 70, yearly: 36, months: 3, s: [3, 5, 4, 4, 4],
        note: "A multi-studio booking product, configured. Fast and cheap, but the vendor's rules decide the fit." },
      outsourced: { once: 150, yearly: 28, months: 5, s: [4, 3, 2, 3, 3],
        note: "A firm builds it to a contract. Pulse manages the vendor instead of the code." } } },
    { id: "equip", name: "Equipment tracking", short: "Equipment", options: {
      custom: { once: 40, yearly: 6, months: 3, s: [5, 3, 4, 4, 2],
        note: "A small module on the two equipment classes. Cheap to run, and Pulse must keep someone who can change it." },
      packaged: { once: 30, yearly: 12, months: 2, s: [3, 5, 3, 3, 4],
        note: "A generic asset tool. Quick to start, but its subscription adds up and it must share Pulse's studio records." },
      outsourced: { once: 55, yearly: 8, months: 4, s: [4, 3, 2, 3, 3],
        note: "A firm builds the module. Pays for a vendor relationship around a small piece of work." } } },
    { id: "report", name: "Cross-studio reporting", short: "Reporting", options: {
      custom: { once: 22, yearly: 5, months: 3, s: [5, 3, 5, 4, 2],
        note: "Pulse's own definitions of fill rate, no-show rate and downtime, coded once against shared records." },
      packaged: { once: 18, yearly: 10, months: 2, s: [3, 4, 4, 3, 4],
        note: "A reporting tool over exported data. Fast to start, but Pulse's definitions still have to be built in it." },
      outsourced: { once: 40, yearly: 8, months: 4, s: [4, 3, 2, 3, 3],
        note: "A firm writes the reports. Fine for a one-off, heavy for something that changes every quarter." } } }
  ];

  var PRESETS = [
    { id: "today", label: "Pulse today", w: [5, 3, 4, 3, 2] },
    { id: "fit", label: "Fit first", w: [10, 1, 1, 1, 1] },
    { id: "speed", label: "Speed first", w: [2, 7, 3, 3, 2] }
  ];

  /* Packaged core with an in-house add-on for the waitlist order (a workaround). */
  var WORKAROUND = { once: 25, yearly: 4, months: 1, s: [4, 4, 3, 3, 3] };

  function effective(comp, name, st) {
    var o = comp.options[name];
    var r = { once: o.once, yearly: o.yearly, months: o.months, s: o.s.slice(), note: o.note, worked: false };
    if (comp.id === "core" && name === "packaged" && st.workaround && !st.demoWaitlist) {
      r.once += WORKAROUND.once; r.yearly += WORKAROUND.yearly; r.months += WORKAROUND.months;
      r.s = WORKAROUND.s.slice(); r.worked = true;
      r.note = "The product plus a small in-house add-on for Elite waitlist order. Costs more, takes longer, and Pulse owns the add-on.";
    }
    return r;
  }

  function screensFor(comp, name, opt, st, coreIface) {
    var out = [];
    out.push({ label: "Live by Month 8", phrase: "the Month 8 deadline", ok: opt.months <= MONTHS_ALLOWED,
      why: opt.months + " months after the decision; the date allows " + MONTHS_ALLOWED });
    if (comp.id === "core") {
      var wl = name !== "packaged" || st.demoWaitlist || opt.worked;
      out.push({ label: "Elite waitlist order", phrase: "the Elite waitlist rule", ok: wl,
        why: wl ? "supported" : "the vendor demonstration did not show Elite members first" });
      var fs = name !== "packaged" || st.demoFifth;
      out.push({ label: "Fifth studio without redesign", phrase: "the fifth-studio rule", ok: fs,
        why: fs ? "supported" : "no written price or method for adding Northside" });
    } else {
      out.push({ label: "Shares one member and studio record", phrase: "the shared-record rule", ok: coreIface,
        why: coreIface ? "reads shared records" : "the bought platform exposes no data, so this would be a fourth disconnected tool" });
    }
    return out;
  }

  function weighted(opt, w) {
    var sum = 0, tot = 0;
    for (var i = 0; i < 5; i++) { sum += w[i] * opt.s[i]; tot += w[i]; }
    return tot ? sum / tot : 0;
  }

  function winnerOf(list, w) {
    var best = null;
    list.forEach(function (r) { if (!best || weighted(r.opt, w) > weighted(best.opt, w)) best = r; });
    return best;
  }

  function sensitivity(survivors, w) {
    if (survivors.length < 2) return "Only one option is left after the screens, so no change of weights can alter the result.";
    var base = winnerOf(survivors, w).name, best = null;
    for (var i = 0; i < 5; i++) {
      for (var v = 1; v <= 10; v++) {
        if (v === w[i]) continue;
        var w2 = w.slice(); w2[i] = v;
        var nw = winnerOf(survivors, w2).name;
        if (nw !== base) {
          var d = Math.abs(v - w[i]);
          if (!best || d < best.d) best = { d: d, i: i, v: v, nw: nw };
        }
      }
    }
    if (!best) return "Robust: no single weight, set anywhere from 1 to 10, changes the winner.";
    return "Closest flip: moving the weight on " + SHORT[best.i] + " from " + w[best.i] + " to " + best.v + " makes " + STRAT[best.nw] + " win.";
  }

  function evaluate(comp, st, coreIface) {
    var rows = ORDER.map(function (name) {
      var opt = effective(comp, name, st);
      var scr = screensFor(comp, name, opt, st, coreIface);
      var fails = scr.filter(function (s) { return !s.ok; });
      return { name: name, opt: opt, screens: scr, fails: fails, score: weighted(opt, st.w), out: st.enforce && fails.length > 0 };
    });
    var survivors = rows.filter(function (r) { return !r.out; });
    var win = survivors.length ? winnerOf(survivors, st.w) : null;
    return { comp: comp, rows: rows, survivors: survivors, win: win };
  }

  function threeYear(o) { return o.once + YEARS * o.yearly; }
  function money(k) { return "$" + k + "k"; }

  ISTW.register("strategy-decision", function (root, ctx) {
    var el = ctx.el;
    ctx.css("strategy-decision",
      ".sd-row{display:flex;flex-wrap:wrap;gap:.4rem;margin:.45rem 0}" +
      ".sd-row button[aria-pressed=true]{background:color-mix(in srgb,var(--accent) 18%,var(--surface));border-color:var(--accent)}" +
      ".sd-weights{display:grid;grid-template-columns:repeat(auto-fit,minmax(15rem,1fr));gap:.4rem .9rem;margin:.4rem 0}" +
      ".sd-weights label{display:flex;flex-direction:column;gap:.1rem;font-size:.84rem;color:var(--ink-soft)}" +
      ".sd-weights input[type=range]{width:100%;min-width:0}" +
      ".sd-checks{display:flex;flex-direction:column;gap:.3rem;margin:.5rem 0;font-size:.86rem}" +
      ".sd-checks label{display:flex;gap:.45rem;align-items:flex-start;color:var(--ink)}" +
      ".sd-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(14.5rem,1fr));gap:.6rem;margin:.6rem 0}" +
      ".sd-card{border:1.5px solid var(--line-strong);border-radius:8px;padding:.55rem .65rem;background:var(--surface);font-size:.85rem}" +
      ".sd-card h4{margin:0 0 .15rem;font-size:.95rem}" +
      ".sd-card p{margin:.15rem 0;color:var(--ink-soft)}" +
      ".sd-win{border-color:var(--correct);background:var(--correct-bg)}" +
      ".sd-out{border-color:var(--incorrect);background:var(--incorrect-bg)}" +
      ".sd-chips{display:flex;flex-direction:column;gap:.15rem;margin:.3rem 0;padding:0;list-style:none}" +
      ".sd-chips li{font-size:.8rem}" +
      ".sd-ok{color:var(--correct)}.sd-bad{color:var(--incorrect)}" +
      ".sd-bar{height:.55rem;border-radius:4px;background:var(--surface-2);overflow:hidden;margin:.3rem 0 .1rem}" +
      ".sd-fill{height:100%;background:var(--accent)}" +
      ".sd-out .sd-fill{background:var(--line-strong)}" +
      ".sd-plan{border:1.5px solid var(--line-strong);border-radius:8px;padding:.55rem .7rem;margin:.6rem 0;font-size:.86rem}" +
      ".sd-plan.sd-planbad{border-color:var(--partial);background:var(--partial-bg)}" +
      ".sd-plan ul{margin:.2rem 0 .2rem 1.1rem;padding:0}");

    var st = { comp: 0, w: PRESETS[0].w.slice(), demoWaitlist: true, demoIface: true, demoFifth: true,
      workaround: false, enforce: true };

    var title = el("p", { "class": "widget-title", text: "Strategy decision tool: screens first, scores second" });
    var help = el("p", { "class": "widget-help", text: "Pick a Pulse Fitness component, set the weights, and change the vendor demonstration results. Hard-constraint screens remove options before anything is scored. Only the case-packet limits are real; every cost, month and score is an illustrative assumption." });
    var out = el("div", { "class": "widget-out", "aria-live": "polite" });
    var cardsBox = el("div", { "class": "sd-cards" });
    var planBox = el("div", { "class": "sd-plan" });

    /* component buttons */
    var compBtns = COMPONENTS.map(function (c, i) {
      return ctx.button(c.short, function () { st.comp = i; update(); }, { "aria-pressed": i === 0 ? "true" : "false" });
    });
    var compRow = el("div", { "class": "sd-row", role: "group", "aria-label": "Component to decide" }, compBtns);

    /* weights */
    var sliders = CRITERIA.map(function (c, i) {
      return ctx.slider("Weight: " + c.name, 1, 10, st.w[i], function (v) { st.w[i] = v; update(); });
    });
    var wBox = el("div", { "class": "sd-weights" }, sliders);
    var presetBtns = PRESETS.map(function (p) {
      return ctx.button(p.label, function () {
        st.w = p.w.slice();
        sliders.forEach(function (lab, i) {
          var inp = lab.querySelector("input"); var val = lab.querySelector(".widget-val");
          inp.value = st.w[i]; if (val) val.textContent = String(st.w[i]);
        });
        update();
      });
    });
    var presetRow = el("div", { "class": "sd-row", role: "group", "aria-label": "Weight presets" }, presetBtns);

    /* checkboxes */
    function check(label, key, on) {
      var inp = el("input", { type: "checkbox" });
      inp.checked = on;
      inp.addEventListener("change", function () { st[key] = inp.checked; update(); });
      return el("label", null, [inp, el("span", { text: label })]);
    }
    var checks = el("div", { "class": "sd-checks" }, [
      check("Apply the hard-constraint screens before scoring", "enforce", true),
      check("Vendor demonstration: Elite members are promoted first, then others by time of joining", "demoWaitlist", true),
      check("Vendor demonstration: Pulse's own modules can read booking, member and studio data through an interface or export", "demoIface", true),
      check("Vendor quotes the fifth studio in writing, within the operating line", "demoFifth", true),
      check("Allow an in-house workaround for the waitlist order (only used if its demonstration fails)", "workaround", false)
    ]);

    function evaluateAll() {
      var core = evaluate(COMPONENTS[0], st, true);
      var coreIface = core.win ? (core.win.name === "packaged" ? st.demoIface : true) : st.demoIface;
      var res = [core, evaluate(COMPONENTS[1], st, coreIface), evaluate(COMPONENTS[2], st, coreIface)];
      return res;
    }

    function renderCards(r) {
      ctx.clear(cardsBox);
      r.rows.forEach(function (row) {
        var cls = "sd-card" + (r.win && row.name === r.win.name ? " sd-win" : "") + (row.out ? " sd-out" : "");
        var chips = row.screens.map(function (s) {
          return el("li", { "class": s.ok ? "sd-ok" : "sd-bad", text: (s.ok ? "Pass: " : "Fail: ") + s.label + (s.ok ? "" : " (" + s.why + ")") });
        });
        var status = row.out ? "Screened out, not scored for the decision" :
          (r.win && row.name === r.win.name ? "Highest score among the survivors" : "Survives the screens");
        if (!st.enforce) status = (row.fails.length ? "Would fail " + row.fails.length + " screen" + (row.fails.length > 1 ? "s" : "") : "Would pass every screen");
        cardsBox.appendChild(el("div", { "class": cls }, [
          el("h4", { text: STRAT[row.name] + (row.opt.worked ? " plus workaround" : "") }),
          el("p", { text: row.opt.months + " months after the decision. " + money(row.opt.once) + " now, " + money(threeYear(row.opt)) + " over three years." }),
          el("p", { text: row.opt.note }),
          el("ul", { "class": "sd-chips" }, chips),
          el("div", { "class": "sd-bar", role: "img", "aria-label": "Weighted score " + row.score.toFixed(2) + " of 5" },
            el("div", { "class": "sd-fill", style: { width: Math.round(row.score / 5 * 100) + "%" } })),
          el("p", { text: "Weighted score " + row.score.toFixed(2) + " of 5. " + status + "." })
        ]));
      });
    }

    function describe(r) {
      var c = r.comp.name + ": ";
      if (st.enforce && !r.survivors.length) {
        var why = r.rows.map(function (row) { return STRAT[row.name] + " fails " + row.fails.map(function (f) { return f.phrase; }).join(" and "); }).join("; ");
        return c + "no option survives the screens (" + why + "). Do not pick the least bad failure. Take the failed screens to the sponsor and ask which one can change.";
      }
      var pool = st.enforce ? r.survivors : r.rows;
      var win = winnerOf(pool, st.w);
      var text = c + STRAT[win.name] + (win.opt.worked ? " plus workaround" : "") + " wins with " + win.score.toFixed(2) + " of 5.";
      if (st.enforce) {
        var gone = r.rows.filter(function (x) { return x.out; });
        if (gone.length) text += " Screened out: " + gone.map(function (x) { return STRAT[x.name]; }).join(" and ") + ".";
        var hi = winnerOf(r.rows, st.w);
        if (hi.out) text += " Without screens " + STRAT[hi.name] + " would have won with " + hi.score.toFixed(2) + ", and it fails a hard constraint.";
      } else if (win.fails.length) {
        text += " Warning: this top scorer fails " + win.fails.map(function (f) { return f.phrase; }).join(" and ") + ". Turn the screens on to see the honest ranking.";
      }
      return text + " " + sensitivity(pool, st.w);
    }

    function renderPlan(all) {
      ctx.clear(planBox);
      var lines = [], once = 0, yearly = 0, maxM = 0, missing = 0, kinds = {};
      all.forEach(function (r) {
        var w = st.enforce ? (r.survivors.length ? winnerOf(r.survivors, st.w) : null) : winnerOf(r.rows, st.w);
        if (!w) { missing++; lines.push(r.comp.short + ": no option survives"); return; }
        once += w.opt.once; yearly += w.opt.yearly; maxM = Math.max(maxM, w.opt.months); kinds[w.name] = true;
        lines.push(r.comp.short + ": " + STRAT[w.name] + (w.opt.worked ? " plus workaround" : "") + " (" + money(w.opt.once) + " now, " + w.opt.months + " months)");
      });
      var n = Object.keys(kinds).length;
      var label = missing ? "Incomplete plan: " + missing + " component" + (missing > 1 ? "s" : "") + " with no valid option" :
        n > 1 ? "Hybrid plan" : "Single-strategy plan: " + STRAT[Object.keys(kinds)[0]].toLowerCase();
      var budget = "";
      var bad = missing > 0;
      if (!missing) {
        var gap = CORE_LINE - once;
        if (gap >= 0) budget = "One-time total " + money(once) + " against the " + money(CORE_LINE) + " core line, " + money(gap) + " to spare. Longest road: " + maxM + " months after the decision. Three-year total " + money(once + YEARS * yearly) + ".";
        else { budget = "One-time total " + money(once) + " is " + money(-gap) + " over the " + money(CORE_LINE) + " core line. This is a plan-level screen: the parts pass alone and the combination fails, so go back to the sponsor."; bad = true; }
      }
      planBox.setAttribute("class", "sd-plan" + (bad ? " sd-planbad" : ""));
      planBox.appendChild(el("strong", { text: label }));
      planBox.appendChild(el("ul", null, lines.map(function (l) { return el("li", { text: l }); })));
      if (budget) planBox.appendChild(el("div", { text: budget }));
      return label;
    }

    function update() {
      compBtns.forEach(function (b, i) { b.setAttribute("aria-pressed", i === st.comp ? "true" : "false"); });
      var all = evaluateAll();
      renderCards(all[st.comp]);
      var label = renderPlan(all);
      out.textContent = describe(all[st.comp]) + " Plan status: " + label + ".";
    }

    root.appendChild(el("div", null, [
      title, help,
      el("p", { "class": "widget-help", text: "1. Choose a component." }), compRow,
      el("p", { "class": "widget-help", text: "2. Set the weights (1 matters little, 10 matters most), or use a preset." }), wBox, presetRow,
      el("p", { "class": "widget-help", text: "3. Set the screening rule and the vendor demonstration results." }), checks,
      cardsBox, out, planBox
    ]));
    update();
  });
})();
