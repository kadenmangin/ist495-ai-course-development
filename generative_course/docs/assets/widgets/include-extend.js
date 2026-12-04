/*
 * include-extend.js: practice choosing between include, extend and no relationship in a use case diagram.
 *
 * What it teaches: include means mandatory, reusable behavior (arrow from base to included use case); extend means
 * optional or conditional behavior added at an extension point (arrow from the extension to the base); and two use
 * cases that merely happen one after the other have no relationship at all.
 *
 * How a student uses it: pick one of ten Pulse Fitness candidate pairs, read the scenario and four facts, then choose
 * include, extend or no relationship. The widget draws the arrow, says what that diagram would claim, and explains
 * whether it matches the facts. Flip arrow shows what a reversed arrow would mean. Results are kept in the browser.
 *
 * Registration: ISTW.register("include-extend", function (root, ctx) {...}) runs when the page loads this file.
 */
/* Include or extend? (IST 420, Week 5 Lecture B).
   Ten Pulse Fitness candidate relationships between two use cases. The learner reads a short
   scenario and four facts, then draws the relationship as include, extend or no relationship and
   can flip the arrow. The widget redraws the arrow, rewrites the sentence the diagram would then
   say, and explains whether that reading matches the facts. Everything is teaching logic, no data
   is fetched. Include: mandatory, reusable behavior of the base use case, arrow base to included.
   Extend: optional or conditional behavior added at an extension point, arrow extension to base. */
