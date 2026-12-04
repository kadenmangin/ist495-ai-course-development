/*
 * defect-lifecycle.js: a clickable state machine for a Pulse Fitness defect report (IST 420, Week 14 Lecture B).
 *
 * What it teaches: how a state machine is read. A guard decides whether a transition is enabled; an event that a state does not handle
 * is rejected; Fixed is not Closed (only an independent retest closes a defect); a Critical defect cannot be deferred; a failed retest
 * bounces back to Open; and the "closed means closed" policy decides whether a returning defect is reopened or filed as a new one.
 *
 * How a student uses it: choose a defect, tick or untick the facts that the guards read, and press event buttons (green = enabled,
 * amber = guard false, dashed red = not handled) to move around the diagram. Alternatively choose a guided run and press Next step.
 * A discoveries list tracks which ideas have been found. It is pure teaching logic with no network access or stored data.
 *
 * Registration: ISTW.register("defect-lifecycle", function (root, ctx) {...}) runs when the page loads this file.
 */
/* Defect lifecycle (IST 420, Week 14 Lecture B).
   A clickable state machine for a Pulse Fitness defect report. The learner plays the tester, the
   triage board and the developer by firing events, and discovers six ideas: a guard decides whether
   a transition is enabled, an event a state does not handle is rejected, Fixed is not Closed (only an
   independent retest closes a defect), a Critical defect cannot be deferred, a fix that fails retest
   bounces back to Open, and the "closed means closed" policy decides whether a returning defect is
   reopened or filed as a new one. Triage guards are written so that they never overlap.
   Pure teaching logic: no network, no stored data. The machine mirrors the lecture diagram. */
