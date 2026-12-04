/* Coupling ripple (IST 420, Week 8 Lecture A).
   One idea: how far a change travels depends on two design properties.
     Coupling: do other modules call an operation (loose, dashed) or reach into the data inside
               another module (tight, solid)? A tight link carries every internal change.
     Cohesion: does Booking do one job, or has it also absorbed the email wording and the waitlist rule?
               A low-cohesion Booking is changed for reasons that have nothing to do with bookings,
               and everything tightly coupled to it feels each of those changes.
   The learner picks a change, moves the two sliders and reads which of the Pulse Fitness modules must be
   reviewed. "Play the ripple" shows the change spreading wave by wave (it steps without animation when the
   reader prefers reduced motion). All Pulse names come from the class model; the links and thresholds are
   an illustrative design chosen for the exercise. Nothing here depends on the course schedule. */
ISTW.register("coupling-ripple", function (root, ctx) {
  var el = ctx.el, svg = ctx.svg;
  var W = 150, H = 50;

  ctx.css("coupling-ripple",
    ".cr-svg{width:100%;height:auto;display:block;max-width:40rem;margin:.4rem 0}" +
    ".cr-node rect{fill:var(--surface-2);stroke:var(--ink-soft);stroke-width:1.5}" +
    ".cr-node.cr-changed rect{fill:var(--incorrect-bg);stroke:var(--incorrect);stroke-width:2.8}" +
    ".cr-node.cr-hit rect{fill:var(--partial-bg);stroke:var(--partial);stroke-width:2.2}" +
    ".cr-name{fill:var(--ink);font:600 13px 'Public Sans',system-ui,sans-serif}" +
    ".cr-sub{fill:var(--muted);font:11px 'Public Sans',system-ui,sans-serif}" +
    ".cr-edge{stroke:var(--ink-soft);stroke-width:1.2;fill:none;stroke-dasharray:5 4}" +
    ".cr-edge.cr-tight{stroke-width:2.6;stroke-dasharray:none}" +
    ".cr-edge.cr-carry{stroke:var(--incorrect);stroke-width:2.8;stroke-dasharray:none}" +
    ".cr-head{fill:var(--ink-soft)}.cr-head-carry{fill:var(--incorrect)}" +
    ".cr-controls{display:grid;grid-template-columns:repeat(auto-fit,minmax(15rem,1fr));gap:.3rem .9rem;margin:.4rem 0}" +
    ".cr-controls label{justify-content:space-between;flex-wrap:wrap}" +
    ".cr-controls select{max-width:100%}" +
    ".cr-card{border:1px solid var(--line);background:var(--surface-2);border-radius:8px;padding:.6rem .8rem;margin:.5rem 0;font-size:.88rem;color:var(--ink)}" +
    ".cr-card ul{margin:.3rem 0 .2rem 1.1rem;padding:0}" +
    ".cr-note{font-size:.8rem;color:var(--muted);margin:.3rem 0}" +
    ".cr-legend{display:flex;flex-wrap:wrap;gap:.3rem 1rem;font-size:.78rem;color:var(--muted);margin:.2rem 0}");

  /* ---------------------------------------------------------------- data */
  var NODES = {
    screen:     { name: "Booking screen",    sub: "member app screen",  x: 15,  y: 15 },
    console:    { name: "Check-in console",  sub: "front-desk screen",  x: 225, y: 15 },
    report:     { name: "Utilization report", sub: "fill and no-show counts", x: 435, y: 15 },
    waitlist:   { name: "Waitlist promoter", sub: "promotes next member", x: 15,  y: 135 },
    booking:    { name: "Booking",           sub: "one booking",        x: 225, y: 135 },
    notifier:   { name: "Notifier",          sub: "email wording",      x: 435, y: 135 },
    session:    { name: "ClassSession",      sub: "capacity, start time", x: 225, y: 255 },
    membership: { name: "Membership",        sub: "tier and status",    x: 435, y: 255 }
  };
  /* "from" depends on "to". t is the coupling setting (0 to 100) at and above which the link reaches
     into the data inside "to" instead of calling an operation. op is the operation a loose link calls. */
  var EDGES = [
    { from: "console",  to: "booking",    t: 20, op: "cancel",    why: "it tests the status text itself" },
    { from: "screen",   to: "booking",    t: 30, op: "cancel",    why: "it reads the status text to colour a badge" },
    { from: "notifier", to: "booking",    t: 35, op: "getStatus", why: "it reads the status text to pick the wording" },
    { from: "waitlist", to: "booking",    t: 45, op: "confirm",   why: "it sets the status field directly" },
    { from: "waitlist", to: "session",    t: 50, op: "hasRoom",   why: "it reads the capacity and booking count itself" },
    { from: "report",   to: "booking",    t: 55, op: "getStatus", why: "it counts rows by the status text" },
    { from: "booking",  to: "session",    t: 60, op: "hasRoom",   why: "it reads the capacity field itself" },
    { from: "report",   to: "session",    t: 65, op: "getCapacity", why: "it reads the capacity field itself" },
    { from: "booking",  to: "membership", t: 70, op: "isActive",  why: "it reads the tier field itself" }
  ];
  var SCENARIOS = [
    { id: "s1", name: "Booking status is stored as a number code instead of text", mod: "booking", kind: "internal" },
    { id: "s2", name: "The waitlist order rule changes", mod: "waitlist", kind: "internal" },
    { id: "s3", name: "The confirmation email wording changes", mod: "notifier", kind: "internal" },
    { id: "s4", name: "Class capacity becomes a per-room figure", mod: "session", kind: "internal" },
    { id: "s5", name: "Booking.cancel() now requires a reason", mod: "booking", kind: "interface", op: "cancel" },
    { id: "s6", name: "A fourth membership tier is added", mod: "membership", kind: "internal" }
  ];

  var state = { sc: 0, coupling: 60, cohesion: 2, depth: Infinity };
  var timers = [];

  /* ------------------------------------------------------------- model */
  function absorbed() {
    var a = {};
    if (state.cohesion <= 1) a.notifier = true;
    if (state.cohesion <= 0) a.waitlist = true;
    return a;
  }
  function host(id, ab) { return ab[id] ? "booking" : id; }

  function build() {
    var ab = absorbed(), map = {};
    EDGES.forEach(function (e) {
      var f = host(e.from, ab), t = host(e.to, ab);
      if (f === t) return;
      var k = f + ">" + t;
      if (!map[k] || e.t < map[k].t) map[k] = { from: f, to: t, t: e.t, op: e.op, why: e.why };
    });
    var edges = Object.keys(map).map(function (k) { return map[k]; });
    var ids = Object.keys(NODES).filter(function (id) { return !ab[id]; });
    return { ab: ab, edges: edges, ids: ids };
  }

  function ripple(g) {
    var sc = SCENARIOS[state.sc], start = host(sc.mod, g.ab);
    var depth = {}; depth[start] = 0;
    var queue = [start], carried = [];
    while (queue.length) {
      var cur = queue.shift();
      g.edges.forEach(function (e) {
        if (e.to !== cur || depth[e.from] !== undefined) return;
        var tight = state.coupling >= e.t;
        var viaOp = sc.kind === "interface" && cur === start && e.op === sc.op;
        if (tight || viaOp) {
          depth[e.from] = depth[cur] + 1;
          queue.push(e.from);
          carried.push({ e: e, tight: tight });
        }
      });
    }
    return { start: start, depth: depth, carried: carried };
  }

  /* ----------------------------------------------------------- drawing */
  var uid = ctx.uid("cr");
  var drawing = svg("svg", { "class": "cr-svg", viewBox: "0 0 600 320", role: "img",
    "aria-label": "Dependency map of eight Pulse Fitness modules. The result text below the map lists the modules a change reaches." });
  var defs = svg("defs", null, [
    svg("marker", { id: uid + "-m", viewBox: "0 0 12 12", refX: 11, refY: 6, markerWidth: 9, markerHeight: 9, orient: "auto" },
      svg("path", { "class": "cr-head", d: "M1 1L11 6L1 11Z" })),
    svg("marker", { id: uid + "-c", viewBox: "0 0 12 12", refX: 11, refY: 6, markerWidth: 9, markerHeight: 9, orient: "auto" },
      svg("path", { "class": "cr-head-carry", d: "M1 1L11 6L1 11Z" }))
  ]);
  var layer = svg("g");
  drawing.appendChild(defs);
  drawing.appendChild(layer);

  function clip(cx, cy, dx, dy) {
    var sx = dx ? (W / 2 + 3) / Math.abs(dx) : 1e9, sy = dy ? (H / 2 + 3) / Math.abs(dy) : 1e9;
    var t = Math.min(sx, sy);
    return [cx + dx * t, cy + dy * t];
  }

  function draw(g, r) {
    ctx.clear(layer);
    var carriedKey = {};
    r.carried.forEach(function (c) {
      if (r.depth[c.e.from] <= state.depth) carriedKey[c.e.from + ">" + c.e.to] = true;
    });
    g.edges.forEach(function (e) {
      var a = NODES[e.from], b = NODES[e.to];
      var ax = a.x + W / 2, ay = a.y + H / 2, bx = b.x + W / 2, by = b.y + H / 2;
      var p1 = clip(ax, ay, bx - ax, by - ay), p2 = clip(bx, by, ax - bx, ay - by);
      var tight = state.coupling >= e.t;
      var carry = !!carriedKey[e.from + ">" + e.to];
      var cls = "cr-edge" + (tight ? " cr-tight" : "") + (carry ? " cr-carry" : "");
      layer.appendChild(svg("line", { "class": cls, x1: p1[0].toFixed(1), y1: p1[1].toFixed(1), x2: p2[0].toFixed(1), y2: p2[1].toFixed(1),
        "marker-end": "url(#" + uid + (carry ? "-c" : "-m") + ")" }));
    });
    g.ids.forEach(function (id) {
      var n = NODES[id], d = r.depth[id];
      var shown = d !== undefined && d <= state.depth;
      var cls = "cr-node" + (shown ? (d === 0 ? " cr-changed" : " cr-hit") : "");
      var sub = n.sub;
      if (id === "booking") sub = g.ab.waitlist ? "also: email, waitlist" : (g.ab.notifier ? "also: email wording" : "one booking");
      if (shown) sub = d === 0 ? "CHANGED" : "REVIEW";
      var grp = svg("g", { "class": cls }, [
        svg("rect", { x: n.x, y: n.y, width: W, height: H, rx: 8 }),
        svg("text", { "class": "cr-name", x: n.x + W / 2, y: n.y + 21, "text-anchor": "middle", text: n.name }),
        svg("text", { "class": "cr-sub", x: n.x + W / 2, y: n.y + 38, "text-anchor": "middle", text: sub })
      ]);
      layer.appendChild(grp);
    });
  }

  /* ------------------------------------------------------------ result */
  var title = el("p", { "class": "widget-title", text: "How far does one change travel?" });
  var help = el("p", { "class": "widget-help",
    text: "Pick a change, then move the two sliders. A dashed link means a module calls an operation; a solid link means it reaches into the data inside another module. Red is the module you change, amber is every module that must be reviewed." });
  var legend = el("div", { "class": "cr-legend" }, [
    el("span", { text: "Dashed arrow: calls an operation (loose)" }),
    el("span", { text: "Solid arrow: reads another module's data (tight)" }),
    el("span", { text: "Arrow points from the dependent module to the one it depends on" })
  ]);
  var out = el("div", { "class": "widget-out", "aria-live": "polite" });
  var cohText = el("span", { "class": "cr-note" });
  var cplText = el("span", { "class": "cr-note" });

  function nameOf(id) { return NODES[id].name; }

  function report(g, r) {
    var sc = SCENARIOS[state.sc];
    var hitIds = g.ids.filter(function (id) { return r.depth[id] !== undefined; });
    var k = hitIds.length, n = g.ids.length;
    ctx.clear(out);
    var names = hitIds.map(nameOf).join(", ");
    var card = el("div", { "class": "cr-card" });
    card.appendChild(el("p", null, [el("b", { text: "Change: " }), sc.name + ". ",
      el("b", { text: "Reaches " + k + " of " + n + " modules: " }), names + "."]));
    if (sc.mod !== r.start) {
      card.appendChild(el("p", { text: "That work lives inside Booking now, so a change to it is a change to Booking itself, and Booking is the module many others depend on." }));
    }
    if (r.carried.length) {
      var ul = el("ul");
      r.carried.forEach(function (c) {
        var txt = nameOf(c.e.to) + " changes, so " + nameOf(c.e.from) + " must be reviewed: " +
          (c.tight ? "tight link, " + c.e.why + "." : "loose link, but it calls " + c.e.op + "(), the operation that changed.");
        ul.appendChild(el("li", { text: txt }));
      });
      card.appendChild(ul);
    }
    var reading;
    if (k === 1) reading = "The change stays where it started: no other module depends on how this one is built.";
    else if (sc.kind === "interface" && !r.carried.some(function (c) { return c.tight; })) reading = "A change to an operation reaches every caller of that operation, whatever the coupling. Loose links keep it to the callers; tight links would also spread internal changes.";
    else if (sc.kind === "interface") reading = "The callers of the changed operation must adapt. The tight links add modules that never needed to know the operation existed.";
    else reading = "Every tight link on the path is a module relying on how another is built instead of on what it promises. Loosen the links or move the change into a module nobody reaches into.";
    card.appendChild(el("p", { "class": "cr-note", text: reading }));

    var ca = g.edges.filter(function (e) { return e.to === "booking"; }).length;
    var ce = g.edges.filter(function (e) { return e.from === "booking"; }).length;
    var inst = (ca + ce) ? (ce / (ca + ce)).toFixed(2) : "undefined";
    card.appendChild(el("p", { "class": "cr-note",
      text: "Booking in this picture: Ce = " + ce + " (modules it depends on), Ca = " + ca + " (modules that depend on it), instability I = " + inst + "." }));
    out.appendChild(card);
  }

  function refresh() {
    var g = build(), r = ripple(g);
    var tightCount = g.edges.filter(function (e) { return state.coupling >= e.t; }).length;
    cplText.textContent = tightCount + " of " + g.edges.length + " links reach into another module's data";
    cohText.textContent = state.cohesion === 2 ? "Booking does one job." :
      (state.cohesion === 1 ? "Booking also formats the confirmation email." : "Booking also formats the email and promotes the waitlist.");
    draw(g, r);
    report(g, r);
  }

  /* ---------------------------------------------------------- controls */
  function stopTimers() { timers.forEach(function (t) { clearTimeout(t); }); timers = []; }

  var sel = el("select", { "aria-label": "Change to make" });
  SCENARIOS.forEach(function (s, i) { sel.appendChild(el("option", { value: i, text: s.name })); });
  sel.addEventListener("change", function () { stopTimers(); state.depth = Infinity; state.sc = Number(sel.value) || 0; refresh(); });

  var coupling = ctx.slider("Coupling: loose to tight", 0, 100, state.coupling, function (v) { stopTimers(); state.depth = Infinity; state.coupling = v; refresh(); }, 5);
  var cohesion = ctx.slider("Booking cohesion: low to high", 0, 2, state.cohesion, function (v) { stopTimers(); state.depth = Infinity; state.cohesion = v; refresh(); }, 1);
  var couplingInput = coupling.querySelector("input"), cohesionInput = cohesion.querySelector("input");

  function setSliders(c, h) {
    stopTimers(); state.depth = Infinity;
    state.coupling = c; state.cohesion = h;
    couplingInput.value = c; cohesionInput.value = h;
    var vals = [coupling.querySelector(".widget-val"), cohesion.querySelector(".widget-val")];
    if (vals[0]) vals[0].textContent = String(c);
    if (vals[1]) vals[1].textContent = String(h);
    refresh();
  }

  var play = ctx.button("Play the ripple", function () {
    stopTimers();
    var g = build(), r = ripple(g);
    var maxD = 0;
    Object.keys(r.depth).forEach(function (k) { if (r.depth[k] > maxD) maxD = r.depth[k]; });
    if (ctx.reduced || maxD === 0) { state.depth = Infinity; refresh(); return; }
    state.depth = 0; draw(g, r);
    for (var d = 1; d <= maxD; d++) {
      (function (dd) {
        timers.push(setTimeout(function () {
          state.depth = dd; draw(g, r);
          if (dd === maxD) { state.depth = Infinity; report(g, r); }
        }, dd * 700));
      })(d);
    }
  });
  var tangled = ctx.button("Tangled design", function () { setSliders(90, 0); });
  var clean = ctx.button("Clean design", function () { setSliders(10, 2); });

  var controls = el("div", { "class": "cr-controls" }, [
    el("label", null, ["Change", sel]), coupling, cohesion
  ]);
  var notes = el("div", { "class": "cr-note" }, [cplText, " ", el("br"), cohText]);

  root.appendChild(el("div", null, [title, help, controls, el("div", { "class": "widget-controls" }, [play, tangled, clean]),
    notes, legend, drawing, out]));
  refresh();
});
