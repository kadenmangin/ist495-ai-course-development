/* Persistence chooser (IST 420, Week 11 Lecture A).
   One idea in three tabs: a persistence format is chosen by what the data needs, not by fashion.
     1. Match needs: tick what a data set needs and read how ten formats (two kinds of file, three kinds of
        database, five NoSQL families counted as separate rows) fit, with a warning about each one's weak spot.
     2. Pulse data sets: nine Pulse Fitness data sets, pick a format for each, get reasoning back, and load the
        data set's needs into the first tab.
     3. SQL or document: change a requirement and see what the same Pulse booking costs in a relational design
        and in a document design.
   Ratings are typical tendencies, not laws; many products blur the lines. Pulse figures come from the case
   packet or are labelled as illustrative. Nothing here depends on the course schedule. */
ISTW.register("persistence-chooser", function (root, ctx) {
  var el = ctx.el;

  ctx.css("persistence-chooser",
    ".pc-tabs,.pc-row{display:flex;flex-wrap:wrap;gap:.35rem;margin:.3rem 0 .7rem}" +
    ".pc-tabs button[aria-pressed=true],.pc-row button[aria-pressed=true]{background:var(--accent);color:var(--surface);border-color:var(--accent)}" +
    ".pc-needs{display:grid;grid-template-columns:repeat(auto-fit,minmax(15rem,1fr));gap:.15rem .9rem;margin:.4rem 0}" +
    ".pc-needs label{display:flex;gap:.45rem;align-items:flex-start;font-size:.86rem;color:var(--ink)}" +
    ".pc-scroll{overflow-x:auto;max-width:100%}" +
    ".pc-table{width:100%;border-collapse:collapse;font-size:.82rem;min-width:30rem}" +
    ".pc-table th,.pc-table td{border:1px solid var(--line);padding:.3rem .45rem;text-align:left;vertical-align:top;color:var(--ink)}" +
    ".pc-table th{background:var(--surface-2)}" +
    ".pc-table tr.pc-top td{background:color-mix(in srgb,var(--accent) 12%,var(--surface))}" +
    ".pc-bar{height:.6rem;border-radius:4px;background:var(--accent);margin-top:.25rem}" +
    ".pc-strong{color:var(--correct);font-weight:600}" +
    ".pc-part{color:var(--partial);font-weight:600}" +
    ".pc-weak{color:var(--incorrect);font-weight:600}" +
    ".pc-card{border:1px solid var(--line);background:var(--surface-2);border-radius:8px;padding:.6rem .8rem;margin:.5rem 0;font-size:.88rem;color:var(--ink)}" +
    ".pc-card h4{margin:0 0 .3rem;font-size:.9rem;color:var(--ink)}" +
    ".pc-card ul{margin:.2rem 0 0;padding-left:1.1rem}" +
    ".pc-note{font-size:.8rem;color:var(--muted);margin:.3rem 0}" +
    ".pc-pair{display:grid;grid-template-columns:repeat(auto-fit,minmax(15rem,1fr));gap:.6rem}" +
    ".pc-code{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:.78rem;background:var(--surface);border:1px solid var(--line);border-radius:6px;padding:.4rem .5rem;margin:.35rem 0;white-space:pre-wrap;overflow-wrap:anywhere;color:var(--ink)}" +
    ".pc-sel{display:flex;flex-wrap:wrap;gap:.4rem .9rem;align-items:center;margin:.4rem 0}" +
    ".pc-sel select{max-width:100%}");

  /* ------------------------------------------------------------------ data */
  var NEEDS = [
    { id: "conc", t: "Many users change the data at once" },
    { id: "acid", t: "Updates must be all-or-nothing and always valid" },
    { id: "adhoc", t: "Unplanned questions across related records" },
    { id: "flex", t: "Fields vary or change often" },
    { id: "cplx", t: "Complex or nested objects kept whole" },
    { id: "links", t: "Following chains of relationships" },
    { id: "time", t: "Time-stamped readings arrive constantly" },
    { id: "fast", t: "Answers in a blink" },
    { id: "scale", t: "Huge volume spread over many machines" }
  ];

  /* r lists a rating per need, in the order above: 0 weak, 1 partial, 2 strong. Typical tendencies only. */
  var FORMATS = [
    { id: "seq", n: "Sequential file", r: [0, 0, 0, 0, 0, 0, 1, 0, 0],
      watch: "Finding one record means reading past the others. No query language and no access control of its own." },
    { id: "rand", n: "Random-access file", r: [0, 0, 0, 0, 0, 0, 0, 1, 0],
      watch: "Fixed-size records, and your own program is the database: no queries, no transactions, no sharing rules." },
    { id: "rel", n: "Relational database", r: [2, 2, 2, 1, 0, 1, 1, 1, 1],
      watch: "Objects must be mapped onto tables, which is the impedance mismatch. Spreading one database over many machines is hard." },
    { id: "orel", n: "Object-relational database", r: [2, 2, 2, 1, 1, 1, 1, 1, 1],
      watch: "Object features differ from product to product and can tie you to one vendor." },
    { id: "oo", n: "Object-oriented database", r: [1, 1, 1, 0, 2, 1, 0, 1, 1],
      watch: "Small ecosystem, few skilled people, and often tied to one programming language." },
    { id: "kv", n: "Key-value store", r: [1, 0, 0, 1, 0, 0, 0, 2, 2],
      watch: "You can only ask by key. No joins and no questions about what is inside a value." },
    { id: "doc", n: "Document store", r: [1, 1, 1, 2, 2, 0, 0, 1, 2],
      watch: "Embedded copies drift apart, and transactions that span documents are limited or costly." },
    { id: "graph", n: "Graph database", r: [1, 1, 1, 1, 0, 2, 0, 1, 1],
      watch: "Superb at relationships, but a poor home for plain tabular records and simple totals." },
    { id: "ts", n: "Time-series database", r: [1, 0, 1, 0, 0, 0, 2, 1, 2],
      watch: "Built for appending and reading time ranges. Poor at updating old records or modelling relationships." },
    { id: "mem", n: "In-memory store", r: [1, 0, 0, 1, 0, 0, 0, 2, 1],
      watch: "Memory is volatile. Keep a durable copy somewhere, or accept losing the data in a crash." }
  ];

  function fmt(id) {
    for (var i = 0; i < FORMATS.length; i++) if (FORMATS[i].id === id) return FORMATS[i];
    return FORMATS[0];
  }
  function needIdx(id) {
    for (var i = 0; i < NEEDS.length; i++) if (NEEDS[i].id === id) return i;
    return 0;
  }

  /* Pulse data sets. "best" is the strongest fit, "ok" lists defensible alternatives, "traps" explains common wrong picks. */
  var SETS = [
    { n: "Bookings and waitlists",
      facts: "Many members and front-desk staff change bookings at once. A last seat must go to exactly one person. Bookings link members to class sessions.",
      needs: ["conc", "acid", "adhoc"], best: "rel", ok: ["orel"],
      why: "This is the core transactional data of PBMS. It needs all-or-nothing updates, relationships with members and sessions, and questions nobody planned, such as no-shows by studio. A relational database was built for exactly this.",
      traps: { doc: "Possible, but each booking would copy member and class details, and keeping an exact seat count across many documents is harder than one transaction.",
               kv: "A key-value store cannot answer who is on the waitlist for session 812 without scanning everything.",
               mem: "Memory alone would lose confirmed bookings in a crash." } },
    { n: "Login sessions for the member app",
      facts: "Looked up by a token on every request, expire after a time, hold a few small fields. No relationships and no reports.",
      needs: ["fast", "scale"], best: "kv", ok: ["mem", "rel"],
      why: "The only question is give me the session for this token. A key-value store answers that fastest and scales by adding machines. Losing a session only means the member signs in again.",
      traps: { rel: "It works, but you pay for joins, constraints and transactions that this data never uses." } },
    { n: "Seat counts shown on today's schedule screen",
      facts: "Read thousands of times a day by members browsing. Can be rebuilt from bookings at any moment. A few seconds of staleness is acceptable on the browse screen.",
      needs: ["fast", "scale"], best: "mem", ok: ["kv"],
      why: "A cache in memory answers in a blink and takes load off the main database. The bookings database stays the source of truth and the booking step still checks it, so a lost cache costs only time.",
      traps: { rel: "Right for the source of truth, but asking it on every screen view is the load a cache exists to remove.",
               seq: "Reading a file on every screen view is slow and nobody could update it safely." } },
    { n: "Class catalog descriptions",
      facts: "Each class type carries different details: cycling lists bike setup, yoga lists props, strength lists equipment. New fields appear without notice. Read far more often than written.",
      needs: ["flex", "cplx"], best: "doc", ok: ["orel", "rel"],
      why: "Records whose fields vary and nest fit a document store without schema changes. A relational table with optional columns or a JSON column also works, which is why this is a judgement call.",
      traps: { seq: "A file would force one fixed layout on every class type.",
               kv: "You could store each description as one value, but you could not search inside it." } },
    { n: "Check-in counts every five minutes",
      facts: "Illustrative: a steady stream of time-stamped counts used to plan front-desk staffing. Appended, never edited, read as time ranges.",
      needs: ["time", "scale"], best: "ts", ok: ["rel"],
      why: "Append-only, time-ordered data read by range is what time-series databases are built for. At Pulse's real volume, a few thousand check-ins a week, a plain relational table would also be fine.",
      traps: { doc: "Works, but you give up the time-range features and storage tricks a time-series store provides." } },
    { n: "Who trains with whom (a possible future feature)",
      facts: "Illustrative and outside the PBMS scope: recommend classes by following chains such as members who attend the same instructor as members you attend with.",
      needs: ["links"], best: "graph", ok: ["rel"],
      why: "The question is about paths through relationships. A graph database stores relationships directly and follows them quickly. A relational database can answer one or two hops with joins but strains at many.",
      traps: { kv: "A key-value store cannot follow a relationship without your code doing every hop.",
               seq: "A file would have to be read end to end for each hop." } },
    { n: "Nightly export of check-ins for the payroll tool",
      facts: "Illustrative: written once at night, read once in order by another program, then archived. Nobody edits it in between.",
      needs: ["time"], best: "seq", ok: [],
      why: "A sequential file is simple, portable and efficient when every record is processed in order. It plays the transaction file role: a batch of events used to update another system.",
      traps: { rand: "Random access is wasted here: nothing asks for a record out of order.",
               rel: "Right for the live data, but a batch hand-off file does not need a database engine." } },
    { n: "Audit trail of membership tier changes",
      facts: "Who changed a member from Premium to Elite, when, and what the old value was. Written once, never edited, searched by member and by date.",
      needs: ["acid", "adhoc", "time"], best: "rel", ok: ["seq", "doc"],
      why: "The audit file role, kept as an append-only table so it can be queried by member and date and protected from edits. A plain log file is easier to write but harder to search and to protect.",
      traps: { mem: "An audit trail that disappears in a crash is not an audit trail.",
               kv: "You can store entries, but you cannot ask for all changes for member 12 last month." } },
    { n: "Equipment inventory and maintenance history",
      facts: "About 35 major items per studio, each with condition status and a growing list of maintenance records. Few users, but the records link equipment to studios.",
      needs: ["acid", "adhoc"], best: "rel", ok: ["orel"],
      why: "Small, structured, related data that corporate wants to query across studios. The volume is tiny, so the deciding factors are structure and reporting, and relational wins on both.",
      traps: { kv: "No way to ask which equipment under warranty is in NeedsMaintenance.",
               ts: "Maintenance records are not a stream of readings, so the time-series features add nothing." } }
  ];

  var CHANGES = [
    { n: "Add a bike setup note to Cycling classes only",
      rel: { code: "ALTER TABLE class_sessions\n  ADD COLUMN bike_setup TEXT;",
             says: "One planned schema change, applied once. Every class session row gets the new column, and non-cycling rows hold an empty value." },
      doc: { code: "set bikeSetup on the\nCycling documents",
             says: "Write the field into the Cycling documents only. Other documents stay as they are and no schema change is needed." },
      take: "Flexible fields are where a document store is easiest. A relational design asks for a deliberate change, which is also a chance to give the field a type and a rule." },
    { n: "Priya changes her display name",
      rel: { code: "UPDATE members\n   SET name = 'Priya S.'\n WHERE member_id = 12;",
             says: "The name is stored once, so one row changes and every booking shows the new name through the join." },
      doc: { code: "update member.name in\nevery booking document\nthat embeds it",
             says: "The name is copied into each booking document, so every copy must be found and changed, or old names linger." },
      take: "Copies buy fast reads and cost in updates. Normalizing, storing each fact once, is the relational answer to this exact problem.", count: true },
    { n: "Show Priya's My bookings screen",
      rel: { code: "SELECT m.name, c.topic, b.status\n  FROM bookings b\n  JOIN members m ...\n  JOIN class_sessions c ...\n WHERE b.member_id = 12;",
             says: "One query joins three tables. With indexes on the key columns it is fast, but it is more to write and to tune." },
      doc: { code: "read the booking documents\nwhere member.id = 12",
             says: "Each document already holds the class topic and studio, so one read returns what the screen needs." },
      take: "When the screen needs the same combined view every time, storing it combined is simpler. When many different views are needed, joins are more flexible." },
    { n: "Two members grab the last seat at the same moment",
      rel: { code: "BEGIN;\n  count Confirmed for session 812;\n  insert the booking if seats remain;\nCOMMIT;",
             says: "The count and the insert sit in one transaction, and the database's isolation rules keep two requests from both seeing the same last seat." },
      doc: { code: "decrement seatsLeft in the\nsession document, only if > 0",
             says: "If the count lives in one document, a single-document atomic update can guard it. If it is computed from many booking documents, you need a multi-document transaction, where the product offers one." },
      take: "Both can be made safe. The question is where the rule is enforced, and how much of it the database does for you." }
  ];

  /* ----------------------------------------------------------------- state */
  var S = { tab: "match", need: NEEDS.map(function () { return false; }), setI: 0, pick: "rel", first: {}, chg: 0, n: 25 };

  var tabsRow = el("div", { "class": "pc-tabs", role: "group", "aria-label": "Views" });
  var body = el("div");
  var out = el("div", { "class": "widget-out", "aria-live": "polite" });
  var boxes = [];
  var tableHost = null;

  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
  function pct(x) { return Math.round(x * 100); }

  function drawTabs() {
    ctx.clear(tabsRow);
    [["match", "Match needs to formats"], ["sets", "Pulse data sets"], ["sql", "SQL or document"]].forEach(function (t) {
      tabsRow.appendChild(ctx.button(t[1], function () { S.tab = t[0]; render(); }, { "aria-pressed": String(S.tab === t[0]) }));
    });
  }

  /* --------------------------------------------------------------- match */
  function fitScores() {
    var picked = [];
    S.need.forEach(function (on, i) { if (on) picked.push(i); });
    return FORMATS.map(function (f, order) {
      var sum = 0;
      picked.forEach(function (i) { sum += f.r[i]; });
      return { f: f, order: order, s: picked.length ? sum / (2 * picked.length) : 0 };
    });
  }
  function weakSpots(f, picked) {
    var w = [];
    picked.forEach(function (i) { if (f.r[i] === 0) w.push(NEEDS[i].t.toLowerCase()); });
    return w;
  }
  function drawMatch() {
    if (!tableHost) return;
    ctx.clear(tableHost);
    var picked = [];
    S.need.forEach(function (on, i) { if (on) picked.push(i); });
    var rows = fitScores();
    if (picked.length) rows.sort(function (a, b) { return b.s - a.s || a.order - b.order; });
    var tb = el("table", { "class": "pc-table" });
    tb.appendChild(el("thead", null, el("tr", null, [el("th", { text: "Format" }), el("th", { text: "Fit" }), el("th", { text: "Watch for" })])));
    var tbody = el("tbody");
    var topScore = rows[0].s;
    rows.forEach(function (r) {
      var label = r.s >= 0.8 ? "Strong" : r.s >= 0.5 ? "Partial" : "Weak";
      var cls = r.s >= 0.8 ? "pc-strong" : r.s >= 0.5 ? "pc-part" : "pc-weak";
      var fitCell = el("td");
      if (picked.length) {
        fitCell.appendChild(el("span", { "class": cls, text: label + " " + pct(r.s) + "%" }));
        fitCell.appendChild(el("div", { "class": "pc-bar", style: { width: pct(r.s) + "%" } }));
      } else {
        fitCell.appendChild(el("span", { "class": "pc-note", text: "Tick a need" }));
      }
      var tr = el("tr", { "class": picked.length && r.s === topScore && topScore > 0 ? "pc-top" : "" }, [
        el("td", { text: r.f.n }), fitCell, el("td", { text: r.f.watch })]);
      tbody.appendChild(tr);
    });
    tb.appendChild(tbody);
    tableHost.appendChild(el("div", { "class": "pc-scroll" }, tb));

    if (!picked.length) {
      out.textContent = "Tick what the data needs. Ten formats are ranked by how well they typically meet every need you tick.";
      return;
    }
    var best = rows.filter(function (r) { return r.s === topScore; }).map(function (r) { return r.f.n; });
    var msg = "Best typical fit: " + best.join(" and ") + " (" + pct(topScore) + "%). ";
    var top = rows[0].f;
    var weak = weakSpots(top, picked);
    if (weak.length) msg += top.n + " is weak at: " + weak.join("; ") + ". ";
    if (best.length > 1) msg += "A tie means the needs alone do not settle it: look at skills, cost and what the team already runs.";
    out.textContent = msg;
  }
  function setNeeds(ids) {
    S.need = NEEDS.map(function (n) { return ids.indexOf(n.id) >= 0; });
    boxes.forEach(function (b, i) { b.checked = S.need[i]; });
    drawMatch();
  }
  function viewMatch() {
    var wrap = el("div");
    wrap.appendChild(el("p", { "class": "widget-help", text: "Tick what the data needs, or load an example. Formats are ranked by their typical strength at each need. These are tendencies, not laws." }));
    var presets = [["Bookings", ["conc", "acid", "adhoc"]], ["Login sessions", ["fast", "scale"]], ["Class catalog", ["flex", "cplx"]],
                   ["Check-in counts", ["time", "scale"]], ["Who trains with whom", ["links"]]];
    var pre = el("div", { "class": "pc-row", role: "group", "aria-label": "Examples" });
    presets.forEach(function (p) { pre.appendChild(ctx.button(p[0], function () { setNeeds(p[1]); })); });
    pre.appendChild(ctx.button("Clear", function () { setNeeds([]); }));
    wrap.appendChild(pre);
    var grid = el("div", { "class": "pc-needs", role: "group", "aria-label": "Needs of the data" });
    boxes = [];
    NEEDS.forEach(function (n, i) {
      var cb = el("input", { type: "checkbox" });
      cb.checked = S.need[i];
      cb.addEventListener("change", function () { S.need[i] = cb.checked; drawMatch(); });
      boxes.push(cb);
      grid.appendChild(el("label", null, [cb, n.t]));
    });
    wrap.appendChild(grid);
    tableHost = el("div");
    wrap.appendChild(tableHost);
    wrap.appendChild(el("p", { "class": "pc-note", text: "Relational, object-relational and object-oriented are database models. Key-value, document, graph, time-series and in-memory are NoSQL families, and in-memory describes where data is held as much as how it is shaped." }));
    body.appendChild(wrap);
    drawMatch();
  }

  /* ---------------------------------------------------------------- sets */
  var verdict = null;
  function checkPick() {
    var s = SETS[S.setI], p = S.pick, f = fmt(p);
    var kind, head;
    if (p === s.best) { kind = "best"; head = "Best fit. "; }
    else if (s.ok.indexOf(p) >= 0) { kind = "ok"; head = "Reasonable. "; }
    else { kind = "miss"; head = "Weak fit. "; }
    if (!S.first.hasOwnProperty(S.setI)) S.first[S.setI] = kind;
    var detail;
    if (kind === "best") detail = s.why;
    else if (kind === "ok") detail = f.n + " can do this job. " + (s.traps[p] ? s.traps[p] + " " : "") + "The strongest fit is " + fmt(s.best).n + ". " + s.why;
    else {
      var weak = weakSpots(f, s.needs.map(needIdx));
      detail = (s.traps[p] ? s.traps[p] + " " : "") +
        (weak.length ? f.n + " is typically weak at: " + weak.join("; ") + ". " : "") +
        "The strongest fit is " + fmt(s.best).n + ". " + s.why;
    }
    verdict.innerHTML = "<b>" + head + "</b>" + esc(detail);
    var done = 0, best = 0;
    Object.keys(S.first).forEach(function (k) { done++; if (S.first[k] === "best") best++; });
    out.textContent = head + f.n + " for " + s.n + ". First tries on the strongest fit: " + best + " of " + done + " checked.";
  }
  function viewSets() {
    var wrap = el("div");
    wrap.appendChild(el("p", { "class": "widget-help", text: "Choose a Pulse Fitness data set, pick the format you would store it in, then check. Some sets have more than one defensible answer." }));
    var sel = el("div", { "class": "pc-sel" });
    var setSel = el("select", { "aria-label": "Data set" });
    SETS.forEach(function (s, i) { setSel.appendChild(el("option", { value: String(i), text: s.n })); });
    setSel.value = String(S.setI);
    var pickSel = el("select", { "aria-label": "Your format" });
    FORMATS.forEach(function (f) { pickSel.appendChild(el("option", { value: f.id, text: f.n })); });
    pickSel.value = S.pick;
    var card = el("div", { "class": "pc-card" });
    function fillCard() {
      var s = SETS[S.setI];
      ctx.clear(card);
      card.appendChild(el("h4", { text: s.n }));
      card.appendChild(el("p", { text: s.facts }));
      card.appendChild(el("p", { "class": "pc-note", text: "Needs: " + s.needs.map(function (id) { return NEEDS[needIdx(id)].t.toLowerCase(); }).join("; ") + "." }));
    }
    setSel.addEventListener("change", function () { S.setI = Number(setSel.value); verdict.textContent = ""; fillCard(); });
    pickSel.addEventListener("change", function () { S.pick = pickSel.value; });
    sel.appendChild(el("label", null, ["Data set ", setSel]));
    sel.appendChild(el("label", null, ["Your format ", pickSel]));
    wrap.appendChild(sel);
    wrap.appendChild(card);
    var ctl = el("div", { "class": "widget-controls" });
    ctl.appendChild(ctx.button("Check my choice", function () { checkPick(); }));
    ctl.appendChild(ctx.button("Next data set", function () {
      S.setI = (S.setI + 1) % SETS.length; setSel.value = String(S.setI); verdict.textContent = ""; fillCard();
    }));
    ctl.appendChild(ctx.button("Load needs into the first tab", function () {
      setNeeds(SETS[S.setI].needs); S.tab = "match"; render();
    }));
    wrap.appendChild(ctl);
    verdict = el("div", { "class": "pc-card", "aria-live": "polite" });
    wrap.appendChild(verdict);
    body.appendChild(wrap);
    fillCard();
    out.textContent = "Pick a format for the data set and press Check my choice.";
  }

  /* ----------------------------------------------------------------- sql */
  var cmp = null, nOut = null;
  function drawChange() {
    var c = CHANGES[S.chg];
    ctx.clear(cmp);
    [["Relational design", c.rel], ["Document design", c.doc]].forEach(function (p) {
      var card = el("div", { "class": "pc-card" });
      card.appendChild(el("h4", { text: p[0] }));
      card.appendChild(el("div", { "class": "pc-code", text: p[1].code }));
      card.appendChild(el("p", { text: p[1].says }));
      cmp.appendChild(card);
    });
    var cost;
    if (c.count) cost = "Priya holds " + S.n + " bookings. Relational design writes 1 row. Document design writes " + S.n + " documents, one per booking that embeds her name.";
    else cost = "Takeaway: " + c.take;
    nOut.textContent = c.count ? cost + " " + c.take : cost;
    out.textContent = c.n + ". " + (c.count ? cost : c.take);
  }
  function viewSql() {
    var wrap = el("div");
    wrap.appendChild(el("p", { "class": "widget-help", text: "Pick a change to the requirements and compare what the same Pulse booking costs in a relational design and in a document design." }));
    var pick = el("div", { "class": "pc-row", role: "group", "aria-label": "Change to the requirements" });
    CHANGES.forEach(function (c, i) {
      pick.appendChild(ctx.button(c.n, function () {
        S.chg = i;
        var bs = pick.querySelectorAll("button");
        for (var k = 0; k < bs.length; k++) bs[k].setAttribute("aria-pressed", String(k === i));
        drawChange();
      }, { "aria-pressed": String(i === S.chg) }));
    });
    wrap.appendChild(pick);
    cmp = el("div", { "class": "pc-pair" });
    wrap.appendChild(cmp);
    wrap.appendChild(ctx.slider("Bookings Priya holds (used by the name change)", 1, 200, S.n, function (v) { S.n = v; drawChange(); }));
    nOut = el("div", { "class": "pc-note" });
    wrap.appendChild(nOut);
    body.appendChild(wrap);
    drawChange();
  }

  /* --------------------------------------------------------------- render */
  function render() {
    drawTabs();
    ctx.clear(body);
    tableHost = null; verdict = null; cmp = null;
    if (S.tab === "match") viewMatch();
    else if (S.tab === "sets") viewSets();
    else viewSql();
  }

  var title = el("p", { "class": "widget-title", text: "Choose a persistence format" });
  root.appendChild(el("div", null, [title, tabsRow, body, out]));
  render();
});
