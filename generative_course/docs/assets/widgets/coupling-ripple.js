/*
 * coupling-ripple.js: see how one change spreads through a Pulse Fitness dependency graph (IST 420, Week 8 Lecture A).
 *
 * What it teaches: tight coupling (dependencies that reach into another module's internals) makes a change ripple far,
 * while dependencies that go only through a public interface keep changes local. It also shows the metrics Ce, Ca and
 * instability I = Ce / (Ca + Ce).
 *
 * How a student uses it: choose a module and a kind of change (internal or interface) and watch the affected modules turn
 * red. Drag the "coupling creep" slider to add shortcuts one at a time, use the presets, or put an interface in front of
 * the selected module to loosen it. The graph is illustrative teaching logic, not measured data.
 *
 * Registration: ISTW.register("coupling-ripple", function (root, ctx) {...}) runs when the page loads this file.
 */
/* Coupling ripple (IST 420, Week 8 Lecture A).
   A Pulse Fitness dependency graph of eight modules. The learner picks a module, picks a kind
   of change (internal or interface) and watches the change ripple to the modules that depend on
   it. A "coupling creep" slider walks the design from loose (dependencies only through public
   interfaces) to tight (dependencies that reach into internals), and a button puts an interface in
   front of the selected module. Ce, Ca and instability I = Ce / (Ca + Ce) are shown for every module.
   The graph, the edge kinds and the ripple rule are illustrative teaching logic, not measured data.
   No network, no libraries. */
