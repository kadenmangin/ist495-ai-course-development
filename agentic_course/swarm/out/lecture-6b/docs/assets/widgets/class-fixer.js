/* Class fixer: review a flawed Pulse Fitness class diagram, one numbered target at a time.
   The learner reads what the diagram claims, names the kind of defect, then picks a repair.
   A right diagnosis plus a right repair redraws the diagram in its corrected form. One target
   is a decoy: it looks suspicious and is correct, so the right answer is to leave it alone.
   Every target is reachable by button (the numbered badges on the drawing are a mouse shortcut).
   Offline, vanilla JS, theme variables only. */
ISTW.register("class-fixer", function (root, ctx) {
  var el = ctx.el, svg = ctx.svg;
  ctx.css("class-fixer",
    ".cfx-wrap{display:grid;grid-template-columns:1fr;gap:1rem;align-items:start}.cfx-cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:1rem;align-items:start}" +
    ".cfx-card{border:1.5px solid var(--line-strong);border-radius:10px;background:var(--surface);padding:.7rem .85rem;min-width:0}" +
    ".cfx-card h4{margin:0 0 .4rem;font-size:.8rem;letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}" +
    ".cfx-box{fill:var(--surface-2);stroke:var(--ink-soft);stroke-width:1.4}" +
    ".cfx-new{fill:color-mix(in srgb,var(--correct) 12%,var(--surface));stroke:var(--correct);stroke-width:1.8}" +
    ".cfx-name{fill:var(--ink);font:700 13px 'Public Sans',system-ui,sans-serif}" +
    ".cfx-mono{fill:var(--ink);font:11px 'IBM Plex Mono',ui-monospace,monospace}" +
    ".cfx-mult{fill:var(--ink-soft);font:600 12px 'Public Sans',system-ui,sans-serif}" +
    ".cfx-role{fill:var(--muted);font:11px 'Public Sans',system-ui,sans-serif}" +
    ".cfx-line{fill:none;stroke:var(--ink-soft);stroke-width:1.5}" +
    ".cfx-hollow{fill:var(--surface);stroke:var(--ink-soft);stroke-width:1.5}" +
    ".cfx-ring{fill:none;stroke:var(--accent);stroke-width:2.4;stroke-dasharray:5 3}" +
    ".cfx-badge{fill:var(--accent);stroke:var(--surface);stroke-width:1.5;cursor:pointer}" +
    ".cfx-badge.cfx-done{fill:var(--correct)}" +
    ".cfx-btext{fill:var(--accent-ink);font:700 11px 'Public Sans',system-ui,sans-serif;text-anchor:middle;pointer-events:none}" +
    ".cfx-mode{font-size:.8rem;color:var(--muted);margin:.2rem 0 .1rem}" +
    ".cfx-list{display:flex;flex-direction:column;gap:.3rem;margin:.2rem 0 .6rem}" +
    ".cfx-list button{text-align:left}" +
    ".cfx-list button.cfx-ok{border-color:var(--correct);background:var(--correct-bg);color:var(--ink)}" +
    ".cfx-list button.cfx-cur{outline:2px solid var(--accent);outline-offset:1px}" +
    ".cfx-q{margin:.4rem 0;font-size:.92rem;color:var(--ink)}" +
    ".cfx-fs{border:0;margin:.4rem 0;padding:0;min-width:0}" +
    ".cfx-fs legend{font-weight:600;font-size:.88rem;padding:0;margin-bottom:.25rem}" +
    ".cfx-opt{display:flex;gap:.45rem;align-items:flex-start;margin:.25rem 0;font-size:.88rem;line-height:1.35}" +
    ".cfx-opt input{margin-top:.2rem;flex:none}" +
    ".cfx-sel{max-width:100%;width:100%}" +
    ".cfx-bar{height:8px;border-radius:99px;background:var(--surface-2);border:1px solid var(--line);overflow:hidden;margin:.3rem 0}" +
    ".cfx-bar span{display:block;height:100%;background:var(--accent)}" +
    ".cfx-fb p{margin:.3rem 0}");

  var DIAG = [
    ["mult", "Multiplicity on the wrong end"],
    ["symbol", "Diamond or triangle on the wrong end"],
    ["isa", "Generalization without a true is-a"],
    ["key", "Database key stored as an attribute"],
    ["ops", "Accessor or screen action shown as an operation"],
    ["derived", "Stored value that can be computed"],
    ["link", "Fact about a link stuck on one class"],
    ["none", "No defect: leave it as drawn"]
  ];
  var DIAGNAME = {};
  DIAG.forEach(function (d) { DIAGNAME[d[0]] = d[1]; });

  /* Each target: what the drawing claims (read), the right diagnosis, three repairs, and where it sits. */
  var T = [
    { id: "t1", n: 1, label: "Line between ClassSession and Booking", diag: "mult", cat: "Defect 1",
      read: "As drawn, 0..* sits beside ClassSession and 1 sits beside Booking. Read from the far end: each booking goes with many sessions, and each session has exactly one booking.",
      hint: "Read the numbers aloud from the far end. What does the number beside ClassSession count, per booking?",
      repairs: [
        { t: "Set both ends to 0..*", fb: "In Pulse's rules a booking belongs to exactly one session, so one end must stay at 1. Setting both ends to 0..* throws that rule away." },
        { t: "Swap the numbers: 1 beside ClassSession and 0..* beside Booking", ok: true },
        { t: "Turn the line into an aggregation with a diamond at Booking", fb: "A diamond adds a whole-part claim. It does not repair numbers that are on the wrong ends." }],
      why: "Each number belongs beside the class it counts. One session holds many bookings, and each booking is for one session, so 1 goes beside ClassSession and 0..* beside Booking." },
    { id: "t2", n: 2, label: "Diamond on the Studio and Equipment line", diag: "symbol", cat: "Defect 3",
      read: "As drawn, the hollow diamond is at the Equipment end. A diamond marks the whole, so this says Equipment is the whole and a Studio is one of its parts.",
      hint: "Look at the symbol, not the numbers. Which end of a whole-part line does the diamond belong to?",
      repairs: [
        { t: "Fill the diamond (composition) and leave it at Equipment", fb: "That is still a whole-part claim at the wrong end, and it would add that equipment is deleted with its studio, which is not the Pulse rule." },
        { t: "Replace the diamond with a hollow triangle at Studio", fb: "A triangle says every Equipment object is a kind of Studio. A treadmill is part of a studio's inventory, not a kind of studio." },
        { t: "Move the hollow diamond to the Studio end", ok: true }],
      why: "The diamond always sits at the whole. A studio holds equipment, so the hollow diamond (aggregation, because equipment can be sold or moved) goes at Studio." },
    { id: "t3", n: 3, label: "PersonalTrainer drawn under Instructor", diag: "isa", cat: "Defect 10",
      read: "As drawn, the triangle is at Instructor, so every PersonalTrainer is an Instructor and inherits certifications and teachClass().",
      hint: "Apply the is-a test to the line: is every personal trainer, by definition, an instructor?",
      repairs: [
        { t: "Add StaffMember and make Instructor and PersonalTrainer both its subclasses", ok: true },
        { t: "Flip the triangle so Instructor inherits from PersonalTrainer", fb: "That claims every instructor is a personal trainer and gives each one an hourly rate. The is-a test fails in the other direction too." },
        { t: "Keep the line and add a note that trainers rarely teach", fb: "A note does not change what the triangle claims. The hierarchy still makes every trainer an instructor." }],
      why: "The two roles share staff details (name, contact, employment type) and neither is a kind of the other. The shared part moves up into StaffMember, which is the canonical Pulse design." },
    { id: "t4", n: 4, label: "Booking attributes memberId and sessionId", diag: "key", cat: "Defect 8",
      read: "As drawn, Booking stores memberId and sessionId and is also joined to Member and ClassSession by lines.",
      hint: "Booking already has lines to those two classes. What do the extra attributes repeat?",
      repairs: [
        { t: "Keep the attributes and delete the two association lines", fb: "The lines carry the multiplicity, which is what a reviewer reads. A link in this model is a line, not an attribute." },
        { t: "Keep both and make the attributes public", fb: "Visibility does not remove the duplicate. Two copies of one fact can drift apart." },
        { t: "Delete memberId and sessionId; the two lines already carry the links", ok: true }],
      why: "A reference attribute is a foreign key, which is database thinking. In the analysis model the association line is the link, so the attribute duplicates it. Keys return in Week 11." },
    { id: "t5", n: 5, label: "Booking operations setStatus() and clickBook()", diag: "ops", cat: "Defect 9",
      read: "As drawn, Booking lists setStatus(), an access routine, and clickBook(), a screen action.",
      hint: "Ask who performs each operation. Is it a service the Booking offers, or a step a person takes at a screen?",
      repairs: [
        { t: "Replace them with domain operations such as confirm() and waitlist()", ok: true },
        { t: "Add getStatus() and getBookingId() so the set is complete", fb: "More accessors add clutter. Access routines are assumed, not drawn, and a screen action is never a service of Booking." },
        { t: "Move both operations to Member", fb: "Moving them does not remove the screen action. Changing a booking's status is something the Booking does to itself." }],
      why: "Show domain-level operations that carry a business rule. Access routines are assumed and screen actions belong to the interface, not the class." },
    { id: "t6", n: 6, label: "ClassSession attribute bookedCount", diag: "derived", cat: "Defect 7",
      read: "As drawn, ClassSession stores bookedCount as an ordinary attribute that someone must update after every booking or cancellation.",
      hint: "Could this number be worked out from other things already on the diagram?",
      repairs: [
        { t: "Keep it as stored and update it by hand after each booking", fb: "Every hand update is a chance for the number to disagree with the real bookings." },
        { t: "Make it public so Booking can change it directly", fb: "Public access lets any class bypass the capacity rule and still leaves a value that can drift." },
        { t: "Mark it derived (/ bookedCount) and compute it from the session's bookings", ok: true }],
      why: "A count that can be computed from the bookings should not also be stored. Marking it derived with a leading slash says it is calculated, so it cannot drift." },
    { id: "t7", n: 7, label: "Member attribute nextPtTime and the Member to PersonalTrainer line", diag: "link", cat: "Defects 5 and 6",
      read: "As drawn, Member stores nextPtTime, and Member and PersonalTrainer are joined 0..* to 0..* with no class between them.",
      hint: "A member can train with several trainers, each at a different time. Whose fact is the time of one particular pairing?",
      repairs: [
        { t: "Move nextPtTime to PersonalTrainer", fb: "A trainer also has many members and many dates, so the time still has no home for one particular pair." },
        { t: "Make PersonalTrainer a subclass of Member", fb: "A trainer is not a kind of member, and inheritance would not give each pair its own time." },
        { t: "Add PersonalTrainingSession between Member and PersonalTrainer to hold the time", ok: true }],
      why: "The time belongs to the pair, not to either side. A many-to-many line that carries its own facts needs a class of its own. In Pulse that class is PersonalTrainingSession." },
    { id: "t8", n: 8, label: "Line between Member and Booking", diag: "none", cat: "Decoy",
      read: "As drawn, 1 sits beside Member and 0..* beside Booking: each booking belongs to one member, and a member may have many bookings.",
      hint: "Read it aloud in both directions before you change anything. Does it match the Pulse rule?",
      repairs: [
        { t: "Add a hollow diamond at Member", fb: "A booking is a link between a member and a session. It has two parents and neither owns it, so a diamond would be a false claim." },
        { t: "Swap the numbers", fb: "Read from the far end: one member has many bookings, and each booking has one member. The numbers are already right." },
        { t: "Leave it as drawn", ok: true }],
      why: "This line is correct. A reviewer who changes everything is not checking anything. Say what you verified and move on." }
  ];

  var state, node = {};
  function byId(id) { for (var i = 0; i < T.length; i++) { if (T[i].id === id) return T[i]; } return null; }
  function fresh() { return { fx: {}, sel: "t1", diag: "", rep: -1, first: {}, tries: {}, original: false, shown: {} }; }
  function doneCount() { var n = 0; T.forEach(function (t) { if (state.fx[t.id]) n++; }); return n; }

  /* ---------- drawing ---------- */
  function drawDiagram(fx) {
    var s = svg("svg", { viewBox: "0 0 680 430", role: "img", "aria-label": "Pulse Fitness class diagram under review, with eight numbered review targets" });
    function txt(x, y, str, cls, anchor) { s.appendChild(svg("text", { x: x, y: y, "class": cls, "text-anchor": anchor || "start", text: str })); }
    function cbox(x, y, w, name, attrs, ops, isNew) {
      var a = attrs.length ? attrs.length * 15 + 8 : 0, o = ops.length ? ops.length * 15 + 8 : 0;
      var h = (a || o) ? 26 + a + o : 30;
      s.appendChild(svg("rect", { x: x, y: y, width: w, height: h, "class": isNew ? "cfx-box cfx-new" : "cfx-box" }));
      txt(x + w / 2, y + 19, name, "cfx-name", "middle");
      if (a || o) s.appendChild(svg("line", { x1: x, y1: y + 26, x2: x + w, y2: y + 26, "class": "cfx-line" }));
      if (a && o) s.appendChild(svg("line", { x1: x, y1: y + 26 + a, x2: x + w, y2: y + 26 + a, "class": "cfx-line" }));
      attrs.forEach(function (t, i) { txt(x + 8, y + 40 + i * 15, t, "cfx-mono"); });
      ops.forEach(function (t, i) { txt(x + 8, y + 26 + a + 14 + i * 15, t, "cfx-mono"); });
      return h;
    }
    function ln(x1, y1, x2, y2) { s.appendChild(svg("line", { x1: x1, y1: y1, x2: x2, y2: y2, "class": "cfx-line" })); }
    function poly(points) { s.appendChild(svg("polygon", { points: points, "class": "cfx-hollow" })); }

    /* classes */
    cbox(14, 14, 176, "Studio", [], []);
    cbox(262, 14, 176, "Equipment", [], []);
    cbox(14, 130, 176, "ClassSession",
      ["- startTime : DateTime", "- capacity : Integer", fx.t6 ? "/ bookedCount : Integer" : "- bookedCount : Integer"],
      ["+ checkCapacity()"], !!fx.t6);
    cbox(262, 130, 176, "Booking",
      fx.t4 ? ["- status : String", "- createdAt : DateTime"] : ["- status : String", "- memberId : String", "- sessionId : String"],
      fx.t5 ? ["+ confirm()", "+ waitlist()"] : ["+ setStatus()", "+ clickBook()"], !!(fx.t4 || fx.t5));
    cbox(494, 130, 172, "Member", fx.t7 ? ["- name : String", "- email : String"] : ["- name : String", "- nextPtTime : DateTime"], [], !!fx.t7);
    cbox(14, 355, 176, "Instructor", ["- certifications : String"], []);
    cbox(494, 355, 172, "PersonalTrainer", ["- hourlyRate : Decimal"], []);
    if (fx.t3) cbox(262, 340, 176, "StaffMember", ["- staffId : String", "- name : String", "- employmentType : String"], [], true);
    if (fx.t7) cbox(494, 245, 172, "PersonalTrainingSession", ["- startTime : DateTime"], [], true);

    /* Studio and Equipment: whole-part line */
    ln(190, 29, 262, 29);
    if (fx.t2) { poly("190,29 198,23 206,29 198,35"); txt(212, 21, "1", "cfx-mult"); txt(258, 21, "0..*", "cfx-mult", "end"); }
    else { poly("262,29 254,23 246,29 254,35"); txt(194, 21, "1", "cfx-mult"); txt(240, 21, "0..*", "cfx-mult", "end"); }

    /* ClassSession and Booking */
    ln(190, 156, 262, 156);
    if (fx.t1) { txt(194, 150, "1", "cfx-mult"); txt(258, 150, "0..*", "cfx-mult", "end"); }
    else { txt(194, 150, "0..*", "cfx-mult"); txt(258, 150, "1", "cfx-mult", "end"); }

    /* Member and Booking (decoy: correct as drawn) */
    ln(438, 156, 494, 156);
    txt(442, 150, "0..*", "cfx-mult"); txt(490, 150, "1", "cfx-mult", "end");

    /* Member and PersonalTrainer */
    if (fx.t7) {
      ln(580, 194, 580, 245); txt(586, 209, "1", "cfx-mult"); txt(586, 240, "0..*", "cfx-mult");
      ln(580, 294, 580, 355); txt(586, 309, "0..*", "cfx-mult"); txt(586, 349, "1", "cfx-mult");
    } else {
      ln(580, 194, 580, 355); txt(586, 209, "0..*", "cfx-mult"); txt(586, 349, "0..*", "cfx-mult");
      txt(574, 280, "trains with", "cfx-role", "end");
    }

    /* the staff hierarchy */
    if (fx.t3) {
      ln(190, 380, 248, 380); poly("262,380 248,373 248,387");
      ln(494, 380, 452, 380); poly("438,380 452,373 452,387");
    } else {
      ln(494, 380, 204, 380); poly("190,380 204,373 204,387");
    }

    /* rings and badges */
    var cur = byId(state.sel);
    var rings = { t1: [[192, 136, 68, 26]], t2: [[190, 16, 74, 26]], t3: [[188, 364, 312, 32]], t4: [[264, 173, 172, 34]],
      t5: [[264, 211, 172, 34]], t6: [[16, 187, 172, 18]], t7: [[496, 172, 168, 18], [566, 196, 62, 154]], t8: [[440, 136, 52, 26]] };
    var badge = { t1: [226, 124], t2: [226, 64], t3: [226, 364], t4: [262, 190], t5: [262, 230], t6: [190, 198], t7: [666, 170], t8: [466, 124] };
    if (cur) {
      (rings[cur.id] || []).forEach(function (r) { s.appendChild(svg("rect", { x: r[0], y: r[1], width: r[2], height: r[3], rx: 4, "class": "cfx-ring" })); });
    }
    T.forEach(function (t) {
      var p = badge[t.id];
      var g = svg("g", {});
      var c = svg("circle", { cx: p[0], cy: p[1], r: 9, "class": "cfx-badge" + (state.fx[t.id] && !state.original ? " cfx-done" : "") });
      c.addEventListener("click", function () { select(t.id); });
      g.appendChild(c);
      g.appendChild(svg("text", { x: p[0], y: p[1] + 4, "class": "cfx-btext", text: String(t.n) }));
      s.appendChild(g);
    });
    return s;
  }

  /* ---------- panel ---------- */
  function build() {
    ctx.clear(root);
    node.title = el("p", { "class": "widget-title", text: "Class fixer: review a flawed Pulse Fitness diagram" });
    node.help = el("p", { "class": "widget-help", text: "Choose a numbered target (button or badge). Read what the drawing claims, name the kind of defect, pick a repair, then press Check. Seven targets are flawed and one is a decoy that is correct. On a phone, use the list of targets and read the claim text." });
    node.out = el("div", { "class": "widget-out cfx-fb", "aria-live": "polite" });
    node.sum = el("div", { "class": "cfx-fb", "aria-live": "polite" });
    node.mode = el("p", { "class": "cfx-mode" });
    node.draw = el("div", {});
    node.bar = el("div", { "class": "cfx-bar", "aria-hidden": "true" }, el("span"));
    node.prog = el("p", { "class": "cfx-mode", "aria-live": "polite" });
    node.list = el("div", { "class": "cfx-list", role: "group", "aria-label": "Review targets" });
    node.panel = el("div", {});
    node.btnOrig = ctx.button("Show the original", function () { state.original = !state.original; render(); }, { "aria-pressed": "false" });
    node.btnKey = ctx.button("Show the answer key", function () {
      T.forEach(function (t) { if (!state.fx[t.id]) { state.fx[t.id] = true; state.shown[t.id] = true; } });
      state.original = false;
      node.out.textContent = "Answer key applied: every target is now in its corrected form. Compare it with the original, and note that target 8 was correct all along.";
      render();
    });
    node.btnReset = ctx.button("Start over", function () { state = fresh(); node.out.textContent = ""; render(); });
    var left = el("div", { "class": "cfx-card" }, [el("h4", { text: "The diagram" }), node.mode, node.draw,
      el("div", { "class": "widget-controls" }, [node.btnOrig, node.btnKey, node.btnReset])]);
    var right = el("div", { "class": "cfx-card" }, [el("h4", { text: "Review targets" }), node.bar, node.prog,
      el("div", { "class": "cfx-cols" }, [node.list, el("div", null, [node.panel, node.out, node.sum])])]);
    root.appendChild(el("div", null, [node.title, node.help, el("div", { "class": "cfx-wrap" }, [left, right])]));
  }

  function select(id) {
    state.sel = id; state.diag = ""; state.rep = -1;
    render();
  }

  function renderPanel() {
    ctx.clear(node.panel);
    var t = byId(state.sel);
    if (!t) return;
    node.panel.appendChild(el("p", { "class": "cfx-q" }, [el("b", { text: "Target " + t.n + ". " }), t.read]));
    if (state.fx[t.id]) {
      node.panel.appendChild(el("p", { "class": "cfx-q" }, [el("span", { "class": "widget-ok", text: t.diag === "none" ? "Resolved: no change needed. " : "Fixed (" + t.cat + "). " }), t.why]));
      return;
    }
    var sel = el("select", { "class": "cfx-sel", "aria-label": "Kind of defect for target " + t.n });
    sel.appendChild(el("option", { value: "", text: "Choose the kind of defect..." }));
    DIAG.forEach(function (d) { sel.appendChild(el("option", { value: d[0], text: d[1] })); });
    sel.value = state.diag;
    sel.addEventListener("change", function () { state.diag = sel.value; });
    node.panel.appendChild(el("div", { "class": "cfx-fs" }, [el("label", { "class": "cfx-q" }, [el("b", { text: "What is wrong? " }), sel])]));
    var fs = el("fieldset", { "class": "cfx-fs" }, el("legend", { text: "Which repair is right?" }));
    var name = ctx.uid("cfx");
    t.repairs.forEach(function (r, i) {
      var inp = el("input", { type: "radio", name: name, value: String(i) });
      if (state.rep === i) inp.checked = true;
      inp.addEventListener("change", function () { state.rep = i; });
      inp.addEventListener("click", function () { state.rep = i; });
      fs.appendChild(el("label", { "class": "cfx-opt" }, [inp, el("span", { text: r.t })]));
    });
    node.panel.appendChild(fs);
    node.panel.appendChild(el("div", { "class": "widget-controls" }, [
      ctx.button("Check", function () { check(); }),
      ctx.button("Show this answer", function () { reveal(); })]));
  }

  function resolve(t, how) {
    state.fx[t.id] = true;
    if (how === "shown") state.shown[t.id] = true;
    else if ((state.tries[t.id] || 0) <= 1) state.first[t.id] = true;
    state.original = false;
  }

  function check() {
    var t = byId(state.sel);
    if (!t || state.fx[t.id]) { node.out.textContent = "Pick a target that is not yet resolved."; return; }
    if (!state.diag || state.rep < 0) { node.out.textContent = "Choose a kind of defect and a repair first, then press Check."; return; }
    state.tries[t.id] = (state.tries[t.id] || 0) + 1;
    ctx.clear(node.out);
    var rep = t.repairs[state.rep];
    if (state.diag !== t.diag) {
      var msg = t.diag === "none" ? "This one is not a defect. " : (state.diag === "none" ? "There is a defect here. " : "That is not the best fit. ");
      node.out.appendChild(el("p", null, [el("span", { "class": "widget-bad", text: "Not yet. " }), msg + t.hint]));
      return;
    }
    if (!rep.ok) {
      node.out.appendChild(el("p", null, [el("span", { "class": "widget-bad", text: "Right diagnosis, wrong repair. " }), rep.fb]));
      return;
    }
    resolve(t, "chosen");
    node.out.appendChild(el("p", null, [el("span", { "class": "widget-ok", text: t.diag === "none" ? "Correct: leave it. " : "Fixed. " }), t.why]));
    advance(t.id);
    render();
  }

  function reveal() {
    var t = byId(state.sel);
    if (!t || state.fx[t.id]) { node.out.textContent = "Pick a target that is not yet resolved."; return; }
    var okRep = "";
    t.repairs.forEach(function (r) { if (r.ok) okRep = r.t; });
    resolve(t, "shown");
    ctx.clear(node.out);
    node.out.appendChild(el("p", null, [el("b", { text: "Answer: " }), DIAGNAME[t.diag] + ". Repair: " + okRep + ". " + t.why]));
    advance(t.id);
    render();
  }

  function advance(id) {
    var i = 0, k;
    for (k = 0; k < T.length; k++) { if (T[k].id === id) i = k; }
    for (k = 1; k <= T.length; k++) {
      var c = T[(i + k) % T.length];
      if (!state.fx[c.id]) { state.sel = c.id; state.diag = ""; state.rep = -1; return; }
    }
  }

  function render() {
    var n = doneCount(), total = T.length;
    ctx.clear(node.draw);
    var saved = state.fx;
    var showFx = state.original ? {} : saved;
    node.draw.appendChild(drawDiagram(showFx));
    node.mode.textContent = state.original ? "Showing the original, flawed drawing." : (n ? "Showing your current version." : "Showing the original, flawed drawing.");
    node.btnOrig.textContent = state.original ? "Show my version" : "Show the original";
    node.btnOrig.setAttribute("aria-pressed", String(state.original));
    node.bar.firstChild.style.width = Math.round(n / total * 100) + "%";
    node.prog.textContent = n + " of " + total + " targets resolved.";
    ctx.clear(node.list);
    T.forEach(function (t) {
      var b = ctx.button(t.n + ". " + t.label + (state.fx[t.id] ? " (resolved)" : ""), function () { select(t.id); },
        { "aria-pressed": String(state.sel === t.id) });
      var cls = "";
      if (state.fx[t.id]) cls += " cfx-ok";
      if (state.sel === t.id) cls += " cfx-cur";
      if (cls) b.setAttribute("class", cls.trim());
      node.list.appendChild(b);
    });
    renderPanel();
    summary(n === total);
  }

  function summary(done) {
    ctx.clear(node.sum);
    if (!done) return;
    var firsts = 0, shown = 0;
    T.forEach(function (t) { if (state.first[t.id]) firsts++; if (state.shown[t.id]) shown++; });
    node.sum.appendChild(el("p", null, [el("b", { text: "Review complete. " }),
      firsts + " of " + T.length + " targets right on the first check, " + shown + " revealed."]));
    node.sum.appendChild(el("p", { text: "Notice the pattern: every repair removed a claim the model could not support, and the decoy needed no change. Reading each line aloud in both directions is the habit that finds all of them." }));
  }

  state = fresh();
  build();
  render();
});
