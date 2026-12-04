/* Pattern cards and contract builder (IST 420, Week 10 Lecture A).
   Tab 1, Pattern cards: seven design patterns as cards (family, problem, a small UML structure,
   the Pulse Fitness example, the cost), plus a quiz that gives a new Pulse Fitness problem and asks
   which pattern fits.
   Tab 2, Contract builder: pick an operation, tick the preconditions, postconditions and invariants
   you want from a list that includes weak, over-strong and wrong clauses, and see which test calls
   the contract admits or refuses, which buggy versions it catches and which states it rejects.
   Pure teaching logic: no network, nothing stored. Colours come from the site's CSS variables. */
ISTW.register("pattern-cards", function (root, ctx) {
  var el = ctx.el, svg = ctx.svg;
  ctx.css("pattern-cards",
    ".pc-tabs{display:flex;flex-wrap:wrap;gap:.4rem;margin:.2rem 0 .7rem}" +
    ".pc-chips{display:flex;flex-wrap:wrap;gap:.35rem;margin:.3rem 0}" +
    ".pc-chips button{border-radius:99px}" +
    ".pc-fam{font-size:.72rem;letter-spacing:.1em;text-transform:uppercase;color:var(--accent);font-weight:700;margin:.5rem 0 .1rem}" +
    ".pc-card{border:1px solid var(--line-strong);border-radius:10px;padding:.7rem .9rem;background:var(--surface-2);margin:.4rem 0}" +
    ".pc-card h4{margin:0 0 .3rem;font-size:1.05rem;color:var(--ink)}" +
    ".pc-card p{margin:.25rem 0;font-size:.9rem;line-height:1.45;color:var(--ink-soft)}" +
    ".pc-card b{color:var(--ink)}" +
    ".pc-svg{width:100%;max-width:460px;height:auto;display:block;margin:.3rem auto}" +
    ".pc-box{fill:var(--surface);stroke:var(--ink-soft);stroke-width:1.3}" +
    ".pc-box.hot{fill:color-mix(in srgb,var(--accent) 16%,var(--surface));stroke:var(--accent);stroke-width:1.8}" +
    ".pc-ext{fill:var(--partial-bg);stroke:var(--partial);stroke-width:1.3}" +
    ".pc-name{fill:var(--ink);font:700 11px 'Public Sans',system-ui,sans-serif;text-anchor:middle}" +
    ".pc-sub{fill:var(--muted);font:10px 'Public Sans',system-ui,sans-serif;text-anchor:middle}" +
    ".pc-ln{fill:none;stroke:var(--ink-soft);stroke-width:1.3}" +
    ".pc-dash{fill:none;stroke:var(--ink-soft);stroke-width:1.3;stroke-dasharray:5 3}" +
    ".pc-lbl{fill:var(--muted);font:10px 'Public Sans',system-ui,sans-serif;text-anchor:middle}" +
    ".pc-arrow{fill:none;stroke:var(--ink-soft);stroke-width:1.3}" +
    ".pc-tri{fill:var(--surface);stroke:var(--ink-soft);stroke-width:1.3}" +
    ".pc-q{border-left:3px solid var(--accent);padding:.4rem .7rem;margin:.5rem 0;font-size:.92rem;color:var(--ink)}" +
    ".pc-ans{display:flex;flex-wrap:wrap;gap:.35rem;margin:.4rem 0}" +
    ".pc-ans button[data-st=right]{border-color:var(--correct);background:var(--correct-bg)}" +
    ".pc-ans button[data-st=wrong]{border-color:var(--incorrect);background:var(--incorrect-bg)}" +
    ".pc-grp{margin:.6rem 0 .2rem;font-size:.82rem;font-weight:700;color:var(--ink)}" +
    ".pc-clauses{list-style:none;margin:0;padding:0;display:grid;gap:.25rem}" +
    ".pc-clauses label{display:flex;gap:.45rem;align-items:flex-start;font-size:.84rem;color:var(--ink-soft);cursor:pointer}" +
    ".pc-clauses code{font-size:.8rem;color:var(--ink);word-break:break-word}" +
    ".pc-pre{margin:.5rem 0;padding:.5rem .7rem;border-radius:8px;background:var(--code-bg);color:var(--code-ink);font:.8rem/1.45 'IBM Plex Mono',ui-monospace,monospace;white-space:pre-wrap;word-break:break-word}" +
    ".pc-res{width:100%;border-collapse:collapse;font-size:.82rem;margin:.3rem 0}" +
    ".pc-res th,.pc-res td{border:1px solid var(--line);padding:.3rem .45rem;text-align:left;vertical-align:top}" +
    ".pc-res th{background:var(--surface-2);color:var(--ink)}" +
    ".pc-good{color:var(--correct);font-weight:700}" +
    ".pc-bad{color:var(--incorrect);font-weight:700}" +
    ".pc-note{font-size:.8rem;color:var(--muted);margin:.3rem 0}");

  /* ------------------------------------------------------------------ pattern data --- */
  /* Structure drawings: nodes are {x,y,w,h,n,s,hot,ext}; edges are {a,b,k} with k = use, dep or real. */
  var PATTERNS = [
    { id: "singleton", name: "Singleton", fam: "Creational",
      problem: "Exactly one instance of a class must exist, and many parts of the program need to reach it.",
      example: "PulseSettings, loaded once at startup with values such as the payment gateway address.",
      cost: "The global accessor hides a dependency and makes tests hard. One instance means one per running process. Often better: create it once and pass it in.",
      nodes: [{ x: 10, y: 45, w: 110, h: 40, n: "BookingService" },
        { x: 200, y: 30, w: 150, h: 70, n: "PulseSettings", s: "- instance", hot: 1, l2: "+ getInstance()" }],
      edges: [{ a: 0, b: 1, k: "use", t: "getInstance()" }] },
    { id: "builder", name: "Builder", fam: "Creational",
      problem: "A complex object is assembled in steps with optional parts and must be valid when finished.",
      example: "A ClassSessionBuilder used by the manager's schedule view: studio, instructor, time, capacity, then build().",
      cost: "An extra class. For two or three parameters a plain constructor is simpler.",
      nodes: [{ x: 6, y: 45, w: 92, h: 40, n: "ScheduleView" },
        { x: 124, y: 38, w: 122, h: 54, n: "ClassSessionBuilder", s: "steps, then build()", hot: 1 },
        { x: 272, y: 45, w: 86, h: 40, n: "ClassSession" }],
      edges: [{ a: 0, b: 1, k: "use" }, { a: 1, b: 2, k: "dep", t: "creates" }] },
    { id: "factory", name: "Factory", fam: "Creational",
      problem: "Callers need an object but should not know which concrete class or configuration to build.",
      example: "MembershipFactory.create(tier, member, date) returns a Membership with the Basic, Premium or Elite rules.",
      cost: "One more class to keep in step with the products. Pointless when there is only one product and no choice.",
      nodes: [{ x: 6, y: 45, w: 92, h: 40, n: "Signup screen" },
        { x: 124, y: 38, w: 122, h: 54, n: "MembershipFactory", s: "create(tier, ...)", hot: 1 },
        { x: 272, y: 45, w: 86, h: 40, n: "Membership" }],
      edges: [{ a: 0, b: 1, k: "use" }, { a: 1, b: 2, k: "dep", t: "creates" }] },
    { id: "facade", name: "Facade", fam: "Structural",
      problem: "Clients must run a multi-class sequence, and each client keeps its own copy of the steps.",
      example: "BookingService.requestBooking() sits in front of Member, Membership, ClassSession and Booking for both the app and the front desk.",
      cost: "A facade that collects every rule becomes a god class. It should sequence work, not own the rules.",
      nodes: [{ x: 6, y: 20, w: 80, h: 32, n: "Member app" }, { x: 6, y: 78, w: 80, h: 32, n: "Front desk" },
        { x: 118, y: 40, w: 108, h: 50, n: "BookingService", s: "facade", hot: 1 },
        { x: 262, y: 10, w: 96, h: 28, n: "Membership" }, { x: 262, y: 50, w: 96, h: 28, n: "ClassSession" },
        { x: 262, y: 90, w: 96, h: 28, n: "Booking" }],
      edges: [{ a: 0, b: 2, k: "use" }, { a: 1, b: 2, k: "use" }, { a: 2, b: 3, k: "dep" }, { a: 2, b: 4, k: "dep" }, { a: 2, b: 5, k: "dep" }] },
    { id: "adapter", name: "Adapter", fam: "Structural",
      problem: "An existing component has the wrong interface for the code that needs it.",
      example: "GatewayAdapter implements PBMS's PaymentPort and translates each call to the payment provider's own API.",
      cost: "One more translation layer. Worth it when the outside interface is not yours to change.",
      nodes: [{ x: 6, y: 45, w: 90, h: 40, n: "BillingService" },
        { x: 118, y: 36, w: 104, h: 54, n: "PaymentPort", s: "interface", hot: 1 },
        { x: 118, y: 100, w: 104, h: 28, n: "GatewayAdapter" },
        { x: 262, y: 100, w: 96, h: 28, n: "Gateway API", ext: 1 }],
      edges: [{ a: 0, b: 1, k: "use" }, { a: 2, b: 1, k: "real" }, { a: 2, b: 3, k: "use" }] },
    { id: "strategy", name: "Strategy", fam: "Behavioral",
      problem: "Several interchangeable ways of doing one job exist, and the choice is made while the program runs.",
      example: "NotificationStrategy with Email, Sms and Push classes, chosen per member (the channels are an illustrative assumption).",
      cost: "A chooser is still needed somewhere. Pays when the variants really coexist.",
      nodes: [{ x: 6, y: 45, w: 80, h: 40, n: "Notifier" },
        { x: 110, y: 10, w: 132, h: 50, n: "NotificationStrategy", s: "interface", hot: 1 },
        { x: 100, y: 96, w: 64, h: 28, n: "Email" }, { x: 172, y: 96, w: 64, h: 28, n: "Sms" }, { x: 244, y: 96, w: 64, h: 28, n: "Push" }],
      edges: [{ a: 0, b: 1, k: "use" }, { a: 2, b: 1, k: "real" }, { a: 3, b: 1, k: "real" }, { a: 4, b: 1, k: "real" }] },
    { id: "observer", name: "Observer", fam: "Behavioral",
      problem: "When one object changes, others must react, and the object should not have to know who they are.",
      example: "A Booking announces Waitlisted to Confirmed; the member notifier, the front-desk console and reporting each react.",
      cost: "Notification order is not guaranteed, and a failing observer must not undo the change.",
      nodes: [{ x: 6, y: 45, w: 74, h: 40, n: "Booking", hot: 1 },
        { x: 104, y: 10, w: 132, h: 50, n: "BookingObserver", s: "interface" },
        { x: 92, y: 96, w: 82, h: 28, n: "Notifier" }, { x: 180, y: 96, w: 82, h: 28, n: "Console" }, { x: 268, y: 96, w: 90, h: 28, n: "Reporting" }],
      edges: [{ a: 0, b: 1, k: "use", t: "announces" }, { a: 2, b: 1, k: "real" }, { a: 3, b: 1, k: "real" }, { a: 4, b: 1, k: "real" }] }
  ];

  var QUIZ = [
    { ans: "singleton", q: "Each front-desk kiosk drives one receipt printer. Two queues talking to it would interleave receipts, so every screen on the kiosk must share a single print queue.",
      why: "One shared instance reached from many places is the Singleton problem. In practice, create the queue once and pass it in, which gives the single copy without a global accessor." },
    { ans: "builder", q: "A coordinator registers new equipment: name, studio, purchase date, warranty end, optional serial number, optional notes. Some rules span fields, and the form is filled over several screens.",
      why: "Many optional parts, assembled in steps and validated together at the end, is the Builder problem." },
    { ans: "factory", q: "Personal training sessions come as a trial, a single or a package, each created with different rules. Callers should not branch on the kind.",
      why: "Hiding which concrete class or configuration is created, so callers just ask by kind, is a Factory." },
    { ans: "facade", q: "The kiosk, the tablet and the phone app each need the same Freeze My Membership steps: check bookings ahead, pause billing and send a notice. Each now carries its own copy.",
      why: "One simple operation in front of several classes, so every client shares one sequence, is a Facade." },
    { ans: "adapter", q: "Pulse buys a door-lock system whose calls are named openDoor(code). PBMS wants to call unlock(studio, memberId) and must be able to swap the vendor later.",
      why: "Making an existing interface fit the one your code expects is an Adapter. Only the adapter changes when the vendor does." },
    { ans: "strategy", q: "A manager chooses, at run time, whether equipment downtime is summarized by hours, by repair cost or by members affected. All three coexist.",
      why: "Interchangeable algorithms for one job, chosen while the program runs, are Strategy." },
    { ans: "observer", q: "When a manager cancels a class, the app, the instructor's roster and the waitlist should all react, but ClassSession must not name any of them.",
      why: "One object announcing a change to others it does not know is Observer." }
  ];

  /* ---------------------------------------------------------------- contract data --- */
  /* Each clause has an id and text. Scenarios list the truth value of every clause of that kind in that
     situation (t), plus whether the situation is legitimate (legit / correct / ok). */
  var OPS = [
    { key: "add", label: "ClassSession.addBooking(b : Booking)",
      ctxLine: "context ClassSession::addBooking(b : Booking)",
      blurb: "Places a Requested booking into a free seat (the Requested to Confirmed transition when seats are available).",
      pre: [
        { id: "p1", text: "b.status = Requested", name: "requested", need: 1 },
        { id: "p2", text: "seatsTaken() < capacity", name: "hasRoom", need: 1 },
        { id: "p3", text: "b.status = Confirmed", name: "isConfirmed", note: "Wrong: contradicts the purpose, since the call is meant to confirm it." },
        { id: "p4", text: "seatsTaken() <= capacity", name: "notOver", note: "Too weak: it is true even when the session is full." }],
      calls: [
        { label: "Requested booking, 12 of 20 seats taken", legit: 1, t: { p1: 1, p2: 1, p3: 0, p4: 1 } },
        { label: "Requested booking, 19 of 20 seats taken", legit: 1, t: { p1: 1, p2: 1, p3: 0, p4: 1 } },
        { label: "Requested booking, 20 of 20 seats taken", legit: 0, t: { p1: 1, p2: 0, p3: 0, p4: 1 } },
        { label: "Booking already Confirmed (a double tap)", legit: 0, t: { p1: 0, p2: 1, p3: 1, p4: 1 } },
        { label: "Waitlisted booking, 12 of 20 seats taken", legit: 0, t: { p1: 0, p2: 1, p3: 0, p4: 1 } }],
      post: [
        { id: "q1", text: "b.status = Confirmed", name: "confirmed", need: 1 },
        { id: "q2", text: "seatsTaken() = seatsTaken@pre() + 1", name: "oneMoreSeat", need: 1 },
        { id: "q3", text: "seatsTaken() = capacity", name: "full", note: "Wrong: false after an ordinary booking into a half-empty session." },
        { id: "q4", text: "b.status <> Cancelled", name: "notCancelled", note: "Too weak: it also accepts a booking left Requested." }],
      versions: [
        { label: "Sets Confirmed but forgets to count the seat", correct: 0, t: { q1: 1, q2: 0, q3: 0, q4: 1 } },
        { label: "Counts the seat but leaves the booking Requested", correct: 0, t: { q1: 0, q2: 1, q3: 0, q4: 1 } },
        { label: "Cancels the booking by mistake", correct: 0, t: { q1: 0, q2: 0, q3: 0, q4: 0 } },
        { label: "Correct version (12 of 20 becomes 13 of 20)", correct: 1, t: { q1: 1, q2: 1, q3: 0, q4: 1 } }],
      inv: [
        { id: "i1", text: "seatsTaken() <= capacity", name: "withinCapacity", need: 1 },
        { id: "i2", text: "capacity > 0", name: "sensibleSize", need: 1 },
        { id: "i3", text: "seatsTaken() = capacity", name: "alwaysFull", note: "Wrong: an empty session is perfectly normal." }],
      states: [
        { label: "21 of 20 seats taken", ok: 0, t: { i1: 0, i2: 1, i3: 0 } },
        { label: "Capacity 0", ok: 0, t: { i1: 1, i2: 0, i3: 1 } },
        { label: "0 of 20 seats taken", ok: 1, t: { i1: 1, i2: 1, i3: 0 } },
        { label: "20 of 20 seats taken (full)", ok: 1, t: { i1: 1, i2: 1, i3: 1 } }] },
    { key: "freeze", label: "Membership.freeze()",
      ctxLine: "context Membership::freeze()",
      blurb: "Moves an Active membership to Frozen when the member has no bookings ahead (the freezeRequested transition).",
      pre: [
        { id: "p1", text: "status = Active", name: "active", need: 1 },
        { id: "p2", text: "member.bookingsAhead()->isEmpty()", name: "noBookingsAhead", need: 1 },
        { id: "p3", text: "status = Frozen", name: "alreadyFrozen", note: "Wrong: it asks for the state the call is meant to produce." },
        { id: "p4", text: "tier = 'Elite'", name: "eliteOnly", note: "Wrong: the case packet lets every tier freeze." }],
      calls: [
        { label: "Active Basic, no bookings ahead", legit: 1, t: { p1: 1, p2: 1, p3: 0, p4: 0 } },
        { label: "Active Elite, no bookings ahead", legit: 1, t: { p1: 1, p2: 1, p3: 0, p4: 1 } },
        { label: "Active, two bookings ahead", legit: 0, t: { p1: 1, p2: 0, p3: 0, p4: 0 } },
        { label: "Already Frozen", legit: 0, t: { p1: 0, p2: 1, p3: 1, p4: 0 } },
        { label: "PastDue after a failed renewal", legit: 0, t: { p1: 0, p2: 1, p3: 0, p4: 0 } }],
      post: [
        { id: "q1", text: "status = Frozen", name: "frozen", need: 1 },
        { id: "q2", text: "billingPaused = true", name: "billingPaused", need: 1 },
        { id: "q3", text: "status = Active", name: "stillActive", note: "Wrong: it contradicts the purpose of the call." },
        { id: "q4", text: "status <> Cancelled", name: "notCancelled", note: "Too weak: it also accepts a membership left Active." }],
      versions: [
        { label: "Sets Frozen but keeps billing the member", correct: 0, t: { q1: 1, q2: 0, q3: 0, q4: 1 } },
        { label: "Pauses billing but leaves the status Active", correct: 0, t: { q1: 0, q2: 1, q3: 1, q4: 1 } },
        { label: "Cancels the membership by mistake", correct: 0, t: { q1: 0, q2: 0, q3: 0, q4: 0 } },
        { label: "Correct version", correct: 1, t: { q1: 1, q2: 1, q3: 0, q4: 1 } }],
      inv: [
        { id: "i1", text: "endDate >= startDate", name: "datesInOrder", need: 1 },
        { id: "i2", text: "tier = 'Basic' or tier = 'Premium' or tier = 'Elite'", name: "knownTier", need: 1 },
        { id: "i3", text: "status = Active", name: "alwaysActive", note: "Wrong: memberships are also Pending, Frozen, PastDue and Cancelled." }],
      states: [
        { label: "End date before start date", ok: 0, t: { i1: 0, i2: 1, i3: 1 } },
        { label: "Tier 'Gold'", ok: 0, t: { i1: 1, i2: 0, i3: 1 } },
        { label: "A Frozen Premium membership", ok: 1, t: { i1: 1, i2: 1, i3: 0 } },
        { label: "An Active Basic membership", ok: 1, t: { i1: 1, i2: 1, i3: 1 } }] }
  ];

  /* ------------------------------------------------------------------- state --- */
  var tab = "cards";
  var cardIdx = 0;
  var quiz = { on: false, i: 0, right: 0, tried: 0, answered: false };
  var opIdx = 0;
  var picked = {};

  var node = {};
  var uid = ctx.uid("pc");

  function S(tag, attrs, text) { var n = svg(tag, attrs); if (text != null) n.textContent = text; return n; }
  function clearNode(n) { return ctx.clear(n); }

  /* -------------------------------------------------------------- pattern cards --- */
  function drawStructure(p) {
    var d = svg("svg", { viewBox: "0 0 364 134", "class": "pc-svg", role: "img",
      "aria-label": "Structure of the " + p.name + " pattern: " + p.nodes.map(function (n) { return n.n; }).join(", ") });
    var defs = S("defs", {});
    defs.appendChild(S("marker", { id: uid + "-o", viewBox: "0 0 10 10", refX: 9, refY: 5, markerWidth: 8, markerHeight: 8, orient: "auto" },
      null)).appendChild(S("path", { d: "M1 1L9 5L1 9", "class": "pc-arrow" }));
    defs.appendChild(S("marker", { id: uid + "-t", viewBox: "0 0 12 12", refX: 11, refY: 6, markerWidth: 10, markerHeight: 10, orient: "auto" },
      null)).appendChild(S("path", { d: "M1 1L11 6L1 11Z", "class": "pc-tri" }));
    d.appendChild(defs);
    function edgePoint(a, b) {
      var ax = a.x + a.w / 2, ay = a.y + a.h / 2, bx = b.x + b.w / 2, by = b.y + b.h / 2;
      var dx = bx - ax, dy = by - ay;
      var sx = dx ? (a.w / 2) / Math.abs(dx) : 1e9, sy = dy ? (a.h / 2) / Math.abs(dy) : 1e9;
      var t = Math.min(sx, sy);
      return [ax + dx * t, ay + dy * t];
    }
    p.edges.forEach(function (e) {
      var a = p.nodes[e.a], b = p.nodes[e.b];
      var p1 = edgePoint(a, b), p2 = edgePoint(b, a);
      var dashed = e.k === "dep" || e.k === "real";
      var line = S("line", { x1: p1[0].toFixed(1), y1: p1[1].toFixed(1), x2: p2[0].toFixed(1), y2: p2[1].toFixed(1),
        "class": dashed ? "pc-dash" : "pc-ln", "marker-end": "url(#" + uid + (e.k === "real" ? "-t" : "-o") + ")" });
      d.appendChild(line);
      if (e.t) d.appendChild(S("text", { x: ((p1[0] + p2[0]) / 2).toFixed(1), y: ((p1[1] + p2[1]) / 2 - 4).toFixed(1), "class": "pc-lbl" }, e.t));
    });
    p.nodes.forEach(function (n) {
      d.appendChild(S("rect", { x: n.x, y: n.y, width: n.w, height: n.h, rx: 4, "class": "pc-box" + (n.hot ? " hot" : "") + (n.ext ? " pc-ext" : "") }));
      if (n.s) {
        d.appendChild(S("text", { x: n.x + n.w / 2, y: n.y + 16, "class": "pc-name" }, n.n));
        d.appendChild(S("text", { x: n.x + n.w / 2, y: n.y + 30, "class": "pc-sub" }, n.s));
        if (n.l2) d.appendChild(S("text", { x: n.x + n.w / 2, y: n.y + 44, "class": "pc-sub" }, n.l2));
      } else {
        d.appendChild(S("text", { x: n.x + n.w / 2, y: n.y + n.h / 2 + 4, "class": "pc-name" }, n.n));
      }
    });
    return d;
  }

  function renderCards() {
    clearNode(node.cardsBody);
    var chips = el("div", { "class": "pc-chips", role: "group", "aria-label": "Choose a pattern" });
    if (quiz.on) {
      chips.appendChild(ctx.button("Back to the cards", function () { quiz.on = false; renderCards(); }));
    } else {
      PATTERNS.forEach(function (p, i) {
        chips.appendChild(ctx.button(p.name, function () { cardIdx = i; renderCards(); },
          { "aria-pressed": String(i === cardIdx) }));
      });
      chips.appendChild(ctx.button("Quiz me", function () {
        quiz = { on: true, i: 0, right: 0, tried: 0, answered: false };
        renderCards();
      }));
    }
    node.cardsBody.appendChild(chips);
    if (quiz.on) { renderQuiz(); return; }
    var p = PATTERNS[cardIdx];
    var card = el("div", { "class": "pc-card" }, [
      el("div", { "class": "pc-fam", text: p.fam + " pattern" }),
      el("h4", { text: p.name }),
      el("p", null, [el("b", { text: "Problem. " }), p.problem]),
      drawStructure(p),
      el("p", null, [el("b", { text: "Pulse Fitness. " }), p.example]),
      el("p", null, [el("b", { text: "Cost. " }), p.cost])
    ]);
    node.cardsBody.appendChild(card);
    var nav = el("div", { "class": "widget-controls" }, [
      ctx.button("Previous", function () { cardIdx = (cardIdx + PATTERNS.length - 1) % PATTERNS.length; renderCards(); }),
      ctx.button("Next", function () { cardIdx = (cardIdx + 1) % PATTERNS.length; renderCards(); })]);
    node.cardsBody.appendChild(nav);
    node.out.textContent = p.name + " (" + p.fam.toLowerCase() + "): " + p.problem;
  }

  function renderQuiz() {
    var q = QUIZ[quiz.i % QUIZ.length];
    node.cardsBody.appendChild(el("p", { "class": "pc-fam", text: "Which pattern fits? Problem " + (quiz.i % QUIZ.length + 1) + " of " + QUIZ.length }));
    node.cardsBody.appendChild(el("div", { "class": "pc-q", text: q.q }));
    var ans = el("div", { "class": "pc-ans", role: "group", "aria-label": "Pick a pattern" });
    PATTERNS.forEach(function (p) {
      ans.appendChild(ctx.button(p.name, function () {
        if (quiz.answered) return;
        quiz.answered = true; quiz.tried++;
        var right = p.id === q.ans;
        if (right) quiz.right++;
        Array.prototype.forEach.call(ans.querySelectorAll("button"), function (b) {
          if (b.textContent === p.name) b.setAttribute("data-st", right ? "right" : "wrong");
          if (!right && b.textContent === nameOf(q.ans)) b.setAttribute("data-st", "right");
        });
        node.out.textContent = (right ? "Correct. " : "Not quite: the answer is " + nameOf(q.ans) + ". ") + q.why +
          " Score: " + quiz.right + " of " + quiz.tried + ".";
      }));
    });
    node.cardsBody.appendChild(ans);
    node.cardsBody.appendChild(el("div", { "class": "widget-controls" }, [
      ctx.button("Next problem", function () { quiz.i++; quiz.answered = false; renderCards(); node.out.textContent = "Pick the pattern that fits the new problem."; })]));
    if (!quiz.tried) node.out.textContent = "Pick the pattern that fits the problem. Read the cards first if you need to.";
  }

  function nameOf(id) { for (var i = 0; i < PATTERNS.length; i++) if (PATTERNS[i].id === id) return PATTERNS[i].name; return id; }

  /* ----------------------------------------------------------- contract builder --- */
  function renderContract() {
    clearNode(node.conBody);
    var op = OPS[opIdx];
    var sel = el("select", { "aria-label": "Operation" });
    OPS.forEach(function (o, i) { sel.appendChild(el("option", { value: String(i), text: o.label })); });
    sel.value = String(opIdx);
    sel.addEventListener("change", function () { opIdx = Number(sel.value) || 0; picked = {}; renderContract(); });
    node.conBody.appendChild(el("div", { "class": "widget-controls" }, [el("label", null, ["Operation ", sel])]));
    node.conBody.appendChild(el("p", { "class": "pc-note", text: op.blurb + " Tick the clauses you want in the contract. Some are right, some too weak, some too strong, some wrong." }));

    function group(title, list) {
      node.conBody.appendChild(el("div", { "class": "pc-grp", text: title }));
      var ul = el("ul", { "class": "pc-clauses" });
      list.forEach(function (c) {
        var cb = el("input", { type: "checkbox", id: uid + "-" + opIdx + c.id });
        cb.checked = !!picked[c.id];
        cb.addEventListener("change", function () { picked[c.id] = cb.checked; renderResults(); });
        ul.appendChild(el("li", null, [el("label", null, [cb, el("code", { text: c.text })])]));
      });
      node.conBody.appendChild(ul);
    }
    group("Preconditions (the caller's duty)", op.pre);
    group("Postconditions (the supplier's promise)", op.post);
    group("Invariants (true whenever no operation is running)", op.inv);

    node.contractText = el("pre", { "class": "pc-pre", "aria-label": "Your contract" });
    node.conBody.appendChild(node.contractText);
    node.results = el("div");
    node.conBody.appendChild(node.results);
    node.conBody.appendChild(el("div", { "class": "widget-controls" }, [
      ctx.button("Clear my choices", function () { picked = {}; renderContract(); }),
      ctx.button("Show the textbook answer", function () {
        picked = {};
        [op.pre, op.post, op.inv].forEach(function (l) { l.forEach(function (c) { if (c.need) picked[c.id] = true; }); });
        renderContract();
      })]));
    renderResults();
  }

  function chosen(list) { return list.filter(function (c) { return picked[c.id]; }); }

  function renderResults() {
    var op = OPS[opIdx];
    var pre = chosen(op.pre), post = chosen(op.post), inv = chosen(op.inv);
    var lines = [op.ctxLine];
    pre.forEach(function (c) { lines.push("pre  " + c.name + ": " + c.text); });
    post.forEach(function (c) { lines.push("post " + c.name + ": " + c.text); });
    if (inv.length) {
      lines.push("");
      lines.push(op.ctxLine.indexOf("::") > 0 ? "context " + op.ctxLine.split(" ")[1].split("::")[0] : "context");
      inv.forEach(function (c) { lines.push("inv  " + c.name + ": " + c.text); });
    }
    node.contractText.textContent = lines.join("\n");

    var good = 0, total = 0;
    clearNode(node.results);

    function table(title, head, rows) {
      node.results.appendChild(el("div", { "class": "pc-grp", text: title }));
      var t = el("table", { "class": "pc-res" });
      t.appendChild(el("tr", null, head.map(function (h) { return el("th", { text: h }); })));
      rows.forEach(function (r) { t.appendChild(el("tr", null, r.map(function (c) { return typeof c === "string" ? el("td", { text: c }) : c; }))); });
      node.results.appendChild(t);
    }
    function verdict(ok, text) { return el("td", { "class": ok ? "pc-good" : "pc-bad", text: text }); }

    var rows1 = op.calls.map(function (c) {
      var admitted = pre.every(function (p) { return c.t[p.id]; });
      var ok = admitted === !!c.legit;
      total++; if (ok) good++;
      var msg = ok ? (admitted ? "Admitted, correctly" : "Refused, correctly")
        : (admitted ? "Admitted, but it should be refused (too weak)" : "Refused, but it is a legitimate call (too strong)");
      return [c.label, c.legit ? "legitimate" : "should be refused", verdict(ok, msg)];
    });
    table("Test calls against your preconditions", ["Call", "Truth", "Your contract"], rows1);

    var rows2 = op.versions.map(function (v) {
      var flagged = post.some(function (q) { return !v.t[q.id]; });
      var ok = flagged === !v.correct;
      total++; if (ok) good++;
      var msg = v.correct ? (flagged ? "False alarm: flags a correct version" : "Passes, correctly")
        : (flagged ? "Caught" : "Missed: the defect gets through");
      return [v.label, v.correct ? "correct" : "defective", verdict(ok, msg)];
    });
    table("Versions of the method against your postconditions", ["Version", "Truth", "Your contract"], rows2);

    var rows3 = op.states.map(function (s) {
      var rejected = inv.some(function (i) { return !s.t[i.id]; });
      var ok = rejected === !s.ok;
      total++; if (ok) good++;
      var msg = s.ok ? (rejected ? "Rejects a normal state (too strong)" : "Accepts, correctly")
        : (rejected ? "Rejected, correctly" : "Accepted: the bad state gets through");
      return [s.label, s.ok ? "normal" : "invalid", verdict(ok, msg)];
    });
    table("Object states against your invariants", ["State", "Truth", "Your contract"], rows3);

    var notes = [];
    [op.pre, op.post, op.inv].forEach(function (l) { l.forEach(function (c) { if (picked[c.id] && c.note) notes.push(c.text + " : " + c.note); }); });
    var missing = [];
    [op.pre, op.post, op.inv].forEach(function (l) { l.forEach(function (c) { if (c.need && !picked[c.id]) missing.push(c.text); }); });
    var msg = good + " of " + total + " checks come out right.";
    if (notes.length) msg += " Problem clauses: " + notes.join(" ");
    else if (missing.length) msg += " Still missing: " + missing.join("; ") + ".";
    else msg += " Every needed clause is in, and nothing wrong was added.";
    node.out.textContent = msg;
  }

  /* -------------------------------------------------------------------- shell --- */
  function showTab(t) {
    tab = t;
    node.cardsBody.hidden = t !== "cards";
    node.conBody.hidden = t !== "contract";
    node.tabCards.setAttribute("aria-pressed", String(t === "cards"));
    node.tabCon.setAttribute("aria-pressed", String(t === "contract"));
    if (t === "cards") renderCards(); else renderContract();
  }

  node.title = el("p", { "class": "widget-title", text: "Pattern cards and contract builder" });
  node.help = el("p", { "class": "widget-help", text: "Cards: flip through seven design patterns, then take the quiz. Contract builder: tick clauses and see which Pulse Fitness test calls, buggy versions and object states your contract gets right." });
  node.tabCards = ctx.button("Pattern cards", function () { showTab("cards"); }, { "aria-pressed": "true" });
  node.tabCon = ctx.button("Contract builder", function () { showTab("contract"); }, { "aria-pressed": "false" });
  node.tabs = el("div", { "class": "pc-tabs", role: "group", "aria-label": "Choose a view" }, [node.tabCards, node.tabCon]);
  node.cardsBody = el("div");
  node.conBody = el("div");
  node.conBody.hidden = true;
  node.out = el("div", { "class": "widget-out", "aria-live": "polite" });
  root.appendChild(el("div", null, [node.title, node.help, node.tabs, node.cardsBody, node.conBody, node.out]));
  showTab("cards");
});
