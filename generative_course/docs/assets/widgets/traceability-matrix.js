/* Traceability matrix: link Pulse Fitness requirements (rows) to use cases (columns) and watch
   the two defects a matrix exists to expose: gaps (a requirement with no use case, so nothing
   will be built or tested for it) and orphans (a use case with no requirement, so it is either
   gold plating or a sign that a requirement is missing). A trace selector shows impact: pick a
   requirement or a use case and see what it touches. No network. */
// HOW TO USE: each cell of the grid is a toggle button; press it to link or unlink a requirement (row) and a
// use case (column). The widget starts with a flawed first-pass draft. Rows marked GAP have no use case and
// columns marked with an exclamation mark are orphans (no requirement). The student repairs the matrix, can
// remove the out-of-scope use case UC-14, and can pick any item in the trace menu to highlight what it touches.
// "Load reference answer" fills in the model answer and "Compare with reference" lists missing and extra links.
// HOW IT REGISTERS: ISTW.register(name, function (root, ctx)) is supplied by the shared widget runtime, which
// calls the function with root (DOM node to fill) and ctx (helpers: el builds elements, css injects a
// stylesheet once, uid makes unique ids, clear empties a node, button builds a button).
ISTW.register("traceability-matrix", function (root, ctx) {
  var el = ctx.el;
  // Inject this widget's stylesheet (tm- prefix keeps the class names unique).
  ctx.css("traceability-matrix",
    ".tm-wrap{overflow-x:auto;margin:.4rem 0 .6rem;border:1px solid var(--line);border-radius:8px}" +
    ".tm-table{border-collapse:collapse;width:100%;font-size:.74rem}" +
    ".tm-table th,.tm-table td{border:1px solid var(--line);padding:0;text-align:center}" +
    ".tm-table th.tm-rh{text-align:left;padding:.15rem .35rem;white-space:nowrap;font-weight:600;color:var(--ink);background:var(--surface-2);position:sticky;left:0;z-index:1}" +
    ".tm-table th.tm-ch{height:3.4rem;vertical-align:bottom;background:var(--surface-2);color:var(--ink);font-weight:600;padding:.2rem 0}" +
    ".tm-table th.tm-ch span{writing-mode:vertical-rl;transform:rotate(180deg);display:inline-block;white-space:nowrap}" +
    ".tm-table th.tm-corner{background:var(--surface-2);color:var(--muted);font-weight:500;padding:.2rem .35rem;text-align:left;position:sticky;left:0;z-index:1}" +
    ".widget .tm-c{width:1.4rem;height:1.4rem;min-width:0;padding:0;margin:1px;border-radius:5px;line-height:1;font-size:.8rem;background:var(--surface);border:1px solid var(--line-strong)}" +
    ".widget .tm-c[aria-pressed=true]{background:var(--accent);color:var(--accent-ink);border-color:var(--accent)}" +
    ".tm-table td.tm-hl{background:color-mix(in srgb,var(--accent) 16%,var(--surface))}" +
    ".tm-table th.tm-hl{outline:2px solid var(--accent);outline-offset:-2px}" +
    ".tm-table td.tm-st,.tm-table th.tm-st{padding:.1rem .3rem;font-size:.7rem;white-space:nowrap;color:var(--muted)}" +
    ".tm-gap{color:var(--incorrect)!important;font-weight:700}" +
    ".tm-orph{color:var(--partial)!important;font-weight:700}" +
    ".tm-fine{color:var(--correct)!important}" +
    ".widget .tm-sel{max-width:100%}" +
    ".tm-legend{display:flex;flex-wrap:wrap;gap:.2rem 1.2rem;font-size:.8rem;color:var(--ink-soft);margin:.2rem 0 .4rem}" +
    ".tm-legend ul{margin:0;padding:0;list-style:none;flex:1 1 15rem;min-width:0}" +
    ".tm-legend li{margin:.1rem 0}" +
    ".tm-legend b{color:var(--ink)}" +
    ".tm-out p{margin:.3rem 0}.tm-out ul{margin:.2rem 0 .3rem;padding-left:1.1rem}" +
    ".tm-tip{color:var(--muted);font-size:.84rem}");

  // Requirement IDs follow the Assignment 2 model table; FR-11 (personal training) completes the set.
  // Rows of the matrix: id and requirement text. cross = true marks a cross-cutting requirement (it shapes the
  // whole architecture) that is not expected to trace to a single use case, so it is never counted as a gap.
  var REQS = [
    { id: "FR-01", t: "A member can book an available class session." },
    { id: "FR-02", t: "A full class places the member on a waitlist." },
    { id: "FR-03", t: "When a spot opens, the next waitlisted member is promoted automatically." },
    { id: "FR-04", t: "The front desk sees a real-time, authoritative booking list." },
    { id: "FR-05", t: "An instructor sees a live roster at least 24 hours before class." },
    { id: "FR-06", t: "Any studio manager can view equipment status across all studios." },
    { id: "FR-07", t: "A member always sees whether a booking is Confirmed or Waitlisted." },
    { id: "FR-08", t: "A coordinator can log an equipment issue in under 2 minutes." },
    { id: "FR-09", t: "The system supports membership signup, tier changes, freezes and cancellations." },
    { id: "FR-10", t: "The system produces a cross-studio utilization report." },
    { id: "FR-11", t: "A member can book a personal training session without clashing with the trainer's schedule." },
    { id: "FR-12", t: "An associate finds a booking by the first letters of a name and checks the member in." },
    { id: "FR-13", t: "A member's phone number is stored as its own field." },
    { id: "NFR-01", t: "Check-in takes 5 seconds or less for 95 percent of members at peak (illustrative)." },
    { id: "NFR-02", t: "A fifth studio can be added without redesigning the data model.", cross: true }
  ];
  // Columns of the matrix: use case id and name. stray = true marks UC-14, a use case that has no requirement
  // (an orphan) and can be removed from the model with the checkbox.
  var UCS = [
    { id: "UC-01", n: "Book a Class" },
    { id: "UC-02", n: "Join Waitlist" },
    { id: "UC-03", n: "Renew Membership" },
    { id: "UC-04", n: "Cancel a Booking" },
    { id: "UC-05", n: "Schedule a Personal Training Session" },
    { id: "UC-06", n: "Check In at Front Desk" },
    { id: "UC-07", n: "Purchase Membership" },
    { id: "UC-08", n: "Generate Utilization Report" },
    { id: "UC-09", n: "Log an Equipment Issue" },
    { id: "UC-10", n: "Update Equipment Status" },
    { id: "UC-11", n: "Freeze Membership" },
    { id: "UC-12", n: "Cancel Membership" },
    { id: "UC-13", n: "View Class Roster" },
    { id: "UC-14", n: "Redeem Loyalty Points", stray: true }
  ];
  // REF = the model answer: requirement id to the list of use case ids that realize it.
  var REF = {
    "FR-01": ["UC-01"], "FR-02": ["UC-02"], "FR-03": ["UC-02", "UC-04"], "FR-04": ["UC-06"],
    "FR-05": ["UC-13"], "FR-06": ["UC-09", "UC-10"], "FR-07": ["UC-01", "UC-02", "UC-04"],
    "FR-08": ["UC-09"], "FR-09": ["UC-03", "UC-07", "UC-11", "UC-12"], "FR-10": ["UC-08"],
    "FR-11": ["UC-05"], "FR-12": ["UC-06"], "FR-13": ["UC-07"], "NFR-01": ["UC-06"], "NFR-02": []
  };
  // DRAFT = a flawed copy of REF (the start state): a deep copy made through JSON, then four rows are broken on purpose
  // (FR-05, FR-10 and FR-11 lose their use case, FR-12 gains a wrong one) to create gaps for the student to find.
  var DRAFT = JSON.parse(JSON.stringify(REF));
  DRAFT["FR-05"] = []; DRAFT["FR-10"] = []; DRAFT["FR-11"] = [];
  DRAFT["FR-12"] = ["UC-01", "UC-06"];

  // links = the current links (keys like FR-01|UC-01); dropped = UC-14 removed; traceSel = trace menu choice;
  // the other objects remember the DOM cells, headings and status cells so refresh() can restyle them.
  var links = {}, dropped = false, traceSel = "", cells = {}, rowHead = {}, colHead = {}, rowSt = {}, colSt = {}, rowTd = {}, colTd = {};
  // node = references to the page pieces created in build().
  var node = {};

  // Key used for a requirement and use case pair in the links table.
  function key(r, u) { return r + "|" + u; }
  // Replace the current links with those of map (requirement id to list of use case ids).
  function load(map) {
    links = {};
    Object.keys(map).forEach(function (r) { map[r].forEach(function (u) { links[key(r, u)] = true; }); });
  }
  // The use cases currently in the model (UC-14 is left out once it has been removed).
  function activeUcs() { return UCS.filter(function (u) { return !(dropped && u.stray); }); }
  // Use cases linked to requirement r.
  function reqLinks(r) { return activeUcs().filter(function (u) { return links[key(r.id, u.id)]; }); }
  // Requirements linked to use case u.
  function ucLinks(u) { return REQS.filter(function (r) { return links[key(r.id, u.id)]; }); }
  // Join the ids of a list of items into text such as FR-01, FR-02.
  function ids(list) { return list.map(function (x) { return x.id; }).join(", "); }
  // Id plus name of a use case, or the id itself if unknown.
  function ucName(id) { for (var i = 0; i < UCS.length; i++) if (UCS[i].id === id) return UCS[i].id + " " + UCS[i].n; return id; }
  // Find a requirement by id, or null.
  function reqById(id) { for (var i = 0; i < REQS.length; i++) if (REQS[i].id === id) return REQS[i]; return null; }
  // Find a use case by id, or null.
  function ucById(id) { for (var i = 0; i < UCS.length; i++) if (UCS[i].id === id) return UCS[i]; return null; }

  // Build the page: title, buttons, trace menu, the grid of toggle cells with a status row, and the legend of full requirement and use case names.
  function build() {
    ctx.clear(root);
    node.title = el("p", { "class": "widget-title", text: "Traceability matrix: requirements to use cases" });
    node.help = el("p", { "class": "widget-help", text: "Press a cell to link or unlink a requirement and a use case. Start from the first-pass draft, find the gaps and orphans, and repair them. Use the trace menu to see the impact of changing one item." });

    var table = el("table", { "class": "tm-table", "aria-label": "Requirements by use cases" });
    var thead = el("thead"), hr = el("tr");
    // The double backslash is a single backslash in the text shown: the header reads Req \ UC (requirements down, use cases across).
    hr.appendChild(el("th", { "class": "tm-corner", scope: "col", text: "Req \\ UC" }));
    UCS.forEach(function (u) {
      var th = el("th", { "class": "tm-ch", scope: "col", title: u.id + " " + u.n }, el("span", { text: u.id }));
      colHead[u.id] = th; hr.appendChild(th);
    });
    thead.appendChild(hr); table.appendChild(thead);

    var tbody = el("tbody");
    REQS.forEach(function (r) {
      var tr = el("tr");
      var rh = el("th", { "class": "tm-rh", scope: "row", title: r.t, text: r.id });
      rowHead[r.id] = rh; tr.appendChild(rh);
      UCS.forEach(function (u) {
        var td = el("td");
        var b = ctx.button("", function () {
          if (dropped && u.stray) return;
          var k = key(r.id, u.id);
          if (links[k]) delete links[k]; else links[k] = true;
          refresh(r.id + (links[k] ? " linked to " : " unlinked from ") + ucName(u.id) + ".");
        }, { "class": "tm-c", "aria-pressed": "false", "aria-label": r.id + " to " + u.id + " " + u.n + ": not linked" });
        cells[key(r.id, u.id)] = b; td.appendChild(b);
        (rowTd[r.id] = rowTd[r.id] || []).push(td);
        (colTd[u.id] = colTd[u.id] || []).push(td);
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });
    var sr = el("tr");
    sr.appendChild(el("th", { "class": "tm-rh", scope: "row", text: "Orphan?" }));
    UCS.forEach(function (u) { var td = el("td", { "class": "tm-st" }); colSt[u.id] = td; sr.appendChild(td); });
    tbody.appendChild(sr);
    table.appendChild(tbody);
    node.wrap = el("div", { "class": "tm-wrap" }, table);

    var reqList = el("ul"), ucList = el("ul");
    REQS.forEach(function (r) { reqList.appendChild(el("li", null, [el("b", { text: r.id + " " }), r.t])); });
    UCS.forEach(function (u) { ucList.appendChild(el("li", null, [el("b", { text: u.id + " " }), u.n])); });
    node.legend = el("div", { "class": "tm-legend" }, [reqList, ucList]);

    node.sel = el("select", { "class": "tm-sel", "aria-label": "Trace an item" });
    node.sel.appendChild(el("option", { value: "", text: "Trace menu: pick an item" }));
    REQS.forEach(function (r) { node.sel.appendChild(el("option", { value: "R:" + r.id, text: "Requirement " + r.id })); });
    UCS.forEach(function (u) { node.sel.appendChild(el("option", { value: "U:" + u.id, text: "Use case " + u.id + " " + u.n })); });
    node.sel.addEventListener("change", function () { traceSel = node.sel.value; refresh(""); });

    // Checkbox that removes UC-14: its links are deleted when it is ticked (keys ending in UC-14).
    node.drop = el("input", { type: "checkbox", id: ctx.uid("tm-drop") });
    node.drop.addEventListener("change", function () {
      dropped = !!node.drop.checked;
      if (dropped) Object.keys(links).forEach(function (k) { if (k.slice(-5) === "UC-14") delete links[k]; });
      refresh(dropped ? "UC-14 removed from the model." : "UC-14 put back into the model.");
    });
    var dropLabel = el("label", { "for": node.drop.id }, [node.drop, "Remove UC-14 from the model (out of scope)"]);

    var controls = el("div", { "class": "widget-controls" }, [
      ctx.button("Load first-pass draft", function () { load(DRAFT); refresh("First-pass draft loaded."); }, { "class": "on" }),
      ctx.button("Clear matrix", function () { links = {}; refresh("Matrix cleared."); }),
      ctx.button("Load reference answer", function () { load(REF); dropped = true; node.drop.checked = true; refresh("Reference answer loaded."); }),
      ctx.button("Compare with reference", function () { compare(); })
    ]);
    var controls2 = el("div", { "class": "widget-controls" }, [node.sel, dropLabel]);
    node.out = el("div", { "class": "widget-out tm-out", "aria-live": "polite" });
    root.appendChild(el("div", null, [node.title, node.help, controls, controls2, node.wrap, node.legend, node.out]));
  }

  // Recompute and redraw everything. lead = optional first message. Marks requirements without a use case as GAP, use cases
  // without a requirement as orphans, updates every cell, the trace highlight and the summary text.
  function refresh(lead) {
    var gaps = [], fan = [], covered = 0, countable = 0;
    REQS.forEach(function (r) {
      var ls = reqLinks(r), rh = rowHead[r.id];
      var isGap = !ls.length && !r.cross;
      // Cross-cutting requirements are left out of the coverage count.
      if (!r.cross) { countable++; if (ls.length) covered++; }
      if (isGap) gaps.push(r);
      // A requirement tied to four or more use cases probably bundles several requirements.
      if (ls.length >= 4) fan.push(r);
      rh.className = "tm-rh" + (isGap ? " tm-gap" : "");
      rh.textContent = r.id + (isGap ? " GAP" : (r.cross && !ls.length ? " (x-cut)" : ""));
    });
    var orphans = [];
    UCS.forEach(function (u) {
      var hidden = dropped && u.stray;
      var ls = hidden ? [] : ucLinks(u);
      var isOrph = !hidden && !ls.length;
      if (isOrph) orphans.push(u);
      colHead[u.id].className = "tm-ch" + (isOrph ? " tm-orph" : "");
      colSt[u.id].className = "tm-st " + (isOrph ? "tm-orph" : "tm-fine");
      colSt[u.id].textContent = hidden ? "off" : (isOrph ? "!" : "ok");
      REQS.forEach(function (r) {
        var b = cells[key(r.id, u.id)], on = !!links[key(r.id, u.id)];
        b.setAttribute("aria-pressed", String(on));
        b.disabled = hidden;
        b.textContent = on ? "●" : "";
        b.setAttribute("aria-label", r.id + " to " + u.id + " " + u.n + ": " + (hidden ? "use case removed" : (on ? "linked" : "not linked")));
      });
    });

    // trace highlight
    // trace highlight
    REQS.forEach(function (r) { (rowTd[r.id] || []).forEach(function (td) { td.className = ""; }); });
    UCS.forEach(function (u) { colHead[u.id].className = colHead[u.id].className.replace(/ ?tm-hl/g, ""); });
    REQS.forEach(function (r) { rowHead[r.id].className = rowHead[r.id].className.replace(/ ?tm-hl/g, ""); });
    var traceText = null;
    if (traceSel) {
      var kind = traceSel.charAt(0), id = traceSel.slice(2);
      if (kind === "R") {
        var rq = reqById(id), rl = reqLinks(rq);
        (rowTd[id] || []).forEach(function (td) { td.className = "tm-hl"; });
        rowHead[id].className += " tm-hl";
        rl.forEach(function (u) { colHead[u.id].className += " tm-hl"; });
        traceText = rl.length ?
          id + " is realized by " + rl.map(function (u) { return u.id + " " + u.n; }).join("; ") + ". If this requirement changes, review those use cases first, then the design and tests that trace to them." :
          (rq.cross ? id + " is cross-cutting: it shapes the architecture and data design, so it traces to design and test items later rather than to a single use case." :
            id + " has no use case, so a change to it has no known impact and nothing will be built or tested for it. That is the gap.");
      } else {
        var uc = ucById(id), ul = (dropped && uc.stray) ? [] : ucLinks(uc);
        UCS.forEach(function (u) { if (u.id === id) colHead[u.id].className += " tm-hl"; });
        REQS.forEach(function (r) { if (links[key(r.id, id)]) { rowHead[r.id].className += " tm-hl"; } });
        (colTd[id] || []).forEach(function (td) { td.className = "tm-hl"; });
        traceText = ul.length ?
          id + " " + uc.n + " serves " + ids(ul) + ". If this use case is dropped or reshaped, check that those requirements still have a home." :
          id + " " + uc.n + " serves no requirement. Either it is gold plating nobody asked for, or a real requirement is missing.";
      }
    }

    ctx.clear(node.out);
    if (lead) node.out.appendChild(el("p", { "class": "tm-tip", text: lead }));
    node.out.appendChild(el("p", null, [el("b", { text: "Coverage: " + covered + " of " + countable + " requirements " }), "have at least one use case (cross-cutting items are excluded)."]));
    if (gaps.length) {
      node.out.appendChild(el("p", null, [el("span", { "class": "widget-bad", text: "Gaps (" + gaps.length + "): " }), gaps.map(function (g) { return g.id; }).join(", ") + ". Nothing in the model will deliver these."]));
    } else {
      node.out.appendChild(el("p", null, el("span", { "class": "widget-ok", text: "No gaps: every requirement has a use case." })));
    }
    if (orphans.length) {
      node.out.appendChild(el("p", null, [el("span", { "class": "tm-orph", text: "Orphans (" + orphans.length + "): " }), orphans.map(function (u) { return u.id + " " + u.n; }).join("; ") + ". An orphan is either gold plating or a missing requirement; read the name and decide which."]));
    } else {
      node.out.appendChild(el("p", null, el("span", { "class": "widget-ok", text: "No orphans: every use case answers to a requirement." })));
    }
    if (gaps.length && orphans.length) node.out.appendChild(el("p", { "class": "tm-tip", text: "Hint: gaps and orphans often belong together. Read each orphan's name and ask which uncovered requirement it was meant to serve." }));
    fan.forEach(function (r) {
      node.out.appendChild(el("p", { "class": "tm-tip", text: r.id + " maps to " + reqLinks(r).length + " use cases. That is a sign the statement bundles several requirements; consider splitting it so each can be traced and tested alone." }));
    });
    if (traceText) node.out.appendChild(el("p", null, [el("b", { text: "Trace: " }), traceText]));
    if (!gaps.length && !orphans.length) node.out.appendChild(el("p", { "class": "tm-tip", text: "A clean matrix shows coverage, not quality. A link says the use case is related to the requirement; whether it fully satisfies it is checked by reading the use case and, later, by testing." }));
  }

  // Compare the student's links with REF (only for use cases still in the model) and list the missing and the extra links.
  function compare() {
    var missing = [], extra = [];
    var act = activeUcs();
    REQS.forEach(function (r) {
      act.forEach(function (u) {
        var inRef = REF[r.id].indexOf(u.id) >= 0, on = !!links[key(r.id, u.id)];
        if (inRef && !on) missing.push(r.id + " to " + ucName(u.id));
        if (!inRef && on) extra.push(r.id + " to " + ucName(u.id));
      });
    });
    refresh("");
    node.out.appendChild(el("p", null, el("b", { text: "Comparison with the reference matrix" })));
    if (!missing.length && !extra.length) {
      node.out.appendChild(el("p", { "class": "widget-ok", text: "Your links match the reference exactly." }));
      return;
    }
    if (missing.length) {
      node.out.appendChild(el("p", { text: "Links in the reference that you have not made (" + missing.length + "):" }));
      node.out.appendChild(el("ul", null, missing.map(function (m) { return el("li", { text: m }); })));
    }
    if (extra.length) {
      node.out.appendChild(el("p", { text: "Links you made that are not in the reference (" + extra.length + "). Defend each one or remove it:" }));
      node.out.appendChild(el("ul", null, extra.map(function (m) { return el("li", { text: m }); })));
    }
    node.out.appendChild(el("p", { "class": "tm-tip", text: "Reasonable models can differ. The reference links each requirement to the use case that realizes it, not to every use case that merely touches the same data." }));
  }

  // Start from the first-pass draft and draw the page.
  load(DRAFT);
  build();
  refresh("Showing the first-pass draft. Look for red GAP rows and amber orphan columns.");
});
