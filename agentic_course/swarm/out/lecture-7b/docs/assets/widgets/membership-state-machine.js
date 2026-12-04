/* Membership state machine (IST 420, Week 7 Lecture B).
   A running model of one Pulse Fitness Membership object. The learner sends events and watches the
   machine behave exactly as a state machine diagram says it should: a guard picks between two
   transitions on the same event, an external transition runs exit, then the effect, then entry,
   an internal transition runs only its effect, a state that defers an event parks it in the event
   pool, and an event with no enabled transition is discarded. Frozen defers changeTier, so the
   learner can see a deferred event released when the object reaches Active, or discarded when the
   object reaches Cancelled. The tier is an attribute, not a state: changing it never moves the
   object. Teaching logic only: nothing is fetched and nothing is stored. */
ISTW.register("membership-state-machine", function (root, ctx) {
  var el = ctx.el, svg = ctx.svg;
  var uid = ctx.uid("msm");
  ctx.css("membership-state-machine",
    ".msm-map{width:100%;height:auto;display:block;border:1px solid var(--line);border-radius:8px;background:var(--surface)}" +
    ".msm-st{fill:var(--surface-2);stroke:var(--ink-soft);stroke-width:1.4}" +
    ".msm-st.now{fill:color-mix(in srgb,var(--accent) 24%,var(--surface));stroke:var(--accent);stroke-width:2.6}" +
    ".msm-st.pulse{stroke:var(--partial);stroke-width:3.2}" +
    ".msm-term{fill:none;stroke:var(--ink-soft);stroke-width:1.4}" +
    ".msm-termd{fill:var(--ink);stroke:var(--ink)}" +
    ".msm-name{fill:var(--ink);font:600 14px \"Public Sans\",system-ui,sans-serif}" +
    ".msm-ah{fill:none;stroke:var(--ink-soft);stroke-width:1.6}" +
    ".msm-init{fill:none;stroke:var(--ink-soft);stroke-width:1.4}" +
    ".msm-edge{fill:none;stroke:var(--ink-soft);stroke-width:1.3;opacity:.55}" +
    ".msm-edge.on{stroke:var(--accent);stroke-width:3;opacity:1}" +
    ".msm-ev{display:flex;flex-wrap:wrap;gap:.4rem;margin:.4rem 0}" +
    ".msm-ev button{font-family:\"IBM Plex Mono\",ui-monospace,monospace;font-size:.8rem}" +
    ".msm-row{display:flex;flex-wrap:wrap;gap:.5rem .9rem;align-items:center;margin:.5rem 0}" +
    ".msm-row label{font-size:.84rem;color:var(--ink-soft);display:flex;align-items:center;gap:.4rem}" +
    ".msm-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(14rem,1fr));gap:.6rem;margin:.7rem 0}" +
    ".msm-card{border:1px solid var(--line);border-radius:8px;background:var(--surface-2);padding:.5rem .7rem}" +
    ".msm-card h4{margin:0 0 .3rem;font-size:.7rem;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}" +
    ".msm-card p{margin:.15rem 0;font-size:.86rem;color:var(--ink-soft)}" +
    ".msm-card .big{font-size:1.05rem;font-weight:600;color:var(--ink)}" +
    ".msm-card code{font-family:\"IBM Plex Mono\",ui-monospace,monospace;font-size:.8rem;color:var(--ink)}" +
    ".msm-log{list-style:none;margin:.5rem 0 0;padding:0;max-height:15rem;overflow:auto;border:1px solid var(--line);border-radius:8px;background:var(--surface)}" +
    ".msm-log li{padding:.3rem .6rem;border-bottom:1px solid var(--line);font-size:.84rem;color:var(--ink-soft)}" +
    ".msm-log li:last-child{border-bottom:0}" +
    ".msm-log li.head{color:var(--ink);font-weight:600;background:var(--surface-2)}" +
    ".msm-log li.ok b{color:var(--correct)}" +
    ".msm-log li.no b{color:var(--incorrect)}" +
    ".msm-log li.hold b{color:var(--partial)}" +
    ".msm-log code{font-family:\"IBM Plex Mono\",ui-monospace,monospace;font-size:.8rem;color:var(--ink)}" +
    ".msm-note{font-size:.84rem;color:var(--muted);margin:.3rem 0}");

  /* ------------------------------------------------------------ model */
  var TIERS = ["Basic", "Premium", "Elite"];
  var EVENTS = ["paymentApproved", "paymentDeclined", "freezeRequested", "unfreeze", "changeTier", "memberCancels", "graceExpired"];
  var NOBOOK = function (m) { return !m.bookings; };
  var BOOK = function (m) { return m.bookings; };

  var STATES = {
    Pending: { entry: "authorize payment", doing: "", exit: "", defer: [], term: false,
      t: [
        { ev: "paymentApproved", to: "Active", effect: "set startDate", act: function (m) { m.startDate = "set"; } },
        { ev: "paymentDeclined", to: "Cancelled", effect: "" }
      ] },
    Active: { entry: "enable booking", doing: "", exit: "disable booking", defer: [], term: false,
      t: [
        { ev: "freezeRequested", guard: NOBOOK, gtext: "no bookings ahead", to: "Frozen", effect: "log freeze start" },
        { ev: "freezeRequested", guard: BOOK, gtext: "bookings ahead", to: null, effect: "refuse, list the bookings" },
        { ev: "changeTier", to: null, effect: "set tier", act: function (m) { m.tier = TIERS[(TIERS.indexOf(m.tier) + 1) % TIERS.length]; } },
        { ev: "paymentApproved", to: null, effect: "extend endDate", act: function (m) { m.renewals += 1; m.endDate = "extended " + m.renewals + (m.renewals === 1 ? " time" : " times"); } },
        { ev: "paymentDeclined", to: "PastDue", effect: "" },
        { ev: "memberCancels", to: "Cancelled", effect: "" }
      ] },
    Frozen: { entry: "pause billing", doing: "show freeze notice", exit: "log freeze end", defer: ["changeTier"], term: false,
      t: [
        { ev: "unfreeze", to: "Active", effect: "resume billing" },
        { ev: "memberCancels", to: "Cancelled", effect: "" }
      ] },
    PastDue: { entry: "notify member", doing: "retry the charge", exit: "stop retries", defer: [], term: false,
      t: [
        { ev: "paymentApproved", to: "Active", effect: "" },
        { ev: "graceExpired", to: "Cancelled", effect: "" },
        { ev: "memberCancels", to: "Cancelled", effect: "" }
      ] },
    Cancelled: { entry: "set endDate", doing: "", exit: "", defer: [], term: true, t: [],
      onEnter: function (m) { m.endDate = "closed"; } }
  };

  var m;
  function fresh(bookings) {
    m = { state: "Pending", tier: "Basic", startDate: "not set", endDate: "open", renewals: 0,
      bookings: !!bookings, pool: [], groups: [], last: null, pulse: null, cur: null };
    var g = { head: "Object created", items: [] };
    m.groups.push(g);
    m.cur = g;
    add("ok", "Initial transition", "effect: create membership record");
    add("ok", "Entry to Pending", "entry: authorize payment");
  }

  function add(kind, strong, rest) { m.cur.items.push({ kind: kind, strong: strong, rest: rest || "" }); }

  function handle(ev) {
    var s = STATES[m.state];
    if (s.defer.indexOf(ev) >= 0) {
      m.pool.push(ev);
      add("hold", "Deferred in " + m.state, ev + " waits in the event pool; nothing else changes");
      return "deferred";
    }
    var cands = s.t.filter(function (t) { return t.ev === ev; });
    var on = cands.filter(function (t) { return !t.guard || t.guard(m); });
    if (!on.length) {
      add("no", "Discarded in " + m.state, cands.length ? ev + " found a transition, but its guard is false" : ev + " has no transition here, so nothing happens");
      return "discarded";
    }
    var t = on[0];
    var gtxt = t.guard ? " [" + t.gtext + "]" : "";
    if (t.to === null) {
      m.pulse = m.state;
      m.last = null;
      add("ok", "Internal transition", ev + gtxt + (t.effect ? " / " + t.effect : "") + ". No exit and no entry, so the object stays in " + m.state);
      if (t.act) t.act(m);
      return "internal";
    }
    var from = m.state;
    var fs = STATES[from], ts = STATES[t.to];
    add("ok", "Transition " + from + " to " + t.to, ev + gtxt);
    if (fs.exit) add("ok", "Exit " + from, "exit: " + fs.exit);
    if (t.effect) add("ok", "Effect", "effect: " + t.effect);
    if (t.act) t.act(m);
    m.state = t.to;
    m.last = from + ">" + t.to;
    m.pulse = null;
    if (ts.onEnter) ts.onEnter(m);
    if (ts.entry) add("ok", "Entry to " + t.to, "entry: " + ts.entry);
    if (ts.doing) add("ok", "Do activity in " + t.to, "do: " + ts.doing + " (runs while the object stays here)");
    if (ts.term) add("ok", "Terminal state", "no transition leaves " + t.to);
    release();
    return "moved";
  }

  /* After a state change, parked events that the new state does not defer are released in arrival order. */
  function release() {
    var guard = 0, again = true;
    while (again && guard < 12) {
      again = false;
      guard += 1;
      for (var i = 0; i < m.pool.length; i++) {
        var ev = m.pool[i];
        if (STATES[m.state].defer.indexOf(ev) < 0) {
          m.pool.splice(i, 1);
          add("hold", "Released from the pool", ev + " is offered to " + m.state);
          handle(ev);
          again = true;
          break;
        }
      }
    }
  }

  function send(ev) {
    var before = m.state;
    var g = { head: "Event " + ev + " arrives in " + before, items: [] };
    m.groups.push(g);
    m.cur = g;
    var result = handle(ev);
    var msg;
    if (result === "moved") msg = ev + " in " + before + ": the object moved to " + m.state + ".";
    else if (result === "internal") msg = ev + " in " + before + ": an internal transition ran and the object stayed in " + m.state + ".";
    else if (result === "deferred") msg = ev + " in " + before + ": deferred. It is parked in the event pool until a state can handle it.";
    else msg = ev + " in " + before + ": discarded. No enabled transition, so nothing changed.";
    if (m.pool.length) msg += " Event pool: " + m.pool.join(", ") + ".";
    return msg;
  }

  /* -------------------------------------------------------------- map */
  var BOX = {
    Pending: [20, 20], Active: [260, 20], Frozen: [500, 20], PastDue: [180, 118], Cancelled: [260, 206]
  };
  var BW = 120, BH = 44;
  var EDGES = {
    "Pending>Active": [[140, 42], [260, 42]],
    "Pending>Cancelled": [[60, 64], [60, 228], [260, 228]],
    "Active>Frozen": [[380, 34], [500, 34]],
    "Frozen>Active": [[500, 52], [380, 52]],
    "Active>PastDue": [[272, 64], [272, 118]],
    "PastDue>Active": [[292, 118], [292, 64]],
    "Active>Cancelled": [[360, 64], [360, 206]],
    "Frozen>Cancelled": [[560, 64], [560, 228], [380, 228]],
    "PastDue>Cancelled": [[240, 162], [240, 206]]
  };

  var drawing = svg("svg", { "class": "msm-map", viewBox: "0 0 640 270", role: "img",
    "aria-label": "Map of the Membership state machine: Pending, Active, Frozen, PastDue and Cancelled, with arrows for every transition. The current state is highlighted." });
  var defs = svg("defs");
  var mk = svg("marker", { id: uid + "-ah", viewBox: "0 0 12 12", refX: "11", refY: "6", markerWidth: "11", markerHeight: "11", markerUnits: "userSpaceOnUse", orient: "auto" });
  mk.appendChild(svg("path", { "class": "msm-ah", d: "M1 1L11 6L1 11" }));
  defs.appendChild(mk);
  drawing.appendChild(defs);
  var edgeEls = {};
  Object.keys(EDGES).forEach(function (k) {
    var pts = EDGES[k];
    var p = svg("path", { "class": "msm-edge", d: "M" + pts.map(function (q) { return q[0] + " " + q[1]; }).join(" L"), "marker-end": "url(#" + uid + "-ah)" });
    drawing.appendChild(p);
    edgeEls[k] = p;
  });
  drawing.appendChild(svg("circle", { cx: 50, cy: 9, r: 5, "class": "msm-termd" }));
  drawing.appendChild(svg("path", { "class": "msm-init", d: "M50 14 L50 20", "marker-end": "url(#" + uid + "-ah)" }));
  var boxEls = {};
  Object.keys(BOX).forEach(function (n) {
    var x = BOX[n][0], y = BOX[n][1];
    var r = svg("rect", { "class": "msm-st", x: x, y: y, width: BW, height: BH, rx: 12 });
    drawing.appendChild(r);
    drawing.appendChild(svg("text", { "class": "msm-name", x: x + BW / 2, y: y + BH / 2 + 5, "text-anchor": "middle", text: n }));
    if (STATES[n].term) {
      drawing.appendChild(svg("circle", { "class": "msm-term", cx: x + BW - 12, cy: y + 12, r: 6.5 }));
      drawing.appendChild(svg("circle", { "class": "msm-termd", cx: x + BW - 12, cy: y + 12, r: 3 }));
    }
    boxEls[n] = r;
  });

  /* --------------------------------------------------------- controls */
  var SCENARIOS = [
    { name: "Choose a scenario to step through", steps: [], note: "Or send any event yourself with the buttons below." },
    { name: "A tier change while frozen (defer)", steps: ["paymentApproved", "freezeRequested", "changeTier", "unfreeze"],
      note: "Watch changeTier wait in the pool while the membership is Frozen, then run as soon as the object is Active again." },
    { name: "Cancel while frozen (a deferred event is discarded)", steps: ["paymentApproved", "freezeRequested", "changeTier", "memberCancels"],
      note: "The parked changeTier is released into Cancelled, where no transition can handle it, so it is discarded." },
    { name: "A freeze refused because of bookings", steps: ["paymentApproved", "freezeRequested"], bookings: true,
      note: "Same event, two guards. With bookings ahead the internal transition fires and the membership stays Active." },
    { name: "Payment trouble, then recovery", steps: ["paymentApproved", "paymentDeclined", "paymentApproved"],
      note: "Active to PastDue and back. Notice exit and entry actions run each time, and the retry stops on exit." },
    { name: "Payment trouble ends in cancellation", steps: ["paymentApproved", "paymentDeclined", "graceExpired"],
      note: "A time event, graceExpired, ends the grace period. Cancelled is terminal, so every later event is discarded." }
  ];
  var scn = 0, stepNo = 0;

  var title = el("p", { "class": "widget-title", text: "Run a Pulse Fitness membership through its life" });
  var help = el("p", { "class": "widget-help", text: "Send events with the buttons, or pick a scenario and press Next step. The highlighted box is the current state, the bold arrow is the transition that just fired, and an amber outline marks an internal transition." });
  var out = el("div", { "class": "widget-out", "aria-live": "polite" });

  var scnSel = el("select", { "aria-label": "Scenario" });
  SCENARIOS.forEach(function (s, i) { scnSel.appendChild(el("option", { value: String(i), text: s.name })); });
  var nextBtn = ctx.button("Next step", function () { nextStep(); });
  var resetBtn = ctx.button("Reset", function () { reset(); });
  var bookBox = el("input", { type: "checkbox", id: uid + "-book" });
  bookBox.addEventListener("change", function () {
    m.bookings = bookBox.checked;
    out.textContent = "Guard input changed: the member now has " + (m.bookings ? "bookings ahead" : "no bookings ahead") + ".";
    render();
  });
  var bookLab = el("label", { "for": uid + "-book" }, [bookBox, "The member has bookings ahead (input to the freeze guard)"]);
  var note = el("p", { "class": "msm-note" });

  var evRow = el("div", { "class": "msm-ev", role: "group", "aria-label": "Send an event" });
  EVENTS.forEach(function (ev) {
    evRow.appendChild(ctx.button(ev, function () { out.textContent = send(ev); render(); }));
  });

  var stateCard = el("div", { "class": "msm-card" });
  var poolCard = el("div", { "class": "msm-card" });
  var attrCard = el("div", { "class": "msm-card" });
  var logEl = el("ol", { "class": "msm-log", "aria-label": "Log of what the machine did" });

  scnSel.addEventListener("change", function () {
    scn = scnSel.selectedIndex;
    reset(true);
  });

  function reset(keepScenario) {
    fresh(SCENARIOS[scn].bookings);
    stepNo = 0;
    bookBox.checked = m.bookings;
    note.textContent = SCENARIOS[scn].note;
    out.textContent = keepScenario === true ? "Scenario loaded: " + SCENARIOS[scn].name + ". Press Next step." : "The membership has just been created and is Pending.";
    render();
  }

  function nextStep() {
    var s = SCENARIOS[scn];
    if (!s.steps.length) { out.textContent = "Choose a scenario first, or send events yourself."; return; }
    if (stepNo >= s.steps.length) { out.textContent = "That scenario is finished. Press Reset, or pick another."; return; }
    var ev = s.steps[stepNo];
    stepNo += 1;
    out.textContent = "Step " + stepNo + " of " + s.steps.length + ". " + send(ev);
    render();
  }

  function line(label, value) {
    return el("p", null, [el("b", { text: label + ": " }), value]);
  }

  function render() {
    Object.keys(boxEls).forEach(function (n) {
      var cls = "msm-st";
      if (n === m.state) cls += " now";
      if (m.pulse === n) cls += " pulse";
      boxEls[n].setAttribute("class", cls);
    });
    Object.keys(edgeEls).forEach(function (k) {
      edgeEls[k].setAttribute("class", "msm-edge" + (m.last === k ? " on" : ""));
    });
    var s = STATES[m.state];
    ctx.clear(stateCard);
    stateCard.appendChild(el("h4", { text: "Current state" }));
    stateCard.appendChild(el("p", { "class": "big", text: m.state + (s.term ? " (terminal)" : "") }));
    stateCard.appendChild(line("entry", s.entry || "none"));
    stateCard.appendChild(line("do", s.doing || "none"));
    stateCard.appendChild(line("exit", s.exit || "none"));
    stateCard.appendChild(line("defer", s.defer.length ? s.defer.join(", ") : "none"));
    ctx.clear(poolCard);
    poolCard.appendChild(el("h4", { text: "Event pool" }));
    poolCard.appendChild(el("p", { "class": "big", text: m.pool.length ? m.pool.join(", ") : "empty" }));
    poolCard.appendChild(el("p", { text: "Deferred events wait here. They are released when the object reaches a state that does not defer them." }));
    ctx.clear(attrCard);
    attrCard.appendChild(el("h4", { text: "Attributes (not states)" }));
    attrCard.appendChild(line("tier", m.tier));
    attrCard.appendChild(line("startDate", m.startDate));
    attrCard.appendChild(line("endDate", m.endDate));
    attrCard.appendChild(el("p", { text: "A tier change or a renewal updates an attribute. The state does not move." }));
    ctx.clear(logEl);
    var groups = m.groups.slice(-6);
    groups.forEach(function (g) {
      logEl.appendChild(el("li", { "class": "head", text: g.head }));
      g.items.forEach(function (it) {
        logEl.appendChild(el("li", { "class": it.kind }, [el("b", { text: it.strong + ". " }), it.rest]));
      });
    });
    logEl.scrollTop = logEl.scrollHeight;
  }

  root.appendChild(el("div", null, [
    title, help, drawing,
    el("div", { "class": "msm-row" }, [el("label", null, ["Scenario", scnSel]), nextBtn, resetBtn]),
    note,
    el("p", { "class": "msm-note", text: "Send an event:" }),
    evRow,
    el("div", { "class": "msm-row" }, [bookLab]),
    el("div", { "class": "msm-cards" }, [stateCard, poolCard, attrCard]),
    out,
    logEl
  ]));
  reset();
});
