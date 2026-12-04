/* Requirements-to-architecture mapper (IST 420, Week 13 Lecture B).
   One idea: every architecture decision serves some nonfunctional requirements and strains others.
   You switch decisions on and off, and the seven Pulse Fitness requirements show whether they are
   unmet, met, or met with a tension that somebody must own. A budget slider and a "best fit" button
   show why the cheapest complete-looking design is not always the right one.
   Targets are illustrative exercise values; the effort points are an illustrative assumption, not
   money. Nothing here depends on the course schedule. */
// HOW TO USE: tick any of eight architecture decisions (D1 to D8) on the left. The table on the right
// rates each of seven nonfunctional requirements (N1 to N7) as Unmet, Met, or Met with tension.
// Press a requirement name to read, in the card below the table, which decisions serve or strain it
// and why. Untick "Required" to drop a requirement, move the effort-budget slider, or press
// "Best fit for this budget" to let the widget search for the highest-scoring set of decisions.
// HOW IT REGISTERS: ISTW.register(name, function (root, ctx)) is supplied by the shared widget
// runtime, which calls the function with root (DOM node to fill) and ctx (helpers: el builds
// elements, css injects a stylesheet once, uid makes unique ids, clear empties a node, button and
// slider build controls). No network, no stored data.
ISTW.register("nfr-architecture-mapper", function (root, ctx) {
  var el = ctx.el;

  // Inject this widget's stylesheet (nam- prefix keeps the class names unique to this widget).
  ctx.css("nfr-architecture-mapper",
    ".nam-cols{display:flex;flex-wrap:wrap;gap:.9rem}" +
    ".nam-left{flex:1 1 15rem;min-width:0}" +
    ".nam-right{flex:2 1 20rem;min-width:0}" +
    ".nam-dec{display:flex;gap:.5rem;align-items:flex-start;margin:.3rem 0;padding:.35rem .5rem;border:1px solid var(--line);border-radius:8px;background:var(--surface-2);font-size:.84rem;color:var(--ink)}" +
    ".nam-dec input{margin-top:.2rem}" +
    ".nam-dec small{display:block;color:var(--muted);font-size:.76rem}" +
    ".nam-dec.nam-on{border-color:var(--accent);background:color-mix(in srgb,var(--accent) 12%,var(--surface))}" +
    ".nam-scroll{overflow-x:auto;max-width:100%}" +
    ".nam-table{width:100%;border-collapse:collapse;font-size:.82rem;min-width:24rem}" +
    ".nam-table th,.nam-table td{border:1px solid var(--line);padding:.3rem .45rem;text-align:left;vertical-align:top}" +
    ".nam-table th{background:var(--surface-2)}" +
    ".nam-table button.nam-req{font-size:.8rem;padding:.2rem .5rem;text-align:left}" +
    ".nam-s{display:inline-block;padding:.05rem .45rem;border-radius:99px;font-size:.76rem;font-weight:600;border:1px solid var(--line-strong)}" +
    ".nam-good{color:var(--correct);border-color:var(--correct)}" +
    ".nam-part{color:var(--partial);border-color:var(--partial)}" +
    ".nam-bad{color:var(--incorrect);border-color:var(--incorrect)}" +
    ".nam-off{color:var(--muted)}" +
    ".nam-card{border:1px solid var(--line);background:var(--surface-2);border-radius:8px;padding:.6rem .8rem;margin:.6rem 0;font-size:.86rem;color:var(--ink)}" +
    ".nam-card ul{margin:.3rem 0 0 1.1rem;padding:0}" +
    ".nam-note{font-size:.78rem;color:var(--muted);margin:.3rem 0}");

  // Data tables follow.
  /* ---------------------------------------------------------------- data */
  // The seven nonfunctional requirements: id, short name, category, and the measurable target shown to the learner.
  var REQS = [
    { id: "N1", name: "Fast check-in", cat: "Performance",
      target: "Check-in confirmed within 2 seconds for 95% of check-ins at the desk." },
    { id: "N2", name: "Outage tolerance", cat: "Performance (reliability)",
      target: "Check-in keeps working through a 30-minute Wi-Fi or Internet outage." },
    { id: "N3", name: "Availability", cat: "Performance (availability)",
      target: "Booking and check-in are available 99.5% of the minutes in a 30-day month." },
    { id: "N4", name: "No card data", cat: "Security and legal",
      target: "No card numbers are stored in, or pass through, PBMS." },
    { id: "N5", name: "Lost-tablet exposure", cat: "Security",
      target: "A lost tablet exposes at most that day's roster, and that roster is encrypted." },
    { id: "N6", name: "Growth", cat: "Operational (capacity, maintainability)",
      target: "A fifth studio is added with no redesign." },
    { id: "N7", name: "Easy to learn", cat: "Cultural (staff turnover)",
      target: "A new associate checks in unaided after a 15-minute walkthrough." }
  ];

  // The eight architecture decisions. effort = illustrative cost in points; what = plain explanation shown under the checkbox.
  var DECS = [
    { id: "D1", name: "Roster cache and check-in queue on the tablet", effort: 3,
      what: "The tablet holds today's roster and queues check-ins, then syncs them to the server." },
    { id: "D2", name: "Two application instances behind a load balancer", effort: 2,
      what: "If one instance fails or is being patched, the other keeps answering." },
    { id: "D3", name: "Database with a standby and point-in-time backups", effort: 2,
      what: "A second copy of the database takes over if the first fails, and backups allow recovery." },
    { id: "D4", name: "Gateway-hosted payment form; PBMS keeps only a token", effort: 1,
      what: "Card entry happens on the payment gateway's page, so card numbers never reach PBMS." },
    { id: "D5", name: "Encrypted tablet cache, auto-lock, remote wipe", effort: 2,
      what: "Data on the tablet is encrypted, the screen locks itself, and a lost tablet can be wiped." },
    { id: "D6", name: "One shared deployment; a studio is a row of data", effort: 1,
      what: "Northside is added as data, not as a new copy of the system." },
    { id: "D7", name: "Browser-based console that looks like the booking page", effort: 1,
      what: "Associates use a familiar screen, and nothing is installed on the tablet beyond the browser." },
    { id: "D8", name: "TLS on every path, role-based access, audit log", effort: 2,
      what: "Traffic is encrypted in transit, people see only what their role allows, and actions are recorded." }
  ];

  // Which decision helps or hurts which requirement. Key "D1:N1" = decision D1 against requirement N1;
  // value = ["serve" or "strain", reason text]. A pair that is missing means the decision does not touch that requirement.
  /* serve / strain cells, with the reason shown to the learner */
  var CELLS = {
    "D1:N1": ["serve", "The desk answers from the local roster, so the check-in does not wait for the Internet round trip."],
    "D1:N2": ["serve", "Check-ins are queued on the tablet during an outage and sync when the link returns."],
    "D1:N5": ["strain", "Copying the roster onto a device that can be lost creates the exposure N5 is about."],
    "D2:N3": ["serve", "One instance can fail or be patched without the service going down."],
    "D3:N3": ["serve", "A standby takes over if the main database fails, so one failure does not stop booking."],
    "D4:N4": ["serve", "Card numbers go straight to the gateway; PBMS only ever sees a token."],
    "D5:N5": ["serve", "Encryption, auto-lock and remote wipe limit what a finder can read."],
    "D5:N7": ["strain", "Auto-lock means associates unlock the tablet many times a shift, which slows a new associate down."],
    "D6:N6": ["serve", "A fifth studio is a new row and a new router, not a redesign."],
    "D6:N3": ["strain", "One shared deployment means one failure can affect every studio at once."],
    "D7:N6": ["serve", "Nothing is installed per studio, so a new studio needs no new software rollout."],
    "D7:N7": ["serve", "The console uses the same look as the booking page, so there is less to learn."],
    "D7:N2": ["strain", "Offline use depends on browser storage, which a browser can clear or limit."],
    "D8:N4": ["serve", "Encrypted paths and roles keep the token and member data from being read in transit or by the wrong user."],
    "D8:N5": ["serve", "Roles and the audit log limit and record what a tablet session can reach."]
  };

  // A strain counts as handled when every decision in needs is also selected; text explains the remedy.
  // An empty needs list means no decision removes the strain, so it stays an open tension.
  /* a strain is considered handled when its mitigation is also selected */
  var MITIGATION = {
    "D1:N5": { needs: ["D5"], text: "D5 encrypts the cache and lets you wipe it, so the exposure is reduced to an encrypted day's roster." },
    "D6:N3": { needs: ["D2", "D3"], text: "D2 and D3 remove the single points of failure inside the one deployment." },
    "D5:N7": { needs: [], text: "No decision removes this. Shorten the lock steps (a studio PIN), teach it in the walkthrough, and record it as an accepted trade-off." },
    "D7:N2": { needs: [], text: "No decision removes this. Run the console as a managed home-screen web app and test the offline queue before launch, then record it as an accepted trade-off." }
  };

  // selected: decision id -> true when ticked. required: requirement id -> true when the learner wants it (all start on).
  var selected = {};
  var required = {};
  REQS.forEach(function (r) { required[r.id] = true; });
  // focus = requirement shown in the reasons card; budget = effort budget from the slider (14 is the starting value);
  // TOTAL = effort of all eight decisions together (the slider's maximum).
  var focus = "N1";
  var budget = 14;
  var TOTAL = DECS.reduce(function (a, d) { return a + d.effort; }, 0);

  /* ------------------------------------------------------------- logic */
  // Look up the serve/strain entry for decision d against requirement r, or undefined if none.
  function cell(d, r) { return CELLS[d + ":" + r]; }
  // True when a strain (key like "D1:N5") has a non-empty needs list and every needed decision is selected in sel.
  function mitigated(key, sel) {
    var m = MITIGATION[key];
    return !!(m && m.needs.length && m.needs.every(function (n) { return sel[n]; }));
  }
  // Work out the status of requirement rid given selected decisions sel and required flags req.
  // Returns {k, label, cls, score, serving, straining, open, handled}: k is off, worse, unmet, tension or met;
  // score is -3, 0, 0, 2 or 3 and drives the best-fit search; open/handled split the strains by whether a mitigation is selected.
  function status(rid, sel, req) {
    var serving = [], straining = [], open = [], handled = [];
    DECS.forEach(function (d) {
      var c = cell(d.id, rid);
      if (!c || !sel[d.id]) return;
      if (c[0] === "serve") serving.push(d.id);
      else {
        straining.push(d.id);
        (mitigated(d.id + ":" + rid, sel) ? handled : open).push(d.id);
      }
    });
    // Pick the status: not required, strained with nothing serving it, unmet, met with open tension, or met.
    var s;
    if (!req[rid]) s = { k: "off", label: "Not required", cls: "nam-off", score: 0 };
    else if (!serving.length && straining.length) s = { k: "worse", label: "Strained and unserved", cls: "nam-bad", score: -3 };
    else if (!serving.length) s = { k: "unmet", label: "Unmet", cls: "nam-bad", score: 0 };
    else if (open.length) s = { k: "tension", label: "Met, with tension", cls: "nam-part", score: 2 };
    else s = { k: "met", label: handled.length ? "Met, tension handled" : "Met", cls: "nam-good", score: 3 };
    s.serving = serving; s.straining = straining; s.open = open; s.handled = handled;
    return s;
  }
  // Total effort points of the selected decisions.
  function effortOf(sel) {
    return DECS.reduce(function (a, d) { return a + (sel[d.id] ? d.effort : 0); }, 0);
  }
  // Sum of the scores of all seven requirements for a selection (higher is better).
  function scoreOf(sel) {
    return REQS.reduce(function (a, r) { return a + status(r.id, sel, required).score; }, 0);
  }
  // Brute-force search: try all 2^8 = 256 combinations of decisions (each bit of mask is one decision),
  // skip those over budget, keep the highest score and break ties by lower effort. Returns {sel, sc, eff} or null.
  function bestFit() {
    var best = null, n = DECS.length;
    for (var mask = 0; mask < (1 << n); mask++) {
      var sel = {};
      for (var i = 0; i < n; i++) if (mask & (1 << i)) sel[DECS[i].id] = true;
      var eff = effortOf(sel);
      if (eff > budget) continue;
      var sc = scoreOf(sel);
      if (!best || sc > best.sc || (sc === best.sc && eff < best.eff)) best = { sel: sel, sc: sc, eff: eff };
    }
    return best;
  }

  // UI construction.
  /* ---------------------------------------------------------------- UI */
  var title = el("p", { "class": "widget-title", text: "Requirements-to-architecture mapper" });
  var help = el("p", { "class": "widget-help", text: "Tick the architecture decisions you would adopt for PBMS. Each requirement shows whether it is unmet, met, or met with a tension. Press a requirement name for the reasons. The effort points are an illustrative assumption, not dollars." });

  // One checkbox row per decision; ticking it records the choice and redraws.
  var decBox = el("div");
  var boxes = {};
  var rows = {};
  DECS.forEach(function (d) {
    var cb = el("input", { type: "checkbox", id: ctx.uid("nam-d") });
    var lab = el("label", { "for": cb.id }, [
      el("b", { text: d.id + "  " }), d.name,
      el("small", { text: d.what + " Effort " + d.effort + "." })]);
    var row = el("div", { "class": "nam-dec" }, [cb, lab]);
    cb.addEventListener("change", function () { selected[d.id] = cb.checked; render(); });
    boxes[d.id] = cb; rows[d.id] = row;
    decBox.appendChild(row);
  });

  // Effort-budget slider (2 up to the total effort) and the preset buttons (clear, a starter set, all, best fit).
  var budgetLine = el("span", { "class": "widget-val" });
  var budgetSlider = ctx.slider("Effort budget", 2, TOTAL, budget, function (v) { budget = v; render(); });
  var presets = el("div", { "class": "widget-controls" }, [
    ctx.button("Clear all", function () { setSel({}); }),
    ctx.button("Start with D2, D3, D4", function () { setSel({ D2: true, D3: true, D4: true }); }),
    ctx.button("Select all eight", function () {
      var all = {}; DECS.forEach(function (d) { all[d.id] = true; }); setSel(all);
    }),
    ctx.button("Best fit for this budget", function () {
      var b = bestFit();
      setSel(b ? b.sel : {});
      lastNote = b ? "Best fit within " + budget + " effort points uses " + b.eff + " and scores " + b.sc + "." : "Nothing fits that budget.";
      render();
    })
  ]);
  // lastNote carries a one-time message from the best-fit button into the next render.
  var lastNote = "";

  // Requirements table (header row built now, body rows filled by renderTable).
  var tbody = el("tbody");
  var table = el("table", { "class": "nam-table" }, [
    el("thead", null, el("tr", null, [
      el("th", { scope: "col", text: "Required" }),
      el("th", { scope: "col", text: "Requirement (press for reasons)" }),
      el("th", { scope: "col", text: "Status" }),
      el("th", { scope: "col", text: "Serving decisions" }),
      el("th", { scope: "col", text: "Straining" })])),
    tbody]);

  // Reasons card, result line and effort line.
  var card = el("div", { "class": "nam-card", "aria-live": "polite" });
  var out = el("div", { "class": "widget-out", "aria-live": "polite" });
  var effortLine = el("p", { "class": "nam-note" });

  // Replace the selection with obj (id -> true) and redraw.
  function setSel(obj) {
    DECS.forEach(function (d) { selected[d.id] = !!obj[d.id]; });
    render();
  }

  // Rebuild the table body: a Required checkbox, a requirement button, its status badge, and the serving and straining decisions.
  function renderTable() {
    ctx.clear(tbody);
    REQS.forEach(function (r) {
      var s = status(r.id, selected, required);
      var rc = el("input", { type: "checkbox", "aria-label": r.id + " " + r.name + " is required" });
      rc.checked = !!required[r.id];
      rc.addEventListener("change", function () { required[r.id] = rc.checked; render(); });
      var nameBtn = ctx.button(r.id + "  " + r.name, function () { focus = r.id; render(); },
        { "class": "nam-req", "aria-pressed": String(focus === r.id) });
      tbody.appendChild(el("tr", null, [
        el("td", null, rc),
        el("td", null, nameBtn),
        el("td", null, el("span", { "class": "nam-s " + s.cls, text: s.label })),
        el("td", { text: s.serving.join(", ") || "none" }),
        el("td", { text: s.straining.join(", ") || "none" })]));
    });
  }

  // Rebuild the reasons card for the focused requirement; lists every decision that touches it and any mitigation. Returns its status.
  function renderCard() {
    ctx.clear(card);
    var r = REQS.filter(function (x) { return x.id === focus; })[0];
    var s = status(r.id, selected, required);
    card.appendChild(el("div", null, [el("b", { text: r.id + " " + r.name + ". " }), r.cat + ". " + r.target]));
    var ul = el("ul");
    DECS.forEach(function (d) {
      var c = cell(d.id, r.id);
      if (!c) return;
      var on = !!selected[d.id];
      var verb = c[0] === "serve" ? "serves" : "strains";
      var line = d.id + " " + verb + " it" + (on ? " (selected)" : " (not selected)") + ". " + c[1];
      var key = d.id + ":" + r.id;
      if (c[0] === "strain" && MITIGATION[key]) line += " Handling: " + MITIGATION[key].text;
      ul.appendChild(el("li", { text: line }));
    });
    card.appendChild(ul);
    if (!ul.children.length) card.appendChild(el("p", { "class": "nam-note", text: "No listed decision touches this requirement." }));
    if (!required[r.id]) card.appendChild(el("p", { "class": "nam-note", text: "You marked this requirement as not required, so its status is ignored and its strains are no longer costs." }));
    return s;
  }

  // Redraw everything: highlight selected decisions, the table, the card, the effort line, and the summary with warnings.
  function render() {
    DECS.forEach(function (d) {
      boxes[d.id].checked = !!selected[d.id];
      rows[d.id].setAttribute("class", "nam-dec" + (selected[d.id] ? " nam-on" : ""));
    });
    renderTable();
    renderCard();
    var eff = effortOf(selected);
    effortLine.textContent = "Effort used: " + eff + " of a budget of " + budget + " (all eight decisions cost " + TOTAL + ").";

    // Summary counts over required requirements only; 'worse' counts as unmet.
    var active = REQS.filter(function (r) { return required[r.id]; });
    var stats = active.map(function (r) { return status(r.id, selected, required); });
    var unmet = stats.filter(function (s) { return s.k === "unmet" || s.k === "worse"; }).length;
    var tension = stats.filter(function (s) { return s.k === "tension"; }).length;
    var met = stats.length - unmet - tension;
    var msg = met + " of " + stats.length + " required requirements are met, " + tension + " carry an open tension, " + unmet + " are unmet.";
    // Warnings: over budget, D5 without D1, D1 without D5, nothing required, or everything satisfied.
    var warn = [];
    if (eff > budget) warn.push("You are over budget by " + (eff - budget) + " points; something has to go or the budget has to move.");
    if (selected.D5 && !selected.D1) warn.push("D5 protects a cache that D1 creates; without D1 it protects nothing here.");
    if (selected.D1 && !selected.D5) warn.push("D1 puts a roster on a device that can be lost; N5 now has an open tension.");
    if (!stats.length) warn.push("No requirements are marked as required, so there is nothing to design for.");
    if (unmet === 0 && tension === 0 && stats.length) warn.push("Every required requirement is served and no tension is open. Log the decisions and who owns each trade-off.");
    out.textContent = "";
    out.appendChild(el("b", { text: msg + " " }));
    out.appendChild(document.createTextNode(warn.join(" ") + (lastNote ? " " + lastNote : "")));
    lastNote = "";
  }

  // Assemble the widget and draw the first state.
  root.appendChild(el("div", null, [
    title, help,
    el("div", { "class": "nam-cols" }, [
      el("div", { "class": "nam-left" }, [decBox]),
      el("div", { "class": "nam-right" }, [el("div", { "class": "nam-scroll" }, table), card])]),
    el("div", { "class": "widget-controls" }, budgetSlider),
    presets, effortLine, out]));
  render();
});