ISTW.register("defect-lifecycle", function (root, ctx) {
  // Shortcuts to the host helpers: el builds HTML elements, svg builds SVG elements.
  var el = ctx.el, svg = ctx.svg;
  // Widget styles (prefix dlc-): the state diagram (nodes, edges, highlighted edge, numbered badges), the fact checkboxes,
  // the event buttons (colored by whether they would fire), and the three information boxes.
  ctx.css("defect-lifecycle",
    ".dlc-svg{width:100%;height:auto;display:block;max-width:700px;margin:.2rem auto}" +
    ".dlc-node{fill:var(--surface-2);stroke:var(--ink-soft);stroke-width:1.4}" +
    ".dlc-node.hold{fill:color-mix(in srgb,var(--partial) 14%,var(--surface))}" +
    ".dlc-node.good{fill:color-mix(in srgb,var(--correct) 14%,var(--surface))}" +
    ".dlc-node.now{fill:color-mix(in srgb,var(--accent) 24%,var(--surface));stroke:var(--accent);stroke-width:3}" +
    ".dlc-name{fill:var(--ink);font-size:13px;font-weight:700;text-anchor:middle}" +
    ".dlc-edge{fill:none;stroke:var(--ink-soft);stroke-width:1.3}" +
    ".dlc-edge.hot{stroke:var(--accent);stroke-width:3.2}" +
    ".dlc-head{fill:none;stroke:var(--ink-soft);stroke-width:1.4}" +
    ".dlc-lab{fill:var(--muted);font-size:10.5px}" +
    ".dlc-n{fill:var(--surface);stroke:var(--accent);stroke-width:1.2}" +
    ".dlc-nt{fill:var(--ink);font-size:9.5px;font-weight:700;text-anchor:middle}" +
    ".dlc-dot{fill:var(--ink)}" +
    ".dlc-ctl{display:flex;flex-wrap:wrap;gap:.4rem .9rem;align-items:center;margin:.5rem 0;font-size:.86rem;color:var(--ink-soft)}" +
    ".dlc-ctl label{display:inline-flex;gap:.35rem;align-items:center}" +
    ".dlc-facts{border:1px solid var(--line-strong);border-radius:8px;padding:.4rem .7rem .5rem;margin:.5rem 0;font-size:.84rem}" +
    ".dlc-facts legend{font-size:.78rem;color:var(--ink);font-weight:600;padding:0 .3rem}" +
    ".dlc-facts .row{display:flex;flex-wrap:wrap;gap:.3rem 1rem}" +
    ".dlc-facts label{display:inline-flex;gap:.35rem;align-items:center;color:var(--ink-soft)}" +
    ".dlc-events{display:grid;grid-template-columns:repeat(auto-fit,minmax(11.5rem,1fr));gap:.4rem;margin:.4rem 0}" +
    ".dlc-ev{display:flex;flex-direction:column;align-items:flex-start;gap:.1rem;text-align:left;padding:.4rem .6rem;border-radius:8px;border:2px solid var(--line-strong);background:var(--surface);color:var(--ink);cursor:pointer;font:inherit}" +
    ".dlc-ev .n{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:.8rem;font-weight:700}" +
    ".dlc-ev .s{font-size:.72rem;color:var(--ink-soft)}" +
    ".dlc-ev[data-st=fires]{border-color:var(--correct)}" +
    ".dlc-ev[data-st=guard]{border-color:var(--partial)}" +
    ".dlc-ev[data-st=none]{border-color:var(--incorrect);border-style:dashed}" +
    ".dlc-cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(15rem,1fr));gap:.6rem;margin:.6rem 0}" +
    ".dlc-box{border:1px solid var(--line-strong);border-radius:8px;padding:.45rem .7rem;font-size:.82rem;background:var(--surface)}" +
    ".dlc-box h4{margin:0 0 .25rem;font-size:.82rem;color:var(--ink)}" +
    ".dlc-box ul,.dlc-box ol{margin:0;padding-left:1.1rem}" +
    ".dlc-box li{margin:.1rem 0;color:var(--ink-soft)}" +
    ".dlc-box li.on,.dlc-box li.done{color:var(--ink)}" +
    ".dlc-box li.done{font-weight:600}" +
    ".dlc-log{max-height:12rem;overflow:auto}" +
    ".dlc-stats{font-size:.84rem;color:var(--ink-soft);margin:.3rem 0}");

  // The three defect reports the student can follow. sev = severity, which feeds the "cannot defer a Critical defect" guard.
  var SCEN = [
    { id: "a", name: "DEF-14: the 21st booking request is Confirmed, not Waitlisted", sev: "Major" },
    { id: "b", name: "DEF-18: the last seat is granted to two members at once", sev: "Critical" },
    { id: "c", name: "DEF-21: typo in the confirmation email footer", sev: "Cosmetic" }
  ];

  // W and H are the width and height of a state box. Each state has: x, y = center of its box in the drawing, tone = color style
  // ("good" green, "hold" amber), who = plain-language description of what is happening, final = true if nothing can leave it.
  /* States, drawn at the same places as the lecture diagram. */
  var W = 96, H = 44;
  var STATES = {
    New: { x: 70, y: 150, tone: "", who: "waiting for triage" },
    Open: { x: 270, y: 150, tone: "", who: "owned by a developer" },
    Fixed: { x: 470, y: 150, tone: "", who: "waiting for an independent retest" },
    Closed: { x: 650, y: 150, tone: "good", who: "verified in a build" },
    Rejected: { x: 70, y: 50, tone: "hold", who: "not a defect, the reporter may respond" },
    Deferred: { x: 270, y: 250, tone: "hold", who: "parked until a target release" },
    Duplicate: { x: 70, y: 250, tone: "hold", who: "work continues on the original", final: true }
  };

  // The eleven events (messages) that can be fired. n = the transition number shown on the diagram; who = the person or group that fires it.
  // EVENTS[n - 1] is the event for transition n.
  var EVENTS = [
    { ev: "triageAccepts", n: 1, who: "triage board" },
    { ev: "triageRejects", n: 2, who: "triage board" },
    { ev: "triageDuplicate", n: 3, who: "triage board" },
    { ev: "fixCommitted", n: 4, who: "developer" },
    { ev: "retestFails", n: 5, who: "tester" },
    { ev: "retestPasses", n: 6, who: "tester" },
    { ev: "deferDecision", n: 7, who: "triage board" },
    { ev: "releaseScheduled", n: 8, who: "release lead" },
    { ev: "notADefect", n: 9, who: "triage board" },
    { ev: "newEvidence", n: 10, who: "reporter" },
    { ev: "defectReturns", n: 11, who: "tester" }
  ];

  // F holds the facts (true/false switches) that the guard conditions read, plus the severity. freshFacts() sets the defaults.
  /* Facts the guards read. */
  var F;
  /**
   * Reset every fact to its default (reproducible, not as specified, not a duplicate, retest passes, independent tester, no new evidence,
   * target release not reached, reopening allowed, Major severity).
   */
  function freshFacts() {
    F = { repro: true, spec: false, dup: false, pass: true, indep: true, evidence: false, target: false, strict: false, sev: "Major" };
  }
  freshFacts();

  // T is the transition table, one row per arrow in the diagram: n = number, from = starting state, ev = event name, to = resulting state,
  // guard = the condition in words, ok = function returning true when the guard allows the transition, eff = the effect (what happens),
  // why = function giving the reason the guard is false (not needed when there is no guard).
  /* Guards. Triage guards check duplicates first, so accepts, rejects and duplicate never overlap. */
  var T = [
    { n: 1, from: "New", ev: "triageAccepts", to: "Open", guard: "reproduced, in scope, not a duplicate",
      ok: function () { return F.repro && !F.spec && !F.dup; }, eff: "set severity, priority and owner",
      why: function () { return F.dup ? "it matches an existing report" : (!F.repro ? "triage cannot reproduce it" : "the behavior matches the specification"); } },
    { n: 2, from: "New", ev: "triageRejects", to: "Rejected", guard: "as specified, or not reproducible, and not a duplicate",
      ok: function () { return (F.spec || !F.repro) && !F.dup; }, eff: "record the reason",
      why: function () { return F.dup ? "it is a duplicate, which has its own transition" : "it is reproducible and not as specified"; } },
    { n: 3, from: "New", ev: "triageDuplicate", to: "Duplicate", guard: "matches an existing report",
      ok: function () { return F.dup; }, eff: "link to the original, merge evidence", why: function () { return "no existing report matches"; } },
    { n: 4, from: "Open", ev: "fixCommitted", to: "Fixed", guard: "", ok: function () { return true; }, eff: "record the build number" },
    { n: 5, from: "Fixed", ev: "retestFails", to: "Open", guard: "defect still present in the fix build",
      ok: function () { return !F.pass; }, eff: "attach new evidence, notify the developer", why: function () { return "the retest passes"; } },
    { n: 6, from: "Fixed", ev: "retestPasses", to: "Closed", guard: "passes in the fix build, checked by a tester",
      ok: function () { return F.pass && F.indep; }, eff: "run regression tests",
      why: function () { return !F.pass ? "the defect is still present" : "the developer cannot verify their own fix"; } },
    { n: 7, from: "Open", ev: "deferDecision", to: "Deferred", guard: "severity is not Critical",
      ok: function () { return F.sev !== "Critical"; }, eff: "record the target release", why: function () { return "the severity is Critical"; } },
    { n: 8, from: "Deferred", ev: "releaseScheduled", to: "Open", guard: "target release reached",
      ok: function () { return F.target; }, eff: "reassign an owner", why: function () { return "the target release has not been reached"; } },
    { n: 9, from: "Open", ev: "notADefect", to: "Rejected", guard: "board agrees the behavior matches the specification",
      ok: function () { return F.spec; }, eff: "record the reason", why: function () { return "the behavior does not match the specification"; } },
    { n: 10, from: "Rejected", ev: "newEvidence", to: "Open", guard: "reporter shows the behavior breaks the specification",
      ok: function () { return F.evidence; }, eff: "reopen for triage", why: function () { return "the reporter has no new evidence"; } },
    { n: 11, from: "Closed", ev: "defectReturns", to: "Open", guard: "same defect reproduces in a later build (policy allows reopening)",
      ok: function () { return !F.strict; }, eff: "link the build", why: function () { return "policy says closed means closed"; } }
  ];

  // Drawing data for each transition arrow, keyed by transition number: pts = the path points (x, y), lab = where the event label goes,
  // anc = text anchor for the label (middle if not given).
  var EDGES = {
    1: { pts: [[118, 156], [222, 156]], lab: [170, 148] },
    2: { pts: [[100, 128], [100, 72]], lab: [108, 106], anc: "start" },
    3: { pts: [[100, 172], [100, 228]], lab: [108, 196], anc: "start" },
    4: { pts: [[318, 144], [422, 144]], lab: [370, 136] },
    5: { pts: [[422, 164], [318, 164]], lab: [370, 180] },
    6: { pts: [[518, 156], [602, 156]], lab: [560, 148] },
    7: { pts: [[246, 172], [246, 228]], lab: [240, 220], anc: "end" },
    8: { pts: [[294, 228], [294, 172]], lab: [300, 220], anc: "start" },
    9: { pts: [[252, 128], [252, 50], [118, 50]], lab: [186, 44] },
    10: { pts: [[100, 28], [100, 16], [276, 16], [276, 128]], lab: [188, 11] },
    11: { pts: [[666, 128], [666, 30], [300, 30], [300, 128]], lab: [483, 24] }
  };
  // Position of the small numbered circle on each arrow, keyed by transition number.
  var BADGE = { 1: [170, 168], 2: [88, 100], 3: [88, 196], 4: [396, 154], 5: [344, 154], 6: [560, 168], 7: [256, 200], 8: [284, 200], 9: [186, 62], 10: [188, 28], 11: [483, 44] };

  // m = the current run of the machine: state = current state, hot = number of the transition just taken (0 for none),
  // bounces and steps = counters, found = which ideas the student has discovered, log = recent messages,
  // run and runStep = the guided run being played and how far.
  var m;
  /**
   * Start a new run of the machine in state New with all counters cleared.
   */
  function fresh() {
    m = { state: "New", hot: 0, bounces: 0, steps: 0, found: {}, log: [], run: null, runStep: 0 };
  }
  fresh();

  /**
   * Find the transition row for an event fired in a state. Returns the row, or undefined if the state does not handle the event.
   */
  function find(from, ev) { return T.filter(function (t) { return t.from === from && t.ev === ev; })[0]; }
  /**
   * All transitions that leave a given state (the events it handles).
   */
  function handled(from) { return T.filter(function (t) { return t.from === from; }); }
  /**
   * Decide what firing event ev in state from would do. Returns {st, t}: st is "none" (state does not handle it),
   * "guard" (handled but the guard is false) or "fires" (enabled), and t is the transition row when there is one.
   * Under the strict policy a returning defect from Closed is always blocked.
   */
  function classify(from, ev) {
    if (STATES[from].final) return { st: "none" };
    var t = find(from, ev);
    if (!t) return { st: "none" };
    if (from === "Closed" && ev === "defectReturns" && F.strict) return { st: "guard", t: t };
    return t.ok() ? { st: "fires", t: t } : { st: "guard", t: t };
  }
  // Short words shown on the event buttons for each outcome.
  var LABEL = { fires: "enabled", guard: "guard false", none: "not handled" };
  /**
   * Add a message to the log, keeping only the last 40.
   */
  function say(s) { m.log.push(s); if (m.log.length > 40) m.log.shift(); }

  /**
   * Fire event ev in the current state: reject it, block it on a guard, or move to the next state.
   * Updates counters, the log and the discoveries the student has made. Returns the explanation text to show.
   */
  function dispatch(ev) {
    var s = m.state, r = classify(s, ev);
    m.steps++;
    if (r.st === "none") {
      m.found.none = true;
      var list = handled(s).map(function (t) { return t.ev; });
      var why = STATES[s].final ? s + " is a final state: nothing leaves it." :
        s + " has no transition for " + ev + ". It handles " + (list.length ? list.join(", ") : "nothing") + ".";
      if (s === "New" && (ev === "fixCommitted" || ev === "retestPasses")) why += " A developer cannot fix what triage has not accepted.";
      if (s === "Open" && ev === "retestPasses") why += " A defect cannot be closed without passing through Fixed and an independent retest.";
      say(ev + " rejected. " + why);
      m.hot = 0;
      return ev + " is not handled in " + s + ". " + why;
    }
    var t = r.t;
    if (r.st === "guard") {
      if (s === "Fixed" && ev === "retestPasses" && F.pass && !F.indep) m.found.indep = true;
      else if (ev === "deferDecision" && F.sev === "Critical") m.found.crit = true;
      else if (s === "Closed") m.found.policy = true;
      else m.found.guard = true;
      var msg = ev + " does nothing in " + s + ": the guard [" + t.guard + "] is false because " + t.why() + ".";
      if (s === "Closed" && F.strict) msg = "Policy is closed means closed, so defectReturns is refused. File a new defect that links to this one, and keep the closed record as history.";
      if (s === "Fixed" && ev === "retestPasses" && F.pass && !F.indep) msg += " Fixed means a developer says it is resolved. Closed means someone else verified it.";
      if (ev === "deferDecision" && F.sev === "Critical") msg += " A Critical defect must be fixed or escalated, never parked.";
      say(msg);
      m.hot = 0;
      return msg;
    }
    var from = s;
    m.state = t.to;
    m.hot = t.n;
    if (ev === "retestFails") { m.bounces++; m.found.bounce = true; }
    if (ev === "defectReturns") { m.bounces++; m.found.policy = true; }
    if (t.to === "Rejected" || t.to === "Duplicate") m.found.branch = true;
    if (t.to === "Closed") m.found.closed = true;
    var out = from + " to " + t.to + " on " + ev + (t.guard ? " [" + t.guard + "]" : "") + ". Effect: " + (t.eff || "none") + ". Now " + STATES[t.to].who + ".";
    if (m.bounces >= 2 && (ev === "retestFails" || ev === "defectReturns")) out += " Two bounces: pair the tester with the developer and re-read the report, because the cause may be a missing step in the report or a misread requirement.";
    say(out);
    return out;
  }

  // RUNS are scripted walk-throughs. Each has a name, sc = index of the defect it uses, and steps; a step sets some facts (set), fires one
  // event (ev) and has a note that explains the idea.
  /* Guided runs. Each step sets the facts it needs, fires one event and explains the idea. */
  var RUNS = [
    { name: "Happy path", sc: 0, steps: [
      { set: {}, ev: "triageAccepts", note: "Triage reproduced it and it is in scope, so the defect is accepted." },
      { set: {}, ev: "fixCommitted", note: "The developer merges a change into a test build." },
      { set: { pass: true, indep: true }, ev: "retestPasses", note: "A tester who is not the developer retests in the fix build and it passes." } ] },
    { name: "A fix that bounces", sc: 0, steps: [
      { set: {}, ev: "triageAccepts", note: "Accepted and owned." },
      { set: {}, ev: "fixCommitted", note: "First fix lands." },
      { set: { pass: false }, ev: "retestFails", note: "The 21st request is right now, but cancel then rebook still miscounts. The defect goes back to Open." },
      { set: {}, ev: "fixCommitted", note: "Second fix lands." },
      { set: { pass: true, indep: true }, ev: "retestPasses", note: "Both the original steps and the cancel-and-rebook steps pass. Closed." } ] },
    { name: "Try to defer a Critical defect", sc: 1, steps: [
      { set: {}, ev: "triageAccepts", note: "Accepted." },
      { set: {}, ev: "deferDecision", note: "Someone proposes deferring it to ship on time. The guard says no." },
      { set: {}, ev: "fixCommitted", note: "The only way forward for a Critical defect is a fix." } ] },
    { name: "Developer closes own fix", sc: 0, steps: [
      { set: {}, ev: "triageAccepts", note: "Accepted." },
      { set: {}, ev: "fixCommitted", note: "Fix committed." },
      { set: { pass: true, indep: false }, ev: "retestPasses", note: "The developer ran the retest alone. The guard requires an independent check." },
      { set: { pass: true, indep: true }, ev: "retestPasses", note: "A tester repeats the retest and it passes." } ] },
    { name: "Duplicate report", sc: 0, steps: [
      { set: { dup: true }, ev: "triageAccepts", note: "A front-desk associate filed the same symptom. Triage sees that it matches an existing report, so accepting is blocked." },
      { set: { dup: true }, ev: "triageDuplicate", note: "Linked to the original and closed out as a duplicate." } ] }
  ];

  // Build the SVG state diagram once: arrowhead markers (normal and highlighted), the arrows with labels and numbers,
  // the start dot, the state boxes (with a final-state symbol for Duplicate) and a footnote.
  /* --- drawing --- */
  var drawing = svg("svg", { "class": "dlc-svg", viewBox: "0 0 700 290", role: "img",
    "aria-label": "Defect lifecycle state machine with states New, Open, Fixed, Closed, Rejected, Deferred and Duplicate" });
  var mk = ctx.uid("dlc-ar"), mkh = ctx.uid("dlc-arh");
  drawing.appendChild(svg("defs", null, [
    svg("marker", { id: mk, viewBox: "0 0 10 10", refX: 9, refY: 5, markerWidth: 8, markerHeight: 8, orient: "auto-start-reverse" },
      svg("path", { d: "M1 1 L9 5 L1 9", "class": "dlc-head" })),
    svg("marker", { id: mkh, viewBox: "0 0 10 10", refX: 9, refY: 5, markerWidth: 8, markerHeight: 8, orient: "auto-start-reverse" },
      svg("path", { d: "M1 1 L9 5 L1 9", "class": "dlc-head", style: { stroke: "var(--accent)", strokeWidth: "2" } }))
  ]));
  // Keep references to every arrow and state box so render() can restyle them without redrawing.
  var edgeEls = {}, nodeEls = {};
  Object.keys(EDGES).forEach(function (k) {
    // Path string for the arrow: M (move to) the first point, then L (line to) each following point.
    var e = EDGES[k], d = "M" + e.pts.map(function (p) { return p[0] + " " + p[1]; }).join(" L");
    var p = svg("path", { "class": "dlc-edge", d: d, "marker-end": "url(#" + mk + ")" });
    drawing.appendChild(p);
    edgeEls[k] = p;
    var name = EVENTS[k - 1].ev;
    drawing.appendChild(svg("text", { "class": "dlc-lab", x: e.lab[0], y: e.lab[1], "text-anchor": e.anc || "middle" }, name));
    var b = BADGE[k];
    drawing.appendChild(svg("circle", { "class": "dlc-n", cx: b[0], cy: b[1], r: 6.5 }));
    drawing.appendChild(svg("text", { "class": "dlc-nt", x: b[0], y: b[1] + 3 }, String(k)));
  });
  drawing.appendChild(svg("circle", { "class": "dlc-dot", cx: 14, cy: 150, r: 5 }));
  drawing.appendChild(svg("path", { "class": "dlc-edge", d: "M19 150 L22 150", "marker-end": "url(#" + mk + ")" }));
  Object.keys(STATES).forEach(function (k) {
    var s = STATES[k];
    var r = svg("rect", { "class": "dlc-node" + (s.tone ? " " + s.tone : ""), x: s.x - W / 2 + 0, y: s.y - H / 2, width: W, height: H, rx: 14 });
    drawing.appendChild(r);
    drawing.appendChild(svg("text", { "class": "dlc-name", x: s.x, y: s.y + 4 }, k));
    if (s.final) {
      drawing.appendChild(svg("circle", { "class": "dlc-n", cx: s.x + W / 2 - 11, cy: s.y - H / 2 + 11, r: 6 }));
      drawing.appendChild(svg("circle", { "class": "dlc-dot", cx: s.x + W / 2 - 11, cy: s.y - H / 2 + 11, r: 2.8 }));
    }
    nodeEls[k] = r;
  });
  drawing.appendChild(svg("text", { "class": "dlc-lab", x: 340, y: 270, "text-anchor": "start" }, "Duplicate is final. Closed can reopen only if policy allows."));

  // Create the controls: defect and guided run drop-downs, fact checkboxes, one button per event, Next step and Reset, and the information boxes.
  /* --- controls --- */
  var title = el("p", { "class": "widget-title", text: "Pulse Fitness defect report: fire events and watch the lifecycle" });
  var help = el("p", { "class": "widget-help", text: "Pick a defect, set the facts that the guards read, then fire events. Each button shows whether its transition is enabled from the current state. Or choose a guided run and press Next step." });

  var scSel = el("select", { "aria-label": "Which defect report to follow" }, SCEN.map(function (s) { return el("option", { value: s.id, text: s.name }); }));
  var sevOut = el("span", { "class": "dlc-stats" });

  var boxes = {};
  /**
   * Build a labelled checkbox for fact F[key]. Changing it updates F and redraws so the event buttons show the new guard results.
   */
  function fact(key, label) {
    var cb = el("input", { type: "checkbox" });
    cb.checked = !!F[key];
    cb.addEventListener("change", function () {
      F[key] = cb.checked;
      out.textContent = label + " is now " + (cb.checked ? "true" : "false") + ". Guards that read it re-evaluate.";
      render();
    });
    boxes[key] = cb;
    return el("label", null, [cb, label]);
  }
  var facts = el("fieldset", { "class": "dlc-facts" }, [
    el("legend", { text: "Facts the guards read" }),
    el("div", { "class": "row" }, [
      fact("repro", "Triage can reproduce it"),
      fact("spec", "Behavior matches the specification"),
      fact("dup", "Matches an existing report"),
      fact("pass", "The retest passes in the fix build"),
      fact("indep", "A tester, not the developer, runs the retest"),
      fact("evidence", "Reporter has new evidence"),
      fact("target", "Target release has been reached"),
      fact("strict", "Policy: closed means closed")
    ])
  ]);

  var evBtns = {};
  var evBox = el("div", { "class": "dlc-events" }, EVENTS.map(function (e) {
    var n = el("span", { "class": "n", text: e.n + " " + e.ev }), s = el("span", { "class": "s" });
    var b = el("button", { type: "button", "class": "dlc-ev" }, [n, s]);
    b.addEventListener("click", function () { out.textContent = dispatch(e.ev); render(); });
    evBtns[e.ev] = { b: b, s: s };
    return b;
  }));

  var runSel = el("select", { "aria-label": "Guided run" }, RUNS.map(function (r, i) { return el("option", { value: String(i), text: r.name }); }));
  var nextBtn = ctx.button("Next step of the run", function () { stepRun(); });
  var resetBtn = ctx.button("Reset", function () {
    fresh(); freshFacts(); F.sev = SCEN[scSel.selectedIndex].sev; syncBoxes();
    out.textContent = "Reset. The defect is New: reported, not yet reviewed."; render();
  });
  var ctlRow = el("div", { "class": "widget-controls" }, [
    el("label", null, ["Defect ", scSel]),
    el("label", null, ["Guided run ", runSel]),
    nextBtn, resetBtn
  ]);
  var out = el("div", { "class": "widget-out", "aria-live": "polite" });

  var cardH = el("h4"), cardList = el("ul");
  var findList = el("ul"), logList = el("ol");
  var stats = el("p", { "class": "dlc-stats" });
  // The eight ideas the student can discover. Each is [key used in m.found, description].
  var FIND = [
    ["guard", "A guard blocked an event"],
    ["none", "An event the state does not handle was rejected"],
    ["indep", "Fixed is not Closed: a developer cannot verify their own fix"],
    ["crit", "A Critical defect cannot be deferred"],
    ["bounce", "A failed retest sent the defect back to Open"],
    ["branch", "A defect left the main path as Rejected or Duplicate"],
    ["policy", "The reopen policy decided what a returning defect does"],
    ["closed", "A defect reached Closed through an independent retest"]
  ];
  var cols = el("div", { "class": "dlc-cols" }, [
    el("div", { "class": "dlc-box" }, [cardH, cardList]),
    el("div", { "class": "dlc-box" }, [el("h4", { text: "Discoveries" }), findList]),
    el("div", { "class": "dlc-box" }, [el("h4", { text: "Log (newest last)" }), logList])
  ]);

  /**
   * Copy the current facts into the checkboxes (used after a reset or a guided run changes them).
   */
  function syncBoxes() { Object.keys(boxes).forEach(function (k) { boxes[k].checked = !!F[k]; }); }

  // Choosing another defect starts over with that defect's severity.
  scSel.addEventListener("change", function () {
    var sc = SCEN[scSel.selectedIndex];
    fresh(); freshFacts(); F.sev = sc.sev; syncBoxes();
    out.textContent = "Following " + sc.name + ". Severity is " + sc.sev + ". The defect is New.";
    render();
  });
  // Choosing a guided run starts over with the defect that run uses, ready to play step by step.
  runSel.addEventListener("change", function () {
    var r = RUNS[runSel.selectedIndex];
    fresh(); freshFacts(); scSel.selectedIndex = r.sc; F.sev = SCEN[r.sc].sev; syncBoxes();
    m.run = runSel.selectedIndex; m.runStep = 0;
    out.textContent = "Guided run: " + r.name + ". Press Next step to play it one event at a time.";
    render();
  });
  /**
   * Play the next step of the chosen guided run: set its facts, fire its event and show the note and result.
   * Starts the run first if it is not the active one.
   */
  function stepRun() {
    var idx = runSel.selectedIndex, r = RUNS[idx];
    if (m.run !== idx) {
      fresh(); freshFacts(); scSel.selectedIndex = r.sc; F.sev = SCEN[r.sc].sev; syncBoxes();
      m.run = idx; m.runStep = 0;
    }
    if (m.runStep >= r.steps.length) {
      out.textContent = "That run is complete. Choose another run, press Reset, or fire events yourself.";
      render();
      return;
    }
    var s = r.steps[m.runStep++];
    Object.keys(s.set).forEach(function (k) { F[k] = s.set[k]; });
    syncBoxes();
    out.textContent = s.note + " " + dispatch(s.ev) + (m.runStep >= r.steps.length ? " That was the last step of the run." : "");
    render();
  }

  /**
   * Create a list item with optional CSS class.
   */
  function li(text, cls) { return el("li", { "class": cls || "", text: text }); }

  /**
   * Redraw everything that depends on the machine: highlight the current state and last transition, update each event button's status,
   * the current-state card, the discoveries list, the log (last 8 entries) and the statistics line.
   */
  function render() {
    var s = m.state;
    Object.keys(nodeEls).forEach(function (k) {
      var base = "dlc-node" + (STATES[k].tone ? " " + STATES[k].tone : "");
      nodeEls[k].setAttribute("class", k === s ? base + " now" : base);
    });
    Object.keys(edgeEls).forEach(function (k) {
      var hot = Number(k) === m.hot;
      edgeEls[k].setAttribute("class", hot ? "dlc-edge hot" : "dlc-edge");
      edgeEls[k].setAttribute("marker-end", "url(#" + (hot ? mkh : mk) + ")");
    });
    EVENTS.forEach(function (e) {
      var r = classify(s, e.ev), x = evBtns[e.ev];
      x.b.setAttribute("data-st", r.st);
      x.s.textContent = LABEL[r.st] + ", by the " + e.who;
      x.b.setAttribute("aria-label", e.ev + ", " + LABEL[r.st] + " in " + s);
    });
    cardH.textContent = "Now: " + s + " (" + STATES[s].who + ")";
    ctx.clear(cardList);
    // Transitions that leave the current state (out_t, because out is already used for the message area).
    var out_t = handled(s);
    if (STATES[s].final) cardList.appendChild(li("Final state. Nothing leaves it.", "on"));
    else if (!out_t.length) cardList.appendChild(li("No transitions leave this state.", ""));
    out_t.forEach(function (t) {
      var ok = classify(s, t.ev).st === "fires";
      cardList.appendChild(li((ok ? "Enabled: " : "Blocked: ") + t.ev + (t.guard ? " [" + t.guard + "]" : "") + " to " + t.to + (ok ? "" : " (" + t.why() + ")"), ok ? "on" : ""));
    });
    ctx.clear(findList);
    FIND.forEach(function (f) { findList.appendChild(li((m.found[f[0]] ? "Found: " : "Not yet: ") + f[1], m.found[f[0]] ? "done" : "")); });
    ctx.clear(logList);
    m.log.slice(-8).forEach(function (l) { logList.appendChild(el("li", { text: l })); });
    stats.textContent = "Severity: " + F.sev + ". Events fired: " + m.steps + ". Bounces back to Open: " + m.bounces + ".";
  }

  // Attach everything to the container the host gave us, set the opening message and severity, and draw the first view.
  root.appendChild(el("div", null, [title, help, drawing, ctlRow, stats, facts, evBox, out, cols]));
  out.textContent = "The defect is New: reported, not yet reviewed. Fire triageAccepts to begin.";
  F.sev = SCEN[0].sev;
  render();
});
