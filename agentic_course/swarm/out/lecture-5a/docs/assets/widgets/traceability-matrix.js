/* Traceability matrix (IST 420, Week 5 Lecture A).
   A requirements-by-use-case matrix for Pulse Fitness. The learner can
     1. trace forward (click a requirement) and backward (click a use case),
     2. edit links by clicking cells,
     3. run a gap check that finds a gap (a requirement nothing realizes) and an orphan (a use case
        nothing justifies), and apply a fix for each,
     4. pick a change request and see its impact: the use cases it touches and the other
        requirements that share those use cases.
   The requirement set is the model table from Assignment 2; the use cases are the model list from
   Assignment 3. The matrix uses a subset of the use cases so the grid stays readable. View Class
   Roster and FR-11 are proposals made in this lecture, not part of the case packet. No data is
   fetched; everything is teaching logic. */
ISTW.register("traceability-matrix", function (root, ctx) {
  var el = ctx.el;
  ctx.css("traceability-matrix",
    ".tm-bar{display:flex;flex-wrap:wrap;gap:.45rem .6rem;align-items:center;margin:.4rem 0}" +
    ".tm-bar label{font-size:.84rem;color:var(--ink-soft);display:flex;flex-wrap:wrap;gap:.3rem;align-items:center}" +
    ".tm-bar select{max-width:100%}" +
    ".tm-wrap{overflow-x:auto;max-width:100%;border:1px solid var(--line-strong);border-radius:8px;margin:.4rem 0}" +
    ".tm-tab{border-collapse:collapse;font-size:.8rem;min-width:100%}" +
    ".tm-tab th,.tm-tab td{border:1px solid var(--line-strong);padding:0;text-align:center}" +
    ".tm-tab thead th{background:var(--surface-2);vertical-align:bottom}" +
    ".tm-tab tbody th{background:var(--surface-2);text-align:left;font-weight:400}" +
    ".tm-corner{padding:.3rem .4rem;text-align:left;font-size:.75rem;color:var(--ink-soft)}" +
    ".tm-tab button{font:inherit;color:var(--ink);background:transparent;border:0;cursor:pointer;margin:0;border-radius:0}" +
    ".tm-colb{writing-mode:vertical-rl;transform:rotate(180deg);white-space:nowrap;height:8.6em;padding:.3rem .2rem;width:100%}" +
    ".tm-rowb{display:block;width:100%;text-align:left;padding:.28rem .45rem;white-space:nowrap}" +
    ".tm-rowb b{margin-right:.4rem}" +
    ".tm-cell{width:1.9rem;height:1.7rem;display:block;min-width:1.9rem}" +
    ".tm-cell[aria-pressed=true]{background:color-mix(in srgb,var(--accent) 22%,var(--surface));font-weight:700}" +
    ".tm-cell[aria-pressed=true]::after{content:'\\2713'}" +
    ".tm-row-sel th,.tm-row-sel td{background:color-mix(in srgb,var(--partial) 20%,var(--surface))}" +
    ".tm-col-sel{background:color-mix(in srgb,var(--partial) 20%,var(--surface))!important}" +
    ".tm-rip th,.tm-rip td{background:color-mix(in srgb,var(--accent) 9%,var(--surface))}" +
    ".tm-hit{outline:2px solid var(--accent);outline-offset:-2px}" +
    ".tm-bad th{box-shadow:inset 4px 0 0 var(--incorrect)}" +
    ".tm-badcol{box-shadow:inset 0 4px 0 var(--incorrect)}" +
    ".tm-chip{font-size:.7rem;border:1px solid var(--line-strong);border-radius:99px;padding:0 .4rem;margin-left:.3rem;color:var(--muted)}" +
    ".tm-gaps{margin:.5rem 0 0;padding:.5rem .8rem;border:1px dashed var(--line-strong);border-radius:8px;font-size:.84rem;color:var(--ink-soft)}" +
    ".tm-gaps[hidden]{display:none}" +
    ".tm-gaps p{margin:.25rem 0}" +
    ".tm-note{font-size:.78rem;color:var(--muted);margin:.3rem 0 0}");

  var UC0 = [
    { id: "book", name: "Book a Class", s: "Book a Class" },
    { id: "wait", name: "Join Waitlist", s: "Join Waitlist" },
    { id: "cancelb", name: "Cancel a Booking", s: "Cancel a Booking" },
    { id: "checkin", name: "Check In at Front Desk", s: "Check In" },
    { id: "logi", name: "Log an Equipment Issue", s: "Log Issue" },
    { id: "status", name: "Update Equipment Status", s: "Update Status" },
    { id: "report", name: "Generate Utilization Report", s: "Utilization Report" },
    { id: "purchase", name: "Purchase Membership", s: "Purchase" },
    { id: "renew", name: "Renew Membership", s: "Renew" },
    { id: "freeze", name: "Freeze Membership", s: "Freeze" },
    { id: "cancelm", name: "Cancel Membership", s: "Cancel Membership" }
  ];
  var RQ0 = [
    { id: "FR-01", s: "Book a class", t: "A member can book an available class session.", src: "Case packet", uc: ["book"] },
    { id: "FR-02", s: "Waitlist when full", t: "A member is placed on a waitlist when the class is full.", src: "Case packet", uc: ["book", "wait"] },
    { id: "FR-03", s: "Promote from waitlist", t: "The next waitlisted member is promoted when a spot opens.", src: "Case packet", uc: ["cancelb", "wait"] },
    { id: "FR-04", s: "Front-desk booking list", t: "The front desk sees a real-time, authoritative booking list.", src: "Q1, front-desk associate", uc: ["checkin"] },
    { id: "FR-05", s: "Instructor roster", t: "Instructors see a live class roster at least 24 hours before class start.", src: "Q2, instructor", uc: [] },
    { id: "FR-06", s: "Equipment visibility", t: "Any studio manager can see equipment status across all studios.", src: "Q3, studio manager", uc: ["logi", "status"] },
    { id: "FR-07", s: "Status shown to member", t: "A member sees Confirmed or Waitlisted status on a booking.", src: "Q4, member questionnaire", uc: ["book", "wait"] },
    { id: "FR-08", s: "Log an issue quickly", t: "A coordinator can log a maintenance issue in under 2 minutes.", src: "Q5, equipment coordinator", uc: ["logi"] },
    { id: "FR-09", s: "Membership changes", t: "Membership signup, tier changes, freezes and cancellations are supported.", src: "Case packet", uc: ["purchase", "freeze", "cancelm"] },
    { id: "FR-10", s: "Utilization report", t: "A cross-studio utilization report shows fill rates, no-shows and equipment downtime.", src: "Case packet", uc: ["report"] },
    { id: "NFR-01", s: "Check-in speed", t: "Check-in completes in under 5 seconds per member at peak hours.", src: "Q1 and case packet check-in volumes", uc: ["checkin"] },
    { id: "NFR-02", s: "Add studios, no redesign", t: "The system supports the four current studios and a fifth without redesign.", src: "Case packet constraint", uc: [], cross: true }
  ];
  var ADD_UC = { id: "roster", name: "View Class Roster", s: "View Roster" };
  var ADD_RQ = { id: "FR-11", s: "Renewal billing", t: "A membership renews and the renewal is billed through the payment gateway (proposed).", src: "Case packet scope: renewal billing", uc: ["renew"], proposed: true };

  var UC, RQ, links, sel, impactId, gapsOn;
  var cellBtn = {}, rowTr = {}, colTh = {}, rowBtn = {}, colBtn = {}, cellTd = {};

  function reset() {
    UC = UC0.map(function (u) { return u; });
    RQ = RQ0.map(function (r) { return r; });
    links = {};
    RQ.forEach(function (r) { links[r.id] = {}; r.uc.forEach(function (u) { links[r.id][u] = true; }); });
    sel = null; impactId = ""; gapsOn = false;
  }
  reset();

  function ucOf(id) { for (var i = 0; i < UC.length; i++) if (UC[i].id === id) return UC[i]; return null; }
  function rqOf(id) { for (var i = 0; i < RQ.length; i++) if (RQ[i].id === id) return RQ[i]; return null; }
  function ucsFor(rid) { return UC.filter(function (u) { return links[rid] && links[rid][u.id]; }); }
  function rqsFor(uid) { return RQ.filter(function (r) { return links[r.id] && links[r.id][uid]; }); }
  function names(list, key) { return list.map(function (x) { return key ? x[key] : x; }).join(", "); }

  var title = el("p", { "class": "widget-title", text: "Read, test and repair a traceability matrix" });
  var help = el("p", { "class": "widget-help", text: "Click a requirement to trace it forward, or a use case to trace it backward. Click a cell to add or remove a link. Use Find gaps to look for broken traces, or pick a change request to see its impact." });
  var out = el("div", { "class": "widget-out", "aria-live": "polite" });
  var gapBox = el("div", { "class": "tm-gaps", hidden: true });
  var wrap = el("div", { "class": "tm-wrap", role: "region", "aria-label": "Traceability matrix, scrollable" });

  var findBtn = ctx.button("Find gaps", function () { gapsOn = true; sel = null; impactId = ""; impSel.value = ""; showGaps(); refresh(); });
  var resetBtn = ctx.button("Reset matrix", function () { reset(); impSel.value = ""; gapBox.hidden = true; build(); refresh(); out.textContent = "Matrix restored to the model links."; });
  var impSel = el("select", { "aria-label": "Change request to analyse" });
  impSel.appendChild(el("option", { value: "", text: "None selected" }));
  RQ0.concat([ADD_RQ]).forEach(function (r) { impSel.appendChild(el("option", { value: r.id, text: r.id + ": " + r.s })); });
  impSel.addEventListener("change", function () {
    impactId = impSel.value;
    if (!impactId || !rqOf(impactId)) {
      var missing = impactId;
      impactId = ""; sel = null; refresh();
      out.textContent = missing ? missing + " is only a proposal. Run Find gaps and add it first, then pick it." : "No change request selected.";
      return;
    }
    sel = null; gapsOn = false; gapBox.hidden = true;
    refresh(); describeImpact();
  });
  var bar = el("div", { "class": "tm-bar" }, [findBtn, resetBtn, el("label", null, ["Change request on", impSel])]);

  function build() {
    clear(wrap);
    cellBtn = {}; rowTr = {}; colTh = {}; rowBtn = {}; colBtn = {}; cellTd = {};
    var head = el("tr", null, [el("th", { "class": "tm-corner", scope: "col", text: "Requirement / use case" })]);
    UC.forEach(function (u) {
      var b = ctx.button(u.s, function () { selectCol(u.id); }, { "class": "tm-colb", title: u.name, "aria-label": "Trace use case " + u.name + " back to requirements" });
      colBtn[u.id] = b;
      var th = el("th", { scope: "col" }, b);
      colTh[u.id] = th;
      head.appendChild(th);
    });
    var body = el("tbody");
    RQ.forEach(function (r) {
      var rb = ctx.button("", function () { selectRow(r.id); }, { "class": "tm-rowb", title: r.t, "aria-label": "Trace " + r.id + ", " + r.s + ", forward to use cases" });
      rb.appendChild(el("b", { text: r.id }));
      rb.appendChild(document.createTextNode(r.s));
      if (r.cross) rb.appendChild(el("span", { "class": "tm-chip", text: "cross-cutting" }));
      if (r.proposed) rb.appendChild(el("span", { "class": "tm-chip", text: "proposed" }));
      rowBtn[r.id] = rb;
      var tr = el("tr", null, [el("th", { scope: "row" }, rb)]);
      rowTr[r.id] = tr;
      UC.forEach(function (u) {
        var c = ctx.button("", function () { toggle(r.id, u.id); }, { "class": "tm-cell", "aria-pressed": "false", "aria-label": r.id + " to " + u.name + ": not linked" });
        cellBtn[r.id + "|" + u.id] = c;
        var td = el("td", null, c);
        cellTd[r.id + "|" + u.id] = td;
        tr.appendChild(td);
      });
      body.appendChild(tr);
    });
    wrap.appendChild(el("table", { "class": "tm-tab" }, [el("thead", null, head), body]));
  }
  function clear(n) { ctx.clear(n); }

  function refresh() {
    var impRq = impactId ? rqOf(impactId) : null;
    var impUc = impRq ? ucsFor(impRq.id).map(function (u) { return u.id; }) : [];
    var ripple = {};
    impUc.forEach(function (uid) { rqsFor(uid).forEach(function (r) { if (r.id !== impactId) ripple[r.id] = true; }); });
    var selUcs = sel && sel.type === "row" ? ucsFor(sel.id).map(function (u) { return u.id; }) : [];
    var selRqs = sel && sel.type === "col" ? rqsFor(sel.id).map(function (r) { return r.id; }) : [];
    RQ.forEach(function (r) {
      var cls = "";
      if (sel && sel.type === "row" && sel.id === r.id) cls = "tm-row-sel";
      else if (impRq && impRq.id === r.id) cls = "tm-row-sel";
      else if (sel && sel.type === "col" && selRqs.indexOf(r.id) >= 0) cls = "tm-rip";
      else if (impRq && ripple[r.id]) cls = "tm-rip";
      var none = ucsFor(r.id).length === 0 && !r.cross;
      if (gapsOn && none) cls += " tm-bad";
      rowTr[r.id].setAttribute("class", cls.trim());
      UC.forEach(function (u) {
        var on = !!links[r.id][u.id];
        var c = cellBtn[r.id + "|" + u.id];
        c.setAttribute("aria-pressed", String(on));
        c.setAttribute("aria-label", r.id + " to " + u.name + (on ? ": linked" : ": not linked"));
        var hit = (sel && sel.type === "row" && sel.id === r.id && on) || (sel && sel.type === "col" && sel.id === u.id && on) ||
          (impRq && impRq.id === r.id && on) || (impRq && impUc.indexOf(u.id) >= 0 && on && ripple[r.id]);
        cellTd[r.id + "|" + u.id].setAttribute("class", hit ? "tm-hit" : "");
      });
    });
    UC.forEach(function (u) {
      var cls = "";
      if (sel && sel.type === "col" && sel.id === u.id) cls = "tm-col-sel";
      else if (selUcs.indexOf(u.id) >= 0 || impUc.indexOf(u.id) >= 0) cls = "tm-col-sel";
      if (gapsOn && rqsFor(u.id).length === 0) cls += " tm-badcol";
      colTh[u.id].setAttribute("class", cls.trim());
    });
  }

  function toggle(rid, uid) {
    links[rid][uid] = !links[rid][uid];
    var r = rqOf(rid), u = ucOf(uid), n = ucsFor(rid).length;
    var msg = links[rid][uid] ? rid + " now traces to " + u.name + "." : "Link removed: " + rid + " no longer traces to " + u.name + ".";
    if (n === 0 && !r.cross) msg += " " + rid + " now has no use case, which makes it a gap.";
    if (n > 4) msg += " " + rid + " links to " + n + " use cases. A requirement that touches this many is probably several requirements in one sentence, so split it.";
    if (rqsFor(uid).length === 0) msg += " " + u.name + " now has no requirement, which makes it an orphan.";
    out.textContent = msg;
    if (gapsOn) showGaps(true);
    if (impactId) describeImpact();
    refresh();
  }

  function selectRow(rid) {
    sel = { type: "row", id: rid }; impactId = ""; impSel.value = "";
    var r = rqOf(rid), us = ucsFor(rid);
    var msg = "Forward trace for " + rid + " (" + r.t + ") Source: " + r.src + ". ";
    if (us.length) msg += "Realized by: " + names(us, "name") + ".";
    else if (r.cross) msg += "No single use case: it is cross-cutting, so it traces forward to the architecture design instead.";
    else msg += "No use case realizes it. This is a gap: either add a use case or ask whether the requirement is needed.";
    out.textContent = msg;
    refresh();
  }
  function selectCol(uid) {
    sel = { type: "col", id: uid }; impactId = ""; impSel.value = "";
    var u = ucOf(uid), rs = rqsFor(uid);
    var msg = "Backward trace for " + u.name + ". ";
    if (rs.length) msg += "Justified by: " + names(rs, "id") + ".";
    else msg += "No requirement justifies it. This is an orphan: either it is gold plating, or a requirement was never written down.";
    out.textContent = msg;
    refresh();
  }

  function describeImpact() {
    var r = rqOf(impactId);
    if (!r) return;
    var us = ucsFor(r.id), rip = {};
    us.forEach(function (u) { rqsFor(u.id).forEach(function (x) { if (x.id !== r.id) rip[x.id] = true; }); });
    var rl = Object.keys(rip);
    var msg = "If " + r.id + " (" + r.s + ") changes: ";
    msg += us.length ? "review " + us.length + " use case" + (us.length === 1 ? "" : "s") + " (" + names(us, "name") + "). " : (r.cross ? "no single use case, so the review lands on the architecture and every use case that must scale. " : "no use case is linked, so nothing is found by the matrix, which is itself a warning. ");
    msg += rl.length ? "Also check " + rl.join(", ") + ", which share those use cases. " : "No other requirement shares those use cases. ";
    msg += "Go back to the source, " + r.src + ", to confirm the change before editing anything.";
    out.textContent = msg;
  }

  function showGaps(keep) {
    clear(gapBox);
    gapBox.hidden = false;
    var gaps = RQ.filter(function (r) { return ucsFor(r.id).length === 0 && !r.cross; });
    var orph = UC.filter(function (u) { return rqsFor(u.id).length === 0; });
    var cross = RQ.filter(function (r) { return r.cross && ucsFor(r.id).length === 0; });
    var countable = RQ.filter(function (r) { return !r.cross; }).length;
    var traced = countable - gaps.length;
    gapBox.appendChild(el("p", { text: "Coverage: " + traced + " of " + countable + " requirements reach a use case (cross-cutting ones are checked against the architecture instead). Gaps: " + gaps.length + ". Orphans: " + orph.length + "." }));
    gaps.forEach(function (r) {
      var p = el("p", { text: "Gap: " + r.id + " (" + r.s + ") has no use case. " });
      if (r.id === "FR-05" && !ucOf("roster")) {
        p.appendChild(ctx.button("Add use case View Class Roster", function () {
          UC.push(ADD_UC);
          RQ.forEach(function (x) { links[x.id][ADD_UC.id] = x.id === "FR-05"; });
          build(); showGaps(); refresh();
          out.textContent = "Added the proposed use case View Class Roster (actor: Instructor) and linked it to FR-05. The gap is closed.";
        }));
      } else p.appendChild(document.createTextNode("Click a cell in its row to link a use case, or decide the requirement is not needed."));
      gapBox.appendChild(p);
    });
    orph.forEach(function (u) {
      var p = el("p", { text: "Orphan: " + u.name + " has no requirement. " });
      if (u.id === "renew" && !rqOf("FR-11")) {
        p.appendChild(ctx.button("Add requirement FR-11 (renewal billing)", function () {
          RQ.push(ADD_RQ);
          links[ADD_RQ.id] = {};
          UC.forEach(function (x) { links[ADD_RQ.id][x.id] = x.id === "renew"; });
          build(); showGaps(); refresh();
          out.textContent = "Added the proposed requirement FR-11 (renewal billing, source: case packet scope) and linked it to Renew Membership. The orphan is closed.";
        }));
      } else p.appendChild(document.createTextNode("Click a cell in its column to link a requirement, or remove the use case from scope."));
      gapBox.appendChild(p);
    });
    cross.forEach(function (r) {
      gapBox.appendChild(el("p", { text: "Not a gap: " + r.id + " is cross-cutting. It constrains the whole design, so it traces to the architecture and to tests, not to one use case." }));
    });
    if (!gaps.length && !orph.length) gapBox.appendChild(el("p", { text: "No gaps and no orphans. The matrix is complete for the items it lists, though a link can still be wrong, so check that each tick means the use case really realizes the requirement." }));
    if (!keep) out.textContent = "Gap check run: " + gaps.length + " gap" + (gaps.length === 1 ? "" : "s") + " and " + orph.length + " orphan" + (orph.length === 1 ? "" : "s") + " found.";
  }

  build();
  refresh();
  out.textContent = "Nothing selected yet. Try clicking FR-04, then Find gaps.";
  root.appendChild(el("div", null, [title, help, bar, wrap, gapBox, out,
    el("p", { "class": "tm-note", text: "Requirements are the Assignment 2 model set; use cases are a subset of the Assignment 3 model list. View Class Roster and FR-11 are proposals made in this lecture." })]));
});
