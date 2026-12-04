/* Class finder: textual analysis of a Pulse Fitness use case. The use case text sits on the
   left with candidate phrases as buttons. Pick a phrase, then decide whether it is a class, an
   attribute, an operation or neither. Correct answers build the class diagram on the right,
   one class, attribute, operation and association at a time. Offline, vanilla JS, theme colours only. */
ISTW.register("class-finder", function (root, ctx) {
  var el = ctx.el, svg = ctx.svg;
  ctx.css("class-finder",
    ".cfd-box{fill:var(--surface-2);stroke:var(--ink-soft);stroke-width:1.3}" +
    ".cfd-new{stroke:var(--accent);stroke-width:2.2}" +
    ".cfd-ghost{fill:none;stroke:var(--ink-soft);stroke-width:1;stroke-dasharray:4 3;opacity:.6}" +
    ".cfd-sep{stroke:var(--ink-soft);stroke-width:1}" +
    ".cfd-line{fill:none;stroke:var(--ink-soft);stroke-width:1.5}" +
    ".cfd-name{fill:var(--ink);font:700 11px 'Public Sans',system-ui,sans-serif}" +
    ".cfd-mono{fill:var(--ink);font:9.2px 'IBM Plex Mono',ui-monospace,monospace}" +
    ".cfd-mult{fill:var(--muted);font:10.5px 'Public Sans',system-ui,sans-serif}" +
    ".cfd-q{fill:var(--muted);font:700 11px 'Public Sans',system-ui,sans-serif}" +
    ".cfd-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(16rem,1fr));gap:.9rem;align-items:start;margin:.5rem 0}" +
    ".cfd-svg{display:block;width:100%;max-width:420px;margin:0 auto}" +
    ".cfd-tools{display:flex;flex-wrap:wrap;gap:.5rem;align-items:center;margin:.4rem 0}" +
    ".cfd-tools label{display:inline-flex;gap:.4rem;align-items:center;font-size:.88rem}" +
    ".cfd-steps{margin:0;padding-left:1.25rem;line-height:2.15;font-size:.95rem}" +
    ".cfd-steps li{margin:.1rem 0}" +
    ".cfd-chip{display:inline;font:inherit;font-size:.9rem;line-height:1.3;padding:.08rem .4rem;margin:0 .1rem;border-radius:.35rem;" +
    "border:1.5px dashed var(--ink-soft);background:var(--surface);color:var(--ink);cursor:pointer}" +
    ".cfd-chip[aria-pressed=true]{border-style:solid;border-color:var(--accent);background:color-mix(in srgb,var(--accent) 16%,var(--surface))}" +
    ".cfd-chip.cfd-done{border-style:solid;cursor:pointer}" +
    ".cfd-chip.cfd-k-class{border-color:var(--accent)}" +
    ".cfd-chip.cfd-k-attr{border-color:var(--correct);background:var(--correct-bg)}" +
    ".cfd-chip.cfd-k-op{border-color:var(--partial);background:var(--partial-bg)}" +
    ".cfd-chip.cfd-k-none{border-color:var(--ink-soft);opacity:.8}" +
    ".cfd-tag{font-size:.68rem;font-weight:700;margin-left:.3rem;text-transform:uppercase;letter-spacing:.03em}" +
    ".cfd-pick{display:flex;flex-wrap:wrap;gap:.4rem;align-items:center;margin:.6rem 0 .2rem}" +
    ".cfd-pick .cfd-sel{font-size:.86rem;color:var(--muted);flex-basis:100%}" +
    ".cfd-count{font-size:.84rem;color:var(--muted);margin:.3rem 0}" +
    ".cfd-assoc{margin:.4rem 0 0;padding-left:1.1rem;font-size:.86rem;line-height:1.4}");

  var SCEN = [
    {
      id: "pts", title: "Schedule a Personal Training Session",
      steps: [
        ["A ", { id: "member", t: "member" }, " asks to book a ", { id: "session", t: "one-to-one session" }, " with a ", { id: "trainer", t: "personal trainer" }, "."],
        ["The ", { id: "system", t: "system" }, " confirms that the member has an ", { id: "active", t: "active" }, " ", { id: "membership", t: "Membership" }, "."],
        ["The member chooses a trainer and a ", { id: "when", t: "date and time" }, "."],
        ["The system ", { id: "free", t: "checks that the trainer is free" }, " at that time."],
        ["The system ", { id: "records", t: "records the session" }, ", and ", { id: "notified", t: "both people are notified" }, "."]
      ],
      items: {
        member: ["class", "Member", "", "A member is a person Pulse tracks, with facts of its own and links to bookings and memberships."],
        session: ["class", "PersonalTrainingSession", "", "No existing class can hold a one-to-one session: ClassSession has a capacity and an instructor, which a one-to-one session lacks. Finding this class is the point of the exercise."],
        trainer: ["class", "PersonalTrainer", "", "A trainer has data of their own (an hourly rate) and takes part in many sessions. In the full model it also inherits from StaffMember, which lecture 6B covers."],
        system: ["none", "", "", "The system is the thing being described, so it is the boundary of the model, not a domain object inside it."],
        active: ["attr", "Membership", "status : String", "Active is a value, not a thing. The attribute that holds it is the membership's status."],
        membership: ["class", "Membership", "", "A membership has its own tier, status and dates, and it links to a member."],
        when: ["attr", "PersonalTrainingSession", "scheduledTime : DateTime", "A date and time is a single fact about one session, with no facts of its own: an attribute of the session."],
        free: ["op", "PersonalTrainer", "bookSession() : void", "Availability comes from the trainer's own sessions, so the check belongs with PersonalTrainer. The canonical model calls the operation bookSession()."],
        records: ["op", "PersonalTrainingSession", "confirm() : void", "Something the session does to itself: it becomes a confirmed session. The canonical model names it confirm()."],
        notified: ["none", "", "", "This is an output. Nothing in the text says Pulse must remember a notification; if it had to (for example a preference or a log), it would become a class."]
      },
      classes: { Member: [0, 0], Membership: [1, 0], PersonalTrainingSession: [0, 1], PersonalTrainer: [1, 1] },
      assocs: [
        ["Member", "Membership", "1", "0..*", "One Member has zero or more Memberships; each Membership belongs to exactly one Member."],
        ["Member", "PersonalTrainingSession", "1", "0..*", "One Member has zero or more sessions; each session has exactly one Member."],
        ["PersonalTrainingSession", "PersonalTrainer", "0..*", "1", "One PersonalTrainer has zero or more sessions; each session has exactly one PersonalTrainer."]
      ]
    },
    {
      id: "equip", title: "Log an Equipment Issue",
      steps: [
        ["The ", { id: "coord", t: "equipment coordinator" }, " selects a ", { id: "machine", t: "machine" }, " from the ", { id: "studio", t: "studio" }, " list."],
        ["The system creates a ", { id: "record", t: "maintenance record" }, " with the ", { id: "desc", t: "problem description" }, " and the ", { id: "reported", t: "time reported" }, "."],
        ["The system ", { id: "mark", t: "marks the machine" }, " as ", { id: "nm", t: "Needs Maintenance" }, " and shows a ", { id: "conf", t: "confirmation" }, "."]
      ],
      items: {
        coord: ["none", "", "", "An actor is a person outside the system. It becomes a class only if PBMS must store data about that person. The canonical Pulse model has no class for it, which is a question to raise with stakeholders."],
        machine: ["class", "Equipment", "", "A machine has a status, a purchase date, a studio and a repair history: facts and links of its own."],
        studio: ["class", "Studio", "", "A studio has its own name and address and holds many machines and class sessions."],
        record: ["class", "MaintenanceRecord", "", "A record has its own facts (what, when reported, when fixed) and belongs to one machine, so it is a class, not an attribute of Equipment."],
        desc: ["attr", "MaintenanceRecord", "description : String", "A single fact about one record, with nothing of its own: an attribute."],
        reported: ["attr", "MaintenanceRecord", "reportedAt : DateTime", "A single value about one record: an attribute."],
        mark: ["op", "Equipment", "markNeedsMaintenance()", "The machine changes its own status, so the operation lives with the class that holds the status."],
        nm: ["attr", "Equipment", "status : String", "Needs Maintenance is a value that the machine's status can hold. The attribute is status."],
        conf: ["none", "", "", "A confirmation is a message shown to the user. The system does not need to remember it."]
      },
      classes: { Studio: [0, 0], Equipment: [1, 0], MaintenanceRecord: [1, 1] },
      assocs: [
        ["Studio", "Equipment", "1", "0..*", "One Studio holds zero or more pieces of Equipment; each piece sits in exactly one Studio. (Lecture 6B reconsiders this line as an aggregation.)"],
        ["Equipment", "MaintenanceRecord", "1", "0..*", "One piece of Equipment has zero or more MaintenanceRecords; each record is about exactly one machine."]
      ]
    },
    {
      id: "checkin", title: "Check In at Front Desk",
      steps: [
        ["The ", { id: "assoc", t: "front-desk associate" }, " picks the ", { id: "member", t: "member" }, " from the ", { id: "roster", t: "roster" }, " for today's ", { id: "session", t: "class session" }, "."],
        ["The system verifies that the member's ", { id: "booking", t: "booking" }, " is ", { id: "confirmed", t: "Confirmed" }, " and that the class ", { id: "started", t: "has not yet started" }, "."],
        ["The system ", { id: "mark", t: "marks the booking CheckedIn" }, " and shows a ", { id: "conf", t: "confirmation" }, "."],
        ["If the member's ", { id: "membership", t: "membership" }, " is ", { id: "frozen", t: "frozen or cancelled" }, ", check-in is blocked."]
      ],
      items: {
        assoc: ["none", "", "", "The associate is an actor. The case packet does not say PBMS must store data about associates, so no class here. If it must record who checked a member in, that is a gap to raise."],
        member: ["class", "Member", "", "The person arriving. Member already has facts and links of its own."],
        roster: ["none", "", "", "A roster is a list of one session's bookings. It can be derived from classes already in the model, so it is not a class of its own."],
        session: ["class", "ClassSession", "", "A scheduled class has a start time, a capacity, a studio and an instructor, and it collects bookings."],
        booking: ["class", "Booking", "", "A booking links one member to one class session and carries its own status and time stamp."],
        confirmed: ["attr", "Booking", "status : String", "Confirmed is one of the values the booking's status can hold. The attribute is status."],
        started: ["attr", "ClassSession", "startTime : DateTime", "The check needs the session's start time. A single fact about one session: an attribute."],
        mark: ["op", "Booking", "checkIn() : void", "The booking changes its own status to CheckedIn, so the operation belongs to Booking."],
        conf: ["none", "", "", "A confirmation is an output to the associate. The system does not need to remember it."],
        membership: ["class", "Membership", "", "The check reads the member's membership, which has its own tier, status and dates."],
        frozen: ["attr", "Membership", "status : String", "Frozen and cancelled are values of the membership's status attribute."]
      },
      classes: { Member: [0, 0], Membership: [1, 0], Booking: [0, 1], ClassSession: [1, 1] },
      assocs: [
        ["Member", "Membership", "1", "0..*", "One Member has zero or more Memberships over time; each Membership belongs to exactly one Member."],
        ["Member", "Booking", "1", "0..*", "One Member has zero or more Bookings; each Booking belongs to exactly one Member."],
        ["Booking", "ClassSession", "0..*", "1", "One ClassSession has zero or more Bookings; each Booking is for exactly one ClassSession."]
      ]
    }
  ];

  var HINT = {
    "class": "Ask: does it have facts of its own and links to other things?",
    attr: "Ask: is it a single fact about one thing, with nothing of its own?",
    op: "Ask: is it something a class does, or is asked to do?",
    none: "Ask: is it outside the system, an output, or just a value of something already modelled?"
  };
  var KIND_LABEL = { "class": "Class", attr: "Attribute", op: "Operation", none: "Neither" };

  var W = 164, COLX = [0, 196], HEAD = 22, ROWH = 13, VGAP = 48;
  var state, sc, node = {};

  function fresh() { return { sel: null, done: {}, tries: {}, firstTry: 0, lastClass: null }; }
  function ids() { var a = []; sc.steps.forEach(function (s) { s.forEach(function (p) { if (typeof p !== "string") a.push(p.id); }); }); return a; }
  function nDone() { var n = 0; ids().forEach(function (i) { if (state.done[i]) n++; }); return n; }
  function S(tag, attrs, text) { var n = svg(tag, attrs); if (text != null) n.textContent = text; return n; }

  /* The final model, derived from the answer key, so the layout never shifts as items arrive. */
  function finalModel() {
    var m = {};
    Object.keys(sc.classes).forEach(function (c) { m[c] = { attrs: [], ops: [] }; });
    ids().forEach(function (i) {
      var it = sc.items[i];
      if (it[0] === "attr" && m[it[1]] && m[it[1]].attrs.indexOf(it[2]) < 0) m[it[1]].attrs.push(it[2]);
      if (it[0] === "op" && m[it[1]] && m[it[1]].ops.indexOf(it[2]) < 0) m[it[1]].ops.push(it[2]);
    });
    return m;
  }
  function currentModel() {
    var m = {};
    ids().forEach(function (i) {
      var it = sc.items[i];
      if (it[0] === "class" && state.done[i]) m[it[1]] = m[it[1]] || { attrs: [], ops: [], isNew: false };
    });
    ids().forEach(function (i) {
      var it = sc.items[i];
      if (!state.done[i] || !m[it[1]]) return;
      if (it[0] === "attr" && m[it[1]].attrs.indexOf(it[2]) < 0) m[it[1]].attrs.push(it[2]);
      if (it[0] === "op" && m[it[1]].ops.indexOf(it[2]) < 0) m[it[1]].ops.push(it[2]);
    });
    return m;
  }
  function boxHeight(a, o) { return HEAD + Math.max(a, 1) * ROWH + 8 + Math.max(o, 1) * ROWH + 8; }

  function layout() {
    var fin = finalModel(), rows = [0, 0];
    Object.keys(sc.classes).forEach(function (c) {
      var r = sc.classes[c][1];
      rows[r] = Math.max(rows[r], boxHeight(fin[c].attrs.length, fin[c].ops.length));
    });
    var rowTop = [4, 4 + rows[0] + VGAP];
    var total = rows[1] ? rowTop[1] + rows[1] + 4 : rowTop[0] + rows[0] + 4;
    return { rowTop: rowTop, total: total };
  }

  function draw() {
    ctx.clear(node.drawing);
    var L = layout(), cur = currentModel(), g = S("g", {});
    node.drawing.setAttribute("viewBox", "0 0 360 " + L.total);
    node.drawing.appendChild(g);
    var geo = {};
    Object.keys(sc.classes).forEach(function (c) {
      var col = sc.classes[c][0], row = sc.classes[c][1], x = COLX[col], y = L.rowTop[row];
      var m = cur[c];
      if (!m) {
        g.appendChild(S("rect", { "class": "cfd-ghost", x: x, y: y, width: W, height: HEAD, rx: 3 }));
        g.appendChild(S("text", { "class": "cfd-q", x: x + W / 2, y: y + 15, "text-anchor": "middle" }, "?"));
        geo[c] = null;
        return;
      }
      var h = boxHeight(m.attrs.length, m.ops.length), ah = Math.max(m.attrs.length, 1) * ROWH + 8;
      g.appendChild(S("rect", { "class": "cfd-box" + (state.lastClass === c ? " cfd-new" : ""), x: x, y: y, width: W, height: h }));
      g.appendChild(S("line", { "class": "cfd-sep", x1: x, y1: y + HEAD, x2: x + W, y2: y + HEAD }));
      g.appendChild(S("line", { "class": "cfd-sep", x1: x, y1: y + HEAD + ah, x2: x + W, y2: y + HEAD + ah }));
      g.appendChild(S("text", { "class": "cfd-name", x: x + W / 2, y: y + 15, "text-anchor": "middle" }, c));
      m.attrs.forEach(function (t, i) { g.appendChild(S("text", { "class": "cfd-mono", x: x + 5, y: y + HEAD + 11 + i * ROWH }, "- " + t)); });
      m.ops.forEach(function (t, i) { g.appendChild(S("text", { "class": "cfd-mono", x: x + 5, y: y + HEAD + ah + 11 + i * ROWH }, "+ " + t)); });
      geo[c] = { x: x, y: y, h: h, col: col, row: row };
    });
    var shown = [];
    sc.assocs.forEach(function (a) {
      var A = geo[a[0]], B = geo[a[1]];
      if (!A || !B) return;
      shown.push(a);
      if (A.row === B.row) {
        var left = A.col < B.col ? A : B, right = A.col < B.col ? B : A;
        var ml = A.col < B.col ? a[2] : a[3], mr = A.col < B.col ? a[3] : a[2], y = A.y + 11;
        g.appendChild(S("line", { "class": "cfd-line", x1: left.x + W, y1: y, x2: right.x, y2: y }));
        g.appendChild(S("text", { "class": "cfd-mult", x: left.x + W + 3, y: y - 4 }, ml));
        g.appendChild(S("text", { "class": "cfd-mult", x: right.x - 3, y: y + 12, "text-anchor": "end" }, mr));
      } else {
        var top = A.row < B.row ? A : B, bot = A.row < B.row ? B : A;
        var mt = A.row < B.row ? a[2] : a[3], mb = A.row < B.row ? a[3] : a[2], x = top.x + W / 2;
        g.appendChild(S("line", { "class": "cfd-line", x1: x, y1: top.y + top.h, x2: x, y2: bot.y }));
        g.appendChild(S("text", { "class": "cfd-mult", x: x + 5, y: top.y + top.h + 13 }, mt));
        g.appendChild(S("text", { "class": "cfd-mult", x: x + 5, y: bot.y - 5 }, mb));
      }
    });
    var found = Object.keys(cur);
    node.drawing.setAttribute("aria-label", "Class diagram being built. " + (found.length ? "Classes so far: " + found.join(", ") + "." : "No classes found yet."));
    ctx.clear(node.assoc);
    shown.forEach(function (a) { node.assoc.appendChild(el("li", { text: a[0] + " " + a[2] + " to " + a[3] + " " + a[1] + ". " + a[4] })); });
    node.assoc.style.display = shown.length ? "" : "none";
  }

  function renderText() {
    ctx.clear(node.steps);
    sc.steps.forEach(function (parts) {
      var li = el("li");
      parts.forEach(function (p) {
        if (typeof p === "string") { li.appendChild(document.createTextNode(p)); return; }
        var it = sc.items[p.id], done = !!state.done[p.id];
        var cls = "cfd-chip" + (done ? " cfd-done cfd-k-" + it[0] : "");
        var b = el("button", { type: "button", "class": cls, "aria-pressed": String(state.sel === p.id) });
        b.appendChild(document.createTextNode(p.t));
        if (done) b.appendChild(el("span", { "class": "cfd-tag", text: KIND_LABEL[it[0]] }));
        b.addEventListener("click", function () { choose(p.id); });
        li.appendChild(b);
      });
      node.steps.appendChild(li);
    });
  }

  function phraseText(id) {
    var t = id;
    sc.steps.forEach(function (s) { s.forEach(function (p) { if (typeof p !== "string" && p.id === id) t = p.t; }); });
    return t;
  }
  function describe(id) {
    var it = sc.items[id], what;
    if (it[0] === "class") what = "a class: " + it[1] + ".";
    else if (it[0] === "attr") what = "an attribute: " + it[2] + " on " + it[1] + ".";
    else if (it[0] === "op") what = "an operation: " + it[2] + " on " + it[1] + ".";
    else what = "neither a class, an attribute nor an operation.";
    return "“" + phraseText(id) + "” is " + what + " " + it[3];
  }

  function refresh(msg) {
    renderText();
    draw();
    var n = nDone(), total = ids().length;
    node.count.textContent = "Phrases sorted: " + n + " of " + total + ". Right on the first try: " + state.firstTry + ".";
    node.sel.textContent = state.sel ? "Selected: “" + phraseText(state.sel) + "”. What is it?" : "Select a highlighted phrase in the text, then choose what it is.";
    Array.prototype.forEach.call(node.pick.querySelectorAll("button"), function (b) { if (state.sel && !state.done[state.sel]) b.removeAttribute("disabled"); else b.setAttribute("disabled", ""); });
    if (msg != null) node.out.textContent = msg;
  }

  function choose(id) {
    state.sel = id;
    state.lastClass = null;
    refresh(state.done[id] ? describe(id) : "Selected “" + phraseText(id) + "”. Choose Class, Attribute, Operation or Neither.");
  }

  function accept(id, firstTry) {
    var it = sc.items[id];
    state.done[id] = true;
    if (firstTry) state.firstTry++;
    state.lastClass = it[0] === "class" ? it[1] : null;
    var extra = "";
    if (it[0] === "class") extra = " The class appears in the diagram.";
    else if ((it[0] === "attr" || it[0] === "op") && !currentModel()[it[1]]) extra = " It will show in the diagram as soon as you find the class " + it[1] + ".";
    else if (it[0] === "attr" || it[0] === "op") extra = " It is added to " + it[1] + ".";
    return extra;
  }

  function answer(kind) {
    var id = state.sel;
    if (!id || state.done[id]) { refresh("Select a phrase in the text first."); return; }
    var it = sc.items[id];
    if (kind === it[0]) {
      var before = Object.keys(currentModel()).length, extra = accept(id, !state.tries[id]);
      var msg = "Correct. " + describe(id) + extra;
      var after = Object.keys(currentModel()).length;
      if (after > before) msg += " Associations draw themselves once both ends exist.";
      if (nDone() === ids().length) msg += " All phrases are sorted. Compare the diagram with the lecture's fragment.";
      refresh(msg);
    } else {
      state.tries[id] = (state.tries[id] || 0) + 1;
      if (state.tries[id] >= 2) {
        var extra2 = accept(id, false);
        refresh("Not this time. Here is the verdict. " + describe(id) + extra2);
      } else {
        refresh("Not quite. " + HINT[it[0]] + " Try again.");
      }
    }
  }

  function stepNext() {
    var next = null;
    ids().forEach(function (i) { if (!next && !state.done[i]) next = i; });
    if (!next) { refresh("Everything is already sorted. Press Reset to start again."); return; }
    state.sel = next;
    var extra = accept(next, false);
    refresh("Next phrase. " + describe(next) + extra);
  }

  function load(idx) {
    sc = SCEN[idx];
    state = fresh();
    ctx.clear(node.steps);
    refresh("Pick a phrase from the use case text. Identifier attributes such as a session number rarely appear in the text; analysts add them by convention.");
  }

  function build() {
    ctx.clear(root);
    node.title = el("p", { "class": "widget-title", text: "Class finder: build a class diagram from a use case" });
    node.help = el("p", { "class": "widget-help", text: "Underline the nouns and verbs of a use case, then sort them. Select a dashed phrase and say whether it is a class, an attribute, an operation or neither. Correct answers build the class diagram on the right." });
    var selId = ctx.uid("cfd-scen");
    node.select = el("select", { id: selId, "aria-label": "Choose a use case" });
    SCEN.forEach(function (s, i) { node.select.appendChild(el("option", { value: String(i), text: s.title })); });
    node.select.addEventListener("change", function () { load(Number(node.select.value)); });
    node.next = ctx.button("Show me the next phrase", stepNext);
    node.reset = ctx.button("Reset", function () { load(Number(node.select.value)); });
    node.tools = el("div", { "class": "cfd-tools" }, [el("label", { "for": selId }, ["Use case ", node.select]), node.next, node.reset]);
    node.steps = el("ol", { "class": "cfd-steps" });
    node.sel = el("p", { "class": "cfd-sel" });
    node.pick = el("div", { "class": "cfd-pick", role: "group", "aria-label": "What is the selected phrase?" });
    node.pick.appendChild(node.sel);
    ["class", "attr", "op", "none"].forEach(function (k) {
      var b = ctx.button(KIND_LABEL[k], function () { answer(k); });
      node.pick.appendChild(b);
    });
    node.drawing = svg("svg", { viewBox: "0 0 360 300", "class": "cfd-svg", role: "img", "aria-label": "Class diagram being built." });
    node.assoc = el("ul", { "class": "cfd-assoc" });
    node.count = el("p", { "class": "cfd-count", "aria-live": "polite" });
    node.out = el("div", { "class": "widget-out", "aria-live": "polite" });
    var left = el("div", null, [node.steps, node.pick]);
    var right = el("div", null, [node.drawing, node.assoc]);
    root.appendChild(el("div", null, [node.title, node.help, node.tools, el("div", { "class": "cfd-grid" }, [left, right]), node.count, node.out]));
  }

  build();
  load(0);
});
