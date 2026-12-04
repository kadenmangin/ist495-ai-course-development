/*
 * code-uml-sidebyside.js: see a design pattern in UML and in code at the same time (IST 420, Week 10 Lecture B).
 *
 * What it teaches: a design pattern (Factory, Strategy, Observer, Adapter or Facade) adds structure that pays off only when there are enough
 * places and variants. The student sees the UML structure beside a code sketch, and watches both change when the pattern is switched on or off.
 *
 * How a student uses it: choose one of five Pulse Fitness design problems, press the pattern button to switch the pattern on and off, tick
 * "Add the next variant" to highlight exactly what has to change in the diagram and the code, and use two sliders to set how many places use the thing
 * and how many variants exist. A small cost model counts touch points and gives a verdict. The model is illustrative, not measured.
 *
 * Registration: ISTW.register("code-uml-sidebyside", function (root, ctx) {...}) runs when the page loads this file.
 */
/* Code beside UML: switch a design pattern on and off (IST 420, Week 10 Lecture B).
   Five Pulse Fitness design problems from the lecture workshop (report factory, waitlist promotion
   strategy, equipment observer, ClassSpot adapter, check-in facade). For each one the learner sees a UML
   structure beside a code sketch, switches the pattern on and off, and watches both change together.
   A checkbox adds the NEXT variant (a new report kind, rule, reaction, record shape or step) and
   highlights exactly what has to change in the diagram and in the code. Two sliders set how many places
   use the thing and how many variants exist, and a small cost model gives a verdict.
   The cost model is deliberately simple and ILLUSTRATIVE (touch points, not measurements). The record
   shapes of the ClassSpot export and the extra variants beyond the case packet are illustrative
   assumptions for the exercise. No network, no libraries. */
