/* Code sketch beside UML (IST 420, Week 10 Lecture B).
   Three Pulse Fitness workshop cases, each shown two ways (with the pattern, and without it):
     1. Usage report across two systems: Adapter and Factory.
     2. Report request with many options: Builder.
     3. Who is next on the waitlist: a plain comparator, or a Strategy.
   Click a part chip (or a box in the UML) to light up the UML element and the code lines that realize it.
   The edit-count model is deliberately simple: it counts the places a programmer must edit when a new
   variant arrives, and it ignores readability and testing. The class and method names are illustrations;
   the case packet does not name them. No network, no libraries. */
ISTW.register("code-uml-sidebyside", function (root, ctx) {
  var el = ctx.el, svg = ctx.svg;

  ctx.css("code-uml-sidebyside",
    ".cs-wrap{display:flex;flex-wrap:wrap;gap:.8rem;margin:.6rem 0}" +
    ".cs-col{flex:1 1 17rem;min-width:0}" +
    ".cs-h{font-size:.72rem;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);margin:0 0 .3rem}" +
    ".cs-chips{display:flex;flex-wrap:wrap;gap:.3rem;margin:.4rem 0}" +
    ".cs-prob{font-size:.92rem;color:var(--ink);margin:.3rem 0 .5rem}" +
    ".cs-box{fill:var(--surface-2);stroke:var(--ink-soft);stroke-width:1.2;cursor:pointer}" +
    ".cs-note{fill:var(--partial-bg);stroke:var(--partial);stroke-width:1.2;cursor:pointer}" +
    ".cs-on{fill:color-mix(in srgb,var(--accent) 18%,var(--surface));stroke:var(--accent);stroke-width:2}" +
    ".cs-ln{fill:none;stroke:var(--ink-soft);stroke-width:1.3}" +
    ".cs-dash{fill:none;stroke:var(--ink-soft);stroke-width:1.3;stroke-dasharray:5 3}" +
    ".cs-ah{fill:none;stroke:var(--ink-soft);stroke-width:1.3}" +
    ".cs-th{fill:var(--surface);stroke:var(--ink-soft);stroke-width:1.3}" +
    ".cs-t{fill:var(--ink);font:700 11px system-ui,sans-serif;pointer-events:none}" +
    ".cs-m{fill:var(--ink);font:10px ui-monospace,Menlo,monospace;pointer-events:none}" +
    ".cs-s{fill:var(--muted);font:10px system-ui,sans-serif;pointer-events:none}" +
    ".cs-code{background:var(--code-bg);color:var(--code-ink);border-radius:8px;padding:.5rem 0;font:11px/1.5 ui-monospace,Menlo,monospace;overflow-x:auto;margin:0}" +
    ".cs-line{display:block;white-space:pre;padding:0 .7rem;border-left:3px solid transparent;cursor:pointer;min-height:1.5em}" +
    ".cs-line.cs-hl{background:color-mix(in srgb,var(--accent) 20%,var(--code-bg));border-left-color:var(--accent)}" +
    ".cs-no{color:var(--muted);display:inline-block;width:1.8em;user-select:none}" +
    ".cs-cost{margin:.6rem 0 0;padding:.6rem .8rem;border-radius:8px;border:1px solid var(--line);background:var(--surface-2);font-size:.88rem;color:var(--ink-soft)}" +
    ".cs-cost.cs-good{border-color:var(--correct);background:var(--correct-bg)}" +
    ".cs-cost.cs-warn{border-color:var(--partial);background:var(--partial-bg)}");

  /* ---------------------------------------------------------------- data */
  function B(id, parts, x, y, w, name, lines, stereo, kind) {
    var n = lines ? lines.length : 0;
    return { id: id, parts: parts, x: x, y: y, w: w, name: name, lines: lines || [], stereo: stereo, kind: kind || "box",
             h: 24 + (stereo ? 12 : 0) + (n ? n * 14 + 8 : 0) };
  }
  function N(id, parts, x, y, w, lines) {
    return { id: id, parts: parts, x: x, y: y, w: w, name: "", lines: lines, kind: "note", h: lines.length * 14 + 12 };
  }
  function L(t, p) { return { t: t, p: p || null }; }

  var SCEN = [
    {
      id: "usage", label: "1. Usage report across two systems (Factory and Adapter)",
      problem: "During the phased conversion, corporate wants one utilization report, but a studio that has not cut over still keeps its bookings in ClassSpot.",
      unit: "usage source", sites: 3, patCost: 2, struct: "3 extra types: the interface, the adapter and the factory",
      views: {
        pattern: {
          h: 262,
          boxes: [
            B("runner", ["client"], 22, 8, 110, "ReportRunner"),
            B("src", ["iface"], 162, 8, 220, "UsageSource", ["+ usageFor(s, from, to)"], "interface"),
            B("pb", ["pbms"], 22, 100, 140, "PbmsUsageSource"),
            B("ad", ["adapter"], 182, 100, 200, "ClassSpotUsageAdapter", ["- client : ClassSpotClient"]),
            B("fa", ["factory"], 22, 190, 140, "UsageSourceFactory", ["+ forStudio(s, day)"]),
            B("cl", ["adaptee"], 182, 190, 200, "ClassSpotClient", ["+ fetchStats(code, from, to)"], "vendor")
          ],
          edges: [
            { t: "use", p: [[132, 20], [162, 20]] },
            { t: "dep", p: [[22, 16], [8, 16], [8, 213], [22, 213]] },
            { t: "real", p: [[92, 100], [92, 78], [200, 78], [200, 66]] },
            { t: "real", p: [[282, 100], [282, 66]] },
            { t: "use", p: [[282, 146], [282, 190]] },
            { t: "dep", p: [[92, 190], [92, 124]], lab: [98, 160, "creates"] },
            { t: "dep", p: [[162, 200], [200, 146]] }
          ],
          parts: [
            { id: "client", label: "Client", why: "ReportRunner knows only the interface and the factory. It never names ClassSpot." },
            { id: "iface", label: "Interface", why: "UsageSource is the contract both sources promise to keep. Its postcondition must hold for the weaker source, ClassSpot." },
            { id: "pbms", label: "PBMS source", why: "Reads Booking and ClassSession from the new system. It is the normal case once a studio has cut over." },
            { id: "adapter", label: "Adapter", why: "Translates ClassSpot rows into ClassUsage. It is the only class that knows ClassSpot's shape." },
            { id: "adaptee", label: "Vendor client", why: "The existing, incompatible class. We do not change it; the adapter holds it." },
            { id: "factory", label: "Factory", why: "Chooses the source for a studio and a day, using the studio's cutover date. The choice lives in one place." },
            { id: "contract", label: "Contract", why: "A require line for the precondition. Writing the postcondition exposes that ClassSpot can overfill a class, so the interface must say how an over-capacity row is reported." }
          ],
          code: [
            L("interface UsageSource {", "iface"),
            L("  List<ClassUsage> usageFor(Studio s,", "iface"),
            L("                            DateTime from, DateTime to);", "iface"),
            L("}", "iface"),
            L("class PbmsUsageSource implements UsageSource { ... }", "pbms"),
            L(""),
            L("class ClassSpotUsageAdapter implements UsageSource {", "adapter"),
            L("  private ClassSpotClient client;", "adaptee"),
            L("  List<ClassUsage> usageFor(Studio s, DateTime from,", "adapter"),
            L("                            DateTime to) {", "adapter"),
            L("    require(!from.isAfter(to));", "contract"),
            L("    var raw = client.fetchStats(s.code(), from, to);", "adaptee"),
            L("    return raw.stream().map(this::toUsage).toList();", "adapter"),
            L("  }"),
            L("}"),
            L(""),
            L("class UsageSourceFactory {", "factory"),
            L("  UsageSource forStudio(Studio s, DateTime day) {", "factory"),
            L("    return day.isBefore(s.cutoverDate())", "factory"),
            L("        ? new ClassSpotUsageAdapter(client) : pbms;", "factory"),
            L("  }", "factory"),
            L("}", "factory"),
            L(""),
            L("// inside ReportRunner", "client"),
            L("var src = factory.forStudio(s, req.from());", "client"),
            L("rows.addAll(src.usageFor(s, req.from(), req.to()));", "client")
          ]
        },
        plain: {
          h: 200,
          boxes: [
            B("runner", ["client"], 22, 8, 140, "ReportRunner"),
            N("note", ["branch"], 22, 70, 170, ["if (day before cutover)", "   use ClassSpot", "else use PBMS"]),
            B("pb", ["pbms"], 22, 150, 150, "PbmsRepository"),
            B("cl", ["vendor"], 222, 150, 150, "ClassSpotClient", null, "vendor")
          ],
          edges: [
            { t: "use", p: [[60, 32], [60, 150]] },
            { t: "use", p: [[140, 32], [140, 50], [297, 50], [297, 150]] },
            { t: "dep", p: [[107, 58], [107, 70]] }
          ],
          parts: [
            { id: "client", label: "Client", why: "The runner now depends on two concrete classes, one of them a vendor class." },
            { id: "branch", label: "The branch", why: "The same if and else must be copied wherever the choice matters: the screen, the export and the corporate roll-up." },
            { id: "vendor", label: "Vendor code", why: "ClassSpot's data shape leaks into the report logic, so a vendor change reaches the runner." },
            { id: "pbms", label: "PBMS code", why: "Fine on its own. The trouble is that the runner must know both worlds." }
          ],
          code: [
            L("// ReportRunner, without the pattern"),
            L("for (Studio s : req.studios()) {", "client"),
            L("  if (req.from().isBefore(s.cutoverDate())) {", "branch"),
            L("    var raw = classSpot.fetchStats(s.code(),", "vendor"),
            L("                                   req.from(), req.to());", "vendor"),
            L("    rows.addAll(convertClassSpotRows(raw));", "vendor"),
            L("  } else {", "branch"),
            L("    rows.addAll(pbmsRepo.usageFor(s, req.from(),", "pbms"),
            L("                                  req.to()));", "pbms"),
            L("  }", "branch"),
            L("}", "client"),
            L("// the same if and else is copied into the export", "branch"),
            L("// and into the corporate roll-up", "branch")
          ]
        }
      }
    },
    {
      id: "builder", label: "2. Report request with many options (Builder)",
      problem: "The corporate ops lead wants fill rate, no-show rate and equipment downtime, for some or all studios, over a date range, grouped by studio or by week.",
      unit: "report option", sites: 3, patCost: 1, struct: "2 extra types: the builder and the immutable request",
      views: {
        pattern: {
          h: 236,
          boxes: [
            B("scr", ["client"], 22, 8, 120, "ReportScreen"),
            B("bld", ["builder", "steps", "build"], 180, 8, 202, "UtilizationReportBuilder",
              ["+ dateRange(from, to) : Builder", "+ metrics(set) : Builder", "+ groupBy(g) : Builder", "+ build() : ReportRequest"]),
            B("req", ["product"], 180, 150, 202, "ReportRequest",
              ["- from, to : DateTime", "- studios : List<Studio>", "- metrics : Set<Metric>"]),
            N("inv", ["invariant"], 22, 160, 146, ["inv: from <= to", "and metrics->notEmpty()"])
          ],
          edges: [
            { t: "use", p: [[142, 20], [180, 20]] },
            { t: "dep", p: [[281, 96], [281, 150]], lab: [287, 128, "creates"] },
            { t: "dep", p: [[168, 185], [180, 185]] }
          ],
          parts: [
            { id: "client", label: "Client", why: "The screen names each option it cares about and skips the rest." },
            { id: "steps", label: "Named steps", why: "Each setter returns the builder, so calls chain and read like a sentence. No positional arguments to swap." },
            { id: "builder", label: "Builder defaults", why: "All studios, grouped by studio: defaults live here, so callers that do not care never mention them." },
            { id: "build", label: "build()", why: "The one place that checks everything, so one failure message can list every problem." },
            { id: "invariant", label: "Invariant", why: "The request object may exist only in a valid state: from is not after to, and at least one metric." },
            { id: "product", label: "Product", why: "ReportRequest has no setters. Once built, it cannot become invalid." }
          ],
          code: [
            L("var req = new UtilizationReportBuilder()", "client"),
            L("    .dateRange(from, to)", "steps"),
            L("    .metrics(FILL_RATE, NO_SHOW_RATE)", "steps"),
            L("    .groupBy(BY_STUDIO)", "steps"),
            L("    .build();", "build"),
            L(""),
            L("class UtilizationReportBuilder {", "builder"),
            L("  private Set<Studio> studios = ALL_STUDIOS;", "builder"),
            L("  private Grouping group = BY_STUDIO;", "builder"),
            L("  ReportRequest build() {", "build"),
            L("    if (from == null || to == null) fail(\"range\");", "invariant"),
            L("    if (from.isAfter(to)) fail(\"from after to\");", "invariant"),
            L("    if (metrics.isEmpty()) fail(\"no metric\");", "invariant"),
            L("    return new ReportRequest(from, to, studios,", "product"),
            L("                             metrics, group);", "product"),
            L("  }"),
            L("}")
          ]
        },
        plain: {
          h: 150,
          boxes: [
            B("scr", ["client"], 22, 8, 120, "ReportScreen"),
            B("req", ["ctor"], 160, 8, 222, "ReportRequest", ["+ ReportRequest(from, to, studios,", "    metrics, group, format,", "    includeDowntime)"])
          ],
          edges: [{ t: "use", p: [[142, 20], [160, 20]] }],
          parts: [
            { id: "client", label: "Client", why: "Every call site passes seven values in the right order, and null means different things for different parameters." },
            { id: "ctor", label: "Constructor", why: "Validation and assignment are mixed together, and adding an eighth parameter breaks every existing call." },
            { id: "smell", label: "The null", why: "Which null means all studios, and which means none? Only the author knows. This is connascence of meaning." }
          ],
          code: [
            L("var req = new ReportRequest(from, to, null,", "client"),
            L("        metricsOrNull, BY_STUDIO, null, true);", "client"),
            L("// which null means all studios?", "smell"),
            L(""),
            L("class ReportRequest {", "ctor"),
            L("  ReportRequest(DateTime from, DateTime to,", "ctor"),
            L("      Set<Studio> studios, Set<Metric> metrics,", "ctor"),
            L("      Grouping g, Format f, boolean downtime) {", "ctor"),
            L("    // checks and assignments tangled together", "ctor"),
            L("  }", "ctor"),
            L("}", "ctor")
          ]
        }
      }
    },
    {
      id: "order", label: "3. Who is next on the waitlist (plain comparator or Strategy)",
      problem: "When a seat opens, the system promotes the next waitlisted member. The case packet says Elite members get priority on the waitlist and gives no second rule.",
      unit: "promotion order", sites: 2, patCost: 2, struct: "3 extra types: the interface and two orders",
      start: "plain",
      views: {
        plain: {
          h: 130,
          boxes: [
            B("svc", ["method"], 22, 8, 200, "ClassSession", ["+ nextInLine() : Booking"]),
            N("rule", ["rule"], 22, 76, 230, ["order: tier rank (Elite first),", "then createdAt, earliest first"])
          ],
          edges: [{ t: "dep", p: [[122, 54], [122, 76]] }],
          parts: [
            { id: "method", label: "One method", why: "The rule sits in one named operation, nextInLine. That is what keeps the Strategy option cheap to buy later." },
            { id: "rule", label: "The rule", why: "A single comparison: tier rank first, then arrival time. Both facts are already in the model." },
            { id: "tripwire", label: "Tripwire", why: "Write down what would make you refactor: a second ordering that a real stakeholder asks for. Until then, no interface." }
          ],
          code: [
            L("public Booking nextInLine() {", "method"),
            L("  return waitingBookings().stream()", "method"),
            L("      .min(Comparator", "rule"),
            L("        .comparing((Booking b) -> b.member().tierRank())", "rule"),
            L("        .thenComparing(Booking::createdAt))", "rule"),
            L("      .orElse(null);", "method"),
            L("}", "method"),
            L("// TRIPWIRE: a second ordering requested by a studio", "tripwire"),
            L("// manager means: extract an interface here", "tripwire")
          ]
        },
        pattern: {
          h: 232,
          boxes: [
            B("svc", ["client"], 22, 8, 150, "ClassSession", ["- order : PromotionOrder"]),
            B("ifc", ["iface"], 200, 8, 182, "PromotionOrder", ["+ next(waiting) : Booking"], "interface"),
            B("t1", ["impl"], 100, 140, 120, "TierThenTime"),
            B("t2", ["impl"], 240, 140, 142, "FirstComeFirstServed"),
            N("reg", ["register"], 22, 190, 270, ["new ClassSession(.., new TierThenTime())"])
          ],
          edges: [
            { t: "use", p: [[172, 20], [200, 20]] },
            { t: "real", p: [[160, 140], [160, 100], [291, 100], [291, 70]] },
            { t: "real", p: [[311, 140], [311, 70]] }
          ],
          parts: [
            { id: "iface", label: "Interface", why: "One operation, next(waiting). It is the seam where orders plug in." },
            { id: "impl", label: "Orders", why: "Each order is a class you can test alone. FirstComeFirstServed is hypothetical: nobody has asked for it." },
            { id: "client", label: "Client", why: "ClassSession holds a PromotionOrder and calls it from nextInLine. It no longer knows how the choice is made." },
            { id: "register", label: "Registration", why: "Somebody must still pick the order. That choice moves to one line at startup." }
          ],
          code: [
            L("interface PromotionOrder {", "iface"),
            L("  Booking next(List<Booking> waiting);", "iface"),
            L("}", "iface"),
            L("class TierThenTime implements PromotionOrder {", "impl"),
            L("  public Booking next(List<Booking> w) { ... }", "impl"),
            L("}", "impl"),
            L("class FirstComeFirstServed implements PromotionOrder {", "impl"),
            L("  public Booking next(List<Booking> w) { ... }", "impl"),
            L("}", "impl"),
            L("class ClassSession {", "client"),
            L("  private final PromotionOrder order;", "client"),
            L("  // nextInLine() calls order.next(waiting)", "client"),
            L("}", "client"),
            L("new ClassSession(.., new TierThenTime());", "register")
          ]
        }
      }
    }
  ];

  /* ---------------------------------------------------------------- state */
  var st = { s: 0, view: "pattern", part: null, k: 0, sites: SCEN[0].sites };

  var title = el("p", { "class": "widget-title", text: "Code beside UML: what does each box turn into?" });
  var help = el("p", { "class": "widget-help", text: "Pick a case. Select a part chip, a UML box or a code line to see how they match. Then press the new variant button and compare the edits with and without the pattern." });
  var sel = el("select", { "aria-label": "Workshop case" });
  SCEN.forEach(function (sc, i) { sel.appendChild(el("option", { value: String(i), text: sc.label })); });
  var viewBtn = ctx.button("", function () {
    st.view = st.view === "pattern" ? "plain" : "pattern";
    st.part = null; render();
  }, { "aria-pressed": "false" });
  var slider = ctx.slider("Places in the program that need the choice", 1, 5, st.sites, function (v) { st.sites = v; cost(); });
  var addBtn = ctx.button("A new variant arrives", function () { st.k += 1; cost(); });
  var resetBtn = ctx.button("Reset count", function () { st.k = 0; cost(); });
  var prob = el("p", { "class": "cs-prob" });
  var chips = el("div", { "class": "cs-chips", role: "group", "aria-label": "Parts" });
  var umlHost = el("div");
  var codeHost = el("div");
  var out = el("div", { "class": "widget-out", "aria-live": "polite" });
  var costOut = el("div", { "class": "cs-cost", "aria-live": "polite" });

  var mid = ctx.uid("csm");

  function cur() { return SCEN[st.s]; }
  function view() { return cur().views[st.view]; }

  function inPart(parts) { return !!st.part && parts.indexOf(st.part) >= 0; }

  function drawUml(v) {
    ctx.clear(umlHost);
    var s = svg("svg", { viewBox: "0 0 400 " + v.h, role: "img", "aria-label": "UML sketch for the selected case and view" });
    var defs = svg("defs");
    defs.appendChild(svg("marker", { id: mid + "o", viewBox: "0 0 10 10", refX: 9, refY: 5, markerWidth: 9, markerHeight: 9, orient: "auto" },
      svg("path", { "class": "cs-ah", d: "M1 1L9 5L1 9" })));
    defs.appendChild(svg("marker", { id: mid + "t", viewBox: "0 0 12 12", refX: 11, refY: 6, markerWidth: 11, markerHeight: 11, orient: "auto" },
      svg("path", { "class": "cs-th", d: "M1 1L11 6L1 11Z" })));
    s.appendChild(defs);
    v.edges.forEach(function (e) {
      var d = "M" + e.p.map(function (q) { return q[0] + " " + q[1]; }).join(" L");
      var attrs = { "class": e.t === "use" ? "cs-ln" : "cs-dash", d: d };
      attrs["marker-end"] = "url(#" + mid + (e.t === "real" ? "t" : "o") + ")";
      if (e.t === "real") attrs["class"] = "cs-dash";
      s.appendChild(svg("path", attrs));
      if (e.lab) s.appendChild(svg("text", { "class": "cs-s", x: e.lab[0], y: e.lab[1], text: e.lab[2] }));
    });
    v.boxes.forEach(function (b) {
      var on = inPart(b.parts);
      var g = svg("g", { "data-box": b.id });
      g.appendChild(svg("rect", { "class": (b.kind === "note" ? "cs-note" : "cs-box") + (on ? " cs-on" : ""), x: b.x, y: b.y, width: b.w, height: b.h, rx: b.kind === "note" ? 2 : 4 }));
      var y = b.y;
      if (b.kind === "note") {
        b.lines.forEach(function (t, i) { g.appendChild(svg("text", { "class": "cs-m", x: b.x + 8, y: b.y + 16 + i * 14, text: t })); });
      } else {
        if (b.stereo) { g.appendChild(svg("text", { "class": "cs-s", x: b.x + b.w / 2, y: y + 12, "text-anchor": "middle", text: "«" + b.stereo + "»" })); y += 12; }
        g.appendChild(svg("text", { "class": "cs-t", x: b.x + b.w / 2, y: y + 16, "text-anchor": "middle", text: b.name }));
        if (b.lines.length) {
          g.appendChild(svg("line", { "class": "cs-ln", x1: b.x, y1: y + 24, x2: b.x + b.w, y2: y + 24 }));
          b.lines.forEach(function (t, i) { g.appendChild(svg("text", { "class": "cs-m", x: b.x + 6, y: y + 38 + i * 14, text: t })); });
        }
      }
      g.addEventListener("click", function () { choose(b.parts[0]); });
      s.appendChild(g);
    });
    umlHost.appendChild(s);
  }

  function drawCode(v) {
    ctx.clear(codeHost);
    var pre = el("pre", { "class": "cs-code", "aria-label": "Code sketch" });
    v.code.forEach(function (ln, i) {
      var span = el("span", { "class": "cs-line" + (st.part && ln.p === st.part ? " cs-hl" : ""), "data-n": String(i + 1) },
        [el("span", { "class": "cs-no", text: String(i + 1) }), ln.t]);
      span.addEventListener("click", function () { if (ln.p) choose(ln.p); });
      pre.appendChild(span);
    });
    codeHost.appendChild(pre);
  }

  function lineRange(v, p) {
    var first = -1, last = -1, n = 0;
    v.code.forEach(function (ln, i) { if (ln.p === p) { if (first < 0) first = i + 1; last = i + 1; n++; } });
    if (first < 0) return "no code lines in this view";
    return first === last ? "line " + first : "lines " + first + " to " + last;
  }

  function choose(p) {
    st.part = (st.part === p) ? null : p;
    render(true);
  }

  function say() {
    var v = view();
    if (!st.part) { out.textContent = "Select a part to see its UML box and its code lines."; return; }
    var info = null;
    v.parts.forEach(function (q) { if (q.id === st.part) info = q; });
    if (!info) { out.textContent = "Select a part to see its UML box and its code lines."; return; }
    var inUml = v.boxes.some(function (b) { return b.parts.indexOf(st.part) >= 0; });
    out.textContent = info.label + ". UML: " + (inUml ? "the highlighted box" : "no box, it lives in the contract or the text") +
      ". Code: " + lineRange(v, st.part) + ". " + info.why;
  }

  function cost() {
    var sc = cur();
    var naive = st.k * st.sites, pat = st.k * sc.patCost;
    var msg = "Model: each new " + sc.unit + " touches every place that needs the choice when you branch by hand (" + st.sites +
      " place" + (st.sites === 1 ? "" : "s") + "), and adds " + sc.patCost + " edit" + (sc.patCost === 1 ? "" : "s") + " with the pattern. Up front, the pattern adds " + sc.struct + ". ";
    var cls = "cs-cost";
    if (st.k === 0) {
      msg += "No new variant yet, so the pattern has only cost so far.";
    } else {
      msg += "After " + st.k + " new " + sc.unit + (st.k === 1 ? "" : "s") + ": " + naive + " edit" + (naive === 1 ? "" : "s") + " by hand, " + pat + " with the pattern. ";
      if (pat < naive) { msg += "The pattern is ahead on edits."; cls += " cs-good"; }
      else if (pat === naive) { msg += "Edits are equal, so the extra structure has bought nothing yet."; cls += " cs-warn"; }
      else { msg += "Plain code is cheaper. The pattern is not paying for itself."; cls += " cs-warn"; }
    }
    costOut.setAttribute("class", cls);
    costOut.textContent = msg;
  }

  function render(keepChips) {
    var sc = cur(), v = view();
    prob.textContent = "Problem: " + sc.problem;
    viewBtn.textContent = st.view === "pattern" ? "Showing: with the pattern. Switch to plain code" : "Showing: plain code. Switch to the pattern";
    viewBtn.setAttribute("aria-pressed", String(st.view === "pattern"));
    ctx.clear(chips);
    v.parts.forEach(function (q) {
      var b = ctx.button(q.label, function () { choose(q.id); }, { "aria-pressed": String(st.part === q.id), "class": "chipbtn" });
      chips.appendChild(b);
    });
    drawUml(v); drawCode(v); say(); cost();
  }

  sel.addEventListener("change", function () {
    st.s = Number(sel.value) || 0;
    st.view = cur().start || "pattern";
    st.part = null; st.k = 0; st.sites = cur().sites;
    var inp = slider.querySelector("input");
    if (inp) { inp.value = st.sites; var o = slider.querySelector(".widget-val"); if (o) o.textContent = String(st.sites); }
    render();
  });

  root.appendChild(el("div", null, [
    title, help,
    el("div", { "class": "widget-controls" }, [el("label", null, ["Case ", sel]), viewBtn]),
    prob, chips,
    el("div", { "class": "cs-wrap" }, [
      el("div", { "class": "cs-col" }, [el("p", { "class": "cs-h", text: "UML sketch" }), umlHost]),
      el("div", { "class": "cs-col" }, [el("p", { "class": "cs-h", text: "Code sketch (Java style, illustrative)" }), codeHost])
    ]),
    out,
    el("div", { "class": "widget-controls" }, [slider, addBtn, resetBtn]),
    costOut
  ]));
  render();
});
