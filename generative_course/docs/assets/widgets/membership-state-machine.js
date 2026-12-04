/* Membership state machine (IST 420, Week 7 Lecture B).
   A clickable state machine for the Pulse Fitness Membership object. The learner fires events and
   watches five ideas happen: a guard enables or disables a transition, entry / exit actions and
   transition effects run in a fixed order, an event that a state defers waits in a pool and is
   released when a state that can handle it is reached, an event no transition handles is rejected,
   and two transitions whose guards overlap make the machine ambiguous (a modeling defect).
   Pure teaching logic: no network, no stored data. The Membership machine mirrors the lecture
   diagram and does not change the canonical Booking machine; cancelling a membership sends
   memberCancels to the member's future Bookings. */
// HOW TO USE: the student reads the state diagram, optionally ticks "bookings ahead" or picks a
// target tier, then clicks one of the nine event buttons. Each button is tagged with what that
// event would do in the current state (fires, guard false, deferred, not handled, ambiguous).
// After each click a message, a state card, the event pool, a log and a "Discoveries" checklist
// update. Reset returns the machine to its first state.
// HOW IT REGISTERS: ISTW.register(name, function (root, ctx)) is provided by the shared widget
// runtime. The runtime calls the function with root (the DOM node to fill) and ctx (helpers:
// el builds HTML elements, svg builds SVG elements, css injects a stylesheet once, uid makes unique
// ids, clear empties a node, button makes a styled button).
ISTW.register("membership-state-machine", function (root, ctx) {
  var el = ctx.el, svg = ctx.svg;
  // Inject this widget's stylesheet (msm- prefix keeps the class names from clashing with other widgets).
  ctx.css("membership-state-machine",
    ".msm-svg{width:100%;height:auto;display:block;max-width:680px;margin:.2rem auto}" +
    ".msm-node{fill:var(--surface-2);stroke:var(--ink-soft);stroke-width:1.4}" +
    ".msm-node.now{fill:color-mix(in srgb,var(--accent) 22%,var(--surface));stroke:var(--accent);stroke-width:2.6}" +
    ".msm-name{fill:var(--ink);font-size:13px;font-weight:700;text-anchor:middle}" +
    ".msm-tag{fill:var(--muted);font-size:10.5px;text-anchor:middle}" +
    ".msm-edge{fill:none;stroke:var(--ink-soft);stroke-width:1.3}" +
    ".msm-edge.hot{stroke:var(--accent);stroke-width:3}" +
    ".msm-arrow{fill:none;stroke:var(--ink-soft);stroke-width:1.3}" +
    ".msm-dot{fill:var(--ink)}" +
    ".msm-lab{fill:var(--muted);font-size:10px;text-anchor:middle}" +
    ".msm-ctl{display:flex;flex-wrap:wrap;gap:.4rem .9rem;align-items:center;margin:.5rem 0;font-size:.86rem;color:var(--ink-soft)}" +
    ".msm-ctl label{display:inline-flex;gap:.35rem;align-items:center}" +
    ".msm-ctl input[disabled]{opacity:.5}" +
    ".msm-events{display:grid;grid-template-columns:repeat(auto-fit,minmax(11.5rem,1fr));gap:.4rem;margin:.4rem 0}" +
    ".msm-ev{display:flex;flex-direction:column;align-items:flex-start;gap:.1rem;text-align:left;padding:.4rem .6rem;border-radius:8px;border:2px solid var(--line-strong);background:var(--surface);color:var(--ink);cursor:pointer;font:inherit}" +
    ".msm-ev .n{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:.82rem;font-weight:700}" +
    ".msm-ev .s{font-size:.74rem;color:var(--ink-soft)}" +
    ".msm-ev[data-st=fires]{border-color:var(--correct)}" +
    ".msm-ev[data-st=guard],.msm-ev[data-st=deferred]{border-color:var(--partial)}" +
    ".msm-ev[data-st=none],.msm-ev[data-st=ambiguous]{border-color:var(--incorrect);border-style:dashed}" +
    ".msm-cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(15rem,1fr));gap:.6rem;margin:.6rem 0}" +
    ".msm-box{border:1px solid var(--line-strong);border-radius:8px;padding:.45rem .7rem;font-size:.82rem;background:var(--surface)}" +
    ".msm-box h4{margin:0 0 .25rem;font-size:.82rem;color:var(--ink)}" +
    ".msm-box ul,.msm-box ol{margin:0;padding-left:1.1rem}" +
    ".msm-box li{margin:.1rem 0;color:var(--ink-soft)}" +
    ".msm-box code{font-size:.78rem}" +
    ".msm-box li.on{color:var(--ink)}" +
    ".msm-box li.done{color:var(--ink);font-weight:600}" +
    ".msm-log{max-height:12rem;overflow:auto}" +
    ".msm-pool{min-height:1.3rem}");

  // Tiers the member can switch between (fills the drop-down).
  var TIERS = ["Basic", "Premium", "Elite"];
  // The nine events a learner can fire at the machine, in button order.
  var EVENTS = ["paymentCleared", "signupExpired", "freezeRequested", "unfreeze", "renewalFailed",
    "renewalCharged", "changeTier", "cancelRequested", "graceEnds"];
  // One-line plain-language description shown on each event button.
  var EVHELP = {
    paymentCleared: "the gateway confirms a payment",
    signupExpired: "after(24 hours) with no payment",
    freezeRequested: "the member asks to pause",
    unfreeze: "the member ends the freeze",
    renewalFailed: "the renewal charge is declined",
    renewalCharged: "the renewal charge succeeds",
    changeTier: "move to the tier chosen above",
    cancelRequested: "the member cancels",
    graceEnds: "after(grace period) unpaid"
  };

  // Per-state data. x, y, w, h place and size the box in the SVG drawing (viewBox units).
  // entry / doing / exit are the UML internal activities shown on the state card.
  // defer lists events the state holds back instead of handling. final marks a terminal state.
  /* Per-state internal activities. Cancelled is terminal: it has none and nothing leaves it. */
  var STATES = {
    Pending: { x: 80, y: 150, w: 90, h: 46, entry: "hold the sign-up until payment clears", exit: "", doing: "", defer: [] },
    Active: { x: 270, y: 150, w: 130, h: 52, entry: "enable booking and check-in", exit: "disable booking and check-in", doing: "", defer: [] },
    Frozen: { x: 500, y: 50, w: 110, h: 44, entry: "pause billing", exit: "clear the frozen notice", doing: "show the frozen notice at check-in", defer: ["changeTier"] },
    PastDue: { x: 500, y: 250, w: 110, h: 44, entry: "email the member", exit: "clear the past-due notice", doing: "retry the card daily", defer: ["changeTier"] },
    Cancelled: { x: 585, y: 150, w: 80, h: 46, entry: "", exit: "", doing: "", defer: [], final: true }
  };
  // Effect text shared by every transition that ends in Cancelled.
  var CANCEL_EFF = "stop billing and cancel future bookings";
  // Transition table. from = source state, ev = triggering event, guard = condition that must be
  // true, to = target state, eff = effect that runs during the transition, edge = which drawn arrow
  // lights up. internal means the event is handled without leaving the state (no exit or entry
  // actions run). id lets the code recognise the two competing freezeRequested transitions.
  var T = [
    { from: "Pending", ev: "paymentCleared", to: "Active", eff: "issue the member card", edge: "e1" },
    { from: "Pending", ev: "signupExpired", to: "Cancelled", eff: "", edge: "e2" },
    { from: "Active", ev: "freezeRequested", guard: "no bookings ahead", to: "Frozen", eff: "log the request", edge: "e3", id: "freeze" },
    { from: "Active", ev: "freezeRequested", guard: "bookings ahead", internal: true, eff: "refuse and list the bookings", id: "refuse" },
    { from: "Active", ev: "renewalCharged", internal: true, eff: "extend the end date" },
    { from: "Active", ev: "changeTier", guard: "tier differs", internal: true, eff: "re-price the plan" },
    { from: "Active", ev: "renewalFailed", to: "PastDue", eff: "", edge: "e5" },
    { from: "Active", ev: "cancelRequested", to: "Cancelled", eff: CANCEL_EFF, edge: "e7" },
    { from: "Frozen", ev: "unfreeze", to: "Active", eff: "resume billing", edge: "e4" },
    { from: "Frozen", ev: "cancelRequested", to: "Cancelled", eff: CANCEL_EFF, edge: "e8" },
    { from: "PastDue", ev: "paymentCleared", to: "Active", eff: "record the payment", edge: "e6" },
    { from: "PastDue", ev: "graceEnds", to: "Cancelled", eff: CANCEL_EFF, edge: "e9" },
    { from: "PastDue", ev: "cancelRequested", to: "Cancelled", eff: CANCEL_EFF, edge: "e9" }
  ];
  // Arrow geometry for each edge id: a list of [x, y] points joined into a polyline in the SVG.
  var EDGES = {
    e1: [[125, 150], [205, 150]],
    e2: [[80, 127], [80, 18], [585, 18], [585, 127]],
    e3: [[300, 124], [446, 62]],
    e4: [[470, 72], [336, 134]],
    e5: [[300, 176], [446, 240]],
    e6: [[470, 228], [336, 168]],
    e7: [[336, 150], [544, 150]],
    e8: [[535, 72], [570, 127]],
    e9: [[535, 228], [570, 173]]
  };

  // Mutable machine data (state, tier, billing, access, pool, found flags, log); rebuilt by fresh().
  var m; // machine data: state, tier, bookings, billing, access, pool, found flags, log
  // Defect mode switch: when true the freeze guard overlaps the refuse guard so the machine is ambiguous.
  var sloppy = false;

  // Reset the machine data to its starting state (Pending, nothing found yet).
  function fresh() {
    m = { state: "Pending", tier: "Basic", bookings: false, billing: "not started", access: "off", pool: [], hot: "",
      found: { guard: false, deferred: false, released: false, rejected: false, ambiguous: false }, log: [],
      last: "Pending is the first state. Fire an event." };
  }
  fresh();

  // Evaluate a transition's guard against the current machine data.
  // Inputs: t = a transition, target = tier chosen in the drop-down. Returns true when the transition is enabled.
  function guardTrue(t, target) {
    if (!t.guard) return true;
    if (t.guard === "no bookings ahead") return sloppy ? true : !m.bookings;
    if (t.guard === "bookings ahead") return m.bookings;
    if (t.guard === "tier differs") return target !== m.tier;
    return true;
  }
  // Text shown for a guard; in defect mode the freeze guard is shown with its overlapping wording.
  function guardText(t) { return (t.id === "freeze" && sloppy) ? "plan allows freezing" : t.guard; }
  // All transitions leaving 'state' that listen for event 'ev' (guards not yet checked).
  function candidates(state, ev) { return T.filter(function (t) { return t.from === state && t.ev === ev; }); }
  // True when 'state' holds event 'ev' in the pool instead of handling it.
  function defers(state, ev) { return STATES[state].defer.indexOf(ev) >= 0; }
  // Decide what event 'ev' would do in 'state'. Returns {st, enabled}: st is one of fires, guard
  // (a transition exists but its guard is false), deferred, none (not handled) or ambiguous (more
  // than one transition enabled); enabled lists the transitions whose guards are true.
  function classify(state, ev, target) {
    if (STATES[state].final) return { st: "none", enabled: [] };
    var c = candidates(state, ev);
    var on = c.filter(function (t) { return guardTrue(t, target); });
    if (on.length > 1) return { st: "ambiguous", enabled: on };
    if (on.length === 1) return { st: "fires", enabled: on };
    if (c.length) return { st: "guard", enabled: [] };
    if (defers(state, ev)) return { st: "deferred", enabled: [] };
    return { st: "none", enabled: [] };
  }
  // Short button tag for each classification.
  var LABEL = { fires: "fires", guard: "guard false", deferred: "deferred", none: "not handled", ambiguous: "ambiguous" };

  // Append a line to the log, keeping only the newest 40 entries.
  function say(s) { m.log.push(s); if (m.log.length > 40) m.log.shift(); }

  // Side effects of entering a state on billing / access / bookings (the entry actions in code form).
  function enterEffects(name) {
    if (name === "Active") { m.access = "on"; }
    if (name === "Frozen") { m.billing = "paused"; m.bookings = false; }
    if (name === "PastDue") { m.billing = "retrying daily"; }
  }

  // Fire event 'ev' at the machine. target = tier for changeTier, fromPool = true when the event is
  // being released from the pool. Updates machine data and the log, and returns a message for the
  // student explaining exactly what happened (fired, blocked by a guard, deferred, rejected, ambiguous).
  function dispatch(ev, target, fromPool) {
    var s = m.state, pre = fromPool ? "Released from the pool: " : "";
    var r = classify(s, ev, target), evName = ev + (ev === "changeTier" ? "(" + target + ")" : "");
    if (STATES[s].final) {
      m.found.rejected = true;
      say(pre + evName + " rejected. " + s + " is a final state: nothing leaves it.");
      return pre + evName + " rejected: " + s + " is final, so no event is handled.";
    }
    if (r.st === "ambiguous") {
      m.found.ambiguous = true;
      say(evName + ": " + r.enabled.length + " transitions are enabled at once. Ambiguous, which one fires? This is a modeling defect.");
      return "Ambiguous: two transitions from " + s + " on " + ev + " have guards that are both true. The model must make guards mutually exclusive.";
    }
    if (r.st === "guard") {
      m.found.guard = true;
      var gs = candidates(s, ev).map(function (t) { return "[" + guardText(t) + "]"; }).join(" or ");
      say(pre + evName + " in " + s + ": guard " + gs + " is false. No transition fires; the event is discarded.");
      return evName + " does nothing in " + s + ": " + gs + " is false, so the transition is disabled and the event is discarded.";
    }
    if (r.st === "deferred") {
      m.pool.push({ ev: ev, tier: target });
      m.found.deferred = true;
      say(evName + " is deferred in " + s + ". It waits in the pool; it did not trigger anything.");
      return evName + " is held in the event pool because " + s + " defers it. It does not change the state.";
    }
    if (r.st === "none") {
      m.found.rejected = true;
      say(pre + evName + " rejected: no transition from " + s + " handles it, and " + s + " does not defer it.");
      return evName + " is rejected: " + s + " has no transition for it and does not defer it, so it is discarded.";
    }
    // Past this point exactly one transition is enabled and it fires.
    var t = r.enabled[0];
    m.hot = t.edge || "";
    // Internal transition: handled in place, so no exit action, entry action or state change.
    if (t.internal) {
      if (t.ev === "changeTier") { m.tier = target; }
      if (t.id === "refuse") {
        m.found.guard = true;
        say(pre + evName + " in " + s + ": the guard [no bookings ahead] is false, so the freeze is disabled; the sibling transition [bookings ahead] fires as an internal transition and refuses.");
        m.hot = "";
        return "The freeze is blocked: [no bookings ahead] is false, and its sibling guard [bookings ahead] is true, so exactly one transition is enabled. It refuses and Active is not left.";
      }
      say(pre + evName + " in " + s + " [" + (t.guard || "") + "] / " + t.eff + ". Internal transition: stays in " + s + ", no exit or entry runs.");
      m.hot = "";
      return evName + " is an internal transition: effect \"" + t.eff + "\" runs and " + s + " is not left, so no exit or entry action runs.";
    }
    // External transition: build the ordered list of actions (exit, then effect, then entry, then do).
    var from = STATES[s], to = STATES[t.to], seq = [];
    if (from.exit) { seq.push("exit " + s + ": " + from.exit); }
    if (t.eff) { seq.push("effect: " + t.eff); }
    // Cancelling ends billing, turns off access and tells future Bookings about memberCancels.
    if (t.to === "Cancelled") { m.billing = "ended"; m.access = "off"; if (m.bookings) { seq.push("each future Booking receives memberCancels"); } m.bookings = false; }
    if (s === "Frozen" && t.to === "Active") { m.billing = "running"; }
    if (s === "Pending" && t.to === "Active") { m.billing = "running"; }
    if (s === "PastDue" && t.to === "Active") { m.billing = "running"; }
    if (s === "Active") { m.access = "off"; }
    m.state = t.to;
    if (to.entry) { seq.push("entry " + t.to + ": " + to.entry); }
    enterEffects(t.to);
    if (to.doing) { seq.push("do " + t.to + ": " + to.doing + " (keeps running)"); }
    var g = t.guard ? " [" + guardText(t) + "]" : "";
    say(pre + s + " to " + t.to + " on " + ev + g + ". Order: " + (seq.length ? seq.join(", then ") : "no actions") + ".");
    var msg = s + " to " + t.to + " on " + evName + ". Order of actions: " + (seq.length ? seq.join(", then ") : "none") + ".";
    // A final state can never handle deferred events, so the pool is thrown away; otherwise try releasing them.
    if (STATES[t.to].final) {
      if (m.pool.length) { say("Pool discarded: " + t.to + " is final, so nothing can ever handle the deferred events."); m.pool = []; msg += " The deferred events in the pool are discarded."; }
    } else {
      msg += release();
    }
    return msg;
  }

  // Scan the pool after a state change: events the new state still defers stay; the rest are dispatched in order.
  /* Scan the pool after a state change: events the new state still defers stay; the rest are dispatched in order. */
  function release() {
    // queue = snapshot of the pool; keep = events still deferred; safety = loop guard against runaway dispatching.
    var note = "", keep = [], i, item, before, safety = 0;
    var queue = m.pool.slice();
    m.pool = [];
    for (i = 0; i < queue.length; i++) {
      item = queue[i];
      if (STATES[m.state].final) { break; }
      if (defers(m.state, item.ev)) { keep.push(item); continue; }
      // Safety stop so a chain of releases can never loop forever (12 is an arbitrary cap).
      if (safety++ > 12) { break; }
      m.found.released = true;
      before = m.state;
      dispatch(item.ev, item.tier, true);
      note += " The deferred " + item.ev + "(" + item.tier + ") was released into " + before + " and handled there.";
    }
    m.pool = keep.concat(m.pool);
    return note;
  }

  // Title and help text above the diagram.
  var title = el("p", { "class": "widget-title", text: "Pulse Fitness Membership: fire events and watch the machine" });
  var help = el("p", { "class": "widget-help", text: "Fire events with the buttons. The tag on each button says what that event would do in the current state. Try freezing with bookings ahead, change the tier while frozen, then unfreeze." });

  // Diagram: draw the SVG (arrows first so boxes sit on top), then the start dot and the states.
  /* Diagram */
  var drawing = svg("svg", { "class": "msm-svg", viewBox: "0 0 640 300", role: "img",
    "aria-label": "Membership state machine with states Pending, Active, Frozen, PastDue and Cancelled" });
  // Arrowhead marker definition; uid gives it an id unique on the page.
  var defs = svg("defs", null, svg("marker", { id: ctx.uid("msm-ar"), viewBox: "0 0 10 10", refX: 9, refY: 5, markerWidth: 8, markerHeight: 8, orient: "auto-start-reverse" },
    svg("path", { d: "M1 1 L9 5 L1 9", "class": "msm-arrow" })));
  var markerId = defs.firstChild.getAttribute("id");
  drawing.appendChild(defs);
  var edgeEls = {}, nodeEls = {};
  // Draw one polyline per edge id and remember it so render() can highlight the fired one.
  Object.keys(EDGES).forEach(function (k) {
    var pts = EDGES[k].map(function (p) { return p[0] + " " + p[1]; });
    var p = svg("path", { "class": "msm-edge", d: "M" + pts.join(" L"), "marker-end": "url(#" + markerId + ")" });
    drawing.appendChild(p);
    edgeEls[k] = p;
  });
  // Initial pseudo-state: filled dot with a short arrow into Pending.
  drawing.appendChild(svg("circle", { "class": "msm-dot", cx: 24, cy: 150, r: 7 }));
  drawing.appendChild(svg("path", { "class": "msm-edge", d: "M31 150 L34 150", "marker-end": "url(#" + markerId + ")" }));
  // Draw each state as a rounded rectangle with its name (final states get a 'final' tag).
  Object.keys(STATES).forEach(function (k) {
    var s = STATES[k], g = svg("g");
    var r = svg("rect", { "class": "msm-node", x: s.x - s.w / 2, y: s.y - s.h / 2, width: s.w, height: s.h, rx: 12 });
    g.appendChild(r);
    g.appendChild(svg("text", { "class": "msm-name", x: s.x, y: s.y + (s.final ? 0 : 4) }, k));
    if (s.final) {
      g.appendChild(svg("text", { "class": "msm-tag", x: s.x, y: s.y + 14 }, "final"));
    }
    drawing.appendChild(g);
    nodeEls[k] = r;
  });
  // Text labels for the long arrows.
  drawing.appendChild(svg("text", { "class": "msm-lab", x: 330, y: 11 }, "signupExpired, after(24 hours)"));
  drawing.appendChild(svg("text", { "class": "msm-lab", x: 320, y: 292 }, "Active also handles renewalCharged, changeTier and freezeRequested without leaving"));

  // Controls: tier drop-down, 'bookings ahead' checkbox and defect-mode checkbox.
  /* Controls */
  var tierSel = el("select", { "aria-label": "Tier that changeTier will move the membership to" },
    TIERS.map(function (t) { return el("option", { value: t, text: t }); }));
  tierSel.value = "Premium";
  var bookBox = el("input", { type: "checkbox", "aria-label": "Member has bookings ahead" });
  var sloppyBox = el("input", { type: "checkbox", "aria-label": "Use sloppy overlapping guards" });
  var ctl = el("div", { "class": "msm-ctl" }, [
    el("label", null, ["changeTier moves to ", tierSel]),
    el("label", null, [bookBox, "Member has bookings ahead (set it while Active)"]),
    el("label", null, [sloppyBox, "Defect mode: sloppy overlapping guards"])
  ]);
  // Live summary line (state, tier, billing, access, bookings).
  var facts = el("div", { "class": "msm-ctl", "aria-live": "off" });

  // One button per event; clicking dispatches the event, shows the message and redraws.
  var evBtns = {};
  var evBox = el("div", { "class": "msm-events" }, EVENTS.map(function (ev) {
    var n = el("span", { "class": "n", text: ev }), s = el("span", { "class": "s" });
    var b = el("button", { type: "button", "class": "msm-ev" }, [n, s]);
    b.addEventListener("click", function () { out.textContent = dispatch(ev, tierSel.value, false); render(); });
    evBtns[ev] = { b: b, s: s };
    return b;
  }));
  // Output area announced to screen readers after each action.
  var out = el("div", { "class": "widget-out", "aria-live": "polite" });

  // Panels below: state card, event pool, discoveries checklist and log.
  var cardH = el("h4"), cardList = el("ul");
  var poolList = el("ul", { "class": "msm-pool" });
  var logList = el("ol", { "class": "msm-log" });
  var findList = el("ul");
  // Discovery checklist: [flag in m.found, text shown].
  var FIND = [["guard", "A guard blocked an event"], ["deferred", "An event was deferred into the pool"],
    ["released", "A deferred event was released and handled"], ["rejected", "An event was rejected as illegal"],
    ["ambiguous", "Overlapping guards were caught as ambiguous"]];
  var cols = el("div", { "class": "msm-cols" }, [
    el("div", { "class": "msm-box" }, [cardH, cardList]),
    el("div", { "class": "msm-box" }, [el("h4", { text: "Event pool (deferred events)" }), poolList]),
    el("div", { "class": "msm-box" }, [el("h4", { text: "Discoveries" }), findList]),
    el("div", { "class": "msm-box" }, [el("h4", { text: "Log (newest last)" }), logList])
  ]);
  // Reset button: rebuild machine data and restore every control.
  var reset = ctx.button("Reset to the initial state", function () {
    fresh(); tierSel.value = "Premium"; bookBox.checked = false; sloppyBox.checked = false; sloppy = false;
    out.textContent = m.last; render();
  });

  // Ticking 'bookings ahead' changes the data that the freeze guards read, then redraws.
  bookBox.addEventListener("change", function () { m.bookings = bookBox.checked; out.textContent = "Bookings ahead is now " + (m.bookings ? "true" : "false") + ". Guards on freezeRequested re-evaluate."; render(); });
  // Defect mode toggle: switches the freeze guard between exclusive and overlapping.
  sloppyBox.addEventListener("change", function () {
    sloppy = sloppyBox.checked;
    out.textContent = sloppy ? "The freeze guard now reads [plan allows freezing], which is true even when bookings are ahead, so it overlaps [bookings ahead]." : "Guards are mutually exclusive again: [no bookings ahead] and [bookings ahead].";
    render();
  });
  // Changing the tier affects whether changeTier's guard is true, so redraw the button tags.
  tierSel.addEventListener("change", render);

  // Build one list item; 'on' styles it as active.
  function row(txt, on) { return el("li", { "class": on ? "on" : "", text: txt }); }

  // Redraw everything from machine data: highlighted state and edge, button tags, summary, state card, pool, discoveries, last 8 log lines.
  function render() {
    var s = m.state, st = STATES[s];
    Object.keys(nodeEls).forEach(function (k) { nodeEls[k].setAttribute("class", k === s ? "msm-node now" : "msm-node"); });
    Object.keys(edgeEls).forEach(function (k) { edgeEls[k].setAttribute("class", k === m.hot ? "msm-edge hot" : "msm-edge"); });
    bookBox.checked = m.bookings;
    bookBox.disabled = !(s === "Active");
    EVENTS.forEach(function (ev) {
      var r = classify(s, ev, tierSel.value), x = evBtns[ev];
      x.b.setAttribute("data-st", r.st);
      x.s.textContent = LABEL[r.st] + ": " + EVHELP[ev];
      x.b.setAttribute("aria-label", ev + ", " + LABEL[r.st] + " in " + s);
    });
    facts.textContent = "Now in " + s + ". Tier " + m.tier + ". Billing " + m.billing + ". Booking and check-in " + m.access + ". Bookings ahead: " + (m.bookings ? "yes" : "no") + ".";

    ctx.clear(cardList);
    cardH.textContent = "State card: " + s;
    if (st.final) {
      cardList.appendChild(row("Final state: nothing leaves it, and no entry, do or exit actions are drawn.", true));
    } else {
      if (st.entry) cardList.appendChild(row("entry / " + st.entry, true));
      if (st.doing) cardList.appendChild(row("do / " + st.doing, true));
      if (st.exit) cardList.appendChild(row("exit / " + st.exit, true));
      if (st.defer.length) cardList.appendChild(row("defer / " + st.defer.join(", "), true));
      T.filter(function (t) { return t.from === s; }).forEach(function (t) {
        var ok = guardTrue(t, tierSel.value);
        var txt = t.ev + (t.guard ? " [" + guardText(t) + "]" : "") + (t.eff ? " / " + t.eff : "") + (t.internal ? " (internal)" : " to " + t.to);
        cardList.appendChild(row((ok ? "Enabled: " : "Disabled by guard: ") + txt, ok));
      });
    }
    ctx.clear(poolList);
    if (!m.pool.length) poolList.appendChild(row("Empty. Nothing is waiting.", false));
    m.pool.forEach(function (p) { poolList.appendChild(row(p.ev + "(" + p.tier + ") waiting for a state that can handle it", true)); });
    ctx.clear(findList);
    FIND.forEach(function (f) { findList.appendChild(el("li", { "class": m.found[f[0]] ? "done" : "", text: (m.found[f[0]] ? "Found: " : "Not yet: ") + f[1] })); });
    ctx.clear(logList);
    m.log.slice(-8).forEach(function (l) { logList.appendChild(el("li", { text: l })); });
  }

  // Assemble the widget into the page and show the opening message.
  root.appendChild(el("div", null, [title, help, drawing, ctl, facts, evBox, el("div", { "class": "widget-controls" }, reset), out, cols]));
  out.textContent = m.last;
  render();
});
