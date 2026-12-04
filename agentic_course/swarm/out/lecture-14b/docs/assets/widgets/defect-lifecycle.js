/* Defect lifecycle (IST 420, Week 14 Lecture B).
   A clickable state machine for the Pulse Fitness defect log. The learner works through seven defect
   reports from the first test cycle and fires lifecycle events on each one. Five ideas show up:
   a guard enables or disables a transition (a Critical defect cannot be deferred; a rejected report
   returns only with new evidence), a fix is not a closure (Fixed leaves only through retest, and a
   failed retest reopens the defect), duplicates and rejections are real outcomes that still have to be
   recorded, an event that no state transition handles is refused (there is no shortcut from Open to
   Closed), and the release gate reads the defect states, so triage and retest decide whether the
   exit criteria are met. Pure teaching logic: no network, no stored data. The lifecycle is an
   illustrative workflow; real teams configure their own. It does not change the canonical Booking
   state machine. */
ISTW.register("defect-lifecycle", function (root, ctx) {
  var el = ctx.el, svg = ctx.svg;
  ctx.css("defect-lifecycle",
    ".dlc-svg{width:100%;height:auto;display:block;max-width:680px;margin:.2rem auto}" +
    ".dlc-node{fill:var(--surface-2);stroke:var(--ink-soft);stroke-width:1.4}" +
    ".dlc-node.now{fill:color-mix(in srgb,var(--accent) 22%,var(--surface));stroke:var(--accent);stroke-width:2.6}" +
    ".dlc-name{fill:var(--ink);font-size:13px;font-weight:700;text-anchor:middle}" +
    ".dlc-count{fill:var(--muted);font-size:10.5px;text-anchor:middle}" +
    ".dlc-edge{fill:none;stroke:var(--ink-soft);stroke-width:1.3}" +
    ".dlc-edge.hot{stroke:var(--accent);stroke-width:3}" +
    ".dlc-arrow{fill:none;stroke:var(--ink-soft);stroke-width:1.3}" +
    ".dlc-dot{fill:var(--ink)}" +
    ".dlc-lab{fill:var(--muted);font-size:10px}" +
    ".dlc-pick{display:grid;grid-template-columns:repeat(auto-fit,minmax(13.5rem,1fr));gap:.4rem;margin:.4rem 0}" +
    ".dlc-def{display:flex;flex-direction:column;align-items:flex-start;gap:.1rem;text-align:left;padding:.4rem .6rem;border-radius:8px;border:2px solid var(--line-strong);background:var(--surface);color:var(--ink);cursor:pointer;font:inherit}" +
    ".dlc-def[data-sel=yes]{border-color:var(--accent);background:color-mix(in srgb,var(--accent) 12%,var(--surface))}" +
    ".dlc-def .n{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:.82rem;font-weight:700}" +
    ".dlc-def .s{font-size:.74rem;color:var(--ink-soft)}" +
    ".dlc-ctl{display:flex;flex-wrap:wrap;gap:.4rem .9rem;align-items:center;margin:.5rem 0;font-size:.86rem;color:var(--ink-soft)}" +
    ".dlc-ctl label{display:inline-flex;gap:.35rem;align-items:center}" +
    ".dlc-events{display:grid;grid-template-columns:repeat(auto-fit,minmax(11.5rem,1fr));gap:.4rem;margin:.4rem 0}" +
    ".dlc-ev{display:flex;flex-direction:column;align-items:flex-start;gap:.1rem;text-align:left;padding:.4rem .6rem;border-radius:8px;border:2px solid var(--line-strong);background:var(--surface);color:var(--ink);cursor:pointer;font:inherit}" +
    ".dlc-ev .n{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:.82rem;font-weight:700}" +
    ".dlc-ev .s{font-size:.74rem;color:var(--ink-soft)}" +
    ".dlc-ev[data-st=fires]{border-color:var(--correct)}" +
    ".dlc-ev[data-st=guard]{border-color:var(--partial)}" +
    ".dlc-ev[data-st=none]{border-color:var(--incorrect);border-style:dashed}" +
    ".dlc-cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(15rem,1fr));gap:.6rem;margin:.6rem 0}" +
    ".dlc-box{border:1px solid var(--line-strong);border-radius:8px;padding:.45rem .7rem;font-size:.82rem;background:var(--surface)}" +
    ".dlc-box h4{margin:0 0 .25rem;font-size:.82rem;color:var(--ink)}" +
    ".dlc-box ul,.dlc-box ol{margin:0;padding-left:1.1rem}" +
    ".dlc-box li{margin:.1rem 0;color:var(--ink-soft)}" +
    ".dlc-box li.ok{color:var(--ink);font-weight:600}" +
    ".dlc-box li.bad{color:var(--incorrect)}" +
    ".dlc-box p{margin:.15rem 0;color:var(--ink-soft)}" +
    ".dlc-log{max-height:12rem;overflow:auto}");

  /* The defect reports. verdict: what the evidence supports at triage. retestFails: how many
     retests fail before the fix really works. sev: 1 Critical, 2 Major, 3 Minor, 4 Cosmetic. */
  var SEVNAME = { 1: "S1 Critical", 2: "S2 Major", 3: "S3 Minor", 4: "S4 Cosmetic" };
  var VERDICTS = { valid: "Valid and reproducible", notdefect: "Not a defect (works as designed)", dup: "Duplicate of an existing defect" };
  var DEFECTS = [
    { id: "DEF-07", title: "A waitlisted member is not promoted when a Confirmed member cancels", sev: 2, pri: "P1", verdict: "valid", retestFails: 1,
      evidence: "Reproduced twice on build 0.9.3. FR-03 says the next waitlisted member is promoted when a spot opens." },
    { id: "DEF-08", title: "Check-in is accepted after the class has ended", sev: 2, pri: "P1", verdict: "valid", retestFails: 0,
      evidence: "Reproduced. The Booking machine allows checkIn only on the class day and before the class ends." },
    { id: "DEF-09", title: "Confirmation email subject says Wait-listed while the screens say Waitlisted", sev: 4, pri: "P3", verdict: "valid", retestFails: 0,
      evidence: "Reproduced. Wording only, no effect on any booking. FR-07 asks for clear status names." },
    { id: "DEF-12", title: "Alpha tester: nobody was promoted after a cancellation", sev: 2, pri: "P1", verdict: "dup", retestFails: 0,
      evidence: "Same steps and same actual result as DEF-07, reported by a front-desk associate during alpha testing." },
    { id: "DEF-13", title: "Alpha tester: cannot cancel a booking after the class has finished", sev: 3, pri: "P3", verdict: "notdefect", retestFails: 0,
      evidence: "The booking is Completed. The Booking machine has no memberCancels transition out of Completed, so refusing is the specified behavior." },
    { id: "DEF-14", title: "Utilization report crashes for a studio with no classes yet", sev: 2, pri: "P3", verdict: "valid", retestFails: 0,
      evidence: "Reproduced with the Northside test studio. No data is lost and no real studio is affected until Northside opens." },
    { id: "DEF-15", title: "A card number appears in the application log", sev: 1, pri: "P1", verdict: "valid", retestFails: 0,
      evidence: "Reproduced by searching the log after a test payment. NFR-08 (Lecture 13B: encrypted traffic, no card numbers stored) includes the card-data rule that no card numbers are stored in or pass through PBMS." }
  ];

  var STATES = {
    New: { x: 70, y: 120, w: 84, h: 40 },
    Open: { x: 270, y: 120, w: 90, h: 40 },
    Fixed: { x: 470, y: 120, w: 90, h: 40 },
    Rejected: { x: 170, y: 34, w: 92, h: 34 },
    Deferred: { x: 270, y: 225, w: 90, h: 40 },
    Closed: { x: 470, y: 225, w: 90, h: 40, final: true },
    Duplicate: { x: 70, y: 225, w: 90, h: 40, final: true }
  };
  var ORDER = ["New", "Open", "Fixed", "Deferred", "Rejected", "Closed", "Duplicate"];
  var EDGES = {
    new_open: [[112, 120], [225, 120]],
    new_rej: [[92, 100], [140, 51]],
    rej_open: [[200, 51], [250, 100]],
    new_dup: [[70, 140], [70, 205]],
    open_fixed: [[315, 120], [425, 120]],
    fixed_open: [[470, 100], [470, 70], [290, 70], [290, 100]],
    fixed_closed: [[470, 140], [470, 205]],
    open_def: [[300, 140], [300, 205]],
    def_open: [[250, 205], [250, 140]]
  };
  var T = [
    { from: "New", ev: "triage", verdict: "valid", to: "Open", eff: "set severity, priority and owner", edge: "new_open", g: "reproduced and valid" },
    { from: "New", ev: "triage", verdict: "notdefect", to: "Rejected", eff: "record the reason", edge: "new_rej", g: "works as designed or cannot reproduce" },
    { from: "New", ev: "triage", verdict: "dup", to: "Duplicate", eff: "link the original", edge: "new_dup", g: "matches an existing defect" },
    { from: "Open", ev: "fixDelivered", to: "Fixed", eff: "record the build", edge: "open_fixed" },
    { from: "Fixed", ev: "retest", result: "pass", to: "Closed", eff: "record build and tester", edge: "fixed_closed", g: "build passes" },
    { from: "Fixed", ev: "retest", result: "fail", to: "Open", eff: "reopen count + 1, note the failing step", edge: "fixed_open", g: "build still fails" },
    { from: "Open", ev: "deferDecision", to: "Deferred", guard: "notCritical", eff: "record release and approver", edge: "open_def", g: "severity is not Critical" },
    { from: "Deferred", ev: "reschedule", to: "Open", eff: "re-rank at triage", edge: "def_open" },
    { from: "Rejected", ev: "dispute", to: "Open", guard: "evidence", eff: "attach the evidence", edge: "rej_open", g: "new evidence" }
  ];
  var EVENTS = ["triage", "fixDelivered", "retest", "deferDecision", "reschedule", "dispute", "closeWithoutRetest"];
  var EVHELP = {
    triage: "the triage board rules on a new report",
    fixDelivered: "a developer delivers a fix in a new build",
    retest: "the tester reruns the failing case on the fix",
    deferDecision: "the board postpones it to a later release",
    reschedule: "the board brings a deferred defect back",
    dispute: "the reporter challenges a rejection",
    closeWithoutRetest: "a shortcut: close it on the developer's word"
  };
  var LABEL = { fires: "fires", guard: "guard false", none: "not handled" };

  var m, sel = 0, build = 3, verdictVal = "valid", evidenceBox;

  function fresh() {
    m = DEFECTS.map(function (d) { return { state: "New", reopen: 0, retests: 0, fixBuild: "", hot: "" }; });
    build = 3; sel = 0;
    gLog = [];
  }
  var gLog = [];
  fresh();

  function say(s) { gLog.push(s); if (gLog.length > 40) gLog.shift(); }
  function cur() { return DEFECTS[sel]; }
  function curM() { return m[sel]; }

  function guardOk(t, d, dm) {
    if (t.verdict) return t.verdict === verdictVal;
    if (t.result) { var fails = dm.retests < d.retestFails; return t.result === (fails ? "fail" : "pass"); }
    if (t.guard === "notCritical") return d.sev !== 1;
    if (t.guard === "evidence") return evidenceBox ? evidenceBox.checked : false;
    return true;
  }
  function classify(d, dm, ev) {
    if (STATES[dm.state].final) return { st: "none", enabled: [], cands: [] };
    var c = T.filter(function (t) { return t.from === dm.state && t.ev === ev; });
    var on = c.filter(function (t) { return guardOk(t, d, dm); });
    if (on.length) return { st: "fires", enabled: on, cands: c };
    if (c.length) return { st: "guard", enabled: [], cands: c };
    return { st: "none", enabled: [], cands: [] };
  }

  function guardText(c) {
    return c.map(function (t) { return "[" + (t.g || "true") + "]"; }).join(" or ");
  }

  function dispatch(ev) {
    var d = cur(), dm = curM(), s = dm.state, r = classify(d, dm, ev), msg, t;
    if (STATES[s].final) {
      say(d.id + ": " + ev + " refused. " + s + " is a final state: nothing leaves it.");
      return d.id + ": " + ev + " is refused because " + s + " is a final state. A later failure in a new build is a new defect that links back to this one.";
    }
    if (r.st === "none") {
      if (ev === "closeWithoutRetest") {
        say(d.id + ": closeWithoutRetest refused. No transition of that name exists in any state.");
        return d.id + ": refused. Closed can be reached only from Fixed, on retest [build passes]. A fix that nobody re-ran is a claim, not a closure.";
      }
      say(d.id + ": " + ev + " refused in " + s + ". No transition from " + s + " handles it.");
      return d.id + ": " + ev + " is refused in " + s + ". No transition leaves " + s + " on that event.";
    }
    if (r.st === "guard") {
      say(d.id + ": " + ev + " in " + s + ": guard " + guardText(r.cands) + " is false, so no transition fires.");
      return d.id + ": " + ev + " does nothing in " + s + ". The guard " + guardText(r.cands) + " is false" +
        (ev === "deferDecision" ? ", so a Critical defect cannot be deferred." : ev === "dispute" ? ", so tick the new-evidence box first." : ".");
    }
    t = r.enabled[0];
    var seq = [];
    if (ev === "fixDelivered") { build += 1; dm.fixBuild = "0.9." + build; seq.push("record build " + dm.fixBuild); }
    else if (ev === "retest") { dm.retests += 1; seq.push("retest on build " + dm.fixBuild + ", " + (t.result === "pass" ? "failing case now passes" : "failing case still fails")); if (t.result === "fail") { dm.reopen += 1; seq.push("reopen count is now " + dm.reopen + ", note the failing step"); } else seq.push(t.eff); }
    else if (t.eff) { seq.push(t.eff); }
    dm.state = t.to; dm.hot = t.edge;
    msg = d.id + ": " + s + " to " + t.to + " on " + ev + (t.g ? " [" + t.g + "]" : "") + ". Effect: " + seq.join(", ") + ".";
    if (ev === "triage" && verdictVal !== d.verdict) {
      msg += " Evidence check: the evidence supports \"" + VERDICTS[d.verdict] + "\", so this ruling is probably wrong.";
    }
    if (ev === "triage" && t.to === "Duplicate") { msg += " Duplicates still count as dispositioned: the original carries the fix."; }
    if (ev === "retest" && t.result === "fail") { msg += " A fix is not a closure: the defect is back in Open."; }
    say(msg);
    return msg;
  }

  /* ---------- drawing ---------- */
  var title = el("p", { "class": "widget-title", text: "Pulse Fitness defect log: move each report through its lifecycle" });
  var help = el("p", { "class": "widget-help", text: "Pick a defect, then fire events with the buttons. The tag on each button says what that event would do now. Goal: make the release gate pass, using only legal moves." });

  var drawing = svg("svg", { "class": "dlc-svg", viewBox: "0 0 640 270", role: "img",
    "aria-label": "Defect lifecycle state machine with states New, Open, Fixed, Deferred, Rejected, Closed and Duplicate" });
  var defs = svg("defs", null, svg("marker", { id: ctx.uid("dlc-ar"), viewBox: "0 0 10 10", refX: 9, refY: 5, markerWidth: 8, markerHeight: 8, orient: "auto-start-reverse" },
    svg("path", { d: "M1 1 L9 5 L1 9", "class": "dlc-arrow" })));
  var markerId = defs.firstChild.getAttribute("id");
  drawing.appendChild(defs);
  var edgeEls = {}, nodeEls = {}, countEls = {};
  Object.keys(EDGES).forEach(function (k) {
    var pts = EDGES[k].map(function (p) { return p[0] + " " + p[1]; });
    var p = svg("path", { "class": "dlc-edge", d: "M" + pts.join(" L"), "marker-end": "url(#" + markerId + ")" });
    drawing.appendChild(p);
    edgeEls[k] = p;
  });
  drawing.appendChild(svg("circle", { "class": "dlc-dot", cx: 14, cy: 120, r: 6 }));
  drawing.appendChild(svg("path", { "class": "dlc-edge", d: "M20 120 L26 120", "marker-end": "url(#" + markerId + ")" }));
  ORDER.forEach(function (k) {
    var s = STATES[k], g = svg("g");
    var r = svg("rect", { "class": "dlc-node", x: s.x - s.w / 2, y: s.y - s.h / 2, width: s.w, height: s.h, rx: 12 });
    g.appendChild(r);
    g.appendChild(svg("text", { "class": "dlc-name", x: s.x, y: s.y - 1 }, k));
    var c = svg("text", { "class": "dlc-count", x: s.x, y: s.y + 12 }, "");
    g.appendChild(c);
    if (s.final) g.appendChild(svg("circle", { "class": "dlc-dot", cx: s.x + s.w / 2 - 9, cy: s.y - s.h / 2 + 9, r: 3 }));
    drawing.appendChild(g);
    nodeEls[k] = r; countEls[k] = c;
  });
  [["triage [valid]", 168, 112], ["triage [not a defect]", 62, 66], ["dispute", 238, 74], ["triage [duplicate]", 76, 176],
   ["fixDelivered", 370, 112], ["retest [still fails]", 380, 64], ["retest [passes]", 508, 176],
   ["deferDecision", 346, 176], ["reschedule", 214, 176]].forEach(function (l) {
    drawing.appendChild(svg("text", { "class": "dlc-lab", x: l[1], y: l[2], "text-anchor": "middle" }, l[0]));
  });

  /* defect picker */
  var pickBtns = DEFECTS.map(function (d, i) {
    var n = el("span", { "class": "n", text: d.id }), s = el("span", { "class": "s" });
    var b = el("button", { type: "button", "class": "dlc-def", "data-sel": "no" }, [n, s]);
    b.addEventListener("click", function () { sel = i; out.textContent = d.id + " selected. " + d.title + "."; render(); });
    return { b: b, s: s, n: n };
  });
  var pickBox = el("div", { "class": "dlc-pick", role: "group", "aria-label": "Defect reports" }, pickBtns.map(function (x) { return x.b; }));

  /* guard controls */
  var verdictSel = el("select", { "aria-label": "Triage ruling used by the triage event" },
    Object.keys(VERDICTS).map(function (k) { return el("option", { value: k, text: VERDICTS[k] }); }));
  evidenceBox = el("input", { type: "checkbox", "aria-label": "The reporter has attached new evidence" });
  var ctl = el("div", { "class": "dlc-ctl" }, [
    el("label", null, ["Triage ruling: ", verdictSel]),
    el("label", null, [evidenceBox, "Reporter attached new evidence (guard for dispute)"])
  ]);
  verdictSel.addEventListener("change", function () { verdictVal = verdictSel.value; render(); });
  evidenceBox.addEventListener("change", function () { render(); });

  var out = el("div", { "class": "widget-out", "aria-live": "polite" });
  var evBtns = {};
  var evBox = el("div", { "class": "dlc-events" }, EVENTS.map(function (ev) {
    var n = el("span", { "class": "n", text: ev }), s = el("span", { "class": "s" });
    var b = el("button", { type: "button", "class": "dlc-ev" }, [n, s]);
    b.addEventListener("click", function () { out.textContent = dispatch(ev); render(); });
    evBtns[ev] = { b: b, s: s };
    return b;
  }));

  var cardH = el("h4"), cardList = el("ul");
  var gateH = el("h4", { text: "Release gate (exit criteria)" }), gateList = el("ul"), gateLine = el("p");
  var logList = el("ol", { "class": "dlc-log" });
  var cols = el("div", { "class": "dlc-cols" }, [
    el("div", { "class": "dlc-box" }, [cardH, cardList]),
    el("div", { "class": "dlc-box" }, [gateH, gateLine, gateList]),
    el("div", { "class": "dlc-box" }, [el("h4", { text: "Log (newest last)" }), logList])
  ]);
  var reset = ctx.button("Reset all defects to New", function () {
    fresh(); verdictSel.value = "valid"; verdictVal = "valid"; evidenceBox.checked = false;
    out.textContent = "All seven reports are New again. Pick one and triage it."; render();
  });

  function row(txt, cls) { return el("li", { "class": cls || "", text: txt }); }

  function gate() {
    var unresolved = [], untriaged = [], known = [];
    DEFECTS.forEach(function (d, i) {
      var st = m[i].state;
      if (st === "New") untriaged.push(d.id);
      if (d.sev <= 2 && (st === "New" || st === "Open" || st === "Fixed")) unresolved.push(d.id + " (" + SEVNAME[d.sev].split(" ")[0] + ", " + st + ")");
      if (st === "Deferred" && d.sev <= 2) known.push(d.id);
    });
    return { unresolved: unresolved, untriaged: untriaged, known: known, pass: !unresolved.length && !untriaged.length };
  }

  function render() {
    var d = cur(), dm = curM(), s = dm.state, st = STATES[s], counts = {};
    ORDER.forEach(function (k) { counts[k] = 0; });
    m.forEach(function (x) { counts[x.state] += 1; });
    ORDER.forEach(function (k) {
      nodeEls[k].setAttribute("class", k === s ? "dlc-node now" : "dlc-node");
      countEls[k].textContent = counts[k] ? counts[k] + (counts[k] === 1 ? " defect" : " defects") : "";
    });
    Object.keys(edgeEls).forEach(function (k) { edgeEls[k].setAttribute("class", k === dm.hot ? "dlc-edge hot" : "dlc-edge"); });
    pickBtns.forEach(function (x, i) {
      x.b.setAttribute("data-sel", i === sel ? "yes" : "no");
      if (i === sel) x.b.setAttribute("aria-current", "true"); else x.b.removeAttribute("aria-current");
      x.n.textContent = DEFECTS[i].id + "  " + SEVNAME[DEFECTS[i].sev] + ", " + DEFECTS[i].pri;
      x.s.textContent = m[i].state + (m[i].reopen ? " (reopened " + m[i].reopen + ")" : "") + ": " + DEFECTS[i].title;
      x.b.setAttribute("aria-label", DEFECTS[i].id + ", " + SEVNAME[DEFECTS[i].sev] + ", now " + m[i].state);
    });
    evidenceBox.disabled = s !== "Rejected";
    verdictSel.disabled = s !== "New";
    EVENTS.forEach(function (ev) {
      var r = classify(d, dm, ev), x = evBtns[ev], note = LABEL[r.st];
      if (r.st === "fires" && ev === "retest") note = "fires, result from the test run";
      if (r.st === "fires" && ev === "triage") note = "fires: " + VERDICTS[verdictVal].split(" (")[0].toLowerCase();
      x.b.setAttribute("data-st", r.st);
      x.s.textContent = note + ": " + EVHELP[ev];
      x.b.setAttribute("aria-label", ev + " on " + d.id + ", " + LABEL[r.st] + " in " + s);
    });

    ctx.clear(cardList);
    cardH.textContent = "Report card: " + d.id;
    cardList.appendChild(row(d.title, "ok"));
    cardList.appendChild(row("Severity " + SEVNAME[d.sev] + ", priority " + d.pri + " (illustrative)."));
    cardList.appendChild(row("Evidence: " + d.evidence));
    cardList.appendChild(row("State: " + s + (st.final ? " (final: nothing leaves it)" : "") + ". Reopen count: " + dm.reopen + (dm.fixBuild ? ". Latest fix build: " + dm.fixBuild + "." : ".")));

    var g = gate();
    gateLine.textContent = g.pass ? "PASS: every report is triaged and no Critical or Major defect is New, Open or Fixed." : "NOT MET: keep working.";
    gateLine.setAttribute("class", g.pass ? "ok" : "");
    ctx.clear(gateList);
    gateList.appendChild(row((g.untriaged.length ? "Still New: " + g.untriaged.join(", ") : "No report is left untriaged."), g.untriaged.length ? "bad" : "ok"));
    gateList.appendChild(row((g.unresolved.length ? "Unresolved S1 or S2: " + g.unresolved.join(", ") : "No unresolved S1 or S2 defect."), g.unresolved.length ? "bad" : "ok"));
    if (g.known.length) gateList.appendChild(row("Known issues needing sponsor sign-off: " + g.known.join(", ") + " (Deferred)."));

    ctx.clear(logList);
    gLog.slice(-8).forEach(function (l) { logList.appendChild(el("li", { text: l })); });
  }

  root.appendChild(el("div", null, [title, help, drawing, pickBox, ctl, evBox, el("div", { "class": "widget-controls" }, reset), out, cols]));
  out.textContent = "All seven reports are New. Pick one, choose a triage ruling, and fire triage.";
  render();
});
