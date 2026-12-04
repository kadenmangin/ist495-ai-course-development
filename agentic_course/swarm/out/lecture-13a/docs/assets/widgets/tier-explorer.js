/* Tier explorer (IST 420, Week 13 Lecture A).
   One idea: an architecture is a decision about which machine runs each of the four software functions,
   and that decision decides what crosses the network and how the system trades cost, control and growth.
     1. Tiers: pick an architecture (server-based, client-based, two-tier, three-tier, n-tier) and see which node runs
        presentation, application logic, data access logic and data storage. Click a function to read what it does
        there. Step through one Pulse Fitness booking request and watch what travels between nodes.
     2. Compare: six sliders say how much each characteristic matters. The widget scores the three architecture
        families with simple ordinal ratings (3 is best for that characteristic) and shows how the best fit moves.
        Three presets load a Pulse Fitness situation.
   Ratings are the qualitative tendencies of the textbook-style comparison (see the course textbook), not measurements.
   The request trace and sample figures are illustrative. No schedule facts live in this file. */
ISTW.register("tier-explorer", function (root, ctx) {
  var el = ctx.el, svg = ctx.svg;

  ctx.css("tier-explorer",
    ".te-tabs,.te-row{display:flex;flex-wrap:wrap;gap:.35rem;margin:.3rem 0 .6rem}" +
    ".te-h{font-weight:600;font-size:.84rem;color:var(--ink);margin:.6rem 0 .2rem}" +
    ".te-note{font-size:.8rem;color:var(--muted);margin:.3rem 0}" +
    ".te-svg{width:100%;height:auto;display:block;max-width:44rem}" +
    ".te-box{border:1px solid var(--line);background:var(--surface-2);border-radius:8px;padding:.5rem .7rem;margin:.4rem 0;font-size:.88rem;color:var(--ink)}" +
    ".te-cols{display:flex;flex-wrap:wrap;gap:.6rem}.te-cols>div{flex:1 1 14rem;min-width:0}" +
    ".te-bar{display:flex;align-items:center;gap:.5rem;margin:.3rem 0;font-size:.85rem}" +
    ".te-bar>span:first-child{flex:0 0 9.5rem;color:var(--ink)}" +
    ".te-track{flex:1 1 auto;height:.9rem;border:1px solid var(--line-strong);border-radius:6px;background:var(--surface-2);overflow:hidden}" +
    ".te-fill{display:block;height:100%;background:var(--accent)}" +
    ".te-best .te-fill{background:var(--correct)}" +
    ".te-num{flex:0 0 2.6rem;text-align:right;font-variant-numeric:tabular-nums;color:var(--ink-soft)}" +
    ".te-sliders label{display:flex;flex-wrap:wrap;align-items:center;gap:.4rem;font-size:.84rem;margin:.25rem 0;color:var(--ink-soft)}" +
    ".te-scroll{overflow-x:auto;max-width:100%}" +
    ".te-table{border-collapse:collapse;font-size:.8rem;margin:.4rem 0;min-width:30rem;width:100%}" +
    ".te-table th,.te-table td{border:1px solid var(--line);padding:.3rem .45rem;text-align:left}" +
    ".te-table th{background:var(--surface-2);font-weight:600}");

  /* ------------------------------------------------------------- data */
  var FUNCS = [
    { name: "Presentation", def: "Shows information to the person and takes their input: screens, forms, taps." },
    { name: "Application logic", def: "The business rules from the models: is a seat free, does the tier allow this class, what state does the booking enter." },
    { name: "Data access", def: "The code that turns a need into a database request, such as a SQL query, and turns the answer back into objects." },
    { name: "Data storage", def: "Where the data lives and is kept safe: tables, files, indexes, backups." }
  ];

  /* assign: node index that runs each function (presentation, application, data access, storage) */
  var ARCHS = [
    { id: "server", name: "Server-based",
      nodes: ["Terminal", "Host server"], assign: [1, 1, 1, 1],
      cells: ["booking screens", "seat rule", "queries", "booking tables"],
      cross: "Keystrokes go in and screen text comes out. The terminal runs none of the four functions.",
      strong: "One place to secure, update and back up. The client needs almost nothing, so it is cheap to replace.",
      weak: "The host does all the work for every user, so response time and the network become the limit. Screens are plain, and the host is a costly single machine.",
      pulse: "A head-office host and a text terminal at each front desk. Control is easy, but four studios share one host and one link, and the screens cannot look like a modern booking app.",
      steps: [
        { f: 0, t: 1, label: "keystrokes", text: "The associate types the member and class on the terminal. The terminal only sends the keystrokes." },
        { f: 1, t: 1, label: "host works", text: "The host runs all four functions: it checks the seat rule, reads the tables and writes the booking." },
        { f: 1, t: 0, label: "screen text", text: "The host sends back the screen text 'Confirmed'. The terminal displays it." }
      ] },
    { id: "client", name: "Client-based",
      nodes: ["Client PC", "File server"], assign: [0, 0, 0, 1],
      cells: ["booking screens", "seat rule", "file reading", "booking file"],
      cross: "Whole files, or large blocks of a file, travel to the client, which searches and edits its own copy.",
      strong: "Easy and cheap to build, rich screens, no server software beyond file sharing.",
      weak: "The file server cannot check a rule, so two clients can both take the last seat. Every client holds every record, so control is weak, and traffic grows with the data.",
      pulse: "The equipment spreadsheet on a shared drive is a small client-based system. It works for one coordinator and fails as soon as two people edit at once.",
      steps: [
        { f: 0, t: 1, label: "send the file", text: "The client asks the file server for the whole bookings file, not for one class." },
        { f: 1, t: 0, label: "whole file", text: "The file server only stores files, so it sends everything it holds. This is the network cost of client-based design." },
        { f: 0, t: 0, label: "client works", text: "The client finds the class, checks the seat rule and edits its own copy. A second client with an older copy could do the same." },
        { f: 0, t: 1, label: "write it back", text: "The client writes the file back. The last writer wins, so a booking can be lost." }
      ] },
    { id: "two", name: "Two-tier",
      nodes: ["Client (thick)", "Database server"], assign: [0, 0, 1, 1],
      cells: ["booking screens", "seat rule", "SQL handling", "booking tables"],
      cross: "A database request goes out and only the matching rows come back.",
      strong: "Much less network traffic than client-based, the database enforces integrity, and development is straightforward.",
      weak: "Business rules are copied to every client, so a rule change means updating every machine. Clients hold database credentials and the database carries every connection.",
      pulse: "A desktop check-in program at each studio PC talking straight to one central database. It suits a small trusted network, and it is awkward for tablets, phones and a fifth studio.",
      steps: [
        { f: 0, t: 1, label: "SQL request", text: "The client asks the database server for the seat count of this one class." },
        { f: 1, t: 0, label: "one row", text: "The database server returns one row: 19 of 20 seats taken. Far less data than the whole file." },
        { f: 0, t: 0, label: "client rule", text: "The client applies the business rule on its own machine: a seat is free and the tier allows it." },
        { f: 0, t: 1, label: "SQL write", text: "The client sends the insert for the booking. The database server stores it and keeps the data consistent." }
      ] },
    { id: "three", name: "Three-tier",
      nodes: ["Client", "Application server", "Database server"], assign: [0, 1, 2, 2],
      cells: ["booking screens", "seat rule", "SQL handling", "booking tables"],
      cross: "Requests go to the application server, which sends its own database requests.",
      strong: "Rules live in one place and change once. The client can be thin, never touches the database, and each tier can grow on its own.",
      weak: "More machines and more network hops, harder to build and test, and a failure in any tier can stop the service.",
      pulse: "Browsers on tablets and phones, one application server holding the booking rules, one database server. This is the mainstream pattern and the shape of the recommended PBMS design.",
      steps: [
        { f: 0, t: 1, label: "HTTP request", text: "The browser sends one request: book this session for this member. It holds no rules." },
        { f: 1, t: 2, label: "SQL read", text: "The application server asks the database server for the seat count." },
        { f: 2, t: 1, label: "19 of 20", text: "The database server answers with the count." },
        { f: 1, t: 1, label: "rule applied", text: "The application server applies the business rule and decides the booking becomes Confirmed." },
        { f: 1, t: 2, label: "SQL write", text: "The application server writes the booking. Only this tier holds the database credentials." },
        { f: 1, t: 0, label: "result", text: "The application server returns the result and the browser shows the Confirmed screen." }
      ] },
    { id: "ntier", name: "N-tier",
      nodes: ["Client", "Web server", "Application server", "Database server"], assign: [0, 2, 3, 3],
      cells: ["booking screens", "seat rule", "SQL handling", "booking tables"],
      cross: "Web requests, calls between the servers, then database requests.",
      strong: "The same gains as three-tier with finer separation: the web tier, one or more application services and the database scale and are secured separately.",
      weak: "The most complexity and cost to build, run and monitor, and every extra hop adds delay and one more thing that can fail.",
      pulse: "A web tier for the member app and manager dashboard, application services for booking and equipment, a payment gateway adapter, and a database. It fits if PBMS grows well beyond four studios.",
      steps: [
        { f: 0, t: 1, label: "HTTPS request", text: "The browser sends the request to the web server, which handles web-facing work such as sessions and pages." },
        { f: 1, t: 2, label: "service call", text: "The web server calls the application server's booking service. The seat rule is held there." },
        { f: 2, t: 3, label: "SQL read", text: "The application server asks the database server for the seat count." },
        { f: 3, t: 2, label: "19 of 20", text: "The database server answers with the count." },
        { f: 2, t: 2, label: "rule applied", text: "The booking service applies the rule and writes the booking." },
        { f: 2, t: 1, label: "result", text: "The booking service returns the result to the web server." },
        { f: 1, t: 0, label: "page", text: "The web server builds the page and the browser shows Confirmed." }
      ] }
  ];

  /* compare tab: ratings 1 to 3, where 3 is best for that characteristic */
  var CHARS = [
    { id: "infra", name: "Low infrastructure cost", words: ["Very high cost", "Medium cost", "Low cost"], r: [1, 2, 3] },
    { id: "devcost", name: "Low development cost", words: ["Medium cost", "Low cost", "High cost"], r: [2, 3, 1] },
    { id: "ease", name: "Ease of development", words: ["Low ease", "High ease", "Medium ease"], r: [1, 3, 2] },
    { id: "ui", name: "Interface capability", words: ["Low", "High", "High"], r: [1, 3, 3] },
    { id: "ctrl", name: "Control and security", words: ["High", "Low", "Medium"], r: [3, 1, 2] },
    { id: "scale", name: "Scalability", words: ["Low", "Medium", "High"], r: [1, 2, 3] }
  ];
  var FAMILIES = ["Server-based", "Client-based", "Client-server"];
  var PRESETS = [
    { name: "PBMS across four studios", w: [2, 2, 1, 3, 3, 3],
      note: "Tablets and phones, a fifth studio coming, member data to protect: interface, control and scalability dominate, so client-server leads." },
    { name: "One-desk prototype this month", w: [2, 3, 3, 2, 1, 0],
      note: "One user, no growth, speed of building matters most: cheap and easy to build wins, so client-based leads. This is a prototype answer, not a PBMS answer." },
    { name: "Tightly controlled central records", w: [1, 1, 0, 1, 3, 1],
      note: "If control outweighs everything and the screens may be plain, server-based moves up. Say aloud what you give up." }
  ];

  /* ------------------------------------------------------------- state */
  var st = { tab: "tiers", a: 3, fn: -1, step: -1, w: PRESETS[0].w.slice(), preset: 0 };

  /* ------------------------------------------------------------- layout */
  var title = el("p", { "class": "widget-title", text: "Tier explorer: who runs which function?" });
  var help = el("p", { "class": "widget-help", text: "Tiers tab: pick an architecture, click a function, then step through one booking request. Compare tab: set how much each characteristic matters and see the best fit move." });
  var out = el("div", { "class": "widget-out", "aria-live": "polite" });
  var tabBtns = [];
  var tabs = el("div", { "class": "te-tabs", role: "group", "aria-label": "Explorer views" });
  var pTiers = el("div", null);
  var pComp = el("div", { hidden: true });

  function setTab(t) {
    st.tab = t;
    tabBtns.forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-t") === t)); });
    if (t === "tiers") { pTiers.removeAttribute("hidden"); pComp.setAttribute("hidden", ""); drawTiers(); }
    else { pComp.removeAttribute("hidden"); pTiers.setAttribute("hidden", ""); drawCompare(); }
  }
  [["tiers", "Tiers and requests"], ["compare", "Compare and weigh"]].forEach(function (p) {
    var b = ctx.button(p[1], function () { setTab(p[0]); }, { "aria-pressed": String(p[0] === st.tab), "data-t": p[0] });
    tabBtns.push(b);
    tabs.appendChild(b);
  });

  /* ------------------------------------------------------------- tiers panel */
  var archRow = el("div", { "class": "te-row", role: "group", "aria-label": "Architecture" });
  var archBtns = ARCHS.map(function (a, i) {
    var b = ctx.button(a.name, function () { st.a = i; st.step = -1; drawTiers(); say(a.name + ": " + a.cross); }, { "aria-pressed": String(i === st.a) });
    archRow.appendChild(b);
    return b;
  });
  var fnRow = el("div", { "class": "te-row", role: "group", "aria-label": "Software function" });
  var fnBtns = FUNCS.map(function (f, i) {
    var b = ctx.button(f.name, function () { st.fn = (st.fn === i ? -1 : i); drawTiers(); sayFunction(); }, { "aria-pressed": "false" });
    fnRow.appendChild(b);
    return b;
  });
  var drawing = svg("svg", { "class": "te-svg", viewBox: "0 0 640 322", role: "img", "aria-label": "Grid of four software functions against the machines of the chosen architecture" });
  var traceRow = el("div", { "class": "te-row" });
  var nextBtn = ctx.button("Next step of the booking request", function () { stepTrace(); });
  var resetBtn = ctx.button("Reset request", function () { st.step = -1; drawTiers(); say("Request reset. Press Next step to follow one booking."); });
  traceRow.appendChild(nextBtn);
  traceRow.appendChild(resetBtn);
  var infoBox = el("div", { "class": "te-box" });
  pTiers.appendChild(el("div", { "class": "te-h", text: "1. Choose an architecture" }));
  pTiers.appendChild(archRow);
  pTiers.appendChild(el("div", { "class": "te-h", text: "2. Click a function to see what it does there" }));
  pTiers.appendChild(fnRow);
  pTiers.appendChild(drawing);
  pTiers.appendChild(el("div", { "class": "te-h", text: "3. Follow one Pulse Fitness request: book the last seat in Tuesday 6 pm Cycling at Uptown" }));
  pTiers.appendChild(traceRow);
  pTiers.appendChild(infoBox);

  var markerId = ctx.uid("te-arrow");

  function say(t) { out.textContent = t; }

  function sayFunction() {
    var a = ARCHS[st.a];
    if (st.fn < 0) { say("Showing " + a.name + ": " + a.cross); return; }
    var f = FUNCS[st.fn];
    say(f.name + " runs on the " + a.nodes[a.assign[st.fn]] + " in " + a.name + ". " + f.def);
  }

  function stepTrace() {
    var a = ARCHS[st.a];
    st.step = (st.step + 1) % a.steps.length;
    drawTiers();
    var s = a.steps[st.step];
    var who = s.f === s.t ? "on the " + a.nodes[s.f] : "from the " + a.nodes[s.f] + " to the " + a.nodes[s.t];
    say("Step " + (st.step + 1) + " of " + a.steps.length + ", " + who + ": " + s.text);
  }

  function drawTiers() {
    var a = ARCHS[st.a];
    archBtns.forEach(function (b, i) { b.setAttribute("aria-pressed", String(i === st.a)); });
    fnBtns.forEach(function (b, i) { b.setAttribute("aria-pressed", String(i === st.fn)); });
    nextBtn.textContent = st.step < 0 ? "Start the booking request" : (st.step === a.steps.length - 1 ? "Replay from step 1" : "Next step of the booking request");
    ctx.clear(drawing);
    var defs = svg("defs", null, svg("marker", { id: markerId, viewBox: "0 0 12 12", refX: 11, refY: 6, markerWidth: 10, markerHeight: 10, orient: "auto" },
      svg("path", { d: "M1 1L11 6L1 11Z", "class": "dg-head-fill" })));
    drawing.appendChild(defs);
    var n = a.nodes.length, gap = 10, x0 = 130, cw = (500 - (n - 1) * gap) / n;
    var cx = function (i) { return x0 + i * (cw + gap) + cw / 2; };
    var s = st.step >= 0 ? a.steps[st.step] : null;
    function txt(x, y, s2, cls, anchor, size, weight) {
      var t = svg("text", { "class": cls || "dg-text", x: x, y: y, "text-anchor": anchor || "middle" });
      t.style.fontSize = (size || 12) + "px";
      if (weight) t.style.fontWeight = weight;
      t.textContent = s2;
      drawing.appendChild(t);
    }
    // node headers
    a.nodes.forEach(function (nm, i) {
      var active = s && (s.f === i || s.t === i);
      drawing.appendChild(svg("rect", { "class": active ? "dg-accent" : "dg-box", x: x0 + i * (cw + gap), y: 20, width: cw, height: 40, rx: 6 }));
      txt(cx(i), 44, nm, "dg-text", "middle", 12, 700);
    });
    // trace arrow
    if (s) {
      if (s.f === s.t) {
        txt(cx(s.f), 88, "works here: " + s.label, "dg-text", "middle", 12, 600);
        drawing.appendChild(svg("circle", { "class": "dg-head-fill", cx: cx(s.f), cy: 66, r: 3 }));
      } else {
        var y = 96;
        drawing.appendChild(svg("path", { "class": "dg-line", d: "M" + cx(s.f) + " " + y + "L" + cx(s.t) + " " + y, "marker-end": "url(#" + markerId + ")" }));
        drawing.appendChild(svg("path", { "class": "dg-dash", d: "M" + cx(s.f) + " 60V" + y }));
        txt((cx(s.f) + cx(s.t)) / 2, y - 8, s.label, "dg-text", "middle", 12, 600);
      }
    } else {
      txt(385, 92, "Press Start to follow one request across the machines", "dg-muted", "middle", 12);
    }
    // function rows
    FUNCS.forEach(function (f, r) {
      var y = 120 + r * 48;
      var sel = st.fn === r;
      txt(8, y + 24, f.name, "dg-text", "start", 12, sel ? 700 : 400);
      for (var c = 0; c < n; c++) {
        var here = a.assign[r] === c;
        var running = s && here && (s.f === c || s.t === c) && (s.f === s.t || true);
        drawing.appendChild(svg("rect", { "class": here ? "dg-accent" : "dg-lane", x: x0 + c * (cw + gap), y: y, width: cw, height: 40, rx: 5,
          "stroke-width": sel ? 3 : (running ? 2.6 : null) }));
        if (here) txt(cx(c), y + 24, a.cells[r], "dg-text", "middle", 12);
      }
    });
    // info box
    ctx.clear(infoBox);
    infoBox.appendChild(el("p", { "class": "te-note", html: "" }));
    infoBox.removeChild(infoBox.firstChild);
    var cols = el("div", { "class": "te-cols" });
    cols.appendChild(el("div", null, [el("b", { text: "What crosses the network" }), el("div", { text: a.cross })]));
    cols.appendChild(el("div", null, [el("b", { text: "Strength" }), el("div", { text: a.strong })]));
    cols.appendChild(el("div", null, [el("b", { text: "Weakness" }), el("div", { text: a.weak })]));
    cols.appendChild(el("div", null, [el("b", { text: "At Pulse Fitness" }), el("div", { text: a.pulse })]));
    infoBox.appendChild(cols);
  }

  /* ------------------------------------------------------------- compare panel */
  var presetRow = el("div", { "class": "te-row", role: "group", "aria-label": "Pulse Fitness presets" });
  var presetBtns = PRESETS.map(function (p, i) {
    var b = ctx.button(p.name, function () {
      st.w = p.w.slice(); st.preset = i;
      syncSliders();
      drawCompare();
      say(p.name + ": " + p.note);
    }, { "aria-pressed": String(i === st.preset) });
    presetRow.appendChild(b);
    return b;
  });
  var sliderBox = el("div", { "class": "te-sliders" });
  var sliderInputs = [];
  CHARS.forEach(function (c, i) {
    var lab = ctx.slider("How much does '" + c.name.toLowerCase() + "' matter? (0 none, 3 critical)", 0, 3, st.w[i], function (v) {
      st.w[i] = v; st.preset = -1; drawCompare();
    });
    sliderInputs.push(lab.querySelector("input"));
    sliderBox.appendChild(lab);
  });
  var barBox = el("div", null);
  var verdict = el("div", { "class": "te-box" });
  var tableWrap = el("div", { "class": "te-scroll" });
  pComp.appendChild(el("div", { "class": "te-h", text: "1. Start from a Pulse Fitness situation, or set your own weights" }));
  pComp.appendChild(presetRow);
  pComp.appendChild(sliderBox);
  pComp.appendChild(el("div", { "class": "te-h", text: "2. Weighted fit of each architecture family (3 is a perfect fit)" }));
  pComp.appendChild(barBox);
  pComp.appendChild(verdict);
  pComp.appendChild(el("div", { "class": "te-h", text: "3. The ratings behind the bars" }));
  pComp.appendChild(tableWrap);
  pComp.appendChild(el("p", { "class": "te-note", text: "Ratings are qualitative tendencies for each family, turned into 1 to 3 so that a higher number is always better for that characteristic. They show direction, not measured cost. Cloud hosting changes the infrastructure and scalability rows, so treat them as a starting point." }));

  function syncSliders() {
    sliderInputs.forEach(function (inp, i) {
      inp.value = st.w[i];
      var v = inp.parentNode.querySelector(".widget-val");
      if (v) v.textContent = String(st.w[i]);
    });
  }

  function scores() {
    var tot = st.w.reduce(function (a, b) { return a + b; }, 0);
    if (!tot) return null;
    return FAMILIES.map(function (f, k) {
      var s = 0;
      CHARS.forEach(function (c, i) { s += st.w[i] * c.r[k]; });
      return s / tot;
    });
  }

  function drawCompare() {
    presetBtns.forEach(function (b, i) { b.setAttribute("aria-pressed", String(i === st.preset)); });
    ctx.clear(barBox);
    var sc = scores();
    if (!sc) {
      verdict.textContent = "Every weight is zero, so nothing separates the architectures. Raise at least one characteristic above zero.";
      say(verdict.textContent);
    } else {
      var order = [0, 1, 2].sort(function (a, b) { return sc[b] - sc[a]; });
      sc.forEach(function (v, k) {
        var best = k === order[0];
        barBox.appendChild(el("div", { "class": "te-bar" + (best ? " te-best" : "") }, [
          el("span", { text: FAMILIES[k] }),
          el("span", { "class": "te-track" }, el("span", { "class": "te-fill", style: { width: Math.round(v / 3 * 100) + "%" } })),
          el("span", { "class": "te-num", text: v.toFixed(2) })
        ]));
      });
      var gap = sc[order[0]] - sc[order[1]];
      var msg = "Best fit for these weights: " + FAMILIES[order[0]] + " (" + sc[order[0]].toFixed(2) + " of 3).";
      if (gap < 0.15) msg += " The runner-up, " + FAMILIES[order[1]] + ", is within " + gap.toFixed(2) + ": call it a tie and ask which single characteristic should break it.";
      else msg += " Runner-up: " + FAMILIES[order[1]] + ", " + gap.toFixed(2) + " behind.";
      if (order[0] === 2) msg += " Client-server covers two-tier, three-tier and n-tier; use the Tiers tab to choose among them.";
      verdict.textContent = msg;
      say(msg);
    }
    ctx.clear(tableWrap);
    var head = el("tr", null, [el("th", { text: "Characteristic" })].concat(FAMILIES.map(function (f) { return el("th", { text: f }); })));
    var table = el("table", { "class": "te-table" }, [el("thead", null, head),
      el("tbody", null, CHARS.map(function (c) {
        return el("tr", null, [el("th", { text: c.name })].concat(c.words.map(function (w) { return el("td", { text: w }); })));
      }))]);
    tableWrap.appendChild(table);
  }

  /* ------------------------------------------------------------- mount */
  root.appendChild(el("div", null, [title, help, tabs, pTiers, pComp, out]));
  drawTiers();
  drawCompare();
  say("Showing Three-tier: " + ARCHS[3].cross);
});
