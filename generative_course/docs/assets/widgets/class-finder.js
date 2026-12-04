/*
 * class-finder.js: textual analysis of one use case to find classes, attributes and operations (Pulse Fitness, "Book a Class").
 *
 * What it teaches: how to read a use case description for candidate classes (things with their own facts and relationships),
 * attributes (one fact about a thing), operations (what a business object does) and phrases to set aside (screen steps,
 * status values, outputs).
 *
 * How a student uses it: click a dotted phrase, then press Class, Attribute, Operation or Set aside (attributes and operations
 * also need the owning class from the drop-down). Wrong choices get a hint, not the answer; right choices grow a class diagram
 * and unlock relationships. "Show the answer" is always available and "Start over" resets.
 *
 * Registration: ISTW.register("class-finder", function (root, ctx) {...}) runs when the page loads this file.
 */
/* Class finder: textual analysis of the Pulse Fitness "Book a Class" use case.
   The learner reads a condensed use-case description, picks a highlighted phrase and
   decides whether it is a class, an attribute, an operation or something to set aside.
   Right decisions grow a class diagram on the right (classes, typed attributes,
   operations, then the associations that become possible). Wrong decisions get a hint,
   not the answer; a reveal button is always available. No network. */
ISTW.register("class-finder", function (root, ctx) {
  // Shortcut to the host helper that builds HTML elements.
  var el = ctx.el;
  // Widget styles (prefix cf-): two-column layout, the clickable phrases (dotted underline, colored once decided, with a small
  // label added by ::after), UML-style class boxes, relationship rows and the progress bar.
  ctx.css("class-finder",
    ".cf-wrap{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:1rem;align-items:start}" +
    ".cf-card{border:1.5px solid var(--line-strong);border-radius:10px;background:var(--surface);padding:.75rem .9rem}" +
    ".cf-card h4{margin:0 0 .35rem;font-size:.82rem;letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}" +
    ".cf-row{margin:.35rem 0;line-height:1.9;font-size:.96rem;color:var(--ink)}" +
    ".cf-no{display:inline-block;min-width:1.7rem;font-weight:700;color:var(--muted)}" +
    ".cf-tok{font:inherit;color:inherit;background:none;border:0;border-bottom:2px dotted var(--ink-soft);border-radius:3px;padding:0 .1rem;margin:0;cursor:pointer;line-height:inherit}" +
    ".cf-tok.cf-sel{background:color-mix(in srgb,var(--accent) 22%,var(--surface));border-bottom-color:var(--accent)}" +
    ".cf-tok.cf-d-class{background:color-mix(in srgb,var(--accent) 16%,var(--surface));border-bottom:2px solid var(--accent)}" +
    ".cf-tok.cf-d-attr{background:color-mix(in srgb,var(--partial) 22%,var(--surface));border-bottom:2px solid var(--partial)}" +
    ".cf-tok.cf-d-op{background:color-mix(in srgb,var(--correct) 18%,var(--surface));border-bottom:2px solid var(--correct)}" +
    ".cf-tok.cf-d-reject{color:var(--muted);text-decoration:line-through;border-bottom:2px solid var(--line-strong)}" +
    ".cf-tok.cf-d-class::after,.cf-tok.cf-d-attr::after,.cf-tok.cf-d-op::after,.cf-tok.cf-d-reject::after{font-size:.65rem;font-weight:700;margin-left:.2rem;text-transform:uppercase;letter-spacing:.04em;text-decoration:none;display:inline-block}" +
    ".cf-tok.cf-d-class::after{content:'class'}.cf-tok.cf-d-attr::after{content:'attr'}.cf-tok.cf-d-op::after{content:'op'}.cf-tok.cf-d-reject::after{content:'set aside'}" +
    ".cf-pick{margin:.6rem 0 .3rem;font-weight:600}" +
    ".cf-pick b{color:var(--accent)}" +
    ".cf-ctl{display:flex;flex-wrap:wrap;gap:.4rem;align-items:center;margin:.3rem 0}" +
    ".cf-ctl label{display:flex;align-items:center;gap:.35rem;font-size:.86rem}" +
    ".cf-classes{display:flex;flex-wrap:wrap;gap:.6rem}" +
    ".cf-class{flex:1 1 11rem;max-width:100%;border:2px solid var(--ink-soft);background:var(--surface-2);border-radius:3px;font-size:.84rem;overflow:hidden}" +
    ".cf-class.cf-new{border-color:var(--accent);box-shadow:0 0 0 2px color-mix(in srgb,var(--accent) 35%,transparent)}" +
    ".cf-cname{margin:0;padding:.3rem .4rem;text-align:center;font-weight:700;font-size:.92rem}" +
    ".cf-comp{margin:0;padding:.25rem .45rem;border-top:1px solid var(--ink-soft);font-family:ui-monospace,'IBM Plex Mono',monospace;font-size:.78rem;list-style:none;min-height:1.4rem}" +
    ".cf-comp li{margin:.05rem 0;overflow-wrap:anywhere}" +
    ".cf-empty{color:var(--muted);font-size:.88rem;margin:.2rem 0}" +
    ".cf-assoc{display:flex;align-items:center;gap:.3rem;font-size:.82rem;margin:.3rem 0;flex-wrap:nowrap}" +
    ".cf-assoc .cf-nm{border:1.5px solid var(--ink-soft);background:var(--surface-2);padding:.05rem .35rem;border-radius:3px;font-weight:600;white-space:nowrap}" +
    ".cf-assoc .cf-ln{flex:1 1 1.5rem;border-top:2px solid var(--ink-soft);min-width:1rem;height:0}" +
    ".cf-assoc .cf-m{font-weight:700;color:var(--accent);white-space:nowrap}" +
    ".cf-says{color:var(--muted);font-size:.78rem;margin:-.15rem 0 .35rem}" +
    ".cf-list{margin:.2rem 0;padding-left:1.1rem;font-size:.84rem}" +
    ".cf-bar{height:8px;border-radius:99px;background:var(--surface-2);border:1px solid var(--line);overflow:hidden;margin:.3rem 0}" +
    ".cf-bar span{display:block;height:100%;background:var(--accent)}" +
    ".cf-fb p{margin:.3rem 0}");

  // The classes a student can pick as the owner of an attribute or operation (the drop-down choices).
  var CLASSES = ["Member", "Membership", "ClassSession", "Studio", "Booking", "Instructor"];

  // The answer key: one entry per highlighted phrase (concept), keyed by concept id.
  // text = the phrase, kind = the correct decision (class, attr, op or reject), cls = class name created (for classes),
  // owner = the class that owns it (for attributes and operations), show = how it is drawn in the diagram,
  // short = label in the set-aside list, why = the explanation shown after a correct or revealed answer.
  var CON = {
    member: { text: "Member", kind: "class", cls: "Member",
      why: "The person is an actor in the use case, and the system must also remember facts about each member (email, memberships, bookings). The actor is the person; the class is the system's record of that person." },
    session: { text: "ClassSession", kind: "class", cls: "ClassSession",
      why: "A dated, scheduled occurrence of a class. It has a topic, a start time and a capacity, and bookings attach to it. Members book the occurrence, not the idea of Tuesday cycling." },
    studio: { text: "Studio", kind: "class", cls: "Studio",
      why: "Sessions run at a studio and equipment lives there. It has facts of its own (name, address) and relationships of its own, so it earns a class." },
    membership: { text: "Membership", kind: "class", cls: "Membership",
      why: "It has its own tier, status and dates, and it changes over time. That is more than one fact about a member." },
    booking: { text: "Booking", kind: "class", cls: "Booking",
      why: "The record that ties one member to one class session. It has its own status and its own lifecycle, which is why it is a class and not just a line between Member and ClassSession." },
    instructor: { text: "Instructor", kind: "class", cls: "Instructor",
      why: "Pulse stores data about instructors and links each to the sessions they teach, so the system needs a class for them." },
    tier: { text: "tier", kind: "attr", owner: "Membership", show: "- tier : String",
      why: "One fact about a membership (Basic, Premium or Elite). It would become a class only if tiers carried data of their own, such as a price; the case packet gives only the names." },
    capacity: { text: "capacity", kind: "attr", owner: "ClassSession", show: "- capacity : Integer",
      why: "A single number describing a session. Whether a session is full is worked out from capacity and the current bookings." },
    status: { text: "status", kind: "attr", owner: "Booking", show: "- status : String",
      why: "One fact about a booking. Week 7's state machine will say which values are legal and how a booking moves between them." },
    topic: { text: "topic", kind: "attr", owner: "ClassSession", show: "- topic : String",
      why: "A single fact describing the session (cycling, yoga, HIIT). It has no behavior or relationships of its own." },
    startTime: { text: "startTime", kind: "attr", owner: "ClassSession", show: "- startTime : DateTime",
      why: "A single value that describes the session." },
    email: { text: "email", kind: "attr", owner: "Member", show: "- email : String",
      why: "One fact about a member. It does not have attributes or behavior of its own." },
    checks: { text: "checkCapacity", kind: "op", owner: "ClassSession", show: "+ checkCapacity() : Boolean",
      why: "The session knows its own capacity and its own bookings, so the capacity check is the session's responsibility." },
    creates: { text: "addBooking", kind: "op", owner: "ClassSession", show: "+ addBooking()",
      why: "The session owns the capacity rule and the list of its bookings, so adding a booking is a service the session offers (it checks capacity first)." },
    confirms: { text: "confirm", kind: "op", owner: "Booking", show: "+ confirm()",
      why: "A booking changes its own status, so confirming is something a Booking does to itself." },
    waitlists: { text: "waitlist", kind: "op", owner: "Booking", show: "+ waitlist()",
      why: "Moving to Waitlisted is a change to the booking's own status, so the operation lives on Booking." },
    selects: { text: "selects", kind: "reject", short: "selects (actor step)",
      why: "That is the member's action on the screen, a step in the dialogue. It is not a service offered by a domain class." },
    sends: { text: "sends", kind: "reject", short: "sends (messaging)",
      why: "Sending a message is machinery around the model, and no domain class owns it here. A requirement to store every message sent would change that." },
    system: { text: "system", kind: "reject", short: "system",
      why: "The system is the whole thing being modelled, not one of the things inside it." },
    schedule: { text: "schedule", kind: "reject", short: "schedule (a collection)",
      why: "A schedule is just the ClassSession objects linked to a Studio. The association already says that, so a separate class would repeat it." },
    confirmed: { text: "Confirmed", kind: "reject", short: "Confirmed (a status value)",
      why: "A value that the status attribute can hold, not a thing. Values and states are handled by the state machine in Week 7." },
    waitlisted: { text: "Waitlisted", kind: "reject", short: "Waitlisted (a status value)",
      why: "Another value of the booking status, not a class." },
    waitlist: { text: "waitlist", kind: "reject", short: "waitlist (a judgment call)",
      why: "In this model the waitlist is not a class: it is the Bookings whose status is Waitlisted, in the order they were created. A WaitlistEntry class is a defensible alternative if a waitlist needed data of its own." },
    confirmation: { text: "confirmation", kind: "reject", short: "confirmation (an output)",
      why: "An output the member sees, not a business object the system must remember. If Pulse had to store every message, a Notification class would appear." }
  };

  // Relationships that become available once both classes have been found. a and b are class names, am and bm their
  // multiplicities ("1" or "0..*"), says = the relationship read aloud in plain words.
  var ASSOCS = [
    { a: "Member", am: "1", b: "Booking", bm: "0..*", says: "One member has zero or more bookings; each booking belongs to one member." },
    { a: "ClassSession", am: "1", b: "Booking", bm: "0..*", says: "One session holds zero or more bookings; each booking is for one session." },
    { a: "Studio", am: "1", b: "ClassSession", bm: "0..*", says: "One studio runs zero or more sessions; each session is at one studio." },
    { a: "Instructor", am: "1", b: "ClassSession", bm: "0..*", says: "One instructor teaches zero or more sessions; each session has one instructor." },
    { a: "Member", am: "1", b: "Membership", bm: "0..*", says: "One member has zero or more memberships over time; each belongs to one member." }
  ];

  // ROWS is the condensed use case text. Plain strings are shown as is; a part written as [conceptId, shownText]
  // becomes a clickable phrase that points to an entry of CON.
  /* each row: label, then parts; a part is text or [conceptId, shownText] */
  var ROWS = [
    { no: "1", p: ["The ", ["member", "member"], " ", ["selects", "selects"], " a ", ["session", "class session"], " from a ", ["studio", "studio"], "'s ", ["schedule", "schedule"], "."] },
    { no: "2", p: ["The ", ["system", "system"], " verifies that the ", ["member", "member"], "'s ", ["membership", "membership"], " is active and that its ", ["tier", "tier"], " allows the class."] },
    { no: "3", p: ["The system ", ["checks", "checks"], " the ", ["session", "class session"], "'s ", ["capacity", "capacity"], " against its current ", ["booking", "bookings"], "."] },
    { no: "4", p: ["The system ", ["creates", "creates"], " a ", ["booking", "booking"], " for the ", ["member", "member"], " and the ", ["session", "class session"], " and ", ["confirms", "confirms"], " it, so its ", ["status", "status"], " becomes ", ["confirmed", "Confirmed"], "."] },
    { no: "5", p: ["The system ", ["sends", "sends"], " a ", ["confirmation", "confirmation"], " with the ", ["topic", "topic"], ", ", ["startTime", "start time"], " and ", ["instructor", "instructor"], " to the ", ["member", "member"], "'s ", ["email", "email address"], "."] },
    { no: "3a", p: ["If the ", ["session", "class session"], " is full, the system offers the ", ["waitlist", "waitlist"], ". If the ", ["member", "member"], " accepts, the system ", ["waitlists", "waitlists"], " the ", ["booking", "booking"], " and its ", ["status", "status"], " becomes ", ["waitlisted", "Waitlisted"], "."] }
  ];

  // ORDER = every concept id in the order it first appears in the text (duplicates removed). It drives the selection order and progress.
  var ORDER = [];
  ROWS.forEach(function (r) { r.p.forEach(function (x) { if (Array.isArray(x) && ORDER.indexOf(x[0]) < 0) ORDER.push(x[0]); }); });

  // Hints shown after a wrong decision, one per kind of decision. They teach the test for each kind without giving the answer.
  var HINT = {
    "class": "Test for a class: does it have facts of its own, relationships to other things, and a reason to be remembered by the system? Or does it only describe something else?",
    attr: "Test for an attribute: is it one fact about a thing, with no facts or behavior of its own?",
    op: "Test for an operation: does it name something a business object does or is asked to do, and which class owns the information needed?",
    reject: "Setting something aside means the model does not need it as a class, attribute or operation. Is it really outside the model, or does the system have to remember or do it?"
  };

  // state = the student's progress (see fresh); node = collected page elements so later functions can update them.
  var state, node = {};

  /**
   * Return a brand new state: sel = selected concept, dec = decisions made so far, order = classes found in order,
   * tries = attempts per concept, firstOk = first-try correct count, revealed = answers shown, newCls = class just added.
   */
  function fresh() { return { sel: ORDER[0], dec: {}, order: [], tries: {}, firstOk: 0, revealed: 0, newCls: null }; }

  /**
   * How many phrases have been decided so far.
   */
  function decidedCount() { return Object.keys(state.dec).length; }

  /**
   * Find the next phrase that has no decision yet, starting after the given id and wrapping around.
   * Returns its id, or null when everything is decided.
   */
  function nextUndecided(after) {
    var start = after ? ORDER.indexOf(after) + 1 : 0, i;
    for (i = 0; i < ORDER.length; i++) {
      var id = ORDER[(start + i) % ORDER.length];
      if (!state.dec[id]) return id;
    }
    return null;
  }

  /**
   * Create the static page: the use case card on the left (phrases as buttons, the decision buttons, owner drop-down,
   * Show the answer and Start over) and the growing class diagram card on the right. render() fills in the changing parts.
   */
  function build() {
    ctx.clear(root);
    node.title = el("p", { "class": "widget-title", text: "Class finder: reading a use case for classes" });
    node.help = el("p", { "class": "widget-help", text: "Pick a dotted phrase, then decide: class, attribute (choose its class), operation (choose its class) or set aside. Repeated phrases are linked. Correct choices grow the diagram on the right." });

    node.rows = el("div", { "class": "cf-uc" });
    node.toks = {};
    ROWS.forEach(function (r) {
      var p = el("p", { "class": "cf-row" }, el("span", { "class": "cf-no", text: r.no }));
      r.p.forEach(function (x) {
        if (Array.isArray(x)) {
          var id = x[0], b = ctx.button(x[1], function () { select(id); }, { "class": "cf-tok", "data-c": id, "aria-pressed": "false" });
          // The same phrase can appear several times, so keep a list of buttons per concept id (they are all updated together).
          (node.toks[id] = node.toks[id] || []).push({ b: b, shown: x[1] });
          p.appendChild(b);
        } else { p.appendChild(document.createTextNode(x)); }
      });
      node.rows.appendChild(p);
    });

    node.pick = el("p", { "class": "cf-pick", "aria-live": "polite" });
    node.owner = el("select", { "aria-label": "Owning class for an attribute or operation" });
    node.owner.appendChild(el("option", { value: "", text: "Owning class..." }));
    CLASSES.forEach(function (c) { node.owner.appendChild(el("option", { value: c, text: c })); });
    node.kb = {};
    // The four decision buttons: [kind key, label].
    var kinds = [["class", "Class"], ["attr", "Attribute"], ["op", "Operation"], ["reject", "Set aside"]];
    var ctl = el("div", { "class": "cf-ctl", role: "group", "aria-label": "Decide what the phrase is" });
    kinds.forEach(function (k) {
      node.kb[k[0]] = ctx.button(k[1], function () { decide(k[0]); });
      ctl.appendChild(node.kb[k[0]]);
    });
    node.ownerLabel = el("label", null, ["Belongs to ", node.owner]);
    var ctl2 = el("div", { "class": "cf-ctl" }, [node.ownerLabel,
      ctx.button("Show the answer", function () { reveal(); }),
      ctx.button("Start over", function () { state = fresh(); render(); node.out.textContent = ""; })]);
    node.out = el("div", { "class": "widget-out cf-fb", "aria-live": "polite" });
    var left = el("div", { "class": "cf-card" }, [el("h4", { text: "Use case UC-01: Book a Class (condensed)" }),
      el("p", { "class": "cf-empty", text: "Primary actor: Member. Main flow, then the alternate flow for a full class." }),
      node.rows, node.pick, ctl, ctl2, node.out]);

    node.prog = el("div", { "class": "cf-bar", "aria-hidden": "true" }, el("span"));
    node.progText = el("p", { "class": "cf-empty" });
    node.classes = el("div", { "class": "cf-classes" });
    node.wait = el("p", { "class": "cf-empty" });
    node.assocs = el("div");
    node.aside = el("ul", { "class": "cf-list" });
    var right = el("div", { "class": "cf-card" }, [el("h4", { text: "Class diagram so far" }), node.prog, node.progText,
      node.classes, node.wait,
      el("h4", { text: "Relationships you can now draw" }), node.assocs,
      el("h4", { text: "Set aside, with reasons" }), node.aside]);

    root.appendChild(el("div", null, [node.title, node.help, el("div", { "class": "cf-wrap" }, [left, right])]));
  }

  /**
   * Select concept id (called when a phrase is clicked) and refresh the selection display.
   */
  function select(id) {
    state.sel = id;
    renderSel();
  }

  /**
   * Update the phrases (decided kind, selected, accessible label), the prompt text, and enable or disable the decision buttons.
   * Buttons are disabled when nothing is selected or the selected phrase is already decided.
   */
  function renderSel() {
    var id = state.sel;
    Object.keys(node.toks).forEach(function (k) {
      node.toks[k].forEach(function (t) {
        var d = state.dec[k];
        var cls = "cf-tok";
        if (d) cls += " cf-d-" + d.kind;
        if (k === id) cls += " cf-sel";
        t.b.setAttribute("class", cls);
        t.b.setAttribute("aria-pressed", String(k === id));
        t.b.setAttribute("aria-label", t.shown + (d ? ", decided: " + (d.kind === "reject" ? "set aside" : d.kind) : ", not yet decided"));
      });
    });
    var done = !!(id && state.dec[id]);
    if (!id) {
      node.pick.textContent = "Every phrase is decided.";
    } else if (done) {
      node.pick.textContent = "Selected: " + node.toks[id][0].shown + " (already decided). Pick another phrase.";
    } else {
      node.pick.textContent = "Selected: " + node.toks[id][0].shown + ". What is it?";
    }
    Object.keys(node.kb).forEach(function (k) { node.kb[k].disabled = !id || done; });
    node.owner.disabled = !id || done;
  }

  /**
   * Record a decision for concept id (how = "chosen" or "revealed"). A new class is added to the diagram order.
   */
  function apply(id, how) {
    var c = CON[id];
    state.dec[id] = { kind: c.kind, how: how };
    if (c.kind === "class") { state.order.push(c.cls); state.newCls = c.cls; } else { state.newCls = null; }
  }

  /**
   * Check the student's decision for the selected phrase. Wrong kind: a hint. Right kind but wrong owner class: a nudge.
   * Correct: record it, show the explanation and move to the next undecided phrase. Counts first-try successes.
   */
  function decide(kind) {
    var id = state.sel;
    if (!id || state.dec[id]) { node.out.textContent = "Select a phrase that is not yet decided."; return; }
    var c = CON[id];
    var needOwner = kind === "attr" || kind === "op";
    var owner = node.owner.value;
    if (needOwner && !owner) { node.out.textContent = "Choose the class it belongs to first, then press the button again."; return; }
    state.tries[id] = (state.tries[id] || 0) + 1;
    ctx.clear(node.out);
    if (kind !== c.kind) {
      node.out.appendChild(el("p", null, [el("span", { "class": "widget-bad", text: "Not quite. " }), HINT[kind]]));
      node.out.appendChild(el("p", { "class": "cf-empty", text: "Try another choice, or press Show the answer." }));
      return;
    }
    if (needOwner && owner !== c.owner) {
      node.out.appendChild(el("p", null, [el("span", { "class": "widget-bad", text: "Right kind, wrong class. " }),
        "Ask which class holds this information or has the knowledge needed to do this work."]));
      return;
    }
    if (state.tries[id] === 1) state.firstOk += 1;
    apply(id, "chosen");
    node.out.appendChild(el("p", null, [el("span", { "class": "widget-ok", text: "Correct. " }), c.why]));
    state.sel = nextUndecided(id);
    render();
  }

  /**
   * Show the answer for the selected phrase (counted as revealed), record it and move on.
   */
  function reveal() {
    var id = state.sel;
    if (!id || state.dec[id]) { node.out.textContent = "Select a phrase that is not yet decided."; return; }
    var c = CON[id];
    state.revealed += 1;
    apply(id, "revealed");
    ctx.clear(node.out);
    var what = c.kind === "class" ? "a class" : c.kind === "attr" ? "an attribute of " + c.owner :
      c.kind === "op" ? "an operation of " + c.owner : "set aside";
    node.out.appendChild(el("p", null, [el("b", { text: "Answer: " }), node.toks[id][0].shown + " is " + what + ". " + c.why]));
    state.sel = nextUndecided(id);
    render();
  }

  /**
   * Redraw the diagram side: progress bar, class boxes with their attributes and operations, items waiting for their class,
   * available relationships, and the set-aside list. Shows the summary when everything is decided.
   */
  function render() {
    renderSel();
    var n = decidedCount(), total = ORDER.length;
    node.prog.firstChild.style.width = Math.round(n / total * 100) + "%";
    node.progText.textContent = n + " of " + total + " phrases decided.";

    ctx.clear(node.classes);
    state.order.forEach(function (name) {
      var attrs = [], ops = [];
      ORDER.forEach(function (id) {
        var c = CON[id], d = state.dec[id];
        if (d && c.owner === name) { (c.kind === "attr" ? attrs : ops).push(c.show); }
      });
      var box = el("div", { "class": "cf-class" + (state.newCls === name ? " cf-new" : ""), role: "group", "aria-label": "Class " + name }, [
        el("p", { "class": "cf-cname", text: name }),
        el("ul", { "class": "cf-comp", "aria-label": "Attributes of " + name }, attrs.map(function (a) { return el("li", { text: a }); })),
        el("ul", { "class": "cf-comp", "aria-label": "Operations of " + name }, ops.map(function (o) { return el("li", { text: o }); }))]);
      node.classes.appendChild(box);
    });
    if (!state.order.length) node.classes.appendChild(el("p", { "class": "cf-empty", text: "No classes yet. Decide a phrase and watch the diagram grow." }));

    var waiting = [];
    ORDER.forEach(function (id) {
      var c = CON[id], d = state.dec[id];
      // The regex strips the leading "- " or "+ " visibility marker so the waiting list reads naturally.
      if (d && c.owner && state.order.indexOf(c.owner) < 0) waiting.push(c.show.replace(/^[-+] /, "") + " (" + c.owner + ")");
    });
    node.wait.textContent = waiting.length ? "Waiting for their class: " + waiting.join("; ") : "";

    ctx.clear(node.assocs);
    var any = false;
    ASSOCS.forEach(function (a) {
      if (state.order.indexOf(a.a) >= 0 && state.order.indexOf(a.b) >= 0) {
        any = true;
        node.assocs.appendChild(el("div", { "class": "cf-assoc" }, [el("span", { "class": "cf-nm", text: a.a }), el("span", { "class": "cf-m", text: a.am }),
          el("span", { "class": "cf-ln" }), el("span", { "class": "cf-m", text: a.bm }), el("span", { "class": "cf-nm", text: a.b })]));
        node.assocs.appendChild(el("p", { "class": "cf-says", text: a.says }));
      }
    });
    if (!any) node.assocs.appendChild(el("p", { "class": "cf-empty", text: "A relationship appears once both of its classes have been found." }));

    ctx.clear(node.aside);
    ORDER.forEach(function (id) {
      if (state.dec[id] && CON[id].kind === "reject") node.aside.appendChild(el("li", null, [el("b", { text: CON[id].short + ": " }), CON[id].why]));
    });
    if (!node.aside.firstChild) node.aside.appendChild(el("li", { text: "Nothing set aside yet." }));

    if (n === total) summary();
  }

  /**
   * Final message once every phrase is decided: totals, and a note on classes this one use case did not reveal.
   */
  function summary() {
    var classes = state.order.length;
    node.out.appendChild(el("p", null, [el("b", { text: "All phrases decided. " }),
      "You found " + classes + " classes from one use case, with " + state.firstOk + " first-try correct and " + state.revealed + " revealed."]));
    node.out.appendChild(el("p", { text: "Notice what this one description did not mention: Equipment, MaintenanceRecord, StaffMember, PersonalTrainer and PersonalTrainingSession. They come from other use cases and from brainstorming. A class model is finished only after every use case has been read." }));
  }

  // Start-up: create the initial state, build the page parts and draw them.
  state = fresh();
  build();
  render();
});
