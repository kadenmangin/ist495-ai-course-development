/* Tier explorer (IST 420, Week 13 Lecture A).
   One idea in three tabs: where the four software functions run decides what crosses the network,
   what must be redeployed when a rule changes, and what survives when a link drops.
     1. Layers: pick an architecture (server-based, client-based, two-, three- or n-tier), click a function to see
        what it does for a Pulse Fitness booking, and step one booking request through the machines.
     2. Compare: six characteristics rated for server-based, client-based and client-server architectures.
        Weight what matters and read which one fits. Ratings are typical tendencies, not laws.
     3. Deployment: the Pulse Fitness deployment diagram with clickable nodes, and a switch that drops a studio's
        internet link to show what keeps working.
   Pulse figures come from the case packet; the member count is the only number used. Nothing here depends on the
   course schedule. */
// HOW TO USE: use the three tab buttons. Layers: choose an architecture, click a function box to read what it does,
// or press "Start a booking request" and then "Next step" to follow one request through the machines.
// Compare: load a scenario or move the six importance sliders to see which architecture scores best.
// Deployment: click a node (in the diagram or the button row) to see why it is there, and tick the checkbox to
// simulate a studio losing its internet link.
// HOW IT REGISTERS: ISTW.register(name, function (root, ctx)) is supplied by the shared widget runtime, which
// calls the function with root (DOM node to fill) and ctx (helpers: el and svg build elements, css injects a
// stylesheet once, uid makes unique ids, clear empties a node, button and slider build controls).
ISTW.register("tier-explorer", function (root, ctx) {
  var el = ctx.el, svg = ctx.svg;

  // Inject this widget's stylesheet (te- prefix keeps the class names unique).
  ctx.css("tier-explorer",
    ".te-tabs{display:flex;flex-wrap:wrap;gap:.35rem;margin:.2rem 0 .8rem}" +
    ".te-tabs button[aria-pressed=true]{background:var(--accent);color:var(--surface);border-color:var(--accent)}" +
    ".te-row{display:flex;flex-wrap:wrap;gap:.35rem;margin:.3rem 0}" +
    ".te-row button[aria-pressed=true]{background:var(--accent);color:var(--surface);border-color:var(--accent)}" +
    ".te-flow{display:flex;flex-wrap:wrap;align-items:stretch;gap:.3rem;margin:.7rem 0}" +
    ".te-mach{flex:1 1 9rem;min-width:0;border:1.5px solid var(--ink-soft);border-radius:8px;background:var(--surface-2);padding:.45rem .5rem}" +
    ".te-mach.te-client{border-color:var(--accent);background:color-mix(in srgb,var(--accent) 12%,var(--surface))}" +
    ".te-mach.te-on{outline:3px solid var(--accent);outline-offset:1px}" +
    ".te-mach h4{margin:0 0 .35rem;font-size:.84rem;color:var(--ink)}" +
    ".te-mach button{display:block;width:100%;margin:.2rem 0;text-align:left;font-size:.78rem;padding:.3rem .4rem}" +
    ".te-mach button[aria-pressed=true]{background:var(--accent);color:var(--surface);border-color:var(--accent)}" +
    ".te-empty{font-size:.78rem;color:var(--muted);margin:.2rem 0}" +
    ".te-hop{align-self:center;font-size:.74rem;color:var(--muted);text-align:center;flex:0 1 5.5rem}" +
    ".te-card{border:1px solid var(--line);background:var(--surface-2);border-radius:8px;padding:.6rem .8rem;margin:.5rem 0;font-size:.88rem;color:var(--ink)}" +
    ".te-card b{color:var(--ink)}" +
    ".te-note{font-size:.8rem;color:var(--muted);margin:.3rem 0}" +
    ".te-scroll{overflow-x:auto;max-width:100%}" +
    ".te-table{width:100%;border-collapse:collapse;font-size:.8rem;min-width:30rem}" +
    ".te-table th,.te-table td{border:1px solid var(--line);padding:.3rem .45rem;text-align:left;vertical-align:top}" +
    ".te-table th{background:var(--surface-2)}" +
    ".te-bar{height:.7rem;border-radius:4px;background:var(--accent);margin:.15rem 0}" +
    ".te-best{color:var(--correct);font-weight:600}" +
    ".te-sliders{display:grid;grid-template-columns:repeat(auto-fit,minmax(15rem,1fr));gap:.2rem .9rem}" +
    ".te-sliders label{justify-content:space-between}" +
    ".te-svg{width:100%;height:auto;display:block;max-width:44rem}" +
    ".te-node{fill:var(--surface-2);stroke:var(--ink-soft);stroke-width:1.5;cursor:pointer}" +
    ".te-node.te-sel{fill:color-mix(in srgb,var(--accent) 16%,var(--surface));stroke:var(--accent);stroke-width:2.4}" +
    ".te-node.te-off{stroke:var(--incorrect);stroke-dasharray:5 3}" +
    ".te-lab{fill:var(--ink);font:600 12px 'Public Sans',system-ui,sans-serif;pointer-events:none}" +
    ".te-sub{fill:var(--muted);font:11px 'Public Sans',system-ui,sans-serif;pointer-events:none}" +
    ".te-path{stroke:var(--ink-soft);stroke-width:1.5;fill:none}" +
    ".te-path.te-off{stroke:var(--incorrect);stroke-dasharray:5 3}" +
    ".te-zone{fill:none;stroke:var(--line-strong);stroke-width:1.3;stroke-dasharray:6 4}");

  // Data tables follow.
  /* ------------------------------------------------------------------ data */
  // The four software functions (plus the web-facing slice of application logic): name, does = what it does,
  // pulse = what it does for a Pulse Fitness booking.
  var FUNCS = {
    pres: { name: "Presentation logic",
      does: "Draws the class list, the Book button and the confirmation, and reads the member's taps. It is the user interface part of the work.",
      pulse: "On Priya's phone it is the booking screen. At the front desk it is the check-in console." },
    app: { name: "Application logic",
      does: "Applies the business rules from the analysis models: does her tier allow the class, are seats left, who gets priority on the waitlist, which Booking state comes next.",
      pulse: "It decides Requested becomes Confirmed because 19 of 20 seats are taken, or becomes Waitlisted because 20 of 20 are." },
    appweb: { name: "Application logic (web-facing)",
      does: "The part of the application logic that deals with the web itself: sessions, request routing and shaping the reply for a browser or app.",
      pulse: "It checks that Priya's session is valid and hands the booking request to the business rules." },
    acc: { name: "Data access logic",
      does: "Turns a request for information into reads and writes against storage, usually Structured Query Language (SQL), and returns the results.",
      pulse: "It counts the Confirmed and CheckedIn bookings for the session and inserts the new booking row." },
    store: { name: "Data storage",
      does: "Holds the data safely and durably: files or a database on disk, with backups.",
      pulse: "The members, class sessions and bookings that must survive a crash and be shared by all four studios." }
  };

  // The five architectures. machines = the computers in the chain (client = true for the user's device, f = the function ids
  // running there), hops = labels for the network links, steps = the booking request walked through (on = machine indexes
  // active at that step, t = narration), change = what a rule change involves, fit = where it suits.
  var ARCHS = [
    { id: "server", name: "Server-based",
      machines: [
        { n: "Terminal or thin screen", client: true, f: [] },
        { n: "Server host", client: false, f: ["pres", "app", "acc", "store"] }],
      hops: ["Keystrokes in, finished screens out"],
      steps: [
        { on: [0], t: "Priya taps Book on a terminal. The terminal does no thinking; it sends the keystroke." },
        { on: [0, 1], t: "Network: only the keystroke travels, a few bytes." },
        { on: [1], t: "The host draws the next screen, checks the seats, reads the bookings and writes the new one. Everything happens in one place." },
        { on: [0, 1], t: "Network: the finished screen comes back. Fast to build, but every tap needs the host." }],
      change: "A rule change is made once, on the host. Easy to control, but the host is the single point of failure and the only thing you can scale, by buying a bigger one.",
      fit: "Fits when one central machine must control everything. Weak when many sites need responsive screens and growth." },
    { id: "client", name: "Client-based",
      machines: [
        { n: "Client computer", client: true, f: ["pres", "app", "acc"] },
        { n: "File server", client: false, f: ["store"] }],
      hops: ["Whole files, even to read one record"],
      steps: [
        { on: [0], t: "Priya's client program starts the booking. The rules and the data access code all live on her computer." },
        { on: [0, 1], t: "Network: the client asks the file server for the bookings file. The server cannot search it, so the whole file travels." },
        { on: [0], t: "The client counts the seats and adds the booking in its own copy." },
        { on: [0, 1], t: "Network: the changed file goes back. If a second client changed the file meanwhile, one change can be lost unless the file is locked." }],
      change: "A rule change must be installed on every client computer. A client that missed the update applies the old rule.",
      fit: "Fits a few users and small files, such as one coordinator's equipment spreadsheet. Breaks down as users and file size grow." },
    { id: "two", name: "Two-tier client-server",
      machines: [
        { n: "Client", client: true, f: ["pres", "app"] },
        { n: "Database server", client: false, f: ["acc", "store"] }],
      hops: ["Queries out, results back"],
      steps: [
        { on: [0], t: "Priya's client shows the screen and runs the booking rules itself." },
        { on: [0, 1], t: "Network: a query goes out, count the bookings for session 812. Only the query travels, not the file." },
        { on: [1], t: "The database server runs the query and returns one number." },
        { on: [0, 1], t: "The client applies the tier and capacity rules, then sends an insert. The database stores it. Network traffic is small, but the rules live on every client." }],
      change: "A rule change still has to reach every client, because the application logic runs there. Each client also needs a way to reach the database directly.",
      fit: "Fits an internal desktop program with a modest number of managed computers. Awkward for thousands of member phones." },
    { id: "three", name: "Three-tier client-server",
      machines: [
        { n: "Client", client: true, f: ["pres"] },
        { n: "Application server", client: false, f: ["app"] },
        { n: "Database server", client: false, f: ["acc", "store"] }],
      hops: ["One request, one reply", "Queries and results"],
      steps: [
        { on: [0], t: "Priya's phone shows the screen and sends one request: book session 812. It holds no rules and no database login." },
        { on: [0, 1], t: "Network: a single small request reaches the application server." },
        { on: [1], t: "The application server applies the tier and capacity rules and asks the database what it needs." },
        { on: [1, 2], t: "Network: queries and results travel between the two servers, inside the hosting environment." },
        { on: [2], t: "The database server counts, inserts and commits the booking as one transaction." },
        { on: [0, 1, 2], t: "A short answer, Confirmed, goes back to the phone. Each tier can be scaled and secured on its own." }],
      change: "A rule change is installed on the application server only. Clients and the database stay as they are.",
      fit: "The mainstream pattern for a system like PBMS: many client types, central rules, a protected database." },
    { id: "n", name: "N-tier client-server",
      machines: [
        { n: "Client", client: true, f: ["pres"] },
        { n: "Web server", client: false, f: ["appweb"] },
        { n: "Application server", client: false, f: ["app"] },
        { n: "Database server", client: false, f: ["acc", "store"] }],
      hops: ["Web requests", "Service calls", "Queries"],
      steps: [
        { on: [0], t: "Priya's phone shows the screen and sends the booking request." },
        { on: [0, 1], t: "Network: the request reaches the web server, which validates the session and routes it." },
        { on: [1, 2], t: "The web server passes the call to the application server, which applies the booking rules." },
        { on: [2, 3], t: "Network: the application server queries the database server." },
        { on: [3], t: "The database server stores the booking and answers." },
        { on: [0, 1, 2, 3], t: "The answer climbs back up the chain. More hops mean more places to scale and more places to fail." }],
      change: "Web-facing changes and business-rule changes can be released separately. The cost is more servers to run, monitor and keep consistent.",
      fit: "Fits heavy or fast-changing systems where web handling and business rules need different teams or different scaling." }
  ];

  // The six characteristics, with s = rating (1 low, 3 medium, 5 high) for server-based, client-based and client-server in that order.
  var CHARS = [
    { n: "Low infrastructure cost", s: [1, 3, 5] },
    { n: "Low development cost", s: [3, 5, 1] },
    { n: "Ease of development", s: [1, 5, 3] },
    { n: "Rich interface", s: [1, 5, 5] },
    { n: "Control and security", s: [5, 1, 3] },
    { n: "Scalability", s: [1, 3, 5] }
  ];
  // Words shown in the comparison table for each characteristic, in the same column order as COLS.
  var LEVELS = {
    "Low infrastructure cost": ["Very high cost", "Medium cost", "Low cost"],
    "Low development cost": ["Medium cost", "Low cost", "High cost"],
    "Ease of development": ["Low", "High", "Medium"],
    "Rich interface": ["Low", "High", "High"],
    "Control and security": ["High", "Low", "Medium"],
    "Scalability": ["Low", "Medium", "High"]
  };
  // Column names, in the order used by CHARS ratings and LEVELS.
  var COLS = ["Server-based", "Client-based", "Client-server"];
  // Scenario presets: w = the importance weight (0 to 5) of each characteristic in CHARS order; why = explanation of the winner.
  var PRESETS = [
    { id: "pbms", name: "PBMS across four studios", w: [4, 3, 3, 4, 4, 5],
      why: "Growth to a fifth studio, a rich member interface and central control all matter, so client-server wins comfortably." },
    { id: "sheet", name: "One coordinator's equipment list", w: [5, 5, 5, 3, 1, 0],
      why: "One user, tiny data, no growth, no sensitive data. Client-based wins on cost and ease, which is why a shared spreadsheet is a fair answer there." },
    { id: "vault", name: "Tightly controlled central records", w: [1, 1, 1, 0, 5, 1],
      why: "When control and security outrank everything else, server-based closes the gap, though client-server still stays close." }
  ];

  // Nodes of the Pulse Fitness deployment diagram. st = UML stereotype shown on the node, x, y, w, h = position and size in
  // the SVG, studio = true for devices at a studio (these lose the link), cloud / external = where it runs,
  // art = deployed artifacts, tier = which tier it belongs to, why = the requirement that put it there, fail = what happens if it fails.
  var NODES = [
    { id: "phone", n: "Member phone", st: "device", x: 8, y: 10, w: 136, h: 70, studio: false,
      art: "member-app", tier: "Client (presentation logic)",
      why: "Operational requirement: members book from their own phones, so the client must be a device Pulse does not own or control. Keeping the rules off the phone is what keeps the rules consistent.",
      fail: "If the member has no connection, booking waits. Nothing is stored on the phone that could be lost." },
    { id: "tablet", n: "Front-desk tablet", st: "device", x: 8, y: 130, w: 136, h: 86, studio: true,
      art: "frontdesk-console, local-cache.db", tier: "Client (presentation logic, plus a small local cache)",
      why: "Performance and availability requirement: check-in must work even when studio Wi-Fi, which was not built for a business-critical system, drops. The cache holds today's bookings for this studio.",
      fail: "With the link down, check-in continues against the cache and queues each check-in. New bookings and cancellations wait, because seat counts must be decided centrally." },
    { id: "laptop", n: "Manager laptop", st: "device", x: 8, y: 266, w: 136, h: 56, studio: true,
      art: "web browser", tier: "Client (presentation logic)",
      why: "Cultural requirement: managers want visibility but not another program to install. A browser reaches the dashboard with nothing to deploy.",
      fail: "With the link down, the dashboard is unavailable. Reports are not needed to run a class, so this is an acceptable loss." },
    { id: "app", n: "Application server", st: "node", x: 250, y: 60, w: 160, h: 90, studio: false, cloud: true,
      art: "pbms-web, pbms-services, pbms-gateways", tier: "Application tier (application logic)",
      why: "Maintainability and security requirement: the rules live in one place, so a change to the Elite waitlist rule is released once. Roles are checked here, never in the client.",
      fail: "If it is down, every client loses booking. It is the node worth running at more than one copy, which a cloud platform makes cheap to do." },
    { id: "db", n: "Database server", st: "node", x: 250, y: 200, w: 160, h: 80, studio: false, cloud: true,
      art: "pulse-db", tier: "Data tier (data access logic and storage)",
      why: "Security and integrity requirement: bookings must never be double-counted or lost, so storage sits behind the application tier on a private link, with transactions and backups.",
      fail: "If it is down, nothing can be confirmed. Backups and a standby copy are the defence." },
    { id: "pay", n: "Payment gateway", st: "node", x: 490, y: 40, w: 140, h: 76, studio: false, cloud: true, external: true,
      art: "(provider's system)", tier: "External service",
      why: "Integration requirement from the case packet: Pulse keeps its payment gateway and PBMS calls it, rather than rebuilding payment processing or storing card data.",
      fail: "If it is down, sign-ups and renewals queue; bookings for existing members are not affected." },
    { id: "msg", n: "Message provider", st: "node", x: 490, y: 170, w: 140, h: 76, studio: false, cloud: true, external: true,
      art: "(provider's system)", tier: "External service",
      why: "Operational requirement: confirmations and waitlist alerts go out by email or push message through a provider reached by the NotificationGateway class.",
      fail: "If it is down, the booking still succeeds and the message is retried later." }
  ];
  // Links between nodes as [from id, to id, label, true when the link depends on the studio internet connection].
  var PATHS = [
    ["phone", "app", "HTTPS", false], ["tablet", "app", "HTTPS", true], ["laptop", "app", "HTTPS", true],
    ["app", "db", "SQL over TLS", false], ["app", "pay", "HTTPS", false], ["app", "msg", "HTTPS", false]
  ];

  // State.
  /* ----------------------------------------------------------------- state */
  // S = widget state: tab, arch = index of the chosen architecture (3 = three-tier), step = request step (-1 means not started),
  // fn = selected function, w = comparison weights, preset = chosen scenario (-1 for custom), node = selected node, down = link cut.
  var S = { tab: "layers", arch: 3, step: -1, fn: null, w: PRESETS[0].w.slice(), preset: 0, node: "app", down: false };

  var body = el("div");
  var tabsRow = el("div", { "class": "te-tabs", role: "group", "aria-label": "Views" });
  var out = el("div", { "class": "widget-out", "aria-live": "polite" });

  // Show html in the output area (callers must escape any text with esc).
  function setOut(html) { out.innerHTML = html; }
  // Escape the characters & and < so text can be inserted into HTML safely.
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }

  // Draw the three tab buttons.
  function drawTabs() {
    ctx.clear(tabsRow);
    [["layers", "Layers and one request"], ["compare", "Compare architectures"], ["deploy", "Pulse deployment"]].forEach(function (t) {
      tabsRow.appendChild(ctx.button(t[1], function () { S.tab = t[0]; render(); }, { "aria-pressed": String(S.tab === t[0]) }));
    });
  }

  // Tab 1: layers.
  /* --------------------------------------------------------------- layers */
  // Draw the Layers tab: architecture buttons, the chain of machines with clickable functions, the step controls and two
  // explanation cards (rule change, where it fits).
  function viewLayers() {
    var a = ARCHS[S.arch];
    var wrap = el("div");
    wrap.appendChild(el("p", { "class": "widget-help", text: "Pick an architecture. Click a function inside a machine to read what it does for a booking, or step a booking request through the machines." }));
    var pick = el("div", { "class": "te-row", role: "group", "aria-label": "Architecture" });
    ARCHS.forEach(function (x, i) {
      pick.appendChild(ctx.button(x.name, function () { S.arch = i; S.step = -1; S.fn = null; render(); }, { "aria-pressed": String(i === S.arch) }));
    });
    wrap.appendChild(pick);

    var flow = el("div", { "class": "te-flow" });
    var active = S.step >= 0 ? a.steps[S.step].on : [];
    a.machines.forEach(function (m, i) {
      if (i > 0) flow.appendChild(el("div", { "class": "te-hop", text: "↔ " + (a.hops[i - 1] || "") }));
      var box = el("div", { "class": "te-mach" + (m.client ? " te-client" : "") + (active.indexOf(i) >= 0 ? " te-on" : "") });
      box.appendChild(el("h4", { text: m.n + (m.client ? " (user's device)" : "") }));
      if (!m.f.length) box.appendChild(el("p", { "class": "te-empty", text: "Shows screens only. No logic runs here." }));
      m.f.forEach(function (fid) {
        box.appendChild(ctx.button(FUNCS[fid].name, function () { S.fn = fid; showFn(); markFn(); }, { "aria-pressed": String(S.fn === fid), "data-fn": fid }));
      });
      flow.appendChild(box);
    });
    wrap.appendChild(flow);

    var ctl = el("div", { "class": "widget-controls" });
    ctl.appendChild(ctx.button(S.step < 0 ? "Start a booking request" : "Next step", function () {
      S.step = S.step + 1 >= a.steps.length ? 0 : S.step + 1;
      render(); showStep();
    }));
    ctl.appendChild(ctx.button("Reset", function () { S.step = -1; S.fn = null; render(); }));
    wrap.appendChild(ctl);
    wrap.appendChild(el("div", { "class": "te-card", html: "<b>Rule change.</b> " + esc(a.change) }));
    wrap.appendChild(el("div", { "class": "te-card", html: "<b>Where it fits.</b> " + esc(a.fit) }));
    body.appendChild(wrap);

    if (S.step >= 0) showStep();
    else if (S.fn) showFn();
    else setOut("<b>" + esc(a.name) + ".</b> " + a.machines.length + " machine" + (a.machines.length > 1 ? "s" : "") + " in the chain. Click a function or start a booking request.");
  }
  // Update which function button looks pressed.
  function markFn() {
    var bs = body.querySelectorAll("button[data-fn]");
    for (var i = 0; i < bs.length; i++) bs[i].setAttribute("aria-pressed", String(bs[i].getAttribute("data-fn") === S.fn));
  }
  // Show the description of the selected function.
  function showFn() {
    var f = FUNCS[S.fn];
    if (!f) return;
    setOut("<b>" + esc(f.name) + ".</b> " + esc(f.does) + " <br><b>At Pulse:</b> " + esc(f.pulse));
  }
  // Show the narration for the current booking-request step.
  function showStep() {
    var a = ARCHS[S.arch];
    setOut("<b>Step " + (S.step + 1) + " of " + a.steps.length + ".</b> " + esc(a.steps[S.step].t));
  }

  // Tab 2: compare.
  /* -------------------------------------------------------------- compare */
  // Weighted average rating (0 to 5, one decimal) of each of the three architectures for the current weights.
  function scores() {
    var tot = [0, 0, 0], sum = 0;
    CHARS.forEach(function (c, i) {
      sum += S.w[i];
      for (var k = 0; k < 3; k++) tot[k] += S.w[i] * c.s[k];
    });
    return tot.map(function (t) { return sum ? Math.round((t / sum) * 10) / 10 : 0; });
  }
  var resultBox = null;
  // Redraw the three score bars and the best-fit sentence (ties show a message asking for a non-zero weight).
  function drawResult() {
    if (!resultBox) return;
    ctx.clear(resultBox);
    var sc = scores(), best = 0;
    for (var k = 1; k < 3; k++) if (sc[k] > sc[best]) best = k;
    var tied = sc[0] === sc[1] && sc[1] === sc[2];
    COLS.forEach(function (c, k) {
      var row = el("div");
      row.appendChild(el("div", { "class": k === best && !tied ? "te-best" : "", text: c + ": " + sc[k].toFixed(1) + " out of 5" }));
      row.appendChild(el("div", { "class": "te-bar", style: { width: Math.round(sc[k] / 5 * 100) + "%" } }));
      resultBox.appendChild(row);
    });
    var msg = tied ? "All three score the same. Set at least one weight above zero." : "<b>Best fit for these weights: " + COLS[best] + ".</b> ";
    if (!tied && S.preset >= 0) msg += esc(PRESETS[S.preset].why);
    else if (!tied) msg += "Move the weights to match your own system and watch the ranking change.";
    setOut(msg);
  }
  // Draw the Compare tab: scenario buttons, six sliders, the live result, and the ratings table.
  function viewCompare() {
    var wrap = el("div");
    wrap.appendChild(el("p", { "class": "widget-help", text: "Weight what matters from 0 to 5, or load a scenario. Scores are a weighted average of the typical ratings in the table." }));
    var pre = el("div", { "class": "te-row", role: "group", "aria-label": "Scenarios" });
    PRESETS.forEach(function (p, i) {
      pre.appendChild(ctx.button(p.name, function () { S.w = p.w.slice(); S.preset = i; render(); }, { "aria-pressed": String(S.preset === i) }));
    });
    wrap.appendChild(pre);
    var sl = el("div", { "class": "te-sliders" });
    CHARS.forEach(function (c, i) {
      sl.appendChild(ctx.slider("Importance: " + c.n, 0, 5, S.w[i], function (v) { S.w[i] = v; S.preset = -1; markPresets(pre); drawResult(); }));
    });
    wrap.appendChild(sl);
    resultBox = el("div", { "class": "te-card" });
    wrap.appendChild(resultBox);
    var tb = el("table", { "class": "te-table" });
    tb.appendChild(el("thead", null, el("tr", null, [el("th", { text: "Characteristic" })].concat(COLS.map(function (c) { return el("th", { text: c }); })))));
    var tbody = el("tbody");
    CHARS.forEach(function (c) {
      tbody.appendChild(el("tr", null, [el("td", { text: c.n })].concat(LEVELS[c.n].map(function (l) { return el("td", { text: l }); }))));
    });
    tb.appendChild(tbody);
    wrap.appendChild(el("div", { "class": "te-scroll" }, tb));
    wrap.appendChild(el("p", { "class": "te-note", text: "Ratings follow the comparison in Dennis, Wixom and Tegarden, Chapter 11. They describe typical designs. Client-server covers two-, three- and n-tier designs together." }));
    body.appendChild(wrap);
    drawResult();
  }
  // Update which scenario button looks pressed.
  function markPresets(row) {
    var bs = row.querySelectorAll("button");
    for (var i = 0; i < bs.length; i++) bs[i].setAttribute("aria-pressed", String(i === S.preset));
  }

  // Tab 3: deployment.
  /* ----------------------------------------------------------- deployment */
  // Find a node by id (falls back to the first node).
  function nodeById(id) { for (var i = 0; i < NODES.length; i++) if (NODES[i].id === id) return NODES[i]; return NODES[0]; }
  // True when the studio link is down and this node sits at the studio.
  function isCut(n) { return S.down && n.studio; }
  var nodeEls = {};
  // Draw the Deployment tab: node buttons, the link-down checkbox and the SVG deployment diagram.
  function viewDeploy() {
    var wrap = el("div");
    wrap.appendChild(el("p", { "class": "widget-help", text: "Select a node to see what runs on it and which requirement put it there. Switch off a studio's internet link to see what keeps working." }));
    var picker = el("div", { "class": "te-row", role: "group", "aria-label": "Nodes" });
    NODES.forEach(function (n) {
      picker.appendChild(ctx.button(n.n, function () { S.node = n.id; paintDeploy(); }, { "aria-pressed": String(S.node === n.id), "data-node": n.id }));
    });
    wrap.appendChild(picker);
    var cb = el("input", { type: "checkbox", id: ctx.uid("te-down") });
    if (S.down) cb.checked = true;
    cb.addEventListener("change", function () { S.down = cb.checked; paintDeploy(); });
    wrap.appendChild(el("div", { "class": "widget-controls" }, el("label", null, [cb, "Studio internet link is down"])));

    var d = svg("svg", { "class": "te-svg", viewBox: "0 0 640 336", role: "img",
      "aria-label": "Deployment diagram: three client devices connect over HTTPS to an application server, which uses a database server and two external services." });
    // Dashed box for the cloud hosting provider.
    d.appendChild(svg("rect", { "class": "te-zone", x: 232, y: 20, width: 196, height: 280, rx: 8 }));
    d.appendChild(svg("text", { "class": "te-sub", x: 330, y: 36, "text-anchor": "middle" }, "Cloud hosting provider"));
    PATHS.forEach(function (p) {
      var a = nodeById(p[0]), b = nodeById(p[1]);
      var x1 = a.x + a.w, y1 = a.y + a.h / 2, x2 = b.x, y2 = b.y + b.h / 2;
      // The application-to-database link runs vertically between the bottom of one box and the top of the other.
      if (p[0] === "app" && p[1] === "db") { x1 = a.x + a.w / 2; y1 = a.y + a.h; x2 = b.x + b.w / 2; y2 = b.y; }
      var ln = svg("line", { "class": "te-path", x1: x1, y1: y1, x2: x2, y2: y2, "data-cut": p[3] ? "1" : "0" });
      nodeEls["path" + p[0] + p[1]] = ln;
      d.appendChild(ln);
      d.appendChild(svg("text", { "class": "te-sub", x: (x1 + x2) / 2 + (p[0] === "app" && p[1] === "db" ? 40 : 0), y: (y1 + y2) / 2 - 4, "text-anchor": "middle" }, p[2]));
    });
    NODES.forEach(function (n) {
      var g = svg("g", { tabindex: "0", role: "button", "aria-label": n.n + ", " + n.st });
      var r = svg("rect", { "class": "te-node", x: n.x, y: n.y, width: n.w, height: n.h, rx: 6 });
      g.appendChild(r);
      g.appendChild(svg("text", { "class": "te-sub", x: n.x + n.w / 2, y: n.y + 18, "text-anchor": "middle" }, "«" + n.st + "»"));
      g.appendChild(svg("text", { "class": "te-lab", x: n.x + n.w / 2, y: n.y + 36, "text-anchor": "middle" }, n.n));
      // The artifact list is comma-separated; each artifact is drawn on its own line.
      var first = n.art.split(", ");
      first.forEach(function (t, i) {
        g.appendChild(svg("text", { "class": "te-sub", x: n.x + n.w / 2, y: n.y + 54 + i * 14, "text-anchor": "middle" }, t));
      });
      g.addEventListener("click", function () { S.node = n.id; paintDeploy(); });
      g.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { S.node = n.id; paintDeploy(); if (e.preventDefault) e.preventDefault(); } });
      nodeEls[n.id] = r;
      d.appendChild(g);
    });
    wrap.appendChild(d);
    body.appendChild(wrap);
    nodeEls.picker = picker;
    paintDeploy();
  }
  // Restyle the nodes, links and buttons for the current selection and link state, and show the node's explanation.
  function paintDeploy() {
    NODES.forEach(function (n) {
      var cls = "te-node" + (S.node === n.id ? " te-sel" : "") + (isCut(n) ? " te-off" : "");
      if (nodeEls[n.id]) nodeEls[n.id].setAttribute("class", cls);
    });
    PATHS.forEach(function (p) {
      var ln = nodeEls["path" + p[0] + p[1]];
      if (ln) ln.setAttribute("class", "te-path" + (S.down && p[3] ? " te-off" : ""));
    });
    var bs = nodeEls.picker ? nodeEls.picker.querySelectorAll("button") : [];
    for (var i = 0; i < bs.length; i++) bs[i].setAttribute("aria-pressed", String(bs[i].getAttribute("data-node") === S.node));
    var n = nodeById(S.node);
    var msg = "<b>" + esc(n.n) + "</b> (" + esc(n.st) + "). <b>Artifacts:</b> " + esc(n.art) + ". <b>Tier:</b> " + esc(n.tier) + ". <br><b>Why it is here.</b> " + esc(n.why);
    if (S.down) {
      if (n.studio) msg += " <br><b>Link down:</b> " + esc(n.fail);
      else if (n.id === "phone") msg += " <br><b>Link down:</b> members on cellular data still reach the application server, so online booking keeps working from their phones. " + esc(n.fail);
      else msg += " <br><b>Link down:</b> this node is unaffected, but the studio devices cannot reach it. Check-in continues from the tablet's cache.";
    } else {
      msg += " <br><b>If it fails.</b> " + esc(n.fail);
    }
    setOut(msg);
  }

  // Main redraw: clear the page, then draw the active tab.
  /* ------------------------------------------------------------------ main */
  function render() {
    ctx.clear(body);
    nodeEls = {};
    resultBox = null;
    drawTabs();
    if (S.tab === "layers") viewLayers();
    else if (S.tab === "compare") viewCompare();
    else viewDeploy();
  }

  // Assemble the widget and draw the first tab.
  root.appendChild(el("div", null, [
    el("p", { "class": "widget-title", text: "Tier explorer: where does each function run?" }),
    tabsRow, body, out
  ]));
  render();
});
