/* Pattern cards and contract builder (IST 420, Week 10 Lecture A).
   Three modes in one widget:
   1. Pattern cards: seven design patterns (Singleton, Builder, Factory, Facade, Adapter, Strategy, Observer),
      each with the problem it solves, a small UML structure sketch, its Pulse Fitness example and its trade-offs.
   2. Which pattern fits?: ten short Pulse Fitness problem statements; choose the pattern, or "No pattern needed".
   3. Contract builder: sort candidate clauses into precondition, postcondition, invariant or "not part of the
      contract" for three operations, watch the OCL contract assemble, then call the operation in different
      situations and see who broke the contract.
   The pattern examples are design illustrations. The late-fee rule (1 percent when the balance owed is 100.00
   or less) is the lecture's illustrative rule, not a Pulse Fitness policy. No network, no libraries. */
// HOW TO USE: three buttons switch between the modes. In "Pattern cards" the student clicks a pattern name
// and reads its problem, sketch, example and trade-offs. In "Which pattern fits?" the student reads a
// problem, picks a pattern (or "No pattern needed") and gets feedback, then moves through all ten
// problems to a score. In "Contract builder" the student picks one of three operations, classifies each
// clause with a drop-down, presses "Check my contract" (or "Show the answers"), reads the generated OCL
// text, and then "calls" the operation in several situations to see who broke the contract.
// HOW IT REGISTERS: ISTW.register(name, function (root, ctx)) is supplied by the shared widget runtime,
// which calls the function with root (DOM node to fill) and ctx (helpers: el and svg build elements,
// css injects a stylesheet once, uid makes unique ids, clear empties a node, button builds a button).
// OCL means Object Constraint Language, the UML notation for pre/postconditions and invariants.
ISTW.register("pattern-cards", function (root, ctx) {
  var el = ctx.el, svg = ctx.svg;

  // Inject this widget's stylesheet (pc- prefix keeps the class names unique).
  ctx.css("pattern-cards",
    ".pc-tabs{display:flex;flex-wrap:wrap;gap:.4rem;margin:.2rem 0 .8rem}" +
    ".pc-group{display:flex;flex-wrap:wrap;gap:.3rem;align-items:center;margin:.25rem 0}" +
    ".pc-gl{font-size:.72rem;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);min-width:5.6rem}" +
    ".pc-chip{display:inline-block;font-size:.72rem;border:1px solid var(--line-strong);border-radius:99px;padding:.05rem .55rem;color:var(--accent);margin-right:.4rem}" +
    ".pc-card{border:1px solid var(--line);border-radius:10px;padding:.8rem .9rem;background:var(--surface-2);margin:.5rem 0}" +
    ".pc-card h4{margin:.1rem 0 .4rem;font-size:1.05rem}" +
    ".pc-h{font-size:.74rem;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);margin:.7rem 0 .15rem}" +
    ".pc-card p{margin:.1rem 0;font-size:.9rem}" +
    ".pc-two{display:flex;flex-wrap:wrap;gap:.6rem}" +
    ".pc-two>div{flex:1 1 13rem;min-width:0;border-radius:8px;padding:.5rem .7rem;font-size:.88rem}" +
    ".pc-gain{background:var(--correct-bg);border:1px solid var(--correct)}" +
    ".pc-cost{background:var(--partial-bg);border:1px solid var(--partial)}" +
    ".pc-q{font-size:.98rem;margin:.4rem 0 .6rem;color:var(--ink)}" +
    ".pc-meta{font-size:.82rem;color:var(--muted);margin:.2rem 0}" +
    ".pc-box{fill:var(--surface);stroke:var(--ink-soft);stroke-width:1.2}" +
    ".pc-focus{fill:color-mix(in srgb,var(--accent) 16%,var(--surface));stroke:var(--accent);stroke-width:1.5}" +
    ".pc-ln{fill:none;stroke:var(--ink-soft);stroke-width:1.3}" +
    ".pc-dash{fill:none;stroke:var(--ink-soft);stroke-width:1.3;stroke-dasharray:5 3}" +
    ".pc-hd{fill:none;stroke:var(--ink-soft);stroke-width:1.3}" +
    ".pc-hh{fill:var(--surface);stroke:var(--ink-soft);stroke-width:1.3}" +
    ".pc-t{fill:var(--ink);font:700 11px system-ui,sans-serif}" +
    ".pc-m{fill:var(--ink);font:10px ui-monospace,Menlo,monospace}" +
    ".pc-s{fill:var(--muted);font:10px system-ui,sans-serif}" +
    ".pc-rows{width:100%;border-collapse:collapse;margin:.4rem 0}" +
    ".pc-rows td{border-top:1px solid var(--line);padding:.35rem .3rem;vertical-align:top;font-size:.86rem}" +
    ".pc-rows td.pc-sel{width:11.5rem;white-space:nowrap}" +
    ".pc-rows select{max-width:100%}" +
    ".pc-code{background:var(--code-bg);color:var(--code-ink);border-radius:8px;padding:.6rem .8rem;font:12px ui-monospace,Menlo,monospace;white-space:pre-wrap;word-break:break-word;margin:.4rem 0}" +
    ".pc-res{border-radius:8px;padding:.55rem .75rem;margin:.5rem 0;font-size:.9rem;border:1px solid var(--line)}" +
    ".pc-ok{background:var(--correct-bg);border-color:var(--correct)}" +
    ".pc-bad{background:var(--incorrect-bg);border-color:var(--incorrect)}" +
    ".pc-gap{background:var(--partial-bg);border-color:var(--partial)}" +
    ".pc-mark-ok{color:var(--correct);font-weight:700}" +
    ".pc-mark-bad{color:var(--incorrect);font-weight:700}" +
    ".pc-score{font-size:.84rem;color:var(--ink-soft);margin:.3rem 0}");

  /* ------------------------------------------------------------------ pattern data */
  // The three pattern families, used to group the card buttons.
  var KINDS = ["Creational", "Structural", "Behavioral"];

  // Data for each pattern card: id, name, kind (family), problem, pulse (Pulse Fitness example), gain, cost,
  // confuse (how it differs from a lookalike), and the sketch: h = SVG height, boxes, edges and texts.
  /* Structure sketches. Boxes: x, y, w, name, lines (members), iface, focus. Height is computed.
     Edges: a, b, type (dep, assoc, real), label. Texts: free annotations. */
  var PATTERNS = [
    {
      id: "singleton", name: "Singleton", kind: "Creational",
      problem: "Exactly one object of a class must exist, and every part of the system has to reach that same object.",
      pulse: "AppSettings holds the payment gateway address and the timeouts, loaded once at startup. Every module calls AppSettings.getInstance() and sees the same values.",
      gain: "One controlled point of access, and no second copy that can drift out of step.",
      cost: "A hidden global: callers depend on it without saying so, tests cannot easily swap it, and two threads can race to create it. Often better: create it once at startup and pass it in.",
      confuse: "Not the same as a static helper with no state. A singleton is a real object with state that must exist only once.",
      h: 112,
      // boxes: id, x/y/w = position and width in SVG units, name, optional lines (members), iface (draw as an interface),
      // focus (highlight the pattern's key class). The box height is computed later by boxHeight().
      boxes: [
        { id: "c", x: 4, y: 40, w: 100, name: "SettingsScreen" },
        { id: "s", x: 186, y: 10, w: 208, name: "AppSettings", focus: true,
          lines: ["- instance : AppSettings", "- AppSettings()", "+ getInstance() : AppSettings"] }
      ],
      // edges: a/b = box ids, type = dep (dashed open arrow), assoc (solid line) or real (dashed hollow triangle,
      // realization); label with optional dx/dy offset. texts: free annotations placed at x, y.
      edges: [{ a: "c", b: "s", type: "dep", label: "getInstance()", dy: -6 }],
      texts: [{ x: 186, y: 104, s: "Private constructor; callers cannot write new." }]
    },
    {
      id: "builder", name: "Builder", kind: "Creational",
      problem: "An object has many parts or optional settings, and a constructor with a long parameter list invites mistakes.",
      pulse: "A manager schedules a class. Studio, topic and start time are required; instructor, capacity and repeat pattern are optional. ClassSessionBuilder collects them, and build() refuses a capacity of zero.",
      gain: "Readable construction, no null arguments for missing options, and an object that is only ever created in a valid state.",
      cost: "An extra class that mirrors the product. For a class with two or three simple fields it is more ceremony than help.",
      confuse: "Builder works in several steps and has many optional parts. Factory is one call that picks among kinds.",
      h: 128,
      boxes: [
        { id: "c", x: 4, y: 50, w: 88, name: "Schedule" },
        { id: "b", x: 116, y: 8, w: 134, name: "ClassSessionBuilder", focus: true,
          lines: ["+ studio(s)", "+ topic(t)", "+ startsAt(t)", "+ capacity(n)", "+ build()"] },
        { id: "p", x: 312, y: 40, w: 84, name: "ClassSession", lines: ["topic", "startTime", "capacity"] }
      ],
      edges: [{ a: "c", b: "b", type: "dep" }, { a: "b", b: "p", type: "dep", label: "«create»", dy: -6 }],
      texts: [{ x: 116, y: 120, s: "Setters collect parts; build() validates." }]
    },
    {
      id: "factory", name: "Factory", kind: "Creational",
      problem: "Callers should not decide which concrete class or configuration to create, and that decision keeps changing.",
      pulse: "MembershipFactory.create(tier, member) returns a Membership with the Basic, Premium or Elite rules attached. The sign-up screen, the ClassSpot import and the upgrade flow all call it.",
      gain: "Creation logic lives in one place. Callers depend on the result type, and a new tier changes one file.",
      cost: "One more class between caller and product. A simple factory grows a long if-else chain unless it is later split, which is what the Gang of Four's Factory Method and Abstract Factory variants do.",
      confuse: "Not Strategy. A factory builds the object. A strategy is the object that does the work.",
      h: 166,
      boxes: [
        { id: "c", x: 4, y: 28, w: 100, name: "SignUpScreen" },
        { id: "f", x: 130, y: 10, w: 190, name: "MembershipFactory", focus: true, lines: ["+ create(tier) : Membership"] },
        { id: "p", x: 130, y: 100, w: 190, name: "Membership", lines: ["- tier : String", "- rules : TierRules"] }
      ],
      edges: [{ a: "c", b: "f", type: "dep" }, { a: "f", b: "p", type: "dep", label: "«create»", dx: 28 }],
      texts: [{ x: 328, y: 70, s: "One place for" }, { x: 328, y: 83, s: "tier rules." }]
    },
    {
      id: "facade", name: "Facade", kind: "Structural",
      problem: "A group of collaborating classes is hard to use correctly, and many callers repeat the same sequence of calls.",
      pulse: "BookingFacade.bookClass(member, session) checks the membership, checks capacity, creates the booking, confirms or waitlists it and triggers the message. Screens call one method.",
      gain: "Callers know one front door, so each has fewer dependencies, and the classes behind it can change.",
      cost: "It can swell into a god class with low cohesion. It hides the subsystem but does not stop direct access, and it is one more layer to keep current.",
      confuse: "Not an Adapter. A facade simplifies many classes behind one interface. An adapter converts one interface into another.",
      h: 150,
      boxes: [
        { id: "a", x: 4, y: 30, w: 100, name: "MemberApp" },
        { id: "b", x: 4, y: 84, w: 104, name: "FrontDesk" },
        { id: "f", x: 130, y: 28, w: 112, name: "BookingFacade", focus: true, lines: ["bookClass(m, s)", "cancelBooking(b)", "checkIn(b)"] },
        { id: "s1", x: 268, y: 6, w: 128, name: "Membership" },
        { id: "s2", x: 268, y: 40, w: 128, name: "ClassSession" },
        { id: "s3", x: 268, y: 74, w: 128, name: "Booking" },
        { id: "s4", x: 268, y: 108, w: 128, name: "NotificationGateway" }
      ],
      edges: [{ a: "a", b: "f", type: "assoc" }, { a: "b", b: "f", type: "assoc" },
        { a: "f", b: "s1", type: "dep" }, { a: "f", b: "s2", type: "dep" }, { a: "f", b: "s3", type: "dep" }, { a: "f", b: "s4", type: "dep" }],
      texts: []
    },
    {
      id: "adapter", name: "Adapter", kind: "Structural",
      problem: "Code you want to reuse has the wrong interface for the code that needs to call it.",
      pulse: "PaymentGatewayAdapter implements PaymentPort.charge(member, money) and translates it into the vendor SDK call, which wants cents and a card token. If Pulse changes provider, only the adapter changes.",
      gain: "Vendor or legacy types stay out of the domain, and you can test against a fake PaymentPort.",
      cost: "Another layer plus mapping code to keep in step with the vendor. Differences that do not map neatly, such as error codes and timeouts, still need decisions.",
      confuse: "Not a Facade. An adapter makes one existing interface fit the one you expect. A facade offers a simpler front to many classes.",
      h: 184,
      boxes: [
        { id: "bs", x: 4, y: 10, w: 104, name: "BillingService" },
        { id: "pp", x: 134, y: 6, w: 130, name: "PaymentPort", iface: true, lines: ["+ charge(m, amt)"] },
        { id: "ad", x: 116, y: 104, w: 150, name: "PaymentGatewayAdapter", focus: true, lines: ["+ charge(m, amt)"] },
        { id: "sdk", x: 300, y: 104, w: 96, name: "GatewaySdk", lines: ["createCharge(", "cents, token)"] }
      ],
      edges: [{ a: "bs", b: "pp", type: "assoc" }, { a: "ad", b: "pp", type: "real" }, { a: "ad", b: "sdk", type: "assoc" }],
      texts: [{ x: 300, y: 176, s: "the adaptee" }]
    },
    {
      id: "strategy", name: "Strategy", kind: "Behavioral",
      problem: "A behavior has several interchangeable versions, and the choice must be made at run time without conditional code in the caller.",
      pulse: "A Notifier holds a NotificationStrategy (email, SMS or push) picked from the member's preference. Adding another channel adds one class and touches no caller.",
      gain: "Open to new variants, each variant testable alone, and long if-else chains disappear.",
      cost: "More classes. Someone, often a factory, must still choose the strategy, and for two stable variants a plain if statement is simpler.",
      confuse: "Not Observer. A strategy is one chosen worker. Observers are many passive listeners told about a change.",
      h: 150,
      boxes: [
        { id: "n", x: 4, y: 14, w: 112, name: "Notifier", focus: true, lines: ["- channel", "+ notifyMember()"] },
        { id: "i", x: 168, y: 8, w: 226, name: "NotificationStrategy", iface: true, lines: ["+ send(m, text)"] },
        { id: "e", x: 150, y: 100, w: 76, name: "Email" },
        { id: "m", x: 236, y: 100, w: 76, name: "SMS" },
        { id: "p", x: 322, y: 100, w: 74, name: "Push" }
      ],
      edges: [{ a: "n", b: "i", type: "assoc", label: "channel", dy: -6 }, { a: "e", b: "i", type: "real" },
        { a: "m", b: "i", type: "real" }, { a: "p", b: "i", type: "real" }],
      texts: [{ x: 4, y: 142, s: "The caller holds the interface, never a channel." }]
    },
    {
      id: "observer", name: "Observer", kind: "Behavioral",
      problem: "When one object changes, several others must react, and the changing object should not know who they are.",
      pulse: "When a Booking changes status, MemberNotifier sends the message, RosterView refreshes the front-desk list and FillRateCounter updates the utilization number. Booking knows none of them.",
      gain: "The subject depends only on an observer interface. Observers can be added or removed without editing Booking.",
      cost: "Update order is not guaranteed, a slow observer slows a synchronous subject, a forgotten detach leaks memory, and chains of updates are hard to trace.",
      confuse: "Not Strategy. Observers are many, and they listen. A strategy is one object that does a job for its caller.",
      h: 176,
      boxes: [
        { id: "b", x: 4, y: 8, w: 128, name: "Booking", focus: true, lines: ["- status", "+ attach(o)", "+ detach(o)", "- notifyObservers()"] },
        { id: "i", x: 196, y: 8, w: 198, name: "BookingObserver", iface: true, lines: ["+ onChange(e)"] },
        { id: "o1", x: 4, y: 130, w: 122, name: "MemberNotifier" },
        { id: "o2", x: 140, y: 130, w: 120, name: "RosterView" },
        { id: "o3", x: 274, y: 130, w: 122, name: "FillRateCounter" }
      ],
      edges: [{ a: "b", b: "i", type: "assoc", label: "0..*", dy: -6 }, { a: "o1", b: "i", type: "real" },
        { a: "o2", b: "i", type: "real" }, { a: "o3", b: "i", type: "real" }],
      texts: []
    }
  ];

  // Look-up by pattern id, used by the 'Which pattern fits?' mode.
  var BYID = {};
  PATTERNS.forEach(function (p) { BYID[p.id] = p; });

  // Structure sketch renderer.
  /* ------------------------------------------------------------------ structure sketch renderer */
  // Height in SVG units of a UML class box: a header (taller for interfaces) plus 13 per member line.
  function boxHeight(b) {
    var head = b.iface ? 34 : 22;
    return head + (b.lines && b.lines.length ? b.lines.length * 13 + 6 : 4);
  }
  // Where a line from the centre of box b toward the point (tx, ty) crosses the box edge, so arrows end at the border not the middle.
  // Returns {x, y}.
  function clip(b, tx, ty) {
    var cx = b.x + b.w / 2, cy = b.y + b.hh / 2, dx = tx - cx, dy = ty - cy;
    if (dx === 0 && dy === 0) return { x: cx, y: cy };
    var sx = dx ? (b.w / 2) / Math.abs(dx) : Infinity, sy = dy ? (b.hh / 2) / Math.abs(dy) : Infinity;
    var t = Math.min(sx, sy);
    return { x: cx + dx * t, y: cy + dy * t };
  }
  // Build the SVG UML sketch for pattern p (boxes, edges with arrowheads, labels, notes) and return the svg element.
  function drawStructure(p) {
    var id = ctx.uid("pc");
    var W = 400, H = p.h;
    var s = svg("svg", { viewBox: "0 0 " + W + " " + H, role: "img", "aria-label": "UML structure sketch of the " + p.name + " pattern" });
    // Two arrowhead markers: an open arrow (dependency) and a hollow triangle (realization). The id prefix is unique per drawing.
    var defs = svg("defs", null, [
      svg("marker", { id: id + "o", viewBox: "0 0 12 12", refX: 11, refY: 6, markerWidth: 10, markerHeight: 10, orient: "auto" },
        svg("path", { "class": "pc-hd", d: "M1 1L11 6L1 11" })),
      svg("marker", { id: id + "t", viewBox: "0 0 14 14", refX: 13, refY: 7, markerWidth: 13, markerHeight: 13, orient: "auto" },
        svg("path", { "class": "pc-hh", d: "M1 1L13 7L1 13Z" }))
    ]);
    s.appendChild(defs);
    // Compute each box height, index boxes by id, then draw edges first so boxes sit on top of them.
    var map = {};
    p.boxes.forEach(function (b) { b.hh = boxHeight(b); map[b.id] = b; });
    p.edges.forEach(function (e) {
      var A = map[e.a], B = map[e.b];
      var a = clip(A, B.x + B.w / 2, B.y + B.hh / 2), b = clip(B, A.x + A.w / 2, A.y + A.hh / 2);
      var path = svg("path", { "class": e.type === "assoc" ? "pc-ln" : "pc-dash", d: "M" + a.x.toFixed(1) + " " + a.y.toFixed(1) + "L" + b.x.toFixed(1) + " " + b.y.toFixed(1),
        "marker-end": "url(#" + id + (e.type === "real" ? "t" : "o") + ")" });
      s.appendChild(path);
      if (e.label) {
        s.appendChild(svg("text", { "class": "pc-s", "text-anchor": "middle", x: ((a.x + b.x) / 2 + (e.dx || 0)).toFixed(1), y: ((a.y + b.y) / 2 + (e.dy || -5)).toFixed(1), text: e.label }));
      }
    });
    p.boxes.forEach(function (b) {
      s.appendChild(svg("rect", { "class": b.focus ? "pc-box pc-focus" : "pc-box", x: b.x, y: b.y, width: b.w, height: b.hh, rx: 3 }));
      var ty = b.y + 15;
      if (b.iface) {
        s.appendChild(svg("text", { "class": "pc-s", "text-anchor": "middle", x: b.x + b.w / 2, y: b.y + 12, text: "«interface»" }));
        ty = b.y + 26;
      }
      s.appendChild(svg("text", { "class": "pc-t", "text-anchor": "middle", x: b.x + b.w / 2, y: ty, text: b.name }));
      if (b.lines && b.lines.length) {
        var ly = b.y + (b.iface ? 34 : 22);
        s.appendChild(svg("line", { "class": "pc-ln", x1: b.x, y1: ly, x2: b.x + b.w, y2: ly }));
        b.lines.forEach(function (ln, i) {
          s.appendChild(svg("text", { "class": "pc-m", x: b.x + 6, y: ly + 12 + i * 13, text: ln }));
        });
      }
    });
    (p.texts || []).forEach(function (t) {
      s.appendChild(svg("text", { "class": "pc-s", x: t.x, y: t.y, text: t.s }));
    });
    return s;
  }

  // Mode 1: pattern cards.
  /* ------------------------------------------------------------------ mode 1: cards */
  // cardIdx = index of the pattern currently shown; cardBtns = the pattern buttons by pattern id.
  var cardIdx = 0;
  var cardsPanel = el("div", { "class": "pc-panel" });
  var cardsOut = el("div", { "class": "widget-out", "aria-live": "polite" });
  var cardBody = el("div");
  var cardBtns = {};

  // Show the selected pattern as a card (problem, structure, example, trade-offs, lookalike note) and mark its button pressed.
  function renderCard() {
    var p = PATTERNS[cardIdx];
    ctx.clear(cardBody);
    cardBody.appendChild(el("div", { "class": "pc-card" }, [
      el("h4", null, [el("span", { "class": "pc-chip", text: p.kind }), p.name]),
      el("div", { "class": "pc-h", text: "Problem" }),
      el("p", { text: p.problem }),
      el("div", { "class": "pc-h", text: "Structure" }),
      drawStructure(p),
      el("div", { "class": "pc-h", text: "Pulse Fitness example" }),
      el("p", { text: p.pulse }),
      el("div", { "class": "pc-h", text: "Trade-offs" }),
      el("div", { "class": "pc-two" }, [
        el("div", { "class": "pc-gain" }, [el("b", { text: "You gain. " }), p.gain]),
        el("div", { "class": "pc-cost" }, [el("b", { text: "It costs. " }), p.cost])
      ]),
      el("p", { "class": "pc-meta", text: p.confuse })
    ]));
    Object.keys(cardBtns).forEach(function (k) { cardBtns[k].setAttribute("aria-pressed", String(k === p.id)); });
    cardsOut.textContent = p.name + " (" + p.kind.toLowerCase() + "): " + p.problem;
  }

  // Build one button group per family (creational, structural, behavioral) with a button for each pattern.
  KINDS.forEach(function (k) {
    var g = el("div", { "class": "pc-group", role: "group", "aria-label": k + " patterns" }, el("span", { "class": "pc-gl", text: k }));
    PATTERNS.forEach(function (p, i) {
      if (p.kind !== k) return;
      var b = ctx.button(p.name, function () { cardIdx = i; renderCard(); }, { "aria-pressed": "false" });
      cardBtns[p.id] = b;
      g.appendChild(b);
    });
    cardsPanel.appendChild(g);
  });
  cardsPanel.appendChild(cardBody);
  cardsPanel.appendChild(cardsOut);

  // Mode 2: which pattern fits.
  /* ------------------------------------------------------------------ mode 2: which pattern fits */
  // Ten practice problems. q = problem text, a = correct answer (pattern id or "none"), why = explanation,
  // wrong = optional tailored feedback for specific wrong choices, keyed by pattern id.
  var SCENARIOS = [
    { q: "When a Booking moves from Waitlisted to Confirmed, the member must get a message, the front-desk roster must refresh and the fill-rate counter must update. The Booking class should not know about any of them.",
      a: "observer",
      why: "One object changes and several others react without the changing object knowing them. That is Observer: Booking announces, and the three listeners subscribe.",
      wrong: { strategy: "A strategy is one chosen worker that a caller uses. Here three independent listeners must all be told, and the subject must not know them.", facade: "A facade simplifies calls from outside. Nothing here is a caller trying to use a group of classes." } },
    { q: "Three entry points (the sign-up screen, the ClassSpot import and the upgrade flow) each contain their own if-else on the tier code to decide which Membership rules to attach. A fourth tier would mean three edits.",
      a: "factory",
      why: "The creation decision is repeated in several callers. A factory moves it into one place so callers ask for a Membership and never choose the rules themselves.",
      wrong: { builder: "Builder is for assembling an object with many optional parts in steps. This is a single choice among kinds.", strategy: "Strategy swaps behavior at run time. The problem as stated is who decides what to create." } },
    { q: "Billing code wants to call charge(member, money). The payment vendor's SDK wants createCharge(cents, token). The vendor may be replaced next year.",
      a: "adapter",
      why: "One existing interface has to fit the interface your code expects. An adapter translates, and a change of vendor touches only the adapter.",
      wrong: { facade: "A facade gives a simpler front to many classes. Here one interface must be converted into another.", strategy: "A strategy lets you swap algorithms, but it does not solve the mismatch between money and cents plus a token." } },
    { q: "A developer proposes a global ErrorMessages class with static methods that turn error codes into text. It keeps no state.",
      a: "none",
      why: "A stateless helper needs no pattern. A singleton would add hidden global state for nothing. Plain functions or static methods are enough.",
      wrong: { singleton: "Singleton is for one shared object with state that must exist exactly once. A stateless helper has nothing to protect." } },
    { q: "A manager's schedule form has three required fields and seven optional ones. The ClassSession constructor takes ten parameters, and callers pass null in the wrong positions.",
      a: "builder",
      why: "Many optional parts and a long, error-prone constructor are the classic case for Builder. The final build() call can also check the invariants.",
      wrong: { factory: "A factory picks which kind to create in one call. The trouble here is assembling one object from many optional parts.", singleton: "Nothing here needs exactly one instance." } },
    { q: "Members choose email, SMS or push for reminders. Next year the team wants to add a chat channel without editing the reminder code.",
      a: "strategy",
      why: "The sending behavior has interchangeable versions chosen at run time. A NotificationStrategy interface keeps the caller unaware of the channel.",
      wrong: { observer: "Observers are many listeners told about a change. Here one channel is chosen per message.", factory: "A factory could pick the strategy, but the pattern that removes the channel branching from the caller is Strategy." } },
    { q: "Three different screens each call isActive, checkCapacity, create the booking, confirm or waitlist it, and send a message, always in the same order, and sometimes one screen forgets a step.",
      a: "facade",
      why: "A fixed sequence across several collaborating classes is repeated by many callers. A facade offers one bookClass call and keeps the order in one place.",
      wrong: { adapter: "No interface needs converting here; the classes already fit. The problem is the repeated orchestration.", observer: "Observer announces changes to listeners. These screens are issuing a sequence of requests." } },
    { q: "PBMS must read the payment gateway address and timeouts from one settings object, loaded once at startup, and every module must see the same values.",
      a: "singleton",
      why: "Exactly one shared object, reached from everywhere, is the Singleton problem. Remember its cost: a hidden global. Creating it once and passing it in is often the better design.",
      wrong: { factory: "A factory creates many objects on request. Here there must be exactly one.", none: "A stateless helper would need no pattern, but this object holds loaded values that must exist once." } },
    { q: "Computing the late fee has one rule today: if the balance owed is 100.00 or less, charge 1 percent. No second rule is planned.",
      a: "none",
      why: "One rule, no variants. A plain method is the right design. Strategy would add an interface and classes for a variation that does not exist.",
      wrong: { strategy: "Strategy pays off when several versions must be swapped. With one rule and none planned, it is premature structure." } },
    { q: "Elite members are promoted from the waitlist ahead of others today, but the studio managers expect to try different promotion orders each season and want to switch without redeploying the booking logic.",
      a: "strategy",
      why: "The promotion order is an algorithm with interchangeable versions chosen at run time, so each order becomes a strategy behind one interface.",
      wrong: { observer: "Observers react to a change. The question here is how to choose among ways of ordering.", factory: "A factory could create the chosen policy, but the varying behavior itself is the Strategy." } }
  ];
  // fit tracks quiz state: i = problem index, done = answered, score = correct count (tries is unused).
  var fit = { i: 0, done: false, score: 0, tries: 0 };
  var fitPanel = el("div", { "class": "pc-panel" });
  var fitQ = el("p", { "class": "pc-q" });
  var fitMeta = el("p", { "class": "pc-score" });
  var fitBtnRow = el("div", { "class": "widget-controls", role: "group", "aria-label": "Choose a pattern" });
  var fitRes = el("div", { "aria-live": "polite" });
  var fitNext, fitReset;
  var fitBtns = {};

  // Show the current problem and the progress line; reset the answer area and disable the Next button.
  function fitRender() {
    var sc = SCENARIOS[fit.i];
    fitQ.textContent = sc.q;
    fitMeta.textContent = "Problem " + (fit.i + 1) + " of " + SCENARIOS.length + ". Correct so far: " + fit.score + ".";
    ctx.clear(fitRes);
    fit.done = false;
    fitNext.disabled = true;
  }
  // Handle a choice (pattern id or "none"): score it once per problem, show right or wrong feedback with the explanation, and enable Next.
  function fitChoose(id) {
    if (fit.done) return;
    var sc = SCENARIOS[fit.i];
    fit.done = true;
    var ok = id === sc.a;
    if (ok) fit.score++;
    var ansName = sc.a === "none" ? "No pattern needed" : BYID[sc.a].name;
    var msg;
    if (ok) {
      msg = [el("span", { "class": "pc-mark-ok", text: "Correct: " + ansName + ". " }), sc.why];
    } else {
      var chosen = id === "none" ? "No pattern needed" : BYID[id].name;
      // Tailored hint if one exists; otherwise a generic hint (no pattern chosen but one fits, or the chosen pattern's own problem).
      var hint = sc.wrong[id] || (id === "none" ? "A pattern does fit here, because the problem is a real recurring one." : BYID[id].name + " solves a different problem: " + BYID[id].problem);
      msg = [el("span", { "class": "pc-mark-bad", text: "Not quite: you chose " + chosen + ". " }), hint + " ",
        el("b", { text: "Best fit: " + ansName + ". " }), sc.why];
    }
    ctx.clear(fitRes);
    fitRes.appendChild(el("div", { "class": "pc-res " + (ok ? "pc-ok" : "pc-bad") }, msg));
    fitMeta.textContent = "Problem " + (fit.i + 1) + " of " + SCENARIOS.length + ". Correct so far: " + fit.score + ".";
    fitNext.disabled = false;
    fitNext.textContent = fit.i === SCENARIOS.length - 1 ? "See my result" : "Next problem";
  }
  // One button per pattern plus a 'No pattern needed' button.
  var fitChoices = PATTERNS.map(function (p) { return { id: p.id, label: p.name }; }).concat([{ id: "none", label: "No pattern needed" }]);
  fitChoices.forEach(function (c) {
    var b = ctx.button(c.label, function () { fitChoose(c.id); });
    fitBtns[c.id] = b;
    fitBtnRow.appendChild(b);
  });
  // Next button: advances to the following problem, or after the last one shows the final score with a tiered message (8 or more, 5 or more, below 5).
  fitNext = ctx.button("Next problem", function () {
    if (!fit.done) return;
    if (fit.i < SCENARIOS.length - 1) { fit.i++; fitRender(); return; }
    ctx.clear(fitRes);
    var verdict = fit.score >= 8 ? "Strong: you match problems to patterns reliably, and you know when to leave patterns out."
      : fit.score >= 5 ? "Solid start. Reread the pattern cards for the ones you missed, especially the Adapter and Facade pair and the cases where no pattern is needed."
      : "Keep the cards open and look for the problem sentence in each scenario before you look at the pattern names.";
    fitRes.appendChild(el("div", { "class": "pc-res pc-gap" }, [el("b", { text: "Result: " + fit.score + " of " + SCENARIOS.length + ". " }), verdict]));
    fitNext.disabled = true;
  });
  fitNext.disabled = true;
  // Start again: back to problem 1 with a zero score.
  fitReset = ctx.button("Start again", function () { fit.i = 0; fit.score = 0; fitRender(); });
  fitPanel.appendChild(fitQ);
  fitPanel.appendChild(fitBtnRow);
  fitPanel.appendChild(fitRes);
  fitPanel.appendChild(fitMeta);
  fitPanel.appendChild(el("div", { "class": "widget-controls" }, [fitNext, fitReset]));

  // Mode 3: contract builder.
  /* ------------------------------------------------------------------ mode 3: contract builder */
  // Labels for the four classification choices: pre (precondition), post (postcondition), inv (invariant), none (not part of a contract).
  var KINDLABEL = { pre: "Precondition", post: "Postcondition", inv: "Invariant", none: "Not part of the contract" };
  // Three operations to practise on. Each has name, context (OCL context line), invCtx (class that owns the invariants),
  // note, clauses and scenarios. A clause has t = text, k = correct classification, ocl = formal text (empty when it
  // is not part of the contract) and why = explanation. A scenario has label, out (ok, pre, post, inv or gap = contract
  // silent), the failing clause id and the explanation text.
  var OPS = [
    {
      name: "Booking.cancel(requestedAt : DateTime)",
      invCtx: "ClassSession",
      context: "context Booking::cancel(requestedAt : DateTime)",
      note: "Cancel a booking that a member no longer wants. From the Booking state machine: Waitlisted to Cancelled, and Confirmed to Cancelled only before class start.",
      clauses: [
        { id: "a1", t: "The booking is Waitlisted, or it is Confirmed and the class has not started", k: "pre",
          ocl: "status = Waitlisted or (status = Confirmed and session.startTime > requestedAt)",
          why: "This is what the caller must make true. It comes straight from the two memberCancels guards in the state machine." },
        { id: "a2", t: "A request time is supplied", k: "pre", ocl: "not requestedAt.oclIsUndefined()",
          why: "The method needs the time to apply the guard, so passing it is the caller's duty." },
        { id: "a3", t: "After the call, status is Cancelled", k: "post", ocl: "status = Cancelled",
          why: "A guarantee about the object's state when the supplier finishes." },
        { id: "a4", t: "If the booking was Confirmed, the class has one more free seat", k: "post",
          ocl: "status@pre = Confirmed implies session.seatsTaken() = session.seatsTaken@pre() - 1",
          why: "A guarantee about another object, expressed with @pre, the value before the call." },
        { id: "a5", t: "The booking keeps the same identifier", k: "post", ocl: "bookingId = bookingId@pre",
          why: "A frame condition: a postcondition that says what does not change." },
        { id: "a6", t: "Seats taken never exceed the class capacity", k: "inv",
          ocl: "session.bookings->select(b | b.status = Confirmed or b.status = CheckedIn)->size() <= session.capacity",
          why: "True before and after every operation, so cancel must preserve it. It belongs to ClassSession as an invariant." },
        { id: "a7", t: "The Cancel button turns grey after the click", k: "none", ocl: "",
          why: "A screen behavior, not a promise of this operation. It belongs to the human-computer interaction layer." },
        { id: "a8", t: "It loops over the waitlist to find the next member", k: "none", ocl: "",
          why: "An implementation detail. A contract says what holds, not how the code gets there." }
      ],
      scenarios: [
        { id: "s1", label: "Waitlisted booking; the member cancels", out: "ok",
          text: "The precondition holds. status becomes Cancelled. The booking held no seat, so there is none to give back, and the seat clause is satisfied because the booking was not Confirmed." },
        { id: "s2", label: "Confirmed booking; request arrives two hours before class", out: "ok",
          text: "The precondition holds. status becomes Cancelled, seats taken drops by one, and the class can offer that seat to the waitlist (the spotOpened event)." },
        { id: "s3", label: "Confirmed booking; request arrives ten minutes after class start", out: "pre", clause: "a1",
          text: "The precondition fails: the booking is Confirmed but the class has already started. The caller broke the contract, so the operation owes nothing." },
        { id: "s4", label: "A CheckedIn booking", out: "pre", clause: "a1",
          text: "The precondition fails: CheckedIn is neither Waitlisted nor Confirmed. The state machine has no memberCancels transition out of CheckedIn." },
        { id: "s5", label: "A faulty version sets Cancelled but forgets to give the seat back", out: "post", clause: "a4",
          text: "The caller kept the contract and the supplier did not. status is Cancelled but seats taken did not drop. This is a defect in cancel, and a test of the postcondition would catch it." }
      ]
    },
    {
      name: "Membership.lateFee() : Money",
      invCtx: "Membership",
      context: "context Membership::lateFee() : Money",
      note: "Illustrative rule from the lecture: if the balance owed is 100.00 or less, the late fee is 1 percent of it. The case packet defines no late-fee policy, so treat balanceOwed and lateFee as an exercise.",
      clauses: [
        { id: "b1", t: "The balance owed is zero or more", k: "pre", ocl: "balanceOwed >= 0",
          why: "A credit balance is not a late balance. The caller must not ask for a fee in that state." },
        { id: "b2", t: "If the balance owed is 100.00 or less, the result is 1 percent of it", k: "post",
          ocl: "balanceOwed <= 100.00 implies result = balanceOwed * 0.01",
          why: "The rule itself, written as an implication. The comparison is <=, so a balance of exactly 100.00 is covered." },
        { id: "b3", t: "The balance owed is unchanged by the call", k: "post", ocl: "balanceOwed = balanceOwed@pre",
          why: "A query that computes a fee must not change the balance. A frame condition again." },
        { id: "b4", t: "The result is never negative", k: "post", ocl: "result >= 0",
          why: "A guarantee about the returned value that holds whenever the precondition does." },
        { id: "b5", t: "The balance owed always equals charges minus payments", k: "inv",
          ocl: "balanceOwed = charges->collect(c | c.amount)->sum() - payments->collect(p | p.amount)->sum()",
          why: "A rule about the object's own state that must hold at all times, so it is an invariant." },
        { id: "b6", t: "The amount is rounded with a helper named roundHalfUp", k: "none", ocl: "",
          why: "An implementation choice. If rounding matters to callers, state the rule in a postcondition, not the helper's name." },
        { id: "b7", t: "Late fees are computed every night at 2 a.m.", k: "none", ocl: "",
          why: "That is the event that triggers the method. It belongs in the method specification, not in the contract." }
      ],
      scenarios: [
        { id: "s1", label: "Balance owed 80.00", out: "ok", text: "The precondition holds and 80.00 is at most 100.00, so the result must be 0.80. The invariant and the unchanged balance hold." },
        { id: "s2", label: "Balance owed exactly 100.00", out: "ok", text: "The boundary case. With <= the rule applies and the result is 1.00. Had the clause been written with <, this case would fall outside the rule, which is why you test the boundary." },
        { id: "s3", label: "Balance owed 250.00", out: "gap", text: "The precondition holds, but no clause says what the fee is above 100.00, so any non-negative result satisfies this contract. The contract is incomplete: a real one needs a clause for that range, and that is a policy decision for the business." },
        { id: "s4", label: "Balance owed -5.00 (a credit)", out: "pre", clause: "b1", text: "The precondition fails. The caller asked for a late fee on a credit balance, which is outside the contract, so the operation owes nothing." }
      ]
    },
    {
      name: "ClassSession.hasSpace() : Boolean",
      invCtx: "ClassSession",
      context: "context ClassSession::hasSpace() : Boolean",
      note: "A query: it answers whether another seat is free. Queries should change nothing, and some operations legitimately have no precondition at all.",
      clauses: [
        { id: "c1", t: "The result is true exactly when seats taken is less than capacity", k: "post",
          ocl: "result = (seatsTaken() < capacity)", why: "The promise that gives the operation its meaning." },
        { id: "c2", t: "The number of seats taken is unchanged", k: "post", ocl: "seatsTaken() = seatsTaken@pre()",
          why: "A query has no side effects, which is worth saying out loud." },
        { id: "c3", t: "The capacity is greater than zero", k: "inv", ocl: "capacity > 0",
          why: "A session with no seats makes no sense, so this holds for the object's whole life. A builder's build() would enforce it." },
        { id: "c4", t: "Seats taken never exceed the capacity", k: "inv", ocl: "seatsTaken() <= capacity",
          why: "The same overbooking rule as before, stated on the class that owns the numbers." },
        { id: "c5", t: "The member asking has an active membership", k: "none", ocl: "",
          why: "That belongs to Book a Class, not to this query. Putting it here would make an unrelated caller responsible for it." },
        { id: "c6", t: "The count is read from the database every time", k: "none", ocl: "",
          why: "An implementation choice, and a candidate for the derived-attribute optimization later in the lecture." }
      ],
      scenarios: [
        { id: "s1", label: "12 seats taken of 20", out: "ok", text: "No precondition to check. The result is true, and seats taken is unchanged." },
        { id: "s2", label: "20 seats taken of 20", out: "ok", text: "The result is false, because 20 is not less than 20. Seats taken is unchanged." },
        { id: "s3", label: "21 seats taken of 20", out: "inv", clause: "c4", text: "The invariant was already broken before the call. The defect is earlier: some operation confirmed a booking without checking for space. Asking hasSpace() cannot repair it." },
        { id: "s4", label: "A session created with capacity 0", out: "inv", clause: "c3", text: "The invariant fails from the moment of creation. A Builder whose build() checks capacity > 0 would have refused to create it." }
      ]
    }
  ];

  // ct = contract-builder state: op = operation index, sel = clause id -> chosen classification,
  // checked = whether the answers were checked, scen = chosen situation index.
  var ct = { op: 0, sel: {}, checked: false, scen: 0 };
  var ctPanel = el("div", { "class": "pc-panel" });
  var opSel = el("select", { "aria-label": "Choose an operation" });
  OPS.forEach(function (o, i) { opSel.appendChild(el("option", { value: String(i), text: o.name })); });
  var opNote = el("p", { "class": "pc-meta" });
  var rowsTable = el("table", { "class": "pc-rows" });
  var ctOut = el("div", { "class": "widget-out", "aria-live": "polite" });
  var codeBox = el("pre", { "class": "pc-code", "aria-label": "Your contract in Object Constraint Language" });
  var scenSel = el("select", { "aria-label": "Choose a situation to call the operation in" });
  var scenRes = el("div", { "aria-live": "polite" });
  var handleRes = el("div", { "aria-live": "polite" });
  var handleRow = el("div", { "class": "widget-controls", role: "group", "aria-label": "How to handle a violated precondition" });

  // The operation currently selected.
  function curOp() { return OPS[ct.op]; }

  // Rebuild the OCL text box from the student's classifications: preconditions and postconditions under the operation context,
  // then invariants under the class context.
  function renderCode() {
    var o = curOp(), lines = [o.context];
    ["pre", "post"].forEach(function (k) {
      o.clauses.forEach(function (c) { if (ct.sel[c.id] === k && c.ocl) lines.push("  " + k + ":  " + c.ocl); });
    });
    var invs = o.clauses.filter(function (c) { return ct.sel[c.id] === "inv" && c.ocl; });
    if (invs.length) {
      lines.push("context " + o.invCtx);
      invs.forEach(function (c) { lines.push("  inv:  " + c.ocl); });
    }
    if (lines.length === 1) lines.push("  -- no clauses chosen yet");
    codeBox.textContent = lines.join("\n");
  }

  // Rebuild the clause table: one row per clause with a classification drop-down and (after checking) a mark and explanation.
  function renderRows() {
    var o = curOp();
    ctx.clear(rowsTable);
    o.clauses.forEach(function (c) {
      var sel = el("select", { "aria-label": "Classify this clause: " + c.t });
      sel.appendChild(el("option", { value: "", text: "Choose..." }));
      ["pre", "post", "inv", "none"].forEach(function (k) { sel.appendChild(el("option", { value: k, text: KINDLABEL[k] })); });
      sel.value = ct.sel[c.id] || "";
      var mark = el("span");
      var tr = el("tr", null, [el("td", null, [c.t, el("div", { "class": "pc-meta", "data-why": c.id })]), el("td", { "class": "pc-sel" }, [sel, " ", mark])]);
      sel.addEventListener("change", function () {
        ct.sel[c.id] = sel.value;
        ct.checked = false;
        clearMarks();
        renderCode();
      });
      c._sel = sel; c._mark = mark; c._why = tr.querySelector("[data-why]");
      rowsTable.appendChild(tr);
    });
  }
  // Remove the check marks and explanations (called whenever a classification changes).
  function clearMarks() {
    curOp().clauses.forEach(function (c) { if (c._mark) c._mark.textContent = ""; if (c._why) c._why.textContent = ""; });
  }
  // Compare each classification with the right answer, show a mark and the explanation for every classified clause, and show a summary count.
  function checkContract() {
    var o = curOp(), right = 0, blank = 0;
    o.clauses.forEach(function (c) {
      var v = ct.sel[c.id] || "";
      if (!v) { blank++; c._mark.textContent = ""; c._why.textContent = ""; return; }
      var ok = v === c.k;
      if (ok) right++;
      c._mark.className = ok ? "pc-mark-ok" : "pc-mark-bad";
      c._mark.textContent = ok ? "✓" : "✗";
      c._why.textContent = (ok ? "" : "It is: " + KINDLABEL[c.k] + ". ") + c.why;
    });
    ct.checked = true;
    ctOut.textContent = right + " of " + o.clauses.length + " clauses classified correctly" + (blank ? " (" + blank + " not yet classified)." : ".") +
      (right === o.clauses.length ? " Your contract is complete: callers know their duties, the supplier knows its promises, and the class knows its limits." : " Read the notes beside each clause, then adjust.");
  }
  // Fill in all correct classifications, then check them.
  function revealAnswers() {
    var o = curOp();
    o.clauses.forEach(function (c) { ct.sel[c.id] = c.k; c._sel.value = c.k; });
    renderCode();
    checkContract();
  }
  // Refill the situation drop-down for the current operation and clear earlier results.
  function renderScen() {
    var o = curOp();
    ctx.clear(scenSel);
    o.scenarios.forEach(function (s, i) { scenSel.appendChild(el("option", { value: String(i), text: s.label })); });
    ct.scen = 0;
    scenSel.value = "0";
    ctx.clear(scenRes);
    ctx.clear(handleRes);
    ctx.clear(handleRow);
  }
  // 'Call it': show whether the chosen situation keeps the contract, or who broke it (caller, supplier or class).
  // A violated precondition offers three ways to handle it; other violations only say the code must be fixed.
  function callIt() {
    var o = curOp(), s = o.scenarios[ct.scen];
    ctx.clear(scenRes); ctx.clear(handleRes); ctx.clear(handleRow);
    var cls = s.out === "ok" ? "pc-ok" : s.out === "gap" ? "pc-gap" : "pc-bad";
    var head, who;
    if (s.out === "ok") head = "Contract kept. ";
    else if (s.out === "gap") head = "Contract silent. ";
    else {
      var clause = o.clauses.filter(function (c) { return c.id === s.clause; })[0];
      who = s.out === "pre" ? "Precondition violated: the caller's fault. " : s.out === "post" ? "Postcondition violated: the supplier's fault. " : "Invariant violated: the class's fault. ";
      head = who + "Failed clause: " + clause.t + ". ";
    }
    scenRes.appendChild(el("div", { "class": "pc-res " + cls }, [el("b", { text: head }), s.text]));
    if (s.out === "pre") {
      handleRow.appendChild(el("span", { "class": "pc-meta", text: "How should the system handle it?" }));
      [["Abort with an error", "The call is refused and the object is left exactly as it was. The caller learns at once. Best when the caller is another part of the program, because it exposes the bug near its source."],
        ["Ask the user to correct it", "The screen shows a clear message and lets the person choose again, for example another class. Best when a person caused it, because bad input from people is normal, not a defect."],
        ["Carry on anyway", "The method runs on bad state, its postcondition can no longer be trusted, and the damage shows up later, far from the cause. Avoid this."]
      ].forEach(function (h) {
        handleRow.appendChild(ctx.button(h[0], function () {
          ctx.clear(handleRes);
          handleRes.appendChild(el("div", { "class": "pc-res" }, h[1]));
        }));
      });
    } else if (s.out === "post" || s.out === "inv") {
      handleRes.appendChild(el("div", { "class": "pc-res" }, "No handling choice repairs this. The supplier or the class is wrong, so the fix is in the code, and a test that checks the clause finds it early."));
    }
  }

  // Switching operation resets the classifications, the table, the code box and the situations.
  opSel.addEventListener("change", function () {
    ct.op = Number(opSel.value);
    ct.sel = {}; ct.checked = false;
    opNote.textContent = curOp().note;
    renderRows(); renderCode(); renderScen();
    ctOut.textContent = "Classify each clause, then press Check my contract.";
  });
  scenSel.addEventListener("change", function () { ct.scen = Number(scenSel.value); ctx.clear(scenRes); ctx.clear(handleRes); ctx.clear(handleRow); });

  ctPanel.appendChild(el("div", { "class": "widget-controls" }, [el("label", null, ["Operation", opSel])]));
  ctPanel.appendChild(opNote);
  ctPanel.appendChild(rowsTable);
  ctPanel.appendChild(el("div", { "class": "widget-controls" }, [
    ctx.button("Check my contract", checkContract),
    ctx.button("Show the answers", revealAnswers),
    ctx.button("Clear", function () { ct.sel = {}; renderRows(); renderCode(); ctOut.textContent = "Cleared. Classify each clause, then press Check my contract."; })
  ]));
  ctPanel.appendChild(ctOut);
  ctPanel.appendChild(el("div", { "class": "pc-h", text: "Your contract so far" }));
  ctPanel.appendChild(codeBox);
  ctPanel.appendChild(el("div", { "class": "pc-h", text: "Call the operation in a situation" }));
  ctPanel.appendChild(el("div", { "class": "widget-controls" }, [el("label", null, ["Situation", scenSel]), ctx.button("Call it", callIt)]));
  ctPanel.appendChild(scenRes);
  ctPanel.appendChild(handleRow);
  ctPanel.appendChild(handleRes);

  // Shell: the three panels, the mode tabs and the first draw.
  /* ------------------------------------------------------------------ shell */
  // panels = the three mode panels; modeBtns = their tab buttons; helps = the help line for each mode.
  var panels = { cards: cardsPanel, fit: fitPanel, contract: ctPanel };
  var modeBtns = {};
  var helps = {
    cards: "Pick a pattern to see the problem it solves, its UML structure, the Pulse Fitness example and the trade-offs.",
    fit: "Read the problem. Choose the pattern that fits, or No pattern needed when the simplest design is enough.",
    contract: "Sort each clause into precondition, postcondition, invariant or not part of the contract, then call the operation in different situations."
  };
  var help = el("p", { "class": "widget-help" });
  // Show only the panel for mode m, mark its tab pressed and update the help line.
  function setMode(m) {
    Object.keys(panels).forEach(function (k) {
      panels[k].hidden = k !== m;
      modeBtns[k].setAttribute("aria-pressed", String(k === m));
    });
    help.textContent = helps[m];
  }
  var tabs = el("div", { "class": "pc-tabs", role: "group", "aria-label": "Mode" });
  [["cards", "Pattern cards"], ["fit", "Which pattern fits?"], ["contract", "Contract builder"]].forEach(function (m) {
    modeBtns[m[0]] = ctx.button(m[1], function () { setMode(m[0]); }, { "aria-pressed": "false" });
    tabs.appendChild(modeBtns[m[0]]);
  });

  root.appendChild(el("div", null, [
    el("p", { "class": "widget-title", text: "Design patterns and contracts for Pulse Fitness" }),
    help, tabs, cardsPanel, fitPanel, ctPanel
  ]));

  // Draw the initial state of every mode and start in the pattern cards mode.
  renderCard();
  fitRender();
  opNote.textContent = curOp().note;
  renderRows();
  renderCode();
  renderScen();
  ctOut.textContent = "Classify each clause, then press Check my contract.";
  setMode("cards");
});
