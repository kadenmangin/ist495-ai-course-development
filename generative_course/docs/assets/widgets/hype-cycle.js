/*
 * hype-cycle.js: Gartner-style hype cycle practice for the Pulse Fitness wearable-sync idea.
 *
 * What it teaches: a technology's phase (trigger, peak, trough, slope, plateau) is judged from evidence and
 * expectations, not from how old the idea is.
 *
 * How a student uses it: Explore mode lets them pick a phase (button, or hover/click a numbered band) to read
 * its definition, the Pulse story and a sensible response. Place mode shows a short Pulse signal and asks which
 * phase it points to, then explains the answer and keeps a score.
 *
 * Registration: ISTW.register("hype-cycle", function (root, ctx) {...}) runs when the page loads this file;
 * the host calls the function later with the widget's container (root) and helper functions (ctx).
 */
/* Hype cycle: place the Pulse Fitness wearable-sync idea on the five-phase curve.
   Two modes. Explore: pick a phase to read its definition, the Pulse story at that phase and a sensible
   organizational response. Place: read an illustrative Pulse signal and decide which phase it points to.
   The idea taught: the phase is read from evidence and expectations, not from the calendar. */
ISTW.register("hype-cycle", function (root, ctx) {
  // Shortcuts to the host helpers: el builds HTML elements, svg builds SVG elements.
  var el = ctx.el, svg = ctx.svg;
  // Register this widget's styles (prefix hcw- keeps them from clashing with other widgets). Colors come from the site theme variables.
  ctx.css("hype-cycle",
    ".hcw-band{fill:var(--surface-2);stroke:var(--line);stroke-width:1}" +
    ".hcw-band.hcw-sel{fill:color-mix(in srgb,var(--accent) 16%,var(--surface));stroke:var(--accent);stroke-width:1.6}" +
    ".hcw-curve{fill:none;stroke:var(--ink);stroke-width:2.6;stroke-linejoin:round;stroke-linecap:round}" +
    ".hcw-axis{stroke:var(--ink-soft);stroke-width:1.4;fill:none}" +
    ".hcw-num{fill:var(--ink);font:600 15px 'Public Sans',system-ui,sans-serif}" +
    ".hcw-lab{fill:var(--muted);font:12px 'Public Sans',system-ui,sans-serif}" +
    ".hcw-dot{fill:var(--accent);stroke:var(--surface);stroke-width:2.5}" +
    ".hcw-dot.hcw-ok{fill:var(--correct)}" +
    ".hcw-dot.hcw-no{fill:var(--incorrect)}" +
    ".hcw-pin{fill:var(--ink);font:600 13px 'Public Sans',system-ui,sans-serif}" +
    ".hcw-card{margin:.6rem 0;padding:.7rem .9rem;border-left:4px solid var(--accent);background:var(--surface-2);border-radius:6px;font-size:.92rem}" +
    ".hcw-modes button,.hcw-phases button{margin:.15rem .3rem .15rem 0}" +
    ".hcw-score{font-size:.84rem;color:var(--muted)}");

  // The five phases of the hype cycle, in order. For each: name; x = horizontal position (in drawing units) of the
  // marker when that phase is shown; def = plain definition; story = what it looks like for Pulse's wearable-sync idea;
  // resp = a sensible organizational response.
  var PHASES = [
    { name: "Innovation Trigger", x: 75,
      def: "A breakthrough, a public demonstration or a product launch sparks interest. There is a story but little proof: few working products and no reliable evidence of business value yet.",
      story: "A competitor announces watch integration and two instructors mention it. Nobody at Pulse has tried anything.",
      resp: "Watch and learn. Read, talk to a vendor, maybe run a cheap experiment. Do not change the project scope." },
    { name: "Peak of Inflated Expectations", x: 170,
      def: "Excitement and expectations run ahead of what the technology can do today. Early success stories get repeated, failures stay quiet, and money may chase the idea.",
      story: "Every studio manager wants wearable sync next quarter, and a vendor brochure promises setup in an afternoon.",
      resp: "Slow down. Ask for evidence from organizations your size, keep it out of a fixed-deadline scope, and write down what real value would look like." },
    { name: "Trough of Disillusionment", x: 320,
      def: "Interest fades because real results fall short of the promises: performance problems, slower adoption or no timely financial return. Weak vendors fold or change course.",
      story: "In our scenario a neighboring chain hid the feature after data arrived late and mismatched. Pulse managers say it never works.",
      resp: "Look past the mood. If the original need is real, this is a good time to learn: survivors have fixed early flaws and expectations are sober." },
    { name: "Slope of Enlightenment", x: 430,
      def: "Some early adopters get past the first hurdles and see real benefits. Other organizations learn from them where the technology pays off and where it does not.",
      story: "Two pilot studios learn that members mostly want a weekly summary on their profile, and that clear consent screens matter.",
      resp: "Pilot in one studio with written success measures, then write requirements from what the pilot taught you." },
    { name: "Plateau of Productivity", x: 510,
      def: "The technology has proven benefits and the risk is much lower. Adoption picks up sharply until it becomes ordinary.",
      story: "New studios assume wearable sync is part of the standard setup. Buyers compare price and support, not the idea.",
      resp: "Treat it as standard. Choose by fit, cost and support, and place it on the normal roadmap." }
  ];
  // Left and right x edges of the five clickable background bands, one per phase (same order as PHASES).
  var BANDS = [[40, 110], [110, 230], [230, 390], [390, 480], [480, 540]];

  // Practice items for Place mode. t = a short Pulse situation, p = index into PHASES of the correct phase,
  // why = the explanation shown after the student answers.
  var SIGNALS = [
    { t: "A competitor studio announces that its app will pull workout data from members' watches. Two Pulse instructors mention it. Nothing has been piloted and there are only a few early write-ups.", p: 0, why: "A public announcement is the spark. There is interest but almost no evidence, so this is the Innovation Trigger." },
    { t: "A device maker demonstrates a prototype that shares class heart-rate summaries with studio software. It works on stage, and no paying studio uses it yet.", p: 0, why: "A working demo with no customers is classic Trigger: a story, but no proof of business value." },
    { t: "All four studio managers ask for wearable sync by next quarter. A vendor brochure promises setup in an afternoon, and a board member asks why Pulse is behind.", p: 1, why: "Demand and promises are far ahead of evidence. Pressure to hurry is the signature of the Peak of Inflated Expectations." },
    { t: "Three vendors promise to connect any watch to any studio system. Conference talks call it the future of boutique fitness, and nobody can name a studio of Pulse's size that runs it every day.", p: 1, why: "Big claims with no matching daily-use evidence mean expectations are inflated: the Peak." },
    { t: "In our scenario, a neighboring chain switched wearable sync on, saw data arrive late and in mismatched formats, and quietly hid the feature. Pulse managers now say the idea never works.", p: 2, why: "Real results fell short and sentiment turned negative: the Trough of Disillusionment." },
    { t: "Several vendors that promised everything have merged or dropped the product. Trade coverage turns skeptical, and Pulse moves wearable sync to a someday list.", p: 2, why: "Shakeout among vendors and falling interest are the Trough. The need may still be real." },
    { t: "Two studios that kept a small pilot learned that members mostly want a weekly summary on their profile, and that consent screens matter. A second generation of tools addresses those gaps.", p: 3, why: "Early adopters overcame the hurdles and others learn from them: the Slope of Enlightenment." },
    { t: "Pilot owners share a short checklist of what works and what does not, and buyers start using it to write realistic requirements.", p: 3, why: "Lessons from early adopters are spreading and expectations are becoming accurate: the Slope." },
    { t: "New studios assume wearable sync is part of the standard setup. Buyers compare vendors on price and support, and nobody debates whether the idea works.", p: 4, why: "The idea is proven and ordinary. Choosing on price and support marks the Plateau of Productivity." },
    { t: "Sync appears as a standard line in every vendor comparison, and the only arguments are about service levels.", p: 4, why: "Debate has moved from whether it works to how well it is supported: the Plateau." }
  ];

  // Widget state: mode (explore or place), sel = phase selected in Explore mode, sigIdx = current signal in Place mode,
  // answered = whether the current signal was answered, right/tried = running score, lastPick = phase the student chose.
  var mode = "explore", sel = 0, sigIdx = 0, answered = false, right = 0, tried = 0, lastPick = -1;

  // KEYS are the (x, y) turning points of the curve (y grows downward in SVG, so smaller y means higher expectations).
  // curve: cosine easing between key points gives flat peaks and troughs
  var KEYS = [[40, 240], [170, 45], [320, 215], [470, 115], [540, 98]];
  /**
   * Return the y coordinate of the curve at horizontal position x.
   * Finds the pair of key points that surround x, then eases between them with a half cosine
   * (0 to 1 smoothly) so peaks and troughs are flat instead of pointed.
   */
  function curveY(x) {
    for (var i = 0; i < KEYS.length - 1; i++) {
      var a = KEYS[i], b = KEYS[i + 1];
      if (x >= a[0] && x <= b[0]) {
        var u = (x - a[0]) / (b[0] - a[0]);
        var s = (1 - Math.cos(Math.PI * u)) / 2;
        return a[1] + (b[1] - a[1]) * s;
      }
    }
    return KEYS[KEYS.length - 1][1];
  }
  // Build the SVG path string for the curve: move to the first point, then draw short line segments every 4 units.
  var d = "";
  for (var x = 40; x <= 540; x += 4) d += (x === 40 ? "M" : "L") + x + " " + curveY(x).toFixed(1) + " ";

  // Static text parts, the output area (announced to screen readers) and the card that shows the story or the signal.
  var title = el("p", { "class": "widget-title", text: "Where is the wearable-sync idea on the hype cycle?" });
  var help = el("p", { "class": "widget-help" });
  var out = el("div", { "class": "widget-out", "aria-live": "polite" });
  var card = el("div", { "class": "hcw-card" });
  var score = el("div", { "class": "hcw-score" });

  // The SVG drawing with an accessible text description.
  var drawing = svg("svg", { viewBox: "0 0 560 300", role: "img",
    "aria-label": "Hype cycle curve with five numbered phases: expectations rise to a peak, fall to a trough, then climb a slope to a plateau. A marker shows the Pulse Fitness wearable-sync idea." });
  // Draw the five background bands with their phase numbers. Hovering (Explore mode only) or clicking a band chooses that phase.
  var bandEls = BANDS.map(function (b, i) {
    var r = svg("rect", { "class": "hcw-band", x: b[0], y: 14, width: b[1] - b[0], height: 246, rx: 4 });
    r.addEventListener("mouseenter", function () { if (mode === "explore") choose(i); });
    r.addEventListener("click", function () { choose(i); });
    drawing.appendChild(r);
    drawing.appendChild(svg("text", { "class": "hcw-num", x: (b[0] + b[1]) / 2, y: 256, "text-anchor": "middle" }, String(i + 1)));
    return r;
  });
  // Axes, axis labels and the curve itself.
  drawing.appendChild(svg("path", { "class": "hcw-axis", d: "M40 14 V260 H548" }));
  drawing.appendChild(svg("text", { "class": "hcw-lab", x: 44, y: 11 }, "Expectations"));
  drawing.appendChild(svg("text", { "class": "hcw-lab", x: 548, y: 278, "text-anchor": "end" }, "Time"));
  drawing.appendChild(svg("path", { "class": "hcw-curve", d: d }));
  // The marker (dot plus caption) that shows where the wearable-sync idea sits on the curve.
  var dot = svg("circle", { "class": "hcw-dot", r: 8, cx: 75, cy: curveY(75) });
  var pin = svg("text", { "class": "hcw-pin", "text-anchor": "middle", x: 75, y: 40 }, "Wearable sync");
  drawing.appendChild(dot);
  drawing.appendChild(pin);

  // Mode switch: two toggle buttons (aria-pressed marks the active one).
  var modes = el("div", { "class": "widget-controls hcw-modes", role: "group", "aria-label": "Mode" });
  var bExplore = ctx.button("Explore the curve", function () { setMode("explore"); }, { "aria-pressed": "true" });
  var bPlace = ctx.button("Place a Pulse signal", function () { setMode("place"); }, { "aria-pressed": "false" });
  modes.appendChild(bExplore); modes.appendChild(bPlace);

  // One button per phase. In Explore mode a button selects the phase; in Place mode it is the student's answer.
  var phaseWrap = el("div", { "class": "widget-controls hcw-phases", role: "group", "aria-label": "Phases" });
  var phaseBtns = PHASES.map(function (p, i) {
    var b = ctx.button((i + 1) + ". " + p.name, function () { choose(i); }, { "aria-pressed": "false" });
    phaseWrap.appendChild(b);
    return b;
  });
  // Next signal button: moves to the next practice item (wrapping around) and clears the previous answer.
  var nextBtn = ctx.button("Next signal", function () {
    sigIdx = (sigIdx + 1) % SIGNALS.length; answered = false; lastPick = -1; render();
  });
  var nextRow = el("div", { "class": "widget-controls" }, nextBtn);

  /**
   * Move the marker to phase i on the curve. cls is an optional extra CSS class (hcw-ok green, hcw-no red).
   * The caption sits 16 units above the dot but never closer than 26 units to the top edge.
   */
  function place(i, cls) {
    var px = PHASES[i].x, py = curveY(px);
    dot.setAttribute("cx", px); dot.setAttribute("cy", py);
    dot.setAttribute("class", "hcw-dot" + (cls ? " " + cls : ""));
    pin.setAttribute("x", px);
    pin.setAttribute("y", Math.max(26, py - 16));
  }

  /**
   * Switch between "explore" and "place", reset the current answer and redraw.
   */
  function setMode(m) {
    mode = m; answered = false; lastPick = -1;
    bExplore.setAttribute("aria-pressed", String(m === "explore"));
    bPlace.setAttribute("aria-pressed", String(m === "place"));
    render();
  }

  /**
   * Handle a phase choice. Explore: select phase i. Place: record the answer once per signal and update the score.
   */
  function choose(i) {
    if (mode === "explore") { sel = i; render(); return; }
    if (answered) { out.textContent = "Press Next signal for another one."; return; }
    answered = true; tried++; lastPick = i;
    if (i === SIGNALS[sigIdx].p) right++;
    render();
  }

  /**
   * Redraw everything that depends on state: band highlighting, button pressed states, the card, the score and the explanation text.
   */
  function render() {
    bandEls.forEach(function (r, i) {
      var on = mode === "explore" ? i === sel : (answered ? i === SIGNALS[sigIdx].p : false);
      r.setAttribute("class", "hcw-band" + (on ? " hcw-sel" : ""));
    });
    phaseBtns.forEach(function (b, i) {
      var on = mode === "explore" ? i === sel : (answered && i === lastPick);
      b.setAttribute("aria-pressed", String(on));
    });
    ctx.clear(card);
    if (mode === "explore") {
      var p = PHASES[sel];
      help.textContent = "Select a phase button, or hover or click a numbered band, to read what it means and what Pulse Fitness should do. The marker shows the wearable-sync idea in that phase.";
      place(sel, "");
      card.appendChild(el("div", null, [el("b", { text: "Pulse story: " }), p.story]));
      card.appendChild(el("div", { style: { marginTop: ".4rem" } }, [el("b", { text: "Sensible response: " }), p.resp]));
      out.innerHTML = "";
      out.appendChild(el("b", { text: (sel + 1) + ". " + p.name + ". " }));
      out.appendChild(document.createTextNode(p.def));
      nextRow.style.display = "none";
      score.textContent = "";
      dot.style.display = "";
      pin.style.display = "";
    } else {
      var s = SIGNALS[sigIdx];
      help.textContent = "Read the signal about Pulse's wearable-sync idea, then press the phase button you think it points to. Judge by evidence and expectations, not by how old the idea is.";
      card.appendChild(el("div", null, [el("b", { text: "Signal " + (sigIdx + 1) + " of " + SIGNALS.length + ": " }), s.t]));
      nextRow.style.display = "";
      score.textContent = tried ? "Correct so far: " + right + " of " + tried : "";
      if (answered) {
        var ok = lastPick === s.p;
        place(s.p, ok ? "hcw-ok" : "hcw-no");
        dot.style.display = ""; pin.style.display = "";
        out.innerHTML = "";
        out.appendChild(el("b", { "class": ok ? "widget-ok" : "widget-bad", text: ok ? "Correct. " : "Not quite. " }));
        out.appendChild(document.createTextNode((ok ? "" : "You chose " + PHASES[lastPick].name + ". ") + s.why + " Response: " + PHASES[s.p].resp));
      } else {
        dot.style.display = "none"; pin.style.display = "none";
        out.textContent = "Which phase does this signal point to?";
      }
    }
  }

  // Attach the finished widget to the container the host gave us, then draw the first view.
  root.appendChild(el("div", null, [title, help, modes, drawing, phaseWrap, card, nextRow, score, out]));
  render();
});