ISTW.register("code-uml-sidebyside", function (root, ctx) {
  // Shortcuts to the host helpers: el builds HTML elements, svg builds SVG elements.
  var el = ctx.el, svg = ctx.svg;
  // A unique prefix for ids on this page (used for the arrowhead markers and form controls).
  var uid = ctx.uid("csb");

  // Widget styles (prefix csb-): tabs and controls, UML boxes and arrows (normal, hub, new, legacy, highlighted), the code listing with highlighted
  // new lines and comment lines, the cost table and the verdict colors.
  ctx.css("code-uml-sidebyside",
    ".csb-tabs{display:flex;flex-wrap:wrap;gap:.35rem;margin:.2rem 0 .6rem}" +
    ".csb-ctl{display:flex;flex-wrap:wrap;gap:.5rem 1.1rem;align-items:center;margin:.4rem 0 .7rem}" +
    ".csb-ctl label{font-size:.84rem;color:var(--ink-soft);display:flex;align-items:center;gap:.4rem}" +
    ".csb-ctl .csb-val{font-weight:700;color:var(--ink);min-width:1.2rem;text-align:right}" +
    ".csb-sub{font-size:.8rem;letter-spacing:.07em;text-transform:uppercase;color:var(--muted);margin:.1rem 0 .3rem}" +
    ".csb-force{font-size:.88rem;margin:.1rem 0 .6rem;color:var(--ink)}" +
    ".csb-box{fill:var(--surface-2);stroke:var(--ink-soft);stroke-width:1.3}" +
    ".csb-hub{fill:color-mix(in srgb,var(--accent) 14%,var(--surface));stroke:var(--accent);stroke-width:1.6}" +
    ".csb-new{fill:color-mix(in srgb,var(--partial) 22%,var(--surface));stroke:var(--partial);stroke-width:2;stroke-dasharray:5 3}" +
    ".csb-legacy{fill:var(--surface);stroke:var(--ink-soft);stroke-width:1.3;stroke-dasharray:4 3}" +
    ".csb-ln{fill:none;stroke:var(--ink-soft);stroke-width:1.4}" +
    ".csb-dash{fill:none;stroke:var(--ink-soft);stroke-width:1.3;stroke-dasharray:5 3}" +
    ".csb-hl{stroke:var(--partial);stroke-width:2.4}" +
    ".csb-mk{fill:none;stroke:var(--ink-soft);stroke-width:1.4}" +
    ".csb-mk-tri{fill:var(--surface);stroke:var(--ink-soft);stroke-width:1.4}" +
    ".csb-mk-hl{fill:none;stroke:var(--partial);stroke-width:1.6}" +
    ".csb-t{fill:var(--ink);font:700 10.5px ui-monospace,Menlo,monospace}" +
    ".csb-m{fill:var(--ink);font:10px ui-monospace,Menlo,monospace}" +
    ".csb-s{fill:var(--muted);font:9.5px system-ui,sans-serif}" +
    ".csb-n{fill:var(--muted);font:10.5px system-ui,sans-serif}" +
    ".csb-lbl{fill:var(--ink-soft);font:10px system-ui,sans-serif}" +
    ".csb-umlcol{flex:1.35 1 17rem}.csb-codecol{flex:1 1 15rem}" +
    ".csb-code{background:var(--code-bg);color:var(--code-ink);border-radius:8px;padding:.5rem 0;margin:0;font:11px/1.5 ui-monospace,Menlo,monospace;overflow-x:auto;max-width:100%}" +
    ".csb-code span{display:block;padding:0 .7rem;white-space:pre}" +
    ".csb-code span.csb-newl{background:color-mix(in srgb,var(--partial) 30%,transparent);box-shadow:inset 3px 0 0 var(--partial)}" +
    ".csb-code span.csb-cm{opacity:.75}" +
    ".csb-tab{display:table;width:100%;border-collapse:collapse;margin:.2rem 0 .5rem}" +
    ".csb-tab td,.csb-tab th{border-top:1px solid var(--line);padding:.25rem .4rem;text-align:left;font-size:.84rem}" +
    ".csb-tab th{font-weight:600;color:var(--ink)}" +
    ".csb-v{font-weight:700;padding:.1rem 0;margin:.4rem 0 .2rem}" +
    ".csb-v-win{color:var(--correct)}.csb-v-tie{color:var(--partial)}.csb-v-lose{color:var(--incorrect)}" +
    ".csb-cav{font-size:.84rem;margin:.3rem 0 0}");

  // PROBLEMS = the five design problems. Every field is data; the widget code below is the same for all of them.
  /* ================================================================== problem data */
  // Field guide for the numbers in each problem:
  // id, tab, pattern = key, tab label and pattern name; force = why the problem exists; placesLabel, variantsLabel = names of the two sliders;
  // maxP, maxV, defP, defV = slider maximums and defaults for places and variants; o, w, c = the cost numbers explained in the comment that follows;
  // callers, files = names of the places that use the thing; variants, keys, args = the variant class names, their lookup keys and sample arguments;
  // hub, iface = the main pattern class and the interface box (name, stereotype, method lines, which column iface sits in);
  // callersTo, hubToVariants, hubToIface, trunk, legacy = switches that decide which arrows the UML scene draws;
  // caveat = a point the cost model does not count; solo = advice when there is only one variant.
  /* o = fixed touch points the pattern adds (interface, factory class, notify loop ...).
     w = touch points per place per variant WITHOUT the pattern (a condition plus its wiring = 2; a single call = 1).
     c = touch points per place WITH the pattern (the one call that replaces the chain; 0 when the call already existed).
     Per variant WITH the pattern: 1 (one table line, one registration, one method). The variant's own class is
     needed either way, so it is not counted. */
  // Index order matches the five tabs: Factory, Strategy, Observer, Adapter and Facade.
  var PROBLEMS = [
    {
      id: "factory", tab: "1 Factory: reports", pattern: "Factory",
      force: "Several places must create one of the report kinds, and each kind needs different data sources.",
      placesLabel: "Places that create reports", variantsLabel: "Report kinds",
      maxP: 5, maxV: 4, defP: 2, defV: 3, o: 2, w: 2, c: 1,
      callers: ["ReportScreen", "MonthlyJob", "ReportMenu", "DigestEmail", "ApiEndpoint"],
      files: ["reporting_screen.py", "monthly_job.py", "report_menu.py", "digest_email.py", "api_endpoint.py"],
      variants: ["FillRateReport", "NoShowReport", "DowntimeReport", "AttendanceReport", "ClassMixReport"],
      keys: ["FILL_RATE", "NO_SHOW_RATE", "EQUIPMENT_DOWNTIME", "ATTENDANCE", "CLASS_MIX"],
      args: ["sessions, bookings", "bookings", "maintenance", "sessions, bookings", "sessions"],
      hub: { name: "ReportFactory", lines: ["+ create(kind)"] },
      iface: { name: "Report", stereo: "interface", lines: ["+ run(period)"], pos: "col3" },
      callersTo: "hub", hubToVariants: "dep", hubToIface: null, trunk: true, legacy: false, onlyIfaceCalls: false,
      caveat: "Not counted: with a table, the menu can read the list of kinds, so it can never offer a report the monthly job cannot make.",
      solo: "With one report kind there is nothing to choose between. Call the constructor."
    },
    {
      id: "strategy", tab: "2 Strategy: waitlist", pattern: "Strategy",
      force: "Several triggers free a seat and ask who is next in line. Today there is one rule; a second is only imagined.",
      placesLabel: "Triggers that ask who is next", variantsLabel: "Promotion rules",
      maxP: 4, maxV: 4, defP: 3, defV: 1, o: 1, w: 2, c: 1,
      callers: ["CancelBooking", "RaiseCapacity", "EndMembership", "AdminRelease"],
      files: ["cancel_booking()", "raise_capacity()", "end_membership()", "admin_release()"],
      variants: ["EliteFirstPolicy", "FirstComePolicy", "StudioRulePolicy", "TenurePolicy", "LotteryPolicy"],
      keys: ["ELITE_FIRST", "FIRST_COME", "STUDIO_RULE", "TENURE", "LOTTERY"],
      args: [
        "min(w, key=lambda b: (not b.elite(), b.created_at))",
        "min(w, key=lambda b: b.created_at)",
        "studio_rule(w)",
        "max(w, key=lambda b: b.tenure())",
        "random_choice(w)"
      ],
      hub: { name: "ClassSession", lines: ["+ nextInLine()"] },
      iface: { name: "PromotionPolicy", stereo: "interface", lines: ["+ nextInLine(w)"], pos: "col3" },
      callersTo: "hub", hubToVariants: null, hubToIface: "assoc", trunk: true, legacy: false,
      caveat: "Not counted: each rule gets its own small class and its own tests. Only the first rule is a real requirement, so the rules after it are hypotheticals.",
      solo: "With one rule, a sort key inside ClassSession (option B in the lecture) is the plain alternative and it already has a single home."
    },
    {
      id: "observer", tab: "3 Observer: equipment", pattern: "Observer",
      force: "When equipment changes status, several unrelated parts of the system react, and more are expected.",
      placesLabel: "Places that change status", variantsLabel: "Reactions",
      maxP: 3, maxV: 4, defP: 3, defV: 2, o: 2, w: 1, c: 0,
      callers: ["LogIssueScreen", "CloseIssueScreen", "InspectionJob"],
      files: ["LogIssueScreen.save()", "CloseIssueScreen.save()", "InspectionJob.run()"],
      variants: ["CoordinatorNotifier", "DashboardView", "VendorNotice", "TabletBanner", "PartsReorder"],
      keys: [],
      args: ["notify_coordinator(equipment)", "refresh_dashboard(equipment)", "notify_vendor(equipment)", "show_tablet_banner(equipment)", "reorder_parts(equipment)"],
      hub: { name: "Equipment", lines: ["+ attach(o)", "- notify(e)"] },
      iface: { name: "EquipmentObserver", stereo: "interface", lines: ["+ onStatusChange(e)"], pos: "col3" },
      callersTo: "hub", hubToVariants: null, hubToIface: "assoc", trunk: true, legacy: false,
      caveat: "Not counted: without the pattern, Equipment or its callers depend on every reaction class. The MaintenanceRecord is appended inside the status change either way, because it is the business result and not a reaction.",
      solo: "With one reaction and one place, a direct call is simpler and easy to follow."
    },
    {
      id: "adapter", tab: "4 Adapter: ClassSpot", pattern: "Adapter",
      force: "Pulse must read a foreign, temporary export whose shapes it does not control, from several places during the parallel run.",
      placesLabel: "Places that read the export", variantsLabel: "Record shapes",
      maxP: 3, maxV: 4, defP: 1, defV: 1, o: 1, w: 2, c: 1,
      callers: ["BookingImporter", "ParallelRunCheck", "GoLiveAudit"],
      files: ["BookingImporter", "ParallelRunCheck", "GoLiveAudit"],
      variants: ["ReservationRow", "WaitlistRow", "CancelledRow", "PassRow", "TrialRow"],
      keys: ["reservation", "waitlist", "cancelled", "pass", "trial"],
      args: ["res_id", "wl_id", "cx_id", "pass_id", "trial_id"],
      hub: { name: "ClassSpotAdapter", lines: ["+ activeBookings()"] },
      iface: { name: "BookingSource", stereo: "interface", lines: ["+ activeBookings()"], pos: "col2" },
      callersTo: "iface", hubToVariants: "dep", hubToIface: "real", trunk: false, legacy: true,
      caveat: "The cost model misses the real argument. ClassSpot is foreign and ends on a known date: one class knows its format, tests can use a fake BookingSource, and at sunset that one class is deleted. That isolation can justify an adapter even for one caller.",
      solo: "With one record shape and one reader, the touch-point count favors plain code, but check the caveat: isolation is the reason to adapt."
    },
    {
      id: "facade", tab: "5 Facade: check-in", pattern: "Facade",
      force: "More than one front end performs the same sequence of check-in steps, and the copies must not drift apart.",
      placesLabel: "Front ends", variantsLabel: "Steps in the sequence",
      maxP: 4, maxV: 3, defP: 3, defV: 3, o: 1, w: 1, c: 1,
      callers: ["FrontDeskConsole", "Kiosk", "StaffTablet", "MemberApp"],
      files: ["FrontDeskConsole", "Kiosk", "StaffTablet", "MemberApp"],
      variants: ["Membership", "ClassSession", "Booking", "DoorAccess"],
      keys: [],
      args: [
        "if not member.active_membership().is_active(): return blocked()",
        "session = sessions.get(session_id)",
        "booking = bookings.find(member_id, session_id)",
        "doors.unlock(member_id)"
      ],
      hub: { name: "CheckInDesk", lines: ["+ checkIn(m, s, at)"] },
      iface: null, callersTo: "hub", hubToVariants: "dep", hubToIface: null, trunk: false, legacy: false,
      caveat: "Not counted: a facade can grow into a god class. Keep one facade per use case family and count its own dependencies in review.",
      solo: "With one front end, a facade is a thin layer that only the same caller uses. Keep the steps in that caller."
    }
  ];

  // The cost model counts touch points: things a developer must write or edit. It is deliberately simple and illustrative.
  // P = number of places that use the thing, V = number of variants, pr = the problem.
  /* ================================================================== cost model */
  /**
   * Touch points WITHOUT the pattern: each of the P places needs one call for a single variant, otherwise w touch points per variant.
   */
  function plainCost(pr, P, V) { return P * (V === 1 ? 1 : pr.w * V); }
  /**
   * Touch points WITH the pattern: the fixed extras (o), one per variant, plus c per place.
   */
  function patternCost(pr, P, V) { return pr.o + V + pr.c * P; }
  /**
   * Number of dependency arrows in the diagram without the pattern: every place depends on every variant.
   */
  function arrowsPlain(pr, P, V) { return P * V; }
  /**
   * Number of arrows with the pattern: one per place, plus optional arrows from the hub to the variants and to the interface,
   * and one realization line per variant when there is a trunk.
   */
  function arrowsPattern(pr, P, V) {
    var n = P;
    if (pr.hubToVariants) n += V;
    if (pr.hubToIface) n += 1;
    if (pr.trunk) n += V;
    return n;
  }
  /**
   * The smallest number of variants (1 to 60) at which the pattern becomes cheaper than plain code, for P places.
   * Returns 0 if that never happens within 60 variants.
   */
  function breakEven(pr, P) {
    for (var v = 1; v <= 60; v++) if (patternCost(pr, P, v) < plainCost(pr, P, v)) return v;
    return 0;
  }

  // S = widget state: pi = index of the open problem, on = pattern switched on, next = the next variant is added,
  // P and V = the places and variants slider values remembered for each problem.
  /* ================================================================== state */
  var S = { pi: 0, on: true, next: false, P: {}, V: {} };
  PROBLEMS.forEach(function (p) { S.P[p.id] = p.defP; S.V[p.id] = p.defV; });
  /**
   * The problem that is currently open.
   */
  function cur() { return PROBLEMS[S.pi]; }

  // VBW = width of the UML drawing. buildScene works out where every box goes; drawScene draws it.
  /* ================================================================== static layout */
  var VBW = 430;

  /* ---------------------------------------------------------------- UML scene */
  /**
   * Height of a UML box: a 24 unit title area, 11 more if it has a stereotype, and 12 per line of methods plus 6 padding.
   */
  function boxHeight(b) {
    return 24 + (b.stereo ? 11 : 0) + (b.lines && b.lines.length ? b.lines.length * 12 + 6 : 0);
  }
  /**
   * Point where a line from the center of box b toward (tx, ty) crosses the box edge, so arrows end at the border instead of the center.
   * It scales the direction vector until it hits the vertical or horizontal side, whichever is closer. Returns {x, y}.
   */
  function clipPoint(b, tx, ty) {
    var cx = b.x + b.w / 2, cy = b.y + b.h / 2, dx = tx - cx, dy = ty - cy;
    if (dx === 0 && dy === 0) return { x: cx, y: cy };
    var sx = dx === 0 ? Infinity : (b.w / 2) / Math.abs(dx);
    var sy = dy === 0 ? Infinity : (b.h / 2) / Math.abs(dy);
    var s = Math.min(sx, sy);
    return { x: cx + dx * s, y: cy + dy * s };
  }

  /**
   * Work out the layout of the UML scene (no drawing yet).
   * Inputs: pr = problem, on = pattern on or off, P and V = places and variants, showNext = include the next variant.
   * Three columns: callers on the left, the pattern hub in the middle, variants (and the interface) on the right. At most 3 callers and 3 variants
   * are drawn; the rest are summarized as "+N more". Returns an object with the boxes, edges, notes and the total height.
   */
  function buildScene(pr, on, P, V, showNext) {
    var nC = Math.min(P, 3), nV = Math.min(V, 3);
    // items = the boxes for column 3: the variants, a "+N more" note, and the highlighted next variant.
    var items = [], b, i;                                  // column 3 items
    for (i = 0; i < nV; i++) items.push({ name: pr.variants[i], kind: "v" });
    var more = V - nV;
    if (more > 0) items.push({ name: "+" + more + " more", kind: "more" });
    if (showNext) items.push({ name: pr.variants[V], kind: "next" });

    var boxes = [], edges = [], notes = [];
    // Left edge (X) and width (W) of each of the three columns.
    var X1 = 0, W1 = 112, X2 = 140, W2 = 112, X3 = 284, W3 = 128;

    // Stack column 3 from the top: the interface box first (pattern on), then the variants. legacy problems show variants as dashed foreign records.
    // column 3 vertical layout
    var y = 6, iface = null;
    if (on && pr.iface && pr.iface.pos === "col3") {
      iface = { x: X3, y: y, w: W3, name: pr.iface.name, stereo: pr.iface.stereo, lines: pr.iface.lines, cls: "csb-box" };
      iface.h = boxHeight(iface);
      y += iface.h + 24;
    }
    var vboxes = [], moreNote = null;
    items.forEach(function (it) {
      if (it.kind === "more") { moreNote = { x: X3 + W3 / 2, y: y + 10, s: it.name }; y += 18; return; }
      var bx = { x: X3, y: y, w: W3, h: 28, name: it.name, kind: it.kind,
                 cls: it.kind === "next" ? "csb-new" : (on && pr.legacy ? "csb-legacy" : "csb-box") };
      if (!on && pr.legacy) bx.cls = it.kind === "next" ? "csb-new" : "csb-legacy";
      if (pr.legacy) bx.stereo = "legacy";
      if (pr.legacy) bx.h = 34;
      vboxes.push(bx);
      y += bx.h + 10;
    });
    var col3Top = iface ? iface.y : (vboxes.length ? vboxes[0].y : 6);
    var col3Bottom = y - 10;
    var mid = (col3Top + col3Bottom) / 2;

    // Callers in column 1, centered on the middle of column 3. totalC is their total height (28 per box, 14 gap, 18 for a "+N more" line).
    // callers
    var callers = [];
    var totalC = nC * 28 + (nC - 1) * 14 + (P > nC ? 18 : 0);
    var cy0 = Math.max(6, mid - totalC / 2);
    for (i = 0; i < nC; i++) callers.push({ x: X1, y: cy0 + i * 42, w: W1, h: 28, name: pr.callers[i], cls: "csb-box" });
    var callerMore = P > nC ? { x: X1 + W1 / 2, y: cy0 + nC * 42 - 14 + 10, s: "+" + (P - nC) + " more" } : null;

    var hub = null, iface2 = null;
    if (on) {
      if (pr.iface && pr.iface.pos === "col2") {
        iface2 = { x: X2, y: 0, w: W2, name: pr.iface.name, stereo: pr.iface.stereo, lines: pr.iface.lines, cls: "csb-box" };
        iface2.h = boxHeight(iface2);
        hub = { x: X2, y: 0, w: W2, name: pr.hub.name, lines: pr.hub.lines, cls: "csb-hub" };
        hub.h = boxHeight(hub);
        var stackH = iface2.h + 34 + hub.h;
        iface2.y = Math.max(6, mid - stackH / 2);
        hub.y = iface2.y + iface2.h + 34;
      } else {
        hub = { x: X2, y: 0, w: W2, name: pr.hub.name, lines: pr.hub.lines, cls: "csb-hub" };
        hub.h = boxHeight(hub);
        hub.y = Math.max(6, mid - hub.h / 2);
      }
    }

    // Edges (arrows) between boxes. With the pattern off, every caller points to every variant; with it on, callers point to the hub (or the interface),
    // and the hub points to the variants or the interface as the problem requires. The next variant's arrows are highlighted.
    // edges
    /**
     * Record an edge from box a to box bb. kind = dep (dashed dependency), assoc (solid line) or real (realization); hl = highlight; label = optional text.
     */
    function edge(a, bb, kind, hl, label) { edges.push({ a: a, b: bb, kind: kind, hl: !!hl, label: label || "" }); }
    var target = on ? (pr.callersTo === "iface" ? iface2 : hub) : null;
    if (!on) {
      callers.forEach(function (c) {
        vboxes.forEach(function (v) { edge(c, v, "dep", v.kind === "next"); });
      });
      notes.push({ x: 197, y: 0, s: "" });
    } else {
      callers.forEach(function (c) { edge(c, target, "dep", false); });
      if (pr.hubToVariants) vboxes.forEach(function (v) { edge(hub, v, "dep", v.kind === "next"); });
      if (pr.hubToIface === "assoc") edge(hub, iface, "assoc", false, pr.id === "observer" ? "0..*" : "");
      if (pr.hubToIface === "real") edge(hub, iface2, "real", false);
    }

    // Find the bottom of the lowest box or note to size the drawing.
    var all = callers.concat(vboxes);
    if (iface) all.push(iface);
    if (iface2) all.push(iface2);
    if (hub) all.push(hub);
    var bottom = 0;
    all.forEach(function (bx) { bottom = Math.max(bottom, bx.y + bx.h); });
    if (callerMore) bottom = Math.max(bottom, callerMore.y + 6);
    if (moreNote) bottom = Math.max(bottom, moreNote.y + 6);

    return { callers: callers, callerMore: callerMore, vboxes: vboxes, moreNote: moreNote, iface: iface, iface2: iface2, hub: hub,
             edges: edges, notes: notes, height: bottom + 10, on: on, pr: pr, mid: mid };
  }

  /**
   * Create an arrowhead marker with the given id: a hollow triangle (kind tri) or an open arrowhead, drawn in the highlight color if the id contains hl.
   */
  function mk(id, kind) {
    var m = svg("marker", { id: uid + "-" + id, viewBox: "0 0 12 12", refX: 11, refY: 6, markerWidth: 11, markerHeight: 11, markerUnits: "userSpaceOnUse", orient: "auto" });
    if (kind === "tri") m.appendChild(svg("path", { d: "M1 1 L11 6 L1 11 Z", "class": "csb-mk-tri" }));
    else m.appendChild(svg("path", { d: "M1 1 L11 6 L1 11", "class": id.indexOf("hl") >= 0 ? "csb-mk-hl" : "csb-mk" }));
    return m;
  }

  /**
   * Draw the UML scene described by sc (from buildScene) as an SVG and return it. Edges are drawn first so boxes sit on top of them.
   */
  function drawScene(sc) {
    var pr = sc.pr, root2 = svg("svg", { viewBox: "0 0 " + VBW + " " + (Math.max(sc.height, 150) + (sc.on ? 0 : 20)), role: "img",
      "aria-label": "UML structure for " + pr.pattern + ", pattern " + (sc.on ? "on" : "off") });
    var defs = svg("defs");
    defs.appendChild(mk("open", "open")); defs.appendChild(mk("open-hl", "open")); defs.appendChild(mk("tri", "tri"));
    root2.appendChild(defs);

    /**
     * Draw one UML box: a rectangle, an optional stereotype line, the name, and (if there are lines) a divider with the method lines.
     */
    function drawBox(b) {
      root2.appendChild(svg("rect", { "class": b.cls || "csb-box", x: b.x, y: b.y, width: b.w, height: b.h, rx: 3 }));
      var ty = b.y + 16;
      if (b.stereo) {
        root2.appendChild(svg("text", { "class": "csb-s", x: b.x + b.w / 2, y: b.y + 12, "text-anchor": "middle" }, "«" + b.stereo + "»"));
        ty = b.y + 26;
      }
      root2.appendChild(svg("text", { "class": "csb-t", x: b.x + b.w / 2, y: ty, "text-anchor": "middle" }, b.name));
      if (b.lines && b.lines.length) {
        var ly = ty + 5;
        root2.appendChild(svg("line", { "class": "csb-ln", x1: b.x, y1: ly, x2: b.x + b.w, y2: ly }));
        b.lines.forEach(function (l, i) {
          root2.appendChild(svg("text", { "class": "csb-m", x: b.x + 6, y: ly + 12 + i * 12 }, l));
        });
      }
    }
    // Each edge runs between the two box borders (clipPoint); the label, if any, sits just above the end point.
    // edges first so boxes sit on top
    sc.edges.forEach(function (e) {
      var ca = { x: e.a.x + e.a.w / 2, y: e.a.y + e.a.h / 2 }, cb = { x: e.b.x + e.b.w / 2, y: e.b.y + e.b.h / 2 };
      var p1 = clipPoint(e.a, cb.x, cb.y), p2 = clipPoint(e.b, ca.x, ca.y);
      var cls = (e.kind === "assoc" ? "csb-ln" : "csb-dash") + (e.hl ? " csb-hl" : "");
      var marker = e.kind === "real" ? "tri" : (e.hl ? "open-hl" : "open");
      root2.appendChild(svg("line", { "class": cls, x1: p1.x, y1: p1.y, x2: p2.x, y2: p2.y, "marker-end": "url(#" + uid + "-" + marker + ")" }));
      if (e.label) root2.appendChild(svg("text", { "class": "csb-lbl", x: p2.x - 4, y: p2.y - 5, "text-anchor": "end" }, e.label));
    });
    // Realization trunk: a dashed vertical line on the right edge joins every variant to the interface with a hollow triangle (the variants realize the interface).
    // trunk for realization (variants realize the interface)
    if (sc.on && pr.trunk && sc.iface && sc.vboxes.length) {
      var tx = VBW - 6;
      var ify = sc.iface.y + sc.iface.h / 2;
      var lastY = sc.vboxes[sc.vboxes.length - 1].y + sc.vboxes[sc.vboxes.length - 1].h / 2;
      sc.vboxes.forEach(function (v) {
        root2.appendChild(svg("line", { "class": "csb-dash" + (v.kind === "next" ? " csb-hl" : ""),
          x1: v.x + v.w, y1: v.y + v.h / 2, x2: tx, y2: v.y + v.h / 2 }));
      });
      root2.appendChild(svg("path", { "class": "csb-dash" + (sc.vboxes[sc.vboxes.length - 1].kind === "next" && sc.vboxes.length === 1 ? " csb-hl" : ""),
        d: "M" + tx + " " + lastY + " V" + ify + " H" + (sc.iface.x + sc.iface.w), "marker-end": "url(#" + uid + "-tri)" }));
    }
    sc.callers.forEach(drawBox);
    sc.vboxes.forEach(drawBox);
    if (sc.iface) drawBox(sc.iface);
    if (sc.iface2) drawBox(sc.iface2);
    if (sc.hub) drawBox(sc.hub);
    if (sc.callerMore) root2.appendChild(svg("text", { "class": "csb-n", x: sc.callerMore.x, y: sc.callerMore.y, "text-anchor": "middle" }, sc.callerMore.s));
    if (sc.moreNote) root2.appendChild(svg("text", { "class": "csb-n", x: sc.moreNote.x, y: sc.moreNote.y, "text-anchor": "middle" }, sc.moreNote.s));
    if (!sc.on) {
      root2.appendChild(svg("text", { "class": "csb-n", x: VBW / 2, y: sc.height + 6, "text-anchor": "middle" }, "No shared structure: every caller knows every variant."));
    }
    return root2;
  }

  // Code sketches. Each line is {t: text, c: style} where style is "new" (changed by the next variant), "cm" (comment) or empty.
  /* ---------------------------------------------------------------- code sketches */
  /**
   * Create one code line with text t and an optional style.
   */
  function L(t, cls) { return { t: t, c: cls || "" }; }

  /**
   * Build the code sketch for a problem, with the pattern on or off, as a list of lines. nShow = how many places are written out in full
   * (the rest are summarized in a comment); list = the variants including the next one when showNext is set. The text is a Python-style sketch for
   * reading only, not production code.
   */
  function codeFor(pr, on, P, V, showNext) {
    var out = [], i, k;
    var nShow = Math.min(P, pr.id === "strategy" || pr.id === "facade" ? 1 : 2);
    var list = [];   // variants including next, with new flag
    for (i = 0; i < V; i++) list.push({ i: i, nw: false });
    if (showNext) list.push({ i: V, nw: true });
    var rest = P - nShow;

    out.push(L("# Illustrative sketch, not production code.", "cm"));
    if (pr.id === "factory") {
      if (!on) {
        for (k = 0; k < nShow; k++) {
          out.push(L("# " + pr.files[k], "cm"));
          list.forEach(function (v, j) {
            out.push(L((j === 0 ? "if" : "elif") + ' kind == "' + pr.keys[v.i] + '":', v.nw ? "new" : ""));
            out.push(L("    r = " + pr.variants[v.i] + "(" + pr.args[v.i] + ")", v.nw ? "new" : ""));
          });
        }
        if (rest > 0) out.push(L("# the same chain again in " + rest + " more file" + (rest > 1 ? "s" : ""), "cm"));
      } else {
        out.push(L("class ReportFactory:"));
        out.push(L("    _makers = {"));
        list.forEach(function (v) {
          out.push(L('        "' + pr.keys[v.i] + '": lambda: ' + pr.variants[v.i] + "(" + pr.args[v.i] + "),", v.nw ? "new" : ""));
        });
        out.push(L("    }"));
        out.push(L("    def create(self, kind):"));
        out.push(L("        return self._makers[kind]()"));
        out.push(L(""));
        out.push(L("# every caller (" + P + "):", "cm"));
        out.push(L("report = factory.create(kind)"));
      }
    } else if (pr.id === "strategy") {
      if (!on) {
        out.push(L("# " + pr.files[0] + ", then the same again in " + (P - 1 > 0 ? (P - 1) + " more place" + (P - 1 > 1 ? "s" : "") : "no other place"), "cm"));
        if (V === 1 && !showNext) {
          out.push(L("nxt = min(waitlist, key=" + pr.args[0].replace("min(w, key=", "").replace(/\)$/, "") + ")"));
        } else {
          list.forEach(function (v, j) {
            out.push(L((j === 0 ? "if" : "elif") + ' rule == "' + pr.keys[v.i] + '":', v.nw ? "new" : ""));
            out.push(L("    nxt = " + pr.args[v.i].replace(/\bw\b/g, "waitlist"), v.nw ? "new" : ""));
          });
        }
      } else {
        out.push(L("class PromotionPolicy(Protocol):"));
        out.push(L("    def next_in_line(self, w): ..."));
        list.forEach(function (v) {
          out.push(L("class " + pr.variants[v.i] + ":", v.nw ? "new" : ""));
          out.push(L("    def next_in_line(self, w): return " + pr.args[v.i], v.nw ? "new" : ""));
        });
        out.push(L("class ClassSession:"));
        out.push(L("    def next_in_line(self):"));
        out.push(L("        return self.policy.next_in_line(self.waitlist())"));
        out.push(L("# every trigger (" + P + "):  nxt = session.next_in_line()", "cm"));
      }
    } else if (pr.id === "observer") {
      if (!on) {
        for (k = 0; k < nShow; k++) {
          out.push(L("# " + pr.files[k], "cm"));
          out.push(L("equipment.mark_needs_maintenance(desc, at)"));
          list.forEach(function (v) { out.push(L(pr.args[v.i], v.nw ? "new" : "")); });
        }
        if (rest > 0) out.push(L("# the same calls again in " + rest + " more place" + (rest > 1 ? "s" : ""), "cm"));
      } else {
        out.push(L("class EquipmentObserver(Protocol):"));
        out.push(L("    def on_status_change(self, event): ..."));
        out.push(L(""));
        out.push(L("class Equipment:"));
        out.push(L("    def _change_status(self, new, at):"));
        out.push(L("        ...  # record already appended"));
        out.push(L("        for o in list(self._observers):"));
        out.push(L("            o.on_status_change(event)"));
        out.push(L(""));
        out.push(L("# at startup, once:", "cm"));
        list.forEach(function (v) { out.push(L("equipment.attach(" + pr.variants[v.i] + "())", v.nw ? "new" : "")); });
        out.push(L("# every place (" + P + "): just equipment.mark_needs_maintenance(...)", "cm"));
      }
    } else if (pr.id === "adapter") {
      if (!on) {
        for (k = 0; k < nShow; k++) {
          out.push(L("# " + pr.files[k], "cm"));
          list.forEach(function (v, j) {
            out.push(L((j === 0 ? "if" : "elif") + ' row["kind"] == "' + pr.keys[v.i] + '":', v.nw ? "new" : ""));
            out.push(L('    d = BookingDraft(row["' + pr.args[v.i] + '"], ...)', v.nw ? "new" : ""));
          });
        }
        if (rest > 0) out.push(L("# the same parsing again in " + rest + " more place" + (rest > 1 ? "s" : ""), "cm"));
      } else {
        out.push(L("class BookingSource(Protocol):"));
        out.push(L("    def active_bookings(self): ..."));
        out.push(L(""));
        out.push(L("class ClassSpotAdapter:  # the only class that knows ClassSpot", "cm"));
        out.push(L("    def active_bookings(self):"));
        out.push(L("        for row in self._rows:"));
        list.forEach(function (v, j) {
          out.push(L("            " + (j === 0 ? "if" : "elif") + ' row["kind"] == "' + pr.keys[v.i] + '":', v.nw ? "new" : ""));
          out.push(L("                yield self._" + pr.keys[v.i] + "(row)", v.nw ? "new" : ""));
        });
        list.forEach(function (v) {
          if (v.nw) {
            out.push(L("    def _" + pr.keys[v.i] + '(self, row):  # maps row["' + pr.args[v.i] + '"] ...', "new"));
          }
        });
        out.push(L("# every reader (" + P + "): for d in source.active_bookings(): ...", "cm"));
      }
    } else {   // facade
      if (!on) {
        out.push(L("# " + pr.files[0] + (rest > 0 ? ", then a copy in " + rest + " more front end" + (rest > 1 ? "s" : "") : ""), "cm"));
        list.forEach(function (v) { out.push(L(pr.args[v.i], v.nw ? "new" : "")); });
        out.push(L("booking.check_in(now)"));
      } else {
        out.push(L("class CheckInDesk:  # the facade", "cm"));
        out.push(L("    def check_in(self, member_id, session_id, at):"));
        list.forEach(function (v) { out.push(L("        " + pr.args[v.i], v.nw ? "new" : "")); });
        out.push(L("        booking.check_in(at)  # the rule stays in Booking"));
        out.push(L("        return CheckInResult.checked_in(booking.id)"));
        out.push(L(""));
        out.push(L("# every front end (" + P + "):  desk.check_in(member_id, session_id, now)", "cm"));
      }
    }
    return out;
  }

  // Create the page parts: title, help, problem tabs, the force line, the pattern button, the next-variant checkbox, two sliders,
  // the UML and code columns and the result area.
  /* ================================================================== DOM */
  var title = el("p", { "class": "widget-title", text: "Switch the pattern on and off, and read the structure and the code together" });
  var help = el("p", { "class": "widget-help" },
    "Choose a Pulse Fitness problem. Press the pattern button to compare the plain code with the pattern. Tick the box to add the next variant and see what has to change. The sliders set how many places and variants exist. The cost model counts touch points and is illustrative, not measured.");

  var tabs = el("div", { "class": "csb-tabs", role: "group", "aria-label": "Design problem" });
  var tabBtns = PROBLEMS.map(function (p, i) {
    var b = ctx.button(p.tab, function () { S.pi = i; renderAll(); }, { "aria-pressed": "false" });
    tabs.appendChild(b);
    return b;
  });

  var force = el("p", { "class": "csb-force" });

  var patBtn = ctx.button("", function () { S.on = !S.on; render(); }, { "aria-pressed": "true" });
  var nextBox = el("input", { type: "checkbox", id: uid + "-next" });
  nextBox.addEventListener("change", function () { S.next = nextBox.checked; render(); });
  var nextLbl = el("label", { "for": uid + "-next" }, [nextBox, "Add the next variant"]);

  var pVal = el("span", { "class": "csb-val" }), vVal = el("span", { "class": "csb-val" });
  var pText = el("span"), vText = el("span");
  var pIn = el("input", { type: "range", min: 1, max: 5, step: 1, value: 2, "aria-label": "Places" });
  var vIn = el("input", { type: "range", min: 1, max: 4, step: 1, value: 3, "aria-label": "Variants" });
  pIn.addEventListener("input", function () { S.P[cur().id] = Number(pIn.value); render(); });
  vIn.addEventListener("input", function () { S.V[cur().id] = Number(vIn.value); render(); });
  var pLbl = el("label", null, [pText, pIn, pVal]);
  var vLbl = el("label", null, [vText, vIn, vVal]);

  var controls = el("div", { "class": "csb-ctl" }, [patBtn, nextLbl, pLbl, vLbl]);

  var umlHead = el("p", { "class": "csb-sub" }), codeHead = el("p", { "class": "csb-sub", text: "Code sketch (illustrative)" });
  var umlWrap = el("div"), codeWrap = el("pre", { "class": "csb-code", tabindex: "0", "aria-label": "Code sketch" });
  var legend = el("p", { "class": "widget-help", text: "Dashed arrows are dependencies, the hollow triangle is realization. Highlighted items are what changes when the next variant arrives." });
  var row = el("div", { "class": "widget-row" }, [
    el("div", { "class": "widget-col csb-umlcol" }, [umlHead, umlWrap, legend]),
    el("div", { "class": "widget-col csb-codecol" }, [codeHead, codeWrap])
  ]);
  var out = el("div", { "class": "widget-out", "aria-live": "polite" });

  root.appendChild(el("div", null, [title, help, tabs, force, controls, row, out]));

  // Rendering: renderAll refreshes the controls for the chosen problem; render redraws the scene, code and verdict.
  /* ================================================================== render */
  /**
   * Called when the problem changes: update the tab states, force text and slider ranges and values, then render.
   */
  function renderAll() {
    var pr = cur();
    tabBtns.forEach(function (b, i) { b.setAttribute("aria-pressed", String(i === S.pi)); });
    force.textContent = "The force: " + pr.force;
    pText.textContent = pr.placesLabel;
    vText.textContent = pr.variantsLabel;
    pIn.max = pr.maxP; vIn.max = pr.maxV;
    pIn.value = S.P[pr.id]; vIn.value = S.V[pr.id];
    pIn.setAttribute("aria-label", pr.placesLabel); vIn.setAttribute("aria-label", pr.variantsLabel);
    render();
  }

  /**
   * Redraw the UML scene, the code sketch and the verdict (touch points today and after the next variant, plus the break-even point).
   */
  function render() {
    var pr = cur(), P = S.P[pr.id], V = S.V[pr.id];
    pVal.textContent = String(P); vVal.textContent = String(V);
    patBtn.textContent = "Pattern: " + (S.on ? "ON" : "OFF") + " (" + pr.pattern + ")";
    patBtn.setAttribute("aria-pressed", String(S.on));
    nextBox.checked = S.next;

    // UML
    var sc = buildScene(pr, S.on, P, V, S.next);
    ctx.clear(umlWrap);
    umlWrap.appendChild(drawScene(sc));
    umlHead.textContent = "UML structure: " + (S.on ? pr.pattern + " applied" : "plain code, no pattern");

    // code
    ctx.clear(codeWrap);
    codeFor(pr, S.on, P, V, S.next).forEach(function (ln) {
      var cls = ln.c === "new" ? "csb-newl" : (ln.c === "cm" ? "csb-cm" : "");
      codeWrap.appendChild(el("span", { "class": cls, text: ln.t === "" ? " " : ln.t }));
    });

    // Verdict: pl and pt are plain and pattern costs today, pl2 and pt2 after the next variant. If the pattern is cheaper after the next variant it wins
    // (even if not yet today); a tie goes to the plain code; otherwise plain code wins.
    // verdict
    var pl = plainCost(pr, P, V), pt = patternCost(pr, P, V);
    var pl2 = plainCost(pr, P, V + 1), pt2 = patternCost(pr, P, V + 1);
    // be = the number of variants at which the pattern starts to pay off (0 means never).
    var be = breakEven(pr, P);
    var cls, word;
    if (pt2 < pl2) {
      cls = "csb-v-win";
      word = pt < pl ? "Pattern is already cheaper (" + pt + " touch points against " + pl + " today)." :
        "Not cheaper today (" + pt + " against " + pl + "), but cheaper once the next variant is real (" + pt2 + " against " + pl2 + "). Defer it until then.";
    }
    else if (pt2 === pl2) { cls = "csb-v-tie"; word = "A tie after the next variant (" + pt2 + " against " + pl2 + "). A tie goes to the plain alternative: it has less to learn."; }
    else { cls = "csb-v-lose"; word = "Plain code wins in this model (" + pl2 + " touch points against " + pt2 + " for the pattern after the next variant)."; }

    var tbl = el("table", { "class": "csb-tab" }, [
      el("tr", null, [el("th", { text: "Touch points" }), el("th", { text: "Plain" }), el("th", { text: pr.pattern })]),
      el("tr", null, [el("td", { text: "Today (" + P + " place" + (P > 1 ? "s" : "") + ", " + V + " variant" + (V > 1 ? "s" : "") + ")" }), el("td", { text: String(pl) }), el("td", { text: String(pt) })]),
      el("tr", null, [el("td", { text: "After the next variant" }), el("td", { text: String(pl2) }), el("td", { text: String(pt2) })]),
      el("tr", null, [el("td", { text: "Each further variant adds" }), el("td", { text: String(pr.w * P) }), el("td", { text: "1" })]),
      el("tr", null, [el("td", { text: "Dependency arrows in the diagram" }), el("td", { text: String(arrowsPlain(pr, P, V)) }), el("td", { text: String(arrowsPattern(pr, P, V)) })])
    ]);
    var beText;
    if (be === 0) beText = "With " + P + " place" + (P > 1 ? "s" : "") + " the pattern never becomes cheaper in this model, however many variants you add.";
    else if (be <= V) beText = "In this model the pattern has been cheaper since " + be + " variant" + (be > 1 ? "s" : "") + ".";
    else beText = "In this model the pattern becomes cheaper at " + be + " variants; you have " + V + ".";

    ctx.clear(out);
    out.appendChild(el("div", { "class": "csb-v " + cls, text: word }));
    out.appendChild(tbl);
    out.appendChild(el("div", { text: beText }));
    if (V === 1) out.appendChild(el("div", { "class": "csb-cav", text: pr.solo }));
    out.appendChild(el("div", { "class": "csb-cav", text: pr.caveat }));
    out.appendChild(el("div", { "class": "csb-cav", text: "A touch point is one thing a developer must write or edit to support the variants: a branch, a call, a table line, or a class that exists only to hold the pattern. The variant's own class is needed either way, so it is not counted. These numbers are an illustrative model." }));
  }

  // Draw the first view.
  renderAll();
});