ISTW.register("include-extend", function (root, ctx) {
  // Shortcuts to the host helpers: el builds HTML elements, svg builds SVG elements.
  var el = ctx.el, svg = ctx.svg;
  // Widget styles (prefix ie-): scenario text, fact list, control rows, the "all readings" box and the score dots.
  ctx.css("include-extend",
    ".ie-scn{margin:.2rem 0 .5rem;font-size:.95rem;color:var(--ink)}" +
    ".ie-facts{list-style:none;margin:.2rem 0 .6rem;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(15rem,1fr));gap:.3rem .8rem}" +
    ".ie-facts li{font-size:.82rem;color:var(--ink-soft);border-left:3px solid var(--line-strong);padding:.15rem .5rem}" +
    ".ie-facts b{color:var(--ink)}" +
    ".ie-row{display:flex;flex-wrap:wrap;gap:.4rem .5rem;align-items:center;margin:.45rem 0}" +
    ".ie-row .ie-lab{font-size:.84rem;color:var(--ink-soft);margin-right:.2rem}" +
    ".ie-row select{max-width:100%}" +
    ".ie-all{margin:.5rem 0 0;padding:.5rem .8rem;border:1px dashed var(--line-strong);border-radius:8px;font-size:.84rem;color:var(--ink-soft)}" +
    ".ie-all p{margin:.25rem 0}" +
    ".ie-all[hidden]{display:none}" +
    ".ie-score{font-size:.84rem;color:var(--muted);margin:.5rem 0 0}" +
    ".ie-dots{display:flex;flex-wrap:wrap;gap:.25rem;margin:.3rem 0}" +
    ".ie-dot{width:13px;height:13px;border-radius:50%;border:1.5px solid var(--ink-soft);background:var(--surface)}" +
    ".ie-dot.ok{background:var(--correct);border-color:var(--correct)}" +
    ".ie-dot.bad{background:var(--incorrect);border-color:var(--incorrect)}" +
    ".ie-dot.now{box-shadow:0 0 0 2px var(--accent)}");

  /* Each candidate: base use case, the other use case, the best answer, the facts the learner
     weighs, and a reason for each of the three possible choices. */
  // The four questions that make up the facts list. Each candidate answers them in the same order (see the f arrays below).
  var Q = ["Needed every time the base runs?", "Only under a condition or by choice?",
    "Reused by other use cases?", "A result of value to an actor on its own?"];
  // The ten practice candidates. Each has: base and other (the two use case names), ans (the best answer: include, extend or none),
  // cond (extend only: the condition shown as the extension point), scn (short scenario), f (answers to the four questions in Q),
  // why (an explanation for each of the three possible choices).
  var C = [
    { base: "Book a Class", other: "Verify Active Membership", ans: "include",
      scn: "Whenever a member books a class, the system confirms the membership is active before it creates the booking.",
      f: ["Yes, on every booking.", "No condition.", "Yes: personal training scheduling and check-in need the same check.", "No, nobody wants this check by itself."],
      why: {
        include: "The check runs every time, other use cases share it, and booking cannot finish without it. Draw it once and include it.",
        extend: "Extend is for behavior that happens only sometimes. Here the check is not optional, so extend would claim a booking can succeed with no check at all.",
        none: "Leaving the two unrelated hides the sharing. Every use case that needs the check would repeat the same steps, and the copies would drift apart." } },
    { base: "Book a Class", other: "Join Waitlist", ans: "extend", cond: "class is full",
      scn: "When a member tries to book a class with no seats left, the system offers a place on the waitlist.",
      f: ["No, only when the class is full.", "Yes: the class is full and the member accepts.", "No, only booking uses it.", "Yes, the member gets a place in line."],
      why: {
        include: "Include would say every booking joins a waitlist. Most bookings find a seat and never touch it.",
        extend: "The behavior is conditional and the base is complete without it. The extension point is the moment the class turns out to be full.",
        none: "The waitlist offer is born inside the booking attempt and makes sense only there. Drawing no link throws that connection away." } },
    { base: "Book a Class", other: "Check In at Front Desk", ans: "none",
      scn: "A member books a class on Monday and checks in at the front desk on Thursday, served by a different person.",
      f: ["No, booking finishes without check-in.", "No condition inside booking triggers it.", "No.", "Yes, check-in is the associate's own goal."],
      why: {
        include: "Include would say booking cannot finish until the member checks in. Check-in is another goal, days later, for another actor.",
        extend: "Extend would make check-in an optional add-on to booking. It is a separate use case that merely happens later.",
        none: "Correct. Happens-after is sequencing, and neither include nor extend means sequencing. The two connect through the Booking record, which a state machine tracks from Confirmed to CheckedIn." } },
    { base: "Schedule a Personal Training Session", other: "Verify Active Membership", ans: "include",
      scn: "Personal trainers can book one-to-one sessions only for members whose membership is active.",
      f: ["Yes, on every session booking.", "No condition.", "Yes: booking a class uses the same check.", "No."],
      why: {
        include: "It is the same shared check, required every time. One included use case serves both booking flows.",
        extend: "It is not optional. Extend would let a trainer book a session for a lapsed member.",
        none: "Without the link, each flow would describe the check on its own and the two descriptions could disagree." } },
    { base: "Log an Equipment Issue", other: "Update Equipment Status", ans: "extend", cond: "coordinator confirms severity",
      scn: "A coordinator logs a fault. Only when the fault is serious does the coordinator also change the item's status, for example to out of service.",
      f: ["No, many reports are only notes.", "Yes, only if severity warrants it.", "No.", "Yes, corporate sees the new status."],
      why: {
        include: "Include would force a status change on every minor report, including notes that need none.",
        extend: "Optional, conditional and added to a base that is complete without it. The extension point is the coordinator confirming severity.",
        none: "The status change grows out of the logging flow, so the diagram should show that tie. Extend records it." } },
    { base: "Purchase Membership", other: "Choose a Membership Tier", ans: "none",
      scn: "While buying a membership, the member picks Basic, Premium or Elite from a list.",
      f: ["Yes, it happens in every purchase.", "No.", "No, only this use case.", "No, nobody's goal is to pick a tier and stop."],
      why: {
        include: "Include is for reusable behavior worth its own use case. Picking a tier is a single step with no result of value, so it belongs in the main flow.",
        extend: "It is not optional or conditional. The member always chooses a tier.",
        none: "Correct. It is a step, not a use case. Write it into the flow of events for Purchase Membership and keep it off the diagram." } },
    { base: "Check In at Front Desk", other: "Verify Active Membership", ans: "include",
      scn: "A frozen or cancelled membership blocks check-in, so the system checks status at every check-in.",
      f: ["Yes, at every check-in.", "No condition.", "Yes: shared with class booking and personal training booking.", "No."],
      why: {
        include: "A third use case now needs the same required check. Including it keeps the rule in one place.",
        extend: "The check is not an option. If it were skipped, a frozen member could be checked in.",
        none: "Three use cases now repeat the same check. That is the signal to factor it out and include it." } },
    { base: "Generate Utilization Report", other: "Export Report to Spreadsheet", ans: "extend", cond: "manager asks for an export",
      scn: "A studio manager reads the report on screen and sometimes also asks for a spreadsheet copy. (Illustrative: exporting is not in the case packet.)",
      f: ["No, many reports are only read on screen.", "Yes, only when the manager asks.", "No.", "Yes, the manager receives a file."],
      why: {
        include: "Include would export a spreadsheet every time a report runs, even for managers who only wanted to read it.",
        extend: "Optional, added on request, and the report is complete without it. The extension point is the manager asking for an export.",
        none: "The export only makes sense once a report exists, so the tie to the report is real. Extend shows it." } },
    { base: "Freeze Membership", other: "Cancel Membership", ans: "none",
      scn: "Both start from the member's membership page, but a freeze pauses the membership and a cancellation ends it.",
      f: ["No, a freeze finishes without a cancellation.", "No, neither triggers the other.", "No.", "Yes, each is a complete goal."],
      why: {
        include: "Neither needs the other to finish. Looking alike is not the same as sharing behavior.",
        extend: "Neither is an optional add-on to the other. They are alternative goals.",
        none: "Correct. Two separate goals. Pulse keeps them as separate use cases, each with its own preconditions and flow." } },
    { base: "Cancel a Booking", other: "Promote First Waitlisted Member", ans: "extend", cond: "the class has a waitlist",
      scn: "When a member cancels a Confirmed booking and others are waiting, the system moves the first Waitlisted member to Confirmed.",
      f: ["No, only when someone is waiting.", "Yes, only if the waitlist is not empty.", "No.", "Yes, the promoted member gets a seat."],
      why: {
        include: "Include would promote someone on every cancellation, even when nobody is waiting.",
        extend: "The promotion is conditional and the cancellation is complete without it. Some teams would instead write it as an alternate flow of Cancel a Booking, which is also defensible. Include is not.",
        none: "Writing the promotion into the alternate flow is a fair choice. If you show it as its own use case, though, it is conditional, so it extends the cancellation." } }
  ];

  // The three choices: [internal key, button label]. The guillemets are the UML stereotype quote marks.
  var TYPES = [["include", "«include»"], ["extend", "«extend»"], ["none", "No relationship"]];
  // Widget state: i = current candidate index, choice = chosen relationship (or null), flipped = arrow reversed,
  // results = map of candidate index to true/false (answered correctly with the right direction).
  var state = { i: 0, choice: null, flipped: false, results: {} };
  // Restore earlier results from the browser's saved storage (through the host's ctx.store) so the score survives a page reload.
  var saved = ctx.store.get("include-extend-results", null);
  if (saved && typeof saved === "object") state.results = saved;

  // A unique id for the SVG arrowhead marker so several widgets on one page do not share ids.
  var mid = ctx.uid("ie-head");
  // Static text, then the candidate picker (drop-down plus Next button).
  var title = el("p", { "class": "widget-title", text: "Include, extend or neither?" });
  var help = el("p", { "class": "widget-help", text: "Pick a candidate, read the scenario and the four facts, then choose how to draw the link. Use Flip arrow to see what a reversed arrow would claim." });
  var sel = el("select", { "aria-label": "Candidate relationship" });
  // Fill the drop-down with the ten candidates, numbered.
  C.forEach(function (c, k) { sel.appendChild(el("option", { value: String(k), text: (k + 1) + ". " + c.base + " and " + c.other })); });
  sel.addEventListener("change", function () { go(sel.selectedIndex); });
  var next = ctx.button("Next candidate", function () { go((state.i + 1) % C.length); });
  var scn = el("p", { "class": "ie-scn" });
  var facts = el("ul", { "class": "ie-facts", "aria-label": "Facts about this candidate" });
  // Buttons for choosing include, extend or no relationship, plus the Flip arrow and Show all three readings buttons.
  var typeBtns = {};
  var typeRow = el("div", { "class": "ie-row", role: "group", "aria-label": "Draw the relationship as" });
  typeRow.appendChild(el("span", { "class": "ie-lab", text: "Draw it as:" }));
  TYPES.forEach(function (t) {
    var b = ctx.button(t[1], function () { choose(t[0]); }, { "aria-pressed": "false" });
    typeBtns[t[0]] = b; typeRow.appendChild(b);
  });
  var flip = ctx.button("Flip arrow", function () { state.flipped = !state.flipped; record(); render(); }, { "aria-pressed": "false" });
  var allBtn = ctx.button("Show all three readings", function () {
    var open = all.hasAttribute("hidden");
    if (open) all.removeAttribute("hidden"); else all.setAttribute("hidden", "");
    allBtn.setAttribute("aria-pressed", String(open));
  }, { "aria-pressed": "false" });
  typeRow.appendChild(flip); typeRow.appendChild(allBtn);

  // The drawing area: two ellipses (use cases) and an optional dashed arrow. The arrowhead marker is defined once in defs and reused by the line.
  var pic = svg("svg", { viewBox: "0 0 560 170", role: "img", "aria-label": "Two use cases" });
  var defs = svg("defs", null, svg("marker", { id: mid, viewBox: "0 0 12 12", refX: "11", refY: "6", markerWidth: "11", markerHeight: "11", orient: "auto" },
    svg("path", { "class": "dg-head", d: "M1 1L11 6L1 11" })));
  var layer = svg("g");
  pic.appendChild(defs); pic.appendChild(layer);

  // Output area (announced to screen readers), the hidden "all readings" box, the row of score dots, the score text and a reset button.
  var out = el("div", { "class": "widget-out", "aria-live": "polite" });
  var all = el("div", { "class": "ie-all", hidden: "" });
  var dots = el("div", { "class": "ie-dots", "aria-hidden": "true" });
  var score = el("p", { "class": "ie-score" });
  var reset = ctx.button("Reset score", function () { state.results = {}; ctx.store.set("include-extend-results", {}); state.choice = null; state.flipped = false; render(); });

  // Attach the widget to the container the host gave us.
  root.appendChild(el("div", null, [title, help,
    el("div", { "class": "ie-row" }, [el("span", { "class": "ie-lab", text: "Candidate:" }), sel, next]),
    scn, facts, typeRow, pic, out, all, dots, score, el("div", { "class": "widget-controls" }, reset)]));

  /**
   * Split a use case name into lines of at most about 19 characters so it fits inside an ellipse.
   * Input: the text. Returns: an array of lines.
   */
  function wrap(text) {
    var words = text.split(" "), lines = [], cur = "";
    words.forEach(function (w) {
      if ((cur + " " + w).trim().length > 19 && cur) { lines.push(cur); cur = w; } else cur = (cur + " " + w).trim();
    });
    if (cur) lines.push(cur);
    return lines;
  }
  /**
   * Draw one use case as an ellipse with centered, wrapped text. cx, cy = center, label = name, hl = highlight style.
   * Returns the SVG group element.
   */
  function useCase(cx, cy, label, hl) {
    var g = svg("g");
    g.appendChild(svg("ellipse", { "class": hl ? "dg-accent" : "dg-box", cx: cx, cy: cy, rx: 112, ry: 38 }));
    var ls = wrap(label);
    ls.forEach(function (l, k) {
      g.appendChild(svg("text", { "class": "dg-text", x: cx, y: cy + 5 + (k - (ls.length - 1) / 2) * 17, "text-anchor": "middle", "font-size": "13", text: l }));
    });
    return g;
  }
  /**
   * Build the plain sentence the diagram would say for candidate c if drawn as type (include, extend or none),
   * optionally with the arrow flipped. Returns a string.
   */
  function sentence(c, type, flipped) {
    var B = c.base, O = c.other;
    if (type === "include") {
      return flipped
        ? "The arrow now runs from " + O + " to " + B + ", which says " + O + " always carries out " + B + " as one of its own steps. The reused behavior would depend on the thing that reuses it."
        : B + " always carries out " + O + " as one of its own steps. The arrow runs from the base to the included behavior, and the base is incomplete without it.";
    }
    if (type === "extend") {
      return flipped
        ? "The arrow now runs from " + B + " to " + O + ", which says " + B + " adds optional behavior to " + O + ". The base would depend on its own add-on."
        : O + " adds optional behavior to " + B + " at an extension point, only when its condition holds. The arrow runs from the extension to the base, and " + B + " still works alone.";
    }
    return "No relationship is drawn. " + B + " and " + O + " stay separate: either two use cases that share only data, or one is a step inside the other's flow of events.";
  }

  /**
   * Jump to candidate k, clearing the previous choice and arrow flip.
   */
  function go(k) { state.i = k; state.choice = null; state.flipped = false; sel.selectedIndex = k; render(); }
  /**
   * Record the chosen relationship type (none cannot be flipped), save the result and redraw.
   */
  function choose(t) { state.choice = t; if (t === "none") state.flipped = false; record(); render(); }
  /**
   * Save whether the current attempt is correct: the type must match the best answer and the arrow must not be flipped.
   * The result is also stored in the browser through ctx.store.
   */
  function record() {
    var c = C[state.i];
    if (!state.choice) return;
    state.results[state.i] = (state.choice === c.ans && !state.flipped);
    ctx.store.set("include-extend-results", state.results);
  }

  /**
   * Redraw the diagram for the current candidate and choice, and update its accessible description.
   */
  function draw() {
    ctx.clear(layer);
    var c = C[state.i], t = state.choice;
    layer.appendChild(useCase(125, 80, c.base, false));
    layer.appendChild(useCase(435, 80, c.other, false));
    var label = "Two use cases, " + c.base + " and " + c.other + ", with no relationship drawn yet.";
    if (t && t !== "none") {
      // Include arrows go from base to the other use case; extend arrows go the other way; Flip reverses either.
      // The x values 237 and 323 are the edges of the two ellipses (centers 125 and 435, half width 112) so the arrow touches them.
      /* include: base to other. extend: other to base. Flip reverses either one. */
      var forward = (t === "include") !== state.flipped;
      var x1 = forward ? 237 : 323, x2 = forward ? 323 : 237;
      layer.appendChild(svg("line", { "class": "dg-dash", x1: x1, y1: 80, x2: x2, y2: 80, "marker-end": "url(#" + mid + ")" }));
      layer.appendChild(svg("text", { "class": "dg-muted", x: 280, y: 70, "text-anchor": "middle", "font-size": "12", text: "«" + t + "»" }));
      if (t === "extend" && c.cond) {
        layer.appendChild(svg("text", { "class": "dg-muted", x: 280, y: 100, "text-anchor": "middle", "font-size": "12", text: "[" + c.cond + "]" }));
      }
      label = "Dashed arrow labeled " + t + " from " + (forward ? c.base : c.other) + " to " + (forward ? c.other : c.base) + ".";
    } else if (t === "none") {
      layer.appendChild(svg("text", { "class": "dg-muted", x: 280, y: 84, "text-anchor": "middle", "font-size": "12", text: "no line" }));
      label = "Two use cases with no relationship drawn.";
    }
    if (t === "extend" && c.cond) {
      layer.appendChild(svg("text", { "class": "dg-muted", x: 125, y: 142, "text-anchor": "middle", "font-size": "12", text: "extension point: " + c.cond }));
    }
    pic.setAttribute("aria-label", label);
  }

  /**
   * Redraw everything from the current state: scenario, facts, button states, diagram, feedback text, the all readings box and the score dots.
   */
  function render() {
    var c = C[state.i], t = state.choice;
    scn.textContent = c.scn;
    ctx.clear(facts);
    Q.forEach(function (q, k) { facts.appendChild(el("li", null, [el("b", { text: q + " " }), c.f[k]])); });
    TYPES.forEach(function (tt) { typeBtns[tt[0]].setAttribute("aria-pressed", String(t === tt[0])); });
    flip.setAttribute("aria-pressed", String(state.flipped));
    flip.disabled = !t || t === "none";
    draw();
    ctx.clear(out);
    if (!t) {
      out.appendChild(el("span", { text: "Choose how to draw the link between " + c.base + " and " + c.other + ", and the reading will appear here." }));
    } else {
      out.appendChild(el("p", { style: { margin: "0 0 .4rem" } }, [el("b", { text: "The diagram would say: " }), sentence(c, t, state.flipped)]));
      // Correct only if the type matches the best answer; a flipped arrow is right type but wrong direction.
      var ok = t === c.ans;
      var cls = ok && !state.flipped ? "widget-ok" : "widget-bad";
      var head = ok && !state.flipped ? "Matches the facts. " : (ok && state.flipped ? "Right type, wrong direction. " : "Does not match the facts. ");
      var body = c.why[t];
      if (ok && state.flipped) body = "Include runs from the base to the included use case, and extend runs from the extension to the base. " + c.why[t];
      out.appendChild(el("p", { style: { margin: "0" } }, [el("span", { "class": cls, text: head }), body]));
    }
    ctx.clear(all);
    ["include", "extend", "none"].forEach(function (k) {
      all.appendChild(el("p", null, [el("b", { text: (k === "none" ? "No relationship" : "«" + k + "»") + ": " }), sentence(c, k, false)]));
    });
    all.appendChild(el("p", null, [el("b", { text: "Best fit for these facts: " }), (c.ans === "none" ? "no relationship" : "«" + c.ans + "»") + "."]));
    ctx.clear(dots);
    var done = 0, good = 0;
    C.forEach(function (cc, k) {
      var r = state.results[k];
      var cl = "ie-dot" + (r === true ? " ok" : r === false ? " bad" : "") + (k === state.i ? " now" : "");
      dots.appendChild(el("span", { "class": cl }));
      if (r !== undefined) { done++; if (r) good++; }
    });
    score.textContent = good + " of " + C.length + " candidates drawn correctly (" + done + " tried). Green is correct with the right arrow direction, red needs another look.";
  }

  // Draw the first view.
  render();
});
