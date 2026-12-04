/* Hype cycle explorer (IST 420, Week 2 Lecture A).
   Teaches one skill: read where a technology sits on the Gartner Hype Cycle from observable evidence
   (what is said, who runs it daily, what vendors are doing, what early adopters have published),
   and choose the sensible response for that phase.
   Mode 1, Explore: pick a phase (button, hover or keyboard focus) and see the definition, a Pulse Fitness
     story, the evidence you would see, the question people ask, and the response. A ring marks where the
     illustrative wearable-sync scenario sits, and moves with the phase.
   Mode 2, Place a signal: eight evidence snapshots about Pulse Fitness proposals; place each on the curve.
   Everything about the wearable-sync story and the signals is an ILLUSTRATIVE scenario for the exercise:
   wearable sync is not in the case packet (it lists nutrition and wellness tracking as out of scope).
   The curve shows expectations, not real value. It is a model, not a law. */
ISTW.register("hype-cycle", function (root, ctx) {
  var el = ctx.el, svg = ctx.svg;

  ctx.css("hype-cycle",
    ".hc-axis{stroke:var(--ink-soft);stroke-width:1.4;fill:none}" +
    ".hc-curve{stroke:var(--accent);stroke-width:3.2;fill:none;stroke-linecap:round}" +
    ".hc-pt{fill:var(--surface);stroke:var(--accent);stroke-width:2.4;cursor:pointer}" +
    ".hc-pt:hover,.hc-pt:focus{fill:var(--accent)}" +
    ".hc-pt.hc-sel{fill:var(--accent)}" +
    ".hc-pt.hc-right{fill:var(--correct);stroke:var(--correct)}" +
    ".hc-pt.hc-wrong{fill:var(--incorrect);stroke:var(--incorrect)}" +
    ".hc-lab{fill:var(--ink);font:600 12px system-ui,sans-serif;pointer-events:none}" +
    ".hc-lab.hc-dim{fill:var(--muted);font-weight:500}" +
    ".hc-ax{fill:var(--muted);font:12px system-ui,sans-serif}" +
    ".hc-ring{fill:none;stroke:var(--partial);stroke-width:3.2}" +
    ".hc-ringbg{fill:var(--partial-bg);stroke:none;opacity:.9}" +
    (ctx.reduced ? "" : ".hc-ringg{transition:transform .5s ease}") +
    ".hc-legend{font-size:.8rem;color:var(--muted);margin:.2rem 0 .5rem}" +
    ".hc-tabs{display:flex;flex-wrap:wrap;gap:.4rem;margin:.2rem 0 .6rem}" +
    ".hc-phases{display:flex;flex-wrap:wrap;gap:.4rem;margin:.4rem 0}" +
    ".hc-phases button{padding:.3rem .65rem;font-size:.82rem;min-height:2.2rem}" +
    ".hc-card{border:1px solid var(--line);border-radius:8px;background:var(--surface-2);padding:.6rem .8rem;margin:.5rem 0}" +
    ".hc-dl{margin:0}" +
    ".hc-dl dt{font-weight:600;font-size:.82rem;color:var(--ink);margin:.45rem 0 .05rem}" +
    ".hc-dl dt:first-child{margin-top:0}" +
    ".hc-dl dd{margin:0;font-size:.86rem;color:var(--ink-soft)}" +
    ".hc-sig{border:1px solid var(--line);border-radius:8px;background:var(--surface);padding:.6rem .8rem;margin:.5rem 0;font-size:.9rem;color:var(--ink)}" +
    ".hc-sigh{font-size:.72rem;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);margin:0 0 .25rem}" +
    ".hc-score{font-size:.82rem;color:var(--muted)}");

  /* ------------------------------------------------------------------ data */
  var PHASES = [
    { id: "trigger", n: 1, name: "Innovation Trigger", short: "1 Trigger",
      def: "A breakthrough, a public demonstration or a product launch sparks interest. There is a story and a few early prototypes, but little proof of business value.",
      pulse: "A competing studio chain announces that its app syncs with members' fitness watches. The press release is nearly all the evidence Pulse has.",
      signs: "Press coverage and demos. No organization like yours runs it daily. Prices and claims cannot be checked.",
      ask: "Is this real?",
      act: "Watch and learn. Read, ask a vendor hard questions, maybe run a cheap experiment. Do not rewrite the plan." },
    { id: "peak", n: 2, name: "Peak of Inflated Expectations", short: "2 Peak",
      def: "Excitement outruns what the technology can do today. Success stories travel, failures stay quiet, and money may chase the idea.",
      pulse: "Studio managers each want wearable sync next quarter, a vendor deck claims go-live in days, and nobody can name a comparable studio that uses it every day.",
      signs: "Loud promises, thin evidence, fear of being left behind, sales pitches that skip the hard parts.",
      ask: "Why don't we have it yet?",
      act: "Slow down. Ask for evidence from organizations like yours, and keep it out of any scope with a fixed deadline." },
    { id: "trough", n: 3, name: "Trough of Disillusionment", short: "3 Trough",
      def: "Early results fall short, adoption is slower than hoped, returns arrive late, and weaker vendors fold or change direction. Interest drops.",
      pulse: "A neighboring chain turns wearable sync on, finds the watch data arriving late and in mismatched formats, and quietly hides the feature. Pulse managers now say the idea never works.",
      signs: "Negative stories, vendor shake-outs, budgets pulled back. A need that is still real, but products that did not meet it.",
      ask: "Does it ever work?",
      act: "Look past the mood. Ask whether the underlying need is still real, and learn from the survivors. The trough is a mood, not a verdict." },
    { id: "slope", n: 4, name: "Slope of Enlightenment", short: "4 Slope",
      def: "Some early adopters get past the hurdles and see real benefits. Lessons spread, and second-generation products fix the early gaps.",
      pulse: "Two pilot studios learn that members mostly want a simple weekly summary on their profile, and that clear consent screens matter a great deal. Newer tools fix the sync delays.",
      signs: "Published lessons from organizations like yours, clearer use cases, more realistic vendor claims.",
      ask: "How do we use it well?",
      act: "Pilot with written success measures, and use what others learned to write real requirements." },
    { id: "plateau", n: 5, name: "Plateau of Productivity", short: "5 Plateau",
      def: "Real-world benefits are demonstrated, the risk is much lower, and adoption rises until the technology becomes ordinary.",
      pulse: "New studios simply assume wearable sync is part of the standard setup. Buyers compare vendors on price and support, not on whether the idea works.",
      signs: "Common practice, stable products and prices, comparison shopping on fit and support.",
      ask: "Which vendor is cheapest?",
      act: "Treat it as standard. Choose by fit, cost and support." }
  ];

  /* The curve passes through these points (viewBox 640 x 330); phase points are marked. */
  var PTS = [[44, 284], [90, 268], [140, 225], [200, 130], [260, 62], [310, 100], [360, 196], [410, 250],
    [470, 222], [530, 188], [596, 158], [622, 150]];
  var PHASE_AT = [1, 4, 7, 9, 10];   /* index into PTS for each phase */
  /* label placement per phase: dx, dy, anchor */
  var LAB = [[0, 24, "middle"], [0, -26, "middle"], [0, 26, "middle"], [4, 26, "middle"], [0, -14, "middle"]];

  var SIGNALS = [
    { t: "A vendor posts a demo video of a mirror that coaches your form with a camera. No studio has bought one, and the press is curious.",
      a: 0, why: "A demo and curiosity with no buyers yet is the signature of the trigger: a story, no track record." },
    { t: "Three studio managers and a board member each ask for AI class recommendations next quarter. A vendor deck claims it goes live within a week. Nobody can name a comparable studio using it every day.",
      a: 1, why: "Loud demand and thin evidence. The pressure is real, but nobody has shown it working at a comparable scale." },
    { t: "A neighboring chain turned on smart-equipment sensors, then removed them after costs ran over. Two sensor vendors have closed. Managers say sensors never pay off.",
      a: 2, why: "Disappointing results, vendor failures and a sour mood. Whether the need is real is a separate question the trough hides." },
    { t: "Case studies from studios of our size now say where sensors paid off, on cardio machines, and where they did not, on strength racks. Second-generation products fixed the early reporting delays.",
      a: 3, why: "Lessons from comparable organizations and improved products. That is the slope: use what others learned." },
    { t: "New studios assume phone check-in is part of the standard setup. Buyers compare vendors on price, support and how it connects to the billing tool.",
      a: 4, why: "Nobody asks whether it works anymore. The questions are about price, support and fit." },
    { t: "Headlines say instructors will be replaced by software coaches. Many pilots are announced, almost none publish results, and consultants sell workshops on the topic.",
      a: 1, why: "Big promises, many announcements and no published evidence. That is the peak, whatever the technology eventually becomes." },
    { t: "A chain that pushed face-recognition door entry reports member complaints and a vendor merger. Press coverage turns negative, though a few studios keep using it quietly for staff doors.",
      a: 2, why: "Negative coverage and a vendor shake-out mark the trough. The quiet users are a hint of the slope to come, but the mood has not turned yet." },
    { t: "A large fitness trade group publishes an announcement of a coming wearable that will change gyms. It exists as a prototype shown at one event, with no price and no release date.",
      a: 0, why: "A prototype, an announcement and no product. This is the trigger. Excitement here costs nothing because there is nothing to buy." }
  ];

  /* ----------------------------------------------------------------- state */
  var state = { mode: "explore", sel: 1, idx: 0, answered: false, picked: -1, score: 0, done: 0, finished: false };

  /* ------------------------------------------------------------- chart SVG */
  function curvePath() {
    var d = "M" + PTS[0][0] + " " + PTS[0][1];
    for (var i = 0; i < PTS.length - 1; i++) {
      var p0 = PTS[i - 1] || PTS[i], p1 = PTS[i], p2 = PTS[i + 1], p3 = PTS[i + 2] || p2;
      var c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
      var c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      d += " C" + c1[0].toFixed(1) + " " + c1[1].toFixed(1) + "," + c2[0].toFixed(1) + " " + c2[1].toFixed(1) + "," + p2[0] + " " + p2[1];
    }
    return d;
  }

  var chart = svg("svg", { viewBox: "0 0 640 332", role: "img",
    "aria-label": "Hype cycle curve with five phases: Innovation Trigger, Peak of Inflated Expectations, Trough of Disillusionment, Slope of Enlightenment, Plateau of Productivity. Time runs left to right and expectations run upward." });
  chart.appendChild(svg("line", { "class": "hc-axis", x1: 40, y1: 300, x2: 632, y2: 300 }));
  chart.appendChild(svg("line", { "class": "hc-axis", x1: 40, y1: 300, x2: 40, y2: 22 }));
  chart.appendChild(svg("text", { "class": "hc-ax", x: 46, y: 22, text: "expectations (not real value)" }));
  chart.appendChild(svg("text", { "class": "hc-ax", x: 632, y: 322, "text-anchor": "end", text: "time" }));
  chart.appendChild(svg("path", { "class": "hc-curve", d: curvePath() }));

  var ringG = svg("g", { "class": "hc-ringg" });
  ringG.appendChild(svg("circle", { "class": "hc-ringbg", cx: 0, cy: 0, r: 17 }));
  ringG.appendChild(svg("circle", { "class": "hc-ring", cx: 0, cy: 0, r: 17 }));
  chart.appendChild(ringG);

  var dots = [], labs = [];
  PHASES.forEach(function (ph, i) {
    var p = PTS[PHASE_AT[i]];
    var dot = svg("circle", { "class": "hc-pt", cx: p[0], cy: p[1], r: 8, tabindex: 0, role: "button",
      "aria-label": ph.name + ": show definition" });
    var lab = svg("text", { "class": "hc-lab", x: p[0] + LAB[i][0], y: p[1] + LAB[i][1], "text-anchor": LAB[i][2], text: ph.short });
    function choose() { if (state.mode === "explore") { state.sel = i; render(); } }
    dot.addEventListener("click", choose);
    dot.addEventListener("mouseenter", choose);
    dot.addEventListener("focus", choose);
    dot.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { if (e.preventDefault) e.preventDefault(); choose(); }
    });
    chart.appendChild(dot);
    chart.appendChild(lab);
    dots.push(dot); labs.push(lab);
  });

  function moveRing(i) {
    var p = PTS[PHASE_AT[i]];
    ringG.style.transform = "translate(" + p[0] + "px," + p[1] + "px)";
    ringG.setAttribute("transform", "translate(" + p[0] + " " + p[1] + ")");
  }

  /* ---------------------------------------------------------------- layout */
  var title = el("p", { "class": "widget-title", text: "Where is it on the hype cycle?" });
  var help = el("p", { "class": "widget-help" });
  var legend = el("p", { "class": "hc-legend", text: "The ring marks an illustrative Pulse Fitness wearable-sync scenario. The curve shows expectations, not real value." });
  var out = el("div", { "class": "widget-out", "aria-live": "polite" });

  var tabExplore = ctx.button("Explore the curve", function () { setMode("explore"); }, { "aria-pressed": "true" });
  var tabPlace = ctx.button("Place a signal", function () { setMode("place"); }, { "aria-pressed": "false" });
  var tabs = el("div", { "class": "hc-tabs", role: "group", "aria-label": "Mode" }, [tabExplore, tabPlace]);

  /* explore panel */
  var phaseBtns = PHASES.map(function (ph, i) {
    return ctx.button(ph.short, function () { state.sel = i; render(); }, { "aria-pressed": "false" });
  });
  var mine = ctx.button("Show my reading of wearable sync today", function () { state.sel = 1; render(); });
  var explore = el("div", null, [
    el("div", { "class": "hc-phases", role: "group", "aria-label": "Hype cycle phases" }, phaseBtns),
    el("div", { "class": "widget-controls" }, mine)
  ]);

  /* place panel */
  var sigHead = el("p", { "class": "hc-sigh" });
  var sigText = el("div", { "class": "hc-sig" });
  var pickBtns = PHASES.map(function (ph, i) {
    return ctx.button(ph.short, function () { answer(i); });
  });
  var nextBtn = ctx.button("Next signal", function () { next(); });
  var score = el("p", { "class": "hc-score" });
  var place = el("div", null, [
    sigHead, sigText,
    el("div", { "class": "hc-phases", role: "group", "aria-label": "Choose the phase this signal points to" }, pickBtns),
    el("div", { "class": "widget-controls" }, [nextBtn]),
    score
  ]);

  root.appendChild(el("div", null, [title, help, tabs, chart, legend, explore, place, out]));

  /* ---------------------------------------------------------------- logic */
  function setMode(m) {
    state.mode = m;
    if (m === "place") { state.answered = false; state.picked = -1; }
    render();
  }

  function answer(i) {
    if (state.answered || state.finished) return;
    state.answered = true; state.picked = i; state.done += 1;
    if (i === SIGNALS[state.idx].a) state.score += 1;
    render();
  }

  function next() {
    if (state.finished) {
      state.idx = 0; state.score = 0; state.done = 0; state.finished = false;
    } else if (state.idx >= SIGNALS.length - 1) {
      state.finished = true;
    } else {
      state.idx += 1;
    }
    state.answered = false; state.picked = -1;
    render();
  }

  function dl(rows) {
    var l = el("dl", { "class": "hc-dl" });
    rows.forEach(function (r) { l.appendChild(el("dt", { text: r[0] })); l.appendChild(el("dd", { text: r[1] })); });
    return l;
  }

  function render() {
    var exploring = state.mode === "explore";
    tabExplore.setAttribute("aria-pressed", String(exploring));
    tabPlace.setAttribute("aria-pressed", String(!exploring));
    explore.style.display = exploring ? "" : "none";
    place.style.display = exploring ? "none" : "";
    help.textContent = exploring
      ? "Pick a phase with the buttons, or hover, focus or click a point on the curve. The ring shows where the wearable-sync story sits in that phase."
      : "Read the evidence, then choose the phase it points to. Judge the signals, not how new the idea feels.";

    dots.forEach(function (d, i) {
      var cls = "hc-pt";
      if (exploring && i === state.sel) cls += " hc-sel";
      if (!exploring && state.answered) {
        var right = SIGNALS[state.idx].a;
        if (i === right) cls += " hc-right";
        else if (i === state.picked) cls += " hc-wrong";
      }
      d.setAttribute("class", cls);
    });
    labs.forEach(function (l, i) { l.setAttribute("class", "hc-lab" + (exploring && i !== state.sel ? " hc-dim" : "")); });

    if (exploring) {
      phaseBtns.forEach(function (b, i) { b.setAttribute("aria-pressed", String(i === state.sel)); });
      ringG.style.display = "";
      moveRing(state.sel);
      var ph = PHASES[state.sel];
      ctx.clear(out);
      out.appendChild(el("p", { style: { margin: "0 0 .3rem" } }, el("b", { text: ph.n + ". " + ph.name })));
      out.appendChild(dl([
        ["What it is", ph.def],
        ["Pulse Fitness story (illustrative)", ph.pulse],
        ["Evidence you would see", ph.signs],
        ["The question people ask", ph.ask],
        ["Sensible response", ph.act]
      ]));
      return;
    }

    /* place mode */
    ctx.clear(out);
    if (state.finished) {
      sigHead.textContent = "Round complete";
      sigText.textContent = "You placed " + state.score + " of " + SIGNALS.length + " signals on the phase the evidence points to. Press Next signal to play again.";
      pickBtns.forEach(function (b) { b.disabled = true; });
      nextBtn.textContent = "Start again";
      score.textContent = "";
      ringG.style.display = "none";
      out.appendChild(el("p", { text: "A signal usually fits more than one story at first glance. The habit that matters is naming the evidence you used, and the evidence you are still missing." }));
      return;
    }
    var s = SIGNALS[state.idx];
    sigHead.textContent = "Signal " + (state.idx + 1) + " of " + SIGNALS.length + " (illustrative)";
    sigText.textContent = s.t;
    pickBtns.forEach(function (b) { b.disabled = state.answered; });
    nextBtn.textContent = state.idx >= SIGNALS.length - 1 ? "Finish" : "Next signal";
    score.textContent = "Score: " + state.score + " of " + state.done + " placed so far.";
    if (state.answered) {
      ringG.style.display = "";
      moveRing(s.a);
      var ok = state.picked === s.a;
      out.appendChild(el("p", { style: { margin: "0 0 .3rem" } }, [
        el("span", { "class": ok ? "widget-ok" : "widget-bad", text: ok ? "Matches the evidence. " : "Not quite. " }),
        "This signal points to the ", el("b", { text: PHASES[s.a].name }), "."
      ]));
      out.appendChild(el("p", { style: { margin: "0 0 .3rem" }, text: s.why }));
      out.appendChild(el("p", { style: { margin: 0 }, text: "Sensible response: " + PHASES[s.a].act }));
    } else {
      ringG.style.display = "none";
      out.appendChild(el("p", { text: "Choose a phase. Then read why." }));
    }
  }

  render();
});
