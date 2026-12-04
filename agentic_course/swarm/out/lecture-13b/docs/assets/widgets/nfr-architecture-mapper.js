/* Requirements-to-architecture mapper (IST 420, Week 13 Lecture B).
   One idea in three tabs: every architecture decision serves some nonfunctional requirements, strains others and costs
   something, so a design is a set of decisions you can trace both ways.
     1. Map: tick decisions for the Pulse Booking and Membership System (PBMS) and see which of ten requirements are met,
        partly met or not met, which decisions serve no requirement, and what the set costs against a budget.
     2. Failure walk: replay seven events against the decisions you ticked and see what survives.
     3. Availability: multiply the availability of parts in a chain, then add copies and see the downtime per month.
   Cost figures are relative points for the exercise, not dollars. Requirement targets are illustrative assumptions except
   where the case packet gives the fact (nine thousand members, four studios plus Northside). Nothing here depends on the
   course schedule. */
ISTW.register("nfr-architecture-mapper", function (root, ctx) {
  var el = ctx.el;

  ctx.css("nfr-architecture-mapper",
    ".nm-tabs,.nm-row{display:flex;flex-wrap:wrap;gap:.35rem;margin:.3rem 0}" +
    ".nm-tabs button[aria-pressed=true]{background:var(--accent);color:var(--surface);border-color:var(--accent)}" +
    ".nm-cols{display:flex;flex-wrap:wrap;gap:.8rem}" +
    ".nm-col{flex:1 1 16rem;min-width:0}" +
    ".nm-col h4{margin:.2rem 0 .4rem;font-size:.88rem;color:var(--ink)}" +
    ".nm-dec{display:block;margin:.2rem 0;font-size:.82rem;color:var(--ink);border:1px solid var(--line);border-radius:6px;padding:.3rem .45rem;background:var(--surface-2)}" +
    ".nm-dec input{margin-right:.4rem}" +
    ".nm-dec .nm-cost{color:var(--muted);font-size:.74rem}" +
    ".nm-alt{border-style:dashed}" +
    ".nm-req{width:100%;text-align:left;display:flex;gap:.5rem;align-items:baseline;margin:.2rem 0;font-size:.82rem;padding:.35rem .5rem}" +
    ".nm-req[aria-pressed=true]{outline:2px solid var(--accent);outline-offset:1px}" +
    ".nm-chip{flex:0 0 auto;font-size:.72rem;font-weight:600;border-radius:999px;padding:.05rem .5rem;border:1px solid var(--line-strong)}" +
    ".nm-met{color:var(--correct);border-color:var(--correct)}" +
    ".nm-part{color:var(--partial);border-color:var(--partial)}" +
    ".nm-no{color:var(--incorrect);border-color:var(--incorrect)}" +
    ".nm-card{border:1px solid var(--line);background:var(--surface-2);border-radius:8px;padding:.6rem .8rem;margin:.5rem 0;font-size:.86rem;color:var(--ink)}" +
    ".nm-card p{margin:.25rem 0}" +
    ".nm-note{font-size:.78rem;color:var(--muted);margin:.3rem 0}" +
    ".nm-bar{height:.8rem;border-radius:4px;background:var(--surface-2);border:1px solid var(--line);overflow:hidden;margin:.3rem 0}" +
    ".nm-bar i{display:block;height:100%;background:var(--accent)}" +
    ".nm-bar.nm-over i{background:var(--incorrect)}");

  /* ------------------------------------------------------------------ data */
  var DECS = [
    { id: "D1", n: "Central application tier in the cloud holds the booking rules", c: 3 },
    { id: "D2", n: "Two application server copies behind a load balancer", c: 3 },
    { id: "D3", n: "Database standby in a second zone with automatic failover", c: 3 },
    { id: "D4", n: "Tablet cache and check-in queue at the front desk", c: 1 },
    { id: "D5", n: "Each seat decision made in one database transaction", c: 1 },
    { id: "D6", n: "Studio held as data: one record and settings per studio", c: 1 },
    { id: "D7", n: "Role rules enforced on the application tier", c: 1 },
    { id: "D8", n: "TLS on every path; card data stays with the gateway", c: 1 },
    { id: "D9", n: "Monitoring and alerts: uptime, errors, queue age", c: 1 },
    { id: "D10", n: "Same console online and offline; browser view for managers", c: 1 },
    { id: "A1", n: "Alternative: a server room in every studio", c: 5, alt: true },
    { id: "A2", n: "Alternative: add a separate web tier (n-tier)", c: 2, alt: true }
  ];

  var REQS = [
    { id: "NFR-01", n: "Check-in in 5 seconds or less for 95 percent of members at peak",
      f: function (s) {
        if ((s.D1 && s.D4) || s.A1) return ["met", "The roster lookup is local to the tablet or the studio, so the five seconds is mostly the associate's taps."];
        if (s.D1) return ["part", "Every lookup crosses the studio Wi-Fi and the internet. It may meet five seconds on a good day and miss on a bad one. Test at the Saturday peak."];
        return ["no", "No central roster to look members up in."];
      } },
    { id: "NFR-02", n: "A fifth studio is added without redesigning the data model or architecture",
      f: function (s) {
        if (s.D1 && s.D6) return ["met", "A new studio is a record, settings and devices. Nothing in the software changes."];
        if (s.D1 || s.D6) return ["part", "Half of the answer: you need both a central tier and studios held as data."];
        return ["no", "Each studio would need its own build of the software."];
      } },
    { id: "NFR-03", n: "Booking answer in 3 seconds or less for 95 percent of requests in the opening burst",
      f: function (s) {
        if (s.D1 && s.D2) return ["met", "One modest server handles about five requests a second, and the second copy adds headroom for a test at three times that."];
        if (s.D1) return ["met", "One modest server handles about five requests a second. Headroom is thin, so test at three times the load."];
        return ["no", "There is no central place to make the booking decision quickly."];
      } },
    { id: "NFR-04", n: "Booking and check-in available 99.9 percent of each month",
      f: function (s) {
        if (s.D2 && s.D3 && s.D9) return ["met", "No single copy can stop the service, and the monitor produces the evidence for the monthly report."];
        if (s.D2 && s.D3) return ["part", "Redundant, but nobody could prove the target was met. Add monitoring."];
        if (s.D2 || s.D3) return ["part", "One single point of failure is left, and parts in a chain multiply: see the Availability tab."];
        return ["no", "Single copies in a chain: about 99.0 percent with the illustrative figures, roughly seven hours down a month."];
      } },
    { id: "NFR-05", n: "Check-in keeps working for 4 hours with the studio link down; queued check-ins sync within 5 minutes",
      f: function (s) {
        if (s.A1) return ["met", "A local server keeps working, at the price of running it at every studio."];
        if (s.D4 && s.D9) return ["met", "The queue absorbs the outage and the alert fires if a queue stops draining."];
        if (s.D4) return ["part", "It works, but nobody is told when a queue is stuck, so the five minutes cannot be checked."];
        return ["no", "Every check-in needs the live link. With the link down the desk falls back to paper."];
      } },
    { id: "NFR-06", n: "Never more Confirmed and CheckedIn bookings than seats, even with 50 requests for the last seat",
      f: function (s) {
        if (s.D1 && s.D5) return ["met", "One place decides, and the check and the insert happen in one transaction, so exactly one request wins."];
        if (s.D5 || s.D1) return ["part", "Either the decision is central or it is atomic, not both. Two requests can still pass the check together."];
        return ["no", "Seat counts are decided in several places and can disagree."];
      } },
    { id: "NFR-07", n: "Staff see only what their role needs: desk sees its own studio's day, corporate sees all",
      f: function (s) {
        if (s.D1 && s.D7) return ["met", "One place enforces the roles, so a client cannot get around them."];
        if (s.D1) return ["part", "The central tier exists but nobody has defined the roles on it."];
        return ["no", "Rules checked on the client can be bypassed."];
      } },
    { id: "NFR-08", n: "All traffic encrypted in transit; PBMS never stores full card numbers",
      f: function (s) {
        if (s.D8) return ["met", "The gateway holds card numbers, PBMS keeps a token, and every path uses TLS."];
        return ["no", "Traffic or card data is exposed."];
      } },
    { id: "NFR-09", n: "A booking-rule change reaches everyone in one release, with no install on phones or tablets",
      f: function (s) {
        if (s.D1) return ["met", "The rules live in one place, so one release changes them for every client."];
        if (s.A1) return ["part", "One release per studio server, and every server must be updated."];
        return ["no", "The rules run on clients, so every client must be updated."];
      } },
    { id: "NFR-10", n: "A new front-desk associate checks in unaided after one 30-minute session",
      f: function (s) {
        if (s.D10) return ["met", "One console with the same screens online and offline, and nothing to install for managers, keeps training short."];
        return ["no", "Screens that differ online and offline, or tools to install, lengthen training."];
      } }
  ];

  /* strains: [decision, requirement id, text] shown when the decision is ticked */
  var STRAINS = [
    ["D4", "NFR-06", "Queued check-ins can disagree with the central record: the state machine has no rule for a check-in that arrives after the class ended."],
    ["D4", "NFR-07", "Roster data now sits on a device. Keep it to today's bookings for that studio."],
    ["D3", "NFR-06", "Failover can lose the last writes if replication lags. Seat writes must be confirmed by both copies."],
    ["D5", "NFR-03", "A short lock on the seat row slows simultaneous requests for the same class slightly."],
    ["A1", "NFR-02", "Every new studio needs a server room, so Northside is a hardware project."],
    ["A1", "NFR-06", "Studio servers would each count seats for classes members can book from anywhere."],
    ["A1", "NFR-09", "Rule changes must be released to every studio server."],
    ["A2", "NFR-04", "One more part in the chain lowers availability and adds a hop."],
    ["A2", "NFR-03", "One more hop on every request."]
  ];

  var PRESETS = {
    base: { name: "Cheapest start", on: ["D1", "D5", "D6", "D7", "D8"] },
    rec: { name: "Recommended", on: ["D1", "D2", "D3", "D4", "D5", "D6", "D7", "D8", "D9", "D10"] },
    over: { name: "Over-engineered", on: ["D1", "D2", "D3", "D4", "D5", "D6", "D7", "D8", "D9", "D10", "A1", "A2"] },
    none: { name: "Clear", on: [] }
  };

  var FAILS = [
    { id: "f1", n: "Harbor's internet link drops at the Saturday peak", req: ["NFR-05", "NFR-01"],
      f: function (s) {
        if (s.A1) return ["ok", "The studio server keeps both check-in and local bookings running. You paid for that at every studio."];
        if (s.D4) return ["ok", "The tablet checks members in from its cache and queues the check-ins. New bookings wait, because seat counts are decided centrally."];
        return ["bad", "Check-in stops. The desk falls back to a paper list and re-enters it later. NFR-05 fails."];
      } },
    { id: "f2", n: "One application server copy crashes", req: ["NFR-04", "NFR-03"],
      f: function (s) {
        if (s.D2) return ["ok", "The load balancer sends traffic to the other copy. A few requests in flight fail and are retried." + (s.D9 ? " The alert tells the team within minutes." : " Without monitoring, nobody may notice that only one copy is left.")];
        return ["bad", "Booking and check-in stop until the server is restored. NFR-04 fails for the duration."];
      } },
    { id: "f3", n: "The primary database server fails", req: ["NFR-04", "NFR-06"],
      f: function (s) {
        if (s.D3) return ["ok", "The standby takes over. Check that the seat counts match before reopening booking: that is the lag strain on NFR-06."];
        return ["bad", "Everything stops until the database is restored from backup. Data is safe, but the system is down and recent writes may be missing."];
      } },
    { id: "f4", n: "The payment gateway is unavailable for an hour", req: ["NFR-04", "NFR-08"],
      f: function () {
        return ["gap", "No ticked decision answers this. Existing bookings are unaffected, but sign-ups and renewals need a rule: queue them, or tell the member to retry? The case packet does not say. Take it to the stakeholders as an open question."];
      } },
    { id: "f5", n: "600 members tap Book in the two minutes after weekly booking opens", req: ["NFR-03", "NFR-06"],
      f: function (s) {
        if (s.D1 && s.D5) return ["ok", "About five requests a second, decided centrally and atomically. Seats are never given twice." + (s.D2 ? " The second copy keeps response times steady." : "")];
        if (s.D1) return ["bad", "Requests arrive fast, but without an atomic seat decision two members can be given the last seat. NFR-06 fails."];
        return ["bad", "There is no single place to decide seats. Counts disagree."];
      } },
    { id: "f6", n: "Northside opens", req: ["NFR-02", "NFR-09"],
      f: function (s) {
        if (s.A1) return ["bad", "A new server room, installation and a new copy of the rules to keep in step. This is a hardware project, not a settings change."];
        if (s.D1 && s.D6) return ["ok", "Add a studio record and settings, enrol the devices, and open. No software change."];
        return ["bad", "The software has to change or be built again for the new site. NFR-02 fails."];
      } },
    { id: "f7", n: "A queued check-in reaches the server after the class has ended", req: ["NFR-05", "NFR-06"],
      f: function () {
        return ["gap", "The Booking state machine has no transition for a check-in event when the booking is already NoShow. That pair is one of the pairs without a transition. The spec is silent, so do not invent a rule: record the question (accept late check-ins by timestamp, or refuse?) for the product owner."];
      } }
  ];

  /* ----------------------------------------------------------------- state */
  var sel = {};
  PRESETS.rec.on.forEach(function (k) { sel[k] = true; });
  var budget = 16;
  var tab = "map";
  var openReq = "NFR-04";
  var failId = "f1";
  var avail = { a: 99.5, copies: false, cc: 0 };

  function cost() { var t = 0; DECS.forEach(function (d) { if (sel[d.id]) t += d.c; }); return t; }

  /* --------------------------------------------------------------- layout */
  var title = el("p", { "class": "widget-title", text: "Requirements-to-architecture mapper" });
  var help = el("p", { "class": "widget-help" });
  var tabs = el("div", { "class": "nm-tabs", role: "group", "aria-label": "Mapper views" });
  var body = el("div");
  var out = el("div", { "class": "widget-out", "aria-live": "polite" });
  var tabBtns = {};
  [["map", "Map"], ["fail", "Failure walk"], ["avail", "Availability"]].forEach(function (t) {
    tabBtns[t[0]] = ctx.button(t[1], function () { tab = t[0]; draw(); }, { "aria-pressed": "false" });
    tabs.appendChild(tabBtns[t[0]]);
  });
  root.appendChild(el("div", null, [title, help, tabs, body, out]));

  function pct(x) { return (Math.round(x * 1000) / 1000).toString(); }

  /* ----------------------------------------------------------------- map */
  function evalAll() {
    var res = {};
    REQS.forEach(function (r) { var v = r.f(sel); res[r.id] = { st: v[0], why: v[1] }; });
    return res;
  }

  function drawMap() {
    help.textContent = "Tick the decisions you would make. Each requirement shows met, partly met or not met. Select a requirement for the reason and for what strains it.";
    var res = evalAll();
    var cols = el("div", { "class": "nm-cols" });
    // decisions
    var cd = el("div", { "class": "nm-col" }, el("h4", { text: "Decisions" }));
    DECS.forEach(function (d) {
      var cb = el("input", { type: "checkbox", id: "nm-" + d.id });
      cb.checked = !!sel[d.id];
      cb.addEventListener("change", function () { sel[d.id] = cb.checked; draw(); });
      cd.appendChild(el("label", { "class": "nm-dec" + (d.alt ? " nm-alt" : ""), "for": "nm-" + d.id },
        [cb, el("b", { text: d.id + " " }), d.n + " ", el("span", { "class": "nm-cost", text: "(" + d.c + " cost points)" })]));
    });
    var pr = el("div", { "class": "nm-row" });
    Object.keys(PRESETS).forEach(function (k) {
      pr.appendChild(ctx.button(PRESETS[k].name, function () {
        sel = {}; PRESETS[k].on.forEach(function (x) { sel[x] = true; }); draw();
      }));
    });
    cd.appendChild(pr);
    var bar = el("div", { "class": "nm-bar" }, el("i"));
    var note = el("p", { "class": "nm-note" });
    function showCost() {
      var total = cost(), over = total > budget;
      bar.setAttribute("class", "nm-bar" + (over ? " nm-over" : ""));
      bar.firstChild.style.width = Math.min(100, total / 30 * 100) + "%";
      note.textContent = "Cost: " + total + " of " + budget + " points" + (over ? " (over budget)" : "") + ". Points are relative running cost for the exercise, not dollars.";
      summary();
    }
    cd.appendChild(ctx.slider("Cost budget (relative points)", 4, 30, budget, function (v) { budget = v; showCost(); }));
    cd.appendChild(bar);
    cd.appendChild(note);
    // requirements
    var cr = el("div", { "class": "nm-col" }, el("h4", { text: "Requirements" }));
    REQS.forEach(function (r) {
      var st = res[r.id].st;
      var label = st === "met" ? "Met" : st === "part" ? "Partly" : "Not met";
      var b = ctx.button("", function () { openReq = r.id; draw(); }, { "aria-pressed": String(openReq === r.id), "class": "nm-req" });
      b.appendChild(el("span", { "class": "nm-chip nm-" + st, text: label }));
      b.appendChild(el("span", null, [el("b", { text: r.id + " " }), r.n]));
      cr.appendChild(b);
    });
    cols.appendChild(cd); cols.appendChild(cr);
    ctx.clear(body);
    body.appendChild(cols);
    // detail card
    var cur = REQS.filter(function (r) { return r.id === openReq; })[0];
    var card = el("div", { "class": "nm-card" });
    card.appendChild(el("p", null, [el("b", { text: cur.id + ": " }), cur.n]));
    card.appendChild(el("p", null, [el("b", { text: "Status: " }), res[cur.id].why]));
    var served = DECS.filter(function (d) { return sel[d.id]; }).map(function (d) { return d.id; });
    card.appendChild(el("p", null, [el("b", { text: "Ticked decisions: " }), served.length ? served.join(", ") : "none"]));
    var st = STRAINS.filter(function (x) { return sel[x[0]] && x[1] === cur.id; });
    card.appendChild(el("p", null, [el("b", { text: "Strains on this requirement: " }),
      st.length ? st.map(function (x) { return x[0] + ": " + x[2]; }).join(" ") : "none from the ticked decisions."]));
    body.appendChild(card);
    function summary() {
    var total = cost(), over = total > budget;
    var met = 0, part = 0, no = 0;
    REQS.forEach(function (r) { var s = res[r.id].st; if (s === "met") met++; else if (s === "part") part++; else no++; });
    var idle = DECS.filter(function (d) {
      if (!sel[d.id]) return false;
      // a decision serves nothing if removing it never changes any status
      var before = JSON.stringify(res), s2 = {}; Object.keys(sel).forEach(function (k) { s2[k] = sel[k]; }); s2[d.id] = false;
      var after = {}; REQS.forEach(function (r) { var v = r.f(s2); after[r.id] = { st: v[0], why: v[1] }; });
      return JSON.stringify(after) === before;
    }).map(function (d) { return d.id; });
    var strained = STRAINS.filter(function (x) { return sel[x[0]]; }).length;
    out.innerHTML = "";
    out.appendChild(el("span", null, [el("b", { text: met + " met, " + part + " partly, " + no + " not met. " }),
      "Cost " + total + " of " + budget + (over ? " points: over budget, so decide what to drop and say which requirement you are giving up. " : " points. ") +
      (idle.length ? "Decisions whose removal changes no requirement: " + idle.join(", ") + " (cost without a stated reason). " : "Every ticked decision earns its place. ") +
      strained + " strain" + (strained === 1 ? "" : "s") + " to manage."]));
    }
    showCost();
  }

  /* --------------------------------------------------------------- failure */
  function drawFail() {
    help.textContent = "Pick an event. The result uses the decisions you ticked on the Map tab. A gap means the case or the state machine does not answer the question.";
    var row = el("div", { "class": "nm-row" });
    FAILS.forEach(function (f, i) {
      row.appendChild(ctx.button((i + 1) + ". " + f.n, function () { failId = f.id; draw(); }, { "aria-pressed": String(failId === f.id) }));
    });
    ctx.clear(body);
    body.appendChild(row);
    var cur = FAILS.filter(function (f) { return f.id === failId; })[0];
    var v = cur.f(sel);
    var tag = v[0] === "ok" ? ["Survives", "nm-met"] : v[0] === "bad" ? ["Fails", "nm-no"] : ["Open question", "nm-part"];
    var card = el("div", { "class": "nm-card" }, [
      el("p", null, [el("span", { "class": "nm-chip " + tag[1], text: tag[0] }), " ", el("b", { text: cur.n })]),
      el("p", { text: v[1] }),
      el("p", null, [el("b", { text: "Requirements exercised: " }), cur.req.join(", ")])
    ]);
    body.appendChild(card);
    var ok = 0, bad = 0, gap = 0;
    FAILS.forEach(function (f) { var r = f.f(sel)[0]; if (r === "ok") ok++; else if (r === "bad") bad++; else gap++; });
    out.textContent = "Across all seven events with your decisions: " + ok + " survive, " + bad + " fail, " + gap + " are open questions to take to stakeholders.";
  }

  /* ------------------------------------------------------------- availability */
  function drawAvail() {
    help.textContent = "Parts in a chain multiply, so the chain is weaker than any part. Two copies in parallel share the risk, but only if they fail independently.";
    ctx.clear(body);
    var ctrl = el("div", { "class": "widget-controls" });
    var aIn = el("input", { type: "range", min: 990, max: 9999, step: 1, value: Math.round(avail.a * 100), "aria-label": "Availability of one server, percent" });
    var aVal = el("span", { "class": "widget-val", text: avail.a.toFixed(2) + "%" });
    aIn.addEventListener("input", function () { avail.a = Number(aIn.value) / 100; aVal.textContent = avail.a.toFixed(2) + "%"; calc(); });
    ctrl.appendChild(el("label", null, ["One server's availability", aIn, aVal]));
    var ccIn = el("input", { type: "range", min: 0, max: 50, step: 1, value: Math.round(avail.cc * 100), "aria-label": "Chance both copies fail together, hundredths of a percent" });
    var ccVal = el("span", { "class": "widget-val", text: avail.cc.toFixed(2) + "%" });
    ccIn.addEventListener("input", function () { avail.cc = Number(ccIn.value) / 100; ccVal.textContent = avail.cc.toFixed(2) + "%"; calc(); });
    ctrl.appendChild(el("label", null, ["Shared-cause failure (a bug in both copies)", ccIn, ccVal]));
    body.appendChild(ctrl);
    var tog = ctx.button(avail.copies ? "Two copies of each tier: on" : "Two copies of each tier: off", function () { avail.copies = !avail.copies; drawAvail(); }, { "aria-pressed": String(avail.copies) });
    body.appendChild(el("div", { "class": "nm-row" }, tog));
    var card = el("div", { "class": "nm-card" });
    body.appendChild(card);
    function calc() {
      var a2 = avail.a / 100;
      var c2 = avail.cc / 100;
      var ch, lab;
      if (avail.copies) {
        var t = (1 - Math.pow(1 - a2, 2)) * (1 - c2);
        ch = 0.9999 * t * t; lab = "load balancer 99.99% x app tier " + pct(t * 100) + "% x database tier " + pct(t * 100) + "%";
      } else { ch = a2 * a2; lab = "app server " + pct(avail.a) + "% x database server " + pct(avail.a) + "%"; }
      var mm = (1 - ch) * 43200, yh = (1 - ch) * 8760, ok = mm <= 43.2;
      ctx.clear(card);
      card.appendChild(el("p", null, [el("b", { text: "Chain availability: " }), pct(ch * 100) + " percent"]));
      card.appendChild(el("p", { text: lab }));
      card.appendChild(el("p", null, [el("b", { text: "Downtime: " }), (Math.round(mm * 10) / 10) + " minutes in a 30-day month, " + (Math.round(yh * 100) / 100) + " hours in a year."]));
      card.appendChild(el("p", { "class": ok ? "widget-ok" : "widget-bad", text: ok ? "Meets NFR-04: 99.9 percent allows 43.2 minutes a month." : "Misses NFR-04: 99.9 percent allows only 43.2 minutes a month." }));
      out.textContent = (avail.copies ? "With copies: " : "Single copies: ") + pct(ch * 100) + " percent, about " + (Math.round(mm * 10) / 10) + " minutes down per month. " + (ok ? "Target met." : "Target missed.") +
        (avail.copies ? " This assumes failover works and the copies fail independently." : "");
    }
    calc();
  }

  function draw() {
    Object.keys(tabBtns).forEach(function (k) { tabBtns[k].setAttribute("aria-pressed", String(tab === k)); });
    if (tab === "map") drawMap(); else if (tab === "fail") drawFail(); else drawAvail();
  }
  draw();
});