// Wrap everything in a function that runs immediately so the model variables below stay private to this file.
(function () {
  "use strict";

  /* ------------------------------------------------------------------ model --- */
  // Drawing size (W by H) and the size of each module box (NW wide, NH high), all in SVG units.
  var W = 480, H = 244, NW = 138, NH = 46;
  // The eight Pulse Fitness modules (nodes of the dependency graph). x, y = position of the box (x is the box center,
  // y its top edge); layer = the architecture layer it belongs to, shown in the table.
  var NODES = [
    { id: "MemberApp", x: 76, y: 10, layer: "Human-computer interaction" },
    { id: "FrontDeskConsole", x: 404, y: 10, layer: "Human-computer interaction" },
    { id: "BookingService", x: 76, y: 100, layer: "Problem domain" },
    { id: "MembershipService", x: 240, y: 100, layer: "Problem domain" },
    { id: "ReportingService", x: 404, y: 100, layer: "Problem domain" },
    { id: "NotificationService", x: 76, y: 190, layer: "Physical architecture" },
    { id: "BookingRepository", x: 240, y: 190, layer: "Data management" },
    { id: "PaymentGateway", x: 404, y: 190, layer: "Physical architecture" }
  ];
  // Look-up table from module name to node. Also compute each node's center point (cx, cy) used for drawing arrows.
  var NODE = {};
  NODES.forEach(function (n) { n.cx = n.x; n.cy = n.y + NH / 2; NODE[n.id] = n; });

  /* Loose baseline: every dependency goes through a public interface (connascence of name or type). */
  // The loose starting design. Each edge means module a depends on module b. kind = the type of connascence
  // (how tightly the two are tied: "name" or "type" are the weakest forms); note = a plain-language reason.
  var BASE = [
    { a: "MemberApp", b: "BookingService", kind: "name", note: "MemberApp calls bookClass with named parameters" },
    { a: "FrontDeskConsole", b: "BookingService", kind: "name", note: "FrontDeskConsole calls checkIn and cancelBooking" },
    { a: "FrontDeskConsole", b: "MembershipService", kind: "name", note: "FrontDeskConsole calls isActive with a member id" },
    { a: "BookingService", b: "MembershipService", kind: "type", note: "BookingService asks whether the membership is active" },
    { a: "BookingService", b: "BookingRepository", kind: "name", note: "BookingService calls save and findBySession" },
    { a: "BookingService", b: "NotificationService", kind: "name", note: "BookingService calls notifyMember with a template name" },
    { a: "MembershipService", b: "PaymentGateway", kind: "type", note: "MembershipService calls charge with an amount and a token" },
    { a: "ReportingService", b: "BookingRepository", kind: "name", note: "ReportingService calls countBySession" }
  ];

  /* Each step of "coupling creep" adds a dependency or strengthens an existing one so that it
     reaches into internals. Strong edges carry the ripple of an internal change. */
  // The twelve "coupling creep" steps, applied in order by the slider. add: true means a new dependency is created;
  // otherwise an existing edge becomes strong. kind names the stronger form of connascence (meaning, position,
  // execution order, algorithm, value, timing).
  var MOVES = [
    { a: "FrontDeskConsole", b: "BookingRepository", add: true, kind: "meaning", note: "FrontDeskConsole reads the status column itself to draw the roster faster, so it must know that 3 means Waitlisted" },
    { a: "FrontDeskConsole", b: "BookingService", kind: "execution order", note: "FrontDeskConsole must call checkCapacity before confirm, in exactly that order" },
    { a: "MemberApp", b: "BookingRepository", add: true, kind: "meaning", note: "MemberApp shows a Waitlisted badge by reading the same status codes directly" },
    { a: "MemberApp", b: "BookingService", kind: "position", note: "MemberApp passes bookClass six positional arguments of similar types" },
    { a: "NotificationService", b: "BookingRepository", add: true, kind: "meaning", note: "NotificationService picks its wording from the raw status code" },
    { a: "ReportingService", b: "BookingService", add: true, kind: "algorithm", note: "ReportingService re-implements the waitlist ordering rule to draw its charts" },
    { a: "ReportingService", b: "BookingRepository", kind: "meaning", note: "ReportingService uses hand-written queries on the status column" },
    { a: "BookingService", b: "BookingRepository", kind: "meaning", note: "BookingService stores statuses as integer codes that the repository also interprets" },
    { a: "MembershipService", b: "BookingService", add: true, kind: "value", note: "MembershipService and BookingService each keep a copy of the monthly booking cap, so a change must be made twice" },
    { a: "BookingService", b: "MembershipService", kind: "algorithm", note: "BookingService repeats the tier rules instead of asking MembershipService" },
    { a: "FrontDeskConsole", b: "MembershipService", kind: "value", note: "FrontDeskConsole caches tier limits, so they must match the service" },
    { a: "MembershipService", b: "PaymentGateway", kind: "timing", note: "MembershipService must finish the charge before the gateway session times out" }
  ];

  /**
   * Build the list of edges for the current slider position.
   * Inputs: n = how many creep moves to apply, shield = map of module names that have an interface put in front of them.
   * Returns: array of edges {a, b, strong, kind, note}. A shielded module turns every strong edge into it back into a weak, name-only edge.
   */
  function buildEdges(n, shield) {
    var edges = BASE.map(function (e) { return { a: e.a, b: e.b, strong: false, kind: e.kind, note: e.note }; });
    for (var i = 0; i < n; i++) {
      var m = MOVES[i], found = null;
      edges.forEach(function (e) { if (e.a === m.a && e.b === m.b) found = e; });
      if (found) { found.strong = true; found.kind = m.kind; found.note = m.note; }
      else edges.push({ a: m.a, b: m.b, strong: true, kind: m.kind, note: m.note });
    }
    edges.forEach(function (e) {
      if (shield[e.b] && e.strong) { e.strong = false; e.kind = "name"; e.note = e.a + " now reaches " + e.b + " only through its public interface"; e.shielded = true; }
    });
    return edges;
  }

  /**
   * Compute coupling metrics per module from the edges. Ce (efferent) = how many distinct modules it depends on,
   * Ca (afferent) = how many distinct modules depend on it, I (instability) = Ce / (Ca + Ce), or null when it has no dependencies.
   * Returns a map from module name to {ce, ca, i}.
   */
  function metrics(edges) {
    var out = {};
    NODES.forEach(function (n) { out[n.id] = { ce: 0, ca: 0, i: null }; });
    var seen = {};
    edges.forEach(function (e) {
      var k = e.a + ">" + e.b;
      if (seen[k]) return;
      seen[k] = true;
      out[e.a].ce++; out[e.b].ca++;
    });
    NODES.forEach(function (n) {
      var m = out[n.id];
      m.i = (m.ce + m.ca) === 0 ? null : m.ce / (m.ca + m.ce);
    });
    return out;
  }

  // The ripple function follows the rule above. Input: the edges, the module that changes (start) and the kind of change
  // ("internal" or "interface"). It walks the graph breadth first, from a changed module to the modules that depend on it.
  // Returns: hit (set of affected modules), order (the order they were reached), hops (distance from start) and via (the edge used).
  /* Ripple rule. An interface change reaches every direct dependent. An internal change reaches
     only dependents that reach into internals (strong edges). A module forced to change adapts
     internally, so from there the ripple travels along strong edges only. */
  /**
   * Compute which modules must change when module start changes (see the rule above).
   */
  function ripple(edges, start, kind) {
    var hit = {}, order = [], hops = {}, via = {};
    hit[start] = true; hops[start] = 0;
    var queue = [start];
    while (queue.length) {
      var cur = queue.shift();
      edges.forEach(function (e) {
        if (e.b !== cur || hit[e.a]) return;
        // The change crosses this edge if it is strong, or if it is an interface change and the dependent is a direct dependent of the start module.
        var reaches = e.strong || (kind === "interface" && cur === start);
        if (!reaches) return;
        hit[e.a] = true; hops[e.a] = hops[cur] + 1; via[e.a] = e;
        order.push(e.a); queue.push(e.a);
      });
    }
    return { hit: hit, order: order, hops: hops, via: via };
  }

  /**
   * Format an instability value to two decimals, or "n/a" when it is undefined (null).
   */
  function fmt(x) { return x === null ? "n/a" : x.toFixed(2); }

  /* ----------------------------------------------------------------- widget --- */
  // Register the widget. The host calls this function with root (container) and ctx (helpers).
  ISTW.register("coupling-ripple", function (root, ctx) {
    // Shortcuts to the host helpers: el builds HTML elements, svg builds SVG elements.
    var el = ctx.el, svg = ctx.svg;
    // Widget styles (prefix cr-): controls, graph nodes (origin, hit, shielded, focus ring), edges (thin, thick, red), legend and table.
    ctx.css("coupling-ripple",
      ".cr-row{display:flex;flex-wrap:wrap;gap:.5rem .9rem;align-items:flex-end;margin:.5rem 0}" +
      ".cr-ctl{display:flex;flex-direction:column;gap:.15rem;font-size:.84rem;color:var(--ink-soft);min-width:0}" +
      ".cr-ctl input[type=range]{width:100%;min-width:9rem}" +
      ".cr-presets{display:flex;flex-wrap:wrap;gap:.35rem;margin:.4rem 0}" +
      ".cr-node rect{fill:var(--surface-2);stroke:var(--ink-soft);stroke-width:1.3}" +
      ".cr-node.cr-origin rect{fill:color-mix(in srgb,var(--accent) 22%,var(--surface));stroke:var(--accent);stroke-width:2.4}" +
      ".cr-node.cr-hit rect{fill:var(--incorrect-bg);stroke:var(--incorrect);stroke-width:2.2}" +
      ".cr-node.cr-shield rect{stroke-dasharray:5 3}" +
      ".cr-node{cursor:pointer}" +
      ".cr-node:focus{outline:none}" +
      ".cr-node:focus rect{stroke:var(--focus);stroke-width:3}" +
      ".cr-t{fill:var(--ink);font:600 11.5px \"Public Sans\",system-ui,sans-serif}" +
      ".cr-s{fill:var(--ink-soft);font:11px \"Public Sans\",system-ui,sans-serif}" +
      ".cr-e{fill:none;stroke:var(--ink-soft);stroke-width:1.2}" +
      ".cr-e.cr-strong{stroke-width:2.6}" +
      ".cr-e.cr-hot{stroke:var(--incorrect)}" +
      ".cr-ah{fill:var(--ink-soft)}" +
      ".cr-ah-hot{fill:var(--incorrect)}" +
      ".cr-legend{font-size:.78rem;color:var(--muted);margin:.3rem 0 0}" +
      ".cr-tbl{width:100%;border-collapse:collapse;font-size:.8rem;margin-top:.6rem}" +
      ".cr-tbl th,.cr-tbl td{border:1px solid var(--line);padding:.2rem .4rem;text-align:left}" +
      ".cr-tbl td.num,.cr-tbl th.num{text-align:right;font-variant-numeric:tabular-nums}" +
      ".cr-tbl tr.cr-trhit td{background:var(--incorrect-bg)}" +
      ".cr-tbl tr.cr-trorigin td{background:color-mix(in srgb,var(--accent) 16%,var(--surface))}" +
      ".cr-why{margin:.4rem 0 0;padding-left:1.1rem}" +
      ".cr-why li{margin:.2rem 0}");

    // Widget state: n = number of creep steps applied, sel = module being changed, kind = internal or interface change,
    // shield = modules that currently have an interface put in front of them.
    var state = { n: 0, sel: "BookingService", kind: "interface", shield: {} };

    root.appendChild(el("p", { "class": "widget-title", text: "Coupling ripple: change one Pulse Fitness module" }));
    root.appendChild(el("p", { "class": "widget-help",
      text: "Pick a module and a kind of change. Red modules must change too. Thick lines reach into another module's internals; thin lines use only its public interface. Drag the coupling creep slider to tighten the design one shortcut at a time, or press Put an interface in front to loosen the selected module." }));

    // Controls: a module drop-down, a kind-of-change drop-down and the creep slider. ctx.uid gives unique ids so each label is tied to its control.
    var selId = ctx.uid("cr-sel"), kindId = ctx.uid("cr-kind"), creepId = ctx.uid("cr-creep");
    var sel = el("select", { id: selId });
    NODES.forEach(function (n) { sel.appendChild(el("option", { value: n.id, text: n.id })); });
    sel.value = state.sel;
    sel.addEventListener("change", function () { state.sel = sel.value; render(); });

    var kindSel = el("select", { id: kindId });
    kindSel.appendChild(el("option", { value: "internal", text: "Internal change (implementation only)" }));
    kindSel.appendChild(el("option", { value: "interface", text: "Interface change (rename or new signature)" }));
    kindSel.value = state.kind;
    kindSel.addEventListener("change", function () { state.kind = kindSel.value; render(); });

    var creep = el("input", { type: "range", min: 0, max: MOVES.length, step: 1, value: 0, id: creepId });
    var creepVal = el("span", { "class": "widget-val", text: "0 of " + MOVES.length });
    creep.addEventListener("input", function () { state.n = Number(creep.value); render(); });

    /**
     * Set the slider and the state to n creep steps, then redraw.
     */
    function setCreep(n) { state.n = n; creep.value = n; render(); }

    // Preset buttons: all loose, all tight, put an interface in front of the selected module, and remove all interfaces.
    var presets = el("div", { "class": "cr-presets", role: "group", "aria-label": "Coupling presets" }, [
      ctx.button("Loose preset", function () { state.shield = {}; setCreep(0); }, { "class": "chipbtn" }),
      ctx.button("Tight preset", function () { state.shield = {}; setCreep(MOVES.length); }, { "class": "chipbtn" }),
      ctx.button("Put an interface in front of the selected module", function () { state.shield[state.sel] = true; render(); }, { "class": "chipbtn" }),
      ctx.button("Remove all interfaces", function () { state.shield = {}; render(); }, { "class": "chipbtn" })
    ]);

    var controls = el("div", { "class": "cr-row" }, [
      el("div", { "class": "cr-ctl" }, [el("label", { "for": selId, text: "Module to change" }), sel]),
      el("div", { "class": "cr-ctl" }, [el("label", { "for": kindId, text: "Kind of change" }), kindSel]),
      el("div", { "class": "cr-ctl" }, [el("label", { "for": creepId, text: "Coupling creep (loose to tight)" }), creep, creepVal])
    ]);

    // The SVG graph. Two arrowhead markers are defined once (normal and red) and reused by every edge.
    // Edges are drawn in a layer below the nodes.
    var drawing = svg("svg", { viewBox: "0 0 " + W + " " + H, role: "img",
      "aria-label": "Dependency graph of eight Pulse Fitness modules. Arrows point from a module to the module it depends on. The module you chose is outlined in the accent color and every module that must change as a result is shown in red." });
    var defs = svg("defs", null, [
      svg("marker", { id: "cr-ar-" + selId, viewBox: "0 0 10 10", refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: "auto" }, svg("path", { "class": "cr-ah", d: "M0 0L10 5L0 10Z" })),
      svg("marker", { id: "cr-arh-" + selId, viewBox: "0 0 10 10", refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: "auto" }, svg("path", { "class": "cr-ah-hot", d: "M0 0L10 5L0 10Z" }))
    ]);
    var edgeLayer = svg("g", null);
    var nodeLayer = svg("g", null);
    drawing.appendChild(defs); drawing.appendChild(edgeLayer); drawing.appendChild(nodeLayer);

    // Legend, live result area (announced to screen readers) and the table container, then put everything on the page.
    var legend = el("p", { "class": "cr-legend",
      text: "Arrow from A to B: A depends on B. Thick line: A reaches into B's internals. Thin line: A uses only B's public interface. Dashed outline: an interface has been put in front of that module." });
    var out = el("div", { "class": "widget-out", "aria-live": "polite" });
    var tableWrap = el("div", { "class": "cr-tablewrap" });

    root.appendChild(presets);
    root.appendChild(controls);
    root.appendChild(drawing);
    root.appendChild(legend);
    root.appendChild(out);
    root.appendChild(tableWrap);

    // Geometry helpers for arrows.
    /* geometry: leave a node's border toward a target point */
    /**
     * Find the point where a line from the center of node n toward (tx, ty) leaves the node's box.
     * It scales the direction vector until it hits either the left/right or top/bottom side, whichever comes first.
     * Returns {x, y}.
     */
    function border(n, tx, ty) {
      var dx = tx - n.cx, dy = ty - n.cy;
      if (dx === 0 && dy === 0) return { x: n.cx, y: n.cy };
      var sx = dx ? (NW / 2) / Math.abs(dx) : Infinity;
      var sy = dy ? (NH / 2) / Math.abs(dy) : Infinity;
      var t = Math.min(sx, sy);
      return { x: n.cx + dx * t, y: n.cy + dy * t };
    }

    /**
     * Build the curved SVG path for edge e. Pairs of edges that go in both directions are bent slightly apart (9 units), and the
     * ReportingService to BookingService edge is bent by 38 so it does not cross a box. The path is a quadratic curve (M start Q control end)
     * whose control point is pushed sideways from the midpoint. Returns the path string.
     */
    function edgePath(e, edges) {
      var A = NODE[e.a], B = NODE[e.b];
      var reciprocal = edges.some(function (o) { return o.a === e.b && o.b === e.a; });
      var mx = (A.cx + B.cx) / 2, my = (A.cy + B.cy) / 2;
      var dx = B.cx - A.cx, dy = B.cy - A.cy, len = Math.sqrt(dx * dx + dy * dy) || 1;
      var nx = -dy / len, ny = dx / len;
      var bend = 0;
      if (reciprocal) bend = (e.a < e.b ? 1 : -1) * 9;
      if (e.a === "ReportingService" && e.b === "BookingService") bend = -38;
      var cx = mx + nx * 2 * bend, cy = my + ny * 2 * bend;
      var s = border(A, cx, cy), t = border(B, cx, cy);
      return "M" + s.x.toFixed(1) + " " + s.y.toFixed(1) + " Q" + cx.toFixed(1) + " " + cy.toFixed(1) + " " + t.x.toFixed(1) + " " + t.y.toFixed(1);
    }

    /**
     * Redraw everything from the current state: edges, nodes, the result text and the table of every module.
     */
    function render() {
      var edges = buildEdges(state.n, state.shield);
      var met = metrics(edges);
      var rp = ripple(edges, state.sel, state.kind);
      var nHit = Object.keys(rp.hit).length;

      creepVal.textContent = state.n + " of " + MOVES.length;
      creep.setAttribute("aria-valuetext", state.n + " of " + MOVES.length + " shortcuts added");

      ctx.clear(edgeLayer);
      edges.forEach(function (e) {
        // An edge is drawn red (hot) when it is the exact edge through which the ripple reached its source module.
        var hot = rp.hit[e.a] && rp.hit[e.b] && rp.via[e.a] === e;
        edgeLayer.appendChild(svg("path", {
          "class": "cr-e" + (e.strong ? " cr-strong" : "") + (hot ? " cr-hot" : ""),
          d: edgePath(e, edges),
          "marker-end": "url(#" + (hot ? "cr-arh-" : "cr-ar-") + selId + ")"
        }));
      });

      ctx.clear(nodeLayer);
      NODES.forEach(function (n) {
        var isOrigin = n.id === state.sel, isHit = !isOrigin && rp.hit[n.id];
        var cls = "cr-node" + (isOrigin ? " cr-origin" : "") + (isHit ? " cr-hit" : "") + (state.shield[n.id] ? " cr-shield" : "");
        var m = met[n.id];
        var tag = isOrigin ? "changed" : isHit ? "must change" : "unaffected";
        // Each node is keyboard-focusable and acts like a button: click, Enter or Space chooses it as the module to change.
        var g = svg("g", { "class": cls, tabindex: 0, role: "button",
          "aria-label": n.id + ", I " + fmt(m.i) + ", " + tag + ". Press to choose this module.", "aria-pressed": String(isOrigin) }, [
          svg("rect", { x: n.x - NW / 2, y: n.y, width: NW, height: NH, rx: 7 }),
          svg("text", { "class": "cr-t", x: n.cx, y: n.y + 19, "text-anchor": "middle", text: n.id }),
          svg("text", { "class": "cr-s", x: n.cx, y: n.y + 36, "text-anchor": "middle", text: "I " + fmt(m.i) + " · " + tag })
        ]);
        g.addEventListener("click", function () { state.sel = n.id; sel.value = n.id; render(); });
        g.addEventListener("keydown", function (ev) {
          if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); state.sel = n.id; sel.value = n.id; render(); }
        });
        nodeLayer.appendChild(g);
      });

      // Result text: how many modules must change, and for each one the hop number, the reason and the form of connascence.
      /* result text */
      ctx.clear(out);
      var kindWords = state.kind === "interface" ? "an interface change" : "an internal change";
      var head = el("div", null, [el("b", { text: "Changing " + state.sel + " (" + kindWords + "): " + nHit + " of " + NODES.length + " modules must change." })]);
      out.appendChild(head);
      var ul = el("ul", { "class": "cr-why" });
      if (!rp.order.length) {
        ul.appendChild(el("li", { text: state.kind === "internal"
          ? "Nothing else has to change. Every dependent talks to " + state.sel + " only through its public interface, so the implementation can change freely."
          : "Nothing else has to change, because no module depends on " + state.sel + "." }));
      } else {
        rp.order.forEach(function (id) {
          var e = rp.via[id];
          ul.appendChild(el("li", { text: id + " must change (hop " + rp.hops[id] + "): " + e.note + ". That is connascence of " + e.kind + ", a " + (e.strong ? "strong" : "weak") + " form." }));
        });
      }
      out.appendChild(ul);
      var sm = met[state.sel];
      out.appendChild(el("div", null, "Selected module: Ce " + sm.ce + " (it depends on " + sm.ce + " modules), Ca " + sm.ca + " (" + sm.ca + " modules depend on it), instability I " + fmt(sm.i) +
        (sm.i === null ? " (no dependencies at all, so the ratio is undefined)." : ".")));
      if (state.n > 0) {
        var last = MOVES[state.n - 1];
        out.appendChild(el("div", null, "Latest shortcut (step " + state.n + "): " + last.note + " (connascence of " + last.kind + ")."));
      }

      // Table with Ce, Ca, instability and the result for every module.
      /* table of every module */
      ctx.clear(tableWrap);
      var rows = NODES.map(function (n) {
        var m = met[n.id];
        var tr = el("tr", { "class": n.id === state.sel ? "cr-trorigin" : (rp.hit[n.id] ? "cr-trhit" : "") }, [
          el("td", { text: n.id }), el("td", { text: n.layer }),
          el("td", { "class": "num", text: String(m.ce) }), el("td", { "class": "num", text: String(m.ca) }),
          el("td", { "class": "num", text: fmt(m.i) }),
          el("td", { text: n.id === state.sel ? "changed" : (rp.hit[n.id] ? "must change" : "unaffected") })]);
        return tr;
      });
      var tbl = el("table", { "class": "cr-tbl" }, [
        el("caption", { "class": "cr-legend", text: "Every module: Ce counts distinct modules it depends on, Ca counts distinct modules that depend on it, and I = Ce / (Ca + Ce)." }),
        el("thead", null, el("tr", null, [
          el("th", { text: "Module" }), el("th", { text: "Layer" }), el("th", { "class": "num", text: "Ce" }),
          el("th", { "class": "num", text: "Ca" }), el("th", { "class": "num", text: "I" }), el("th", { text: "Result" })])),
        el("tbody", null, rows)]);
      tableWrap.appendChild(tbl);
    }

    // Draw the first view.
    render();
  });
})();
