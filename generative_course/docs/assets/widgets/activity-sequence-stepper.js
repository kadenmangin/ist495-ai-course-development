/*
 * activity-sequence-stepper.js: walk one use case through an activity diagram and a sequence diagram (IST 420, Week 7 Lecture A).
 *
 * What it teaches: the same use case (Pulse Fitness "Book a Class", with its two alternate flows) can be drawn as an activity diagram (swimlanes,
 * decisions, fork and join, merge) and as a sequence diagram (lifelines, messages, activation bars, alt fragments), and the two must agree with the
 * use case text and with each other.
 *
 * How a student uses it: choose a scenario (seats available, class full, membership not active), press Next step to walk the use case one step at a
 * time, and switch between the two diagrams at any step. A trace panel shows the use-case step, the activity element and the sequence messages together.
 * "Draft with a gap" hides the alternate flows in the sequence diagram so the consistency check can catch the missing messages. Nothing is fetched.
 *
 * Registration: ISTW.register("activity-sequence-stepper", function (root, ctx) {...}) runs when the page loads this file.
 */
/* Activity and sequence stepper (IST 420, Week 7 Lecture A).
   One Pulse Fitness use case, Book a Class, with its two alternate flows, is walked one step at a
   time. Each step lights the matching element in an activity diagram (swimlanes, decisions, fork and
   join, merge) or in a sequence diagram (lifelines, messages, activation bars, alt fragments), and a
   trace panel shows the use-case step, the activity element and the sequence messages side by side.
   The learner can switch views at any step, pick the scenario (seats available, class full, membership
   not active) and turn on a draft with a gap, in which the sequence diagram leaves the alternate flows
   out, to see how the consistency check catches it. Teaching logic only: nothing is fetched. */
ISTW.register("activity-sequence-stepper", function (root, ctx) {
  // Shortcuts to the host helpers: el builds HTML elements, svg builds SVG elements.
  var el = ctx.el, svg = ctx.svg;
  // A unique prefix for ids on this page (used for the arrowhead markers and form controls).
  var uid = ctx.uid("asw");
  // Widget styles (prefix asw-): diagram elements in three display states (off = not on this scenario's path, todo, done, now = current),
  // the fork/join bars, arrow styles, the trace panel rows and the highlight band for fragments.
  ctx.css("activity-sequence-stepper",
    ".asw-bar{display:flex;flex-wrap:wrap;gap:.5rem .9rem;align-items:center;margin:.5rem 0}" +
    ".asw-seg{display:inline-flex;gap:.3rem;flex-wrap:wrap}" +
    ".asw-step{font-size:.84rem;color:var(--muted);margin-left:auto}" +
    ".asw-plate{border:1px solid var(--line);border-radius:8px;background:var(--surface);padding:.3rem}" +
    ".asw-el.asw-off{opacity:.28}" +
    ".asw-shape{fill:var(--surface-2);stroke:var(--ink-soft);stroke-width:1.4}" +
    ".asw-solid{fill:var(--ink);stroke:var(--ink)}" +
    ".asw-edge{fill:none;stroke:var(--ink-soft);stroke-width:1.5}" +
    ".asw-edge.asw-dash{stroke-dasharray:6 4}" +
    ".asw-el.asw-done .asw-shape{fill:color-mix(in srgb,var(--accent) 12%,var(--surface-2));stroke:var(--accent)}" +
    ".asw-el.asw-done .asw-edge{stroke:var(--accent)}" +
    ".asw-el.asw-done .asw-solid{fill:var(--accent);stroke:var(--accent)}" +
    ".asw-el.asw-now .asw-shape{fill:color-mix(in srgb,var(--accent) 30%,var(--surface));stroke:var(--accent);stroke-width:2.6}" +
    ".asw-el.asw-now .asw-edge{stroke:var(--accent);stroke-width:3}" +
    ".asw-el.asw-now .asw-solid{fill:var(--accent);stroke:var(--accent)}" +
    ".asw-band{fill:var(--accent);opacity:0}" +
    ".asw-band.asw-on{opacity:.09}" +
    ".asw-mk{fill:none;stroke-width:1.5}" +
    ".asw-mk.cool{stroke:var(--ink-soft)}.asw-mk.hot{stroke:var(--accent)}" +
    ".asw-mkf.cool{fill:var(--ink-soft);stroke:var(--ink-soft)}.asw-mkf.hot{fill:var(--accent);stroke:var(--accent)}" +
    ".asw-gap{fill:var(--incorrect);font:12px \"Public Sans\",system-ui,sans-serif}" +
    ".asw-trace{display:grid;grid-template-columns:1fr;gap:.35rem;margin:.7rem 0 0}" +
    ".asw-row{border:1px solid var(--line);border-left:4px solid var(--line-strong);border-radius:8px;padding:.4rem .7rem;background:var(--surface-2)}" +
    ".asw-row.asw-cur{border-left-color:var(--accent);background:color-mix(in srgb,var(--accent) 9%,var(--surface))}" +
    ".asw-row.asw-bad{border-left-color:var(--incorrect);background:var(--incorrect-bg)}" +
    ".asw-row .asw-k{display:block;font-size:.7rem;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);font-weight:600}" +
    ".asw-row .asw-v{font-size:.88rem;color:var(--ink)}" +
    ".asw-check{display:flex;gap:.45rem;align-items:flex-start;font-size:.84rem;color:var(--ink-soft)}");

  // Everything below up to the state section is data describing the two diagrams and the scenarios.
  /* ---------------------------------------------------------------- model */
  // x position of each lifeline in the sequence diagram: Member, BookingService, ClassSession and Booking.
  var SX = { member: 80, svc: 250, cls: 440, bk: 620 };

  // AN = the nodes of the activity diagram. x, y = top-left corner (center for initial and final nodes and decisions),
  // w and h = width and height, l = label where | marks a line break.
  // Activity nodes. t: act (action), dec (decision or merge), bar, ini, fin.
  var AN = {
    init: { t: "ini", x: 100, y: 48 },
    sel: { t: "act", x: 20, y: 76, w: 160, h: 40, l: "Select a class and|request a booking" },
    ver: { t: "act", x: 220, y: 76, w: 140, h: 40, l: "Verify active|membership" },
    dm: { t: "dec", x: 290, y: 160, w: 96, h: 48 },
    renew: { t: "act", x: 570, y: 138, w: 120, h: 44, l: "Show renewal|prompt" },
    fin1: { t: "fin", x: 630, y: 218 },
    create: { t: "act", x: 220, y: 206, w: 140, h: 40, l: "Create booking|(Requested)" },
    cap: { t: "act", x: 220, y: 270, w: 140, h: 40, l: "Check class|capacity" },
    dc: { t: "dec", x: 290, y: 356, w: 96, h: 48 },
    wait: { t: "act", x: 570, y: 334, w: 120, h: 44, l: "Place booking|on waitlist" },
    wnote: { t: "act", x: 570, y: 400, w: 120, h: 44, l: "Send waitlist|notice" },
    conf: { t: "act", x: 220, y: 404, w: 140, h: 40, l: "Confirm the|booking" },
    fork: { t: "bar", x: 262, y: 468, w: 216 },
    add: { t: "act", x: 220, y: 496, w: 140, h: 40, l: "Add booking to|the roster" },
    send: { t: "act", x: 380, y: 496, w: 140, h: 40, l: "Send|confirmation" },
    join: { t: "bar", x: 262, y: 560, w: 216 },
    merge: { t: "dec", x: 290, y: 600, w: 48, h: 34 },
    read: { t: "act", x: 20, y: 580, w: 160, h: 40, l: "Read the outcome" },
    fin2: { t: "fin", x: 100, y: 650 }
  };
  // Activity edges: points, optional guard label.
  // AE = the arrows (edges) of the activity diagram: p = list of [x, y] points, g = optional guard label as [text, x, y, anchor].
  var AE = {
    e1: { p: [[100, 56], [100, 76]] },
    e2: { p: [[180, 96], [220, 96]] },
    e3: { p: [[290, 116], [290, 136]] },
    e4: { p: [[338, 160], [570, 160]], g: ["[membership not active]", 454, 153, "middle"] },
    e5: { p: [[630, 182], [630, 207]] },
    e6: { p: [[290, 184], [290, 206]], g: ["[membership active]", 298, 200, "start"] },
    e7: { p: [[290, 246], [290, 270]] },
    e8: { p: [[290, 310], [290, 332]] },
    e9: { p: [[338, 356], [570, 356]], g: ["[class full]", 454, 349, "middle"] },
    e10: { p: [[630, 378], [630, 400]] },
    e11: { p: [[290, 380], [290, 404]], g: ["[seats available]", 298, 398, "start"] },
    e12: { p: [[290, 444], [290, 468]] },
    e13: { p: [[290, 475], [290, 496]] },
    e14: { p: [[450, 475], [450, 496]] },
    e15: { p: [[290, 536], [290, 560]] },
    e16: { p: [[450, 536], [450, 560]] },
    e17: { p: [[290, 567], [290, 583]] },
    e18: { p: [[630, 444], [630, 600], [314, 600]] },
    e19: { p: [[266, 600], [180, 600]] },
    e20: { p: [[100, 620], [100, 639]] }
  };
  // Sequence messages. k: sync, reply, async. lab: [text, x, anchor]
  // SM = the messages of the sequence diagram: k = kind (sync call, reply or async), p = points of the arrow,
  // lab = [text, x, text anchor, y] for the label.
  var SM = {
    m1: { k: "sync", p: [[80, 104], [244, 104]], lab: ["requestBooking()", 162, "middle", 98] },
    m2: { k: "sync", p: [[266, 138], [294, 138], [294, 158], [266, 158]], lab: ["isMembershipActive()", 300, "start", 152] },
    m3: { k: "reply", p: [[256, 224], [565, 224]], lab: ["«create»", 276, "start", 218] },
    m4: { k: "sync", p: [[256, 266], [434, 266]], lab: ["checkCapacity()", 345, "middle", 260] },
    m5: { k: "reply", p: [[434, 292], [256, 292]], lab: ["hasSpace", 345, "middle", 286] },
    m6: { k: "sync", p: [[256, 350], [614, 350]], lab: ["confirm()", 276, "start", 344] },
    m7: { k: "sync", p: [[256, 384], [434, 384]], lab: ["addBooking(b)", 345, "middle", 378] },
    m8: { k: "sync", p: [[244, 420], [82, 420]], lab: ["notifyConfirmed()", 163, "middle", 414] },
    m9: { k: "sync", p: [[256, 480], [614, 480]], lab: ["waitlist()", 276, "start", 474] },
    m10: { k: "reply", p: [[614, 504], [256, 504]], lab: ["position", 276, "start", 498] },
    m11: { k: "sync", p: [[244, 536], [82, 536]], lab: ["notifyWaitlisted()", 163, "middle", 530] },
    m12: { k: "sync", p: [[244, 612], [82, 612]], lab: ["promptRenewal()", 163, "middle", 606] }
  };
  // The messages that belong to the alternate flows. When the "draft with a gap" option is on these messages are hidden.
  var GAPSET = { m9: 1, m10: 1, m11: 1, m12: 1 };
  // BANDS = shaded rectangles for the alt fragments and their operands (x, y, w, h); m lists the messages inside, so the band lights up once one of them is reached.
  // Operand bands (sequence): y range and the messages inside.
  var BANDS = [
    { x: 30, y: 176, w: 670, h: 396, m: ["m3", "m4", "m5", "m6", "m7", "m8", "m9", "m10", "m11"] },
    { x: 30, y: 572, w: 670, h: 74, m: ["m12"] },
    { x: 50, y: 312, w: 634, h: 134, m: ["m6", "m7", "m8"] },
    { x: 50, y: 446, w: 634, h: 108, m: ["m9", "m10", "m11"] }
  ];

  /**
   * Build one step ("beat") of the walk-through.
   * uc = the use-case step text; an, ae = activity nodes and edges lit in this step; at = description of what lights up in the activity diagram;
   * sm = sequence messages lit; st = description for the sequence diagram; sayA, sayS = explanations for the activity and sequence views;
   * o = options {alt: step belongs to an alternate flow, end: last step}. Returns the beat object.
   */
  function beat(uc, an, ae, at, sm, st, sayA, sayS, o) {
    o = o || {};
    return { uc: uc, an: an, ae: ae, at: at, sm: sm, st: st, sayA: sayA, sayS: sayS, alt: !!o.alt, end: !!o.end };
  }
  // Steps shared by several scenarios: B0 (request a booking), B1 (verify the membership) and B2 (create the booking and check capacity).
  var B0 = beat("Step 1. The member selects a class session and requests a booking.",
    ["init", "sel"], ["e1", "e2"], "Initial node, then the action Select a class and request a booking in the Member lane.",
    ["m1"], "requestBooking() from :Member to :BookingService.",
    "The flow starts at the initial node. The first action sits in the Member lane because the member performs it, and the arrow that crosses into the system lane is the hand-off.",
    "Time runs downward. The first arrow is the member's request. It is a synchronous call, so the arrowhead is filled and the :BookingService lifeline gets an activation bar for as long as it is working.");
  var B1 = beat("Step 2. The system verifies that the membership is active.",
    ["ver", "dm"], ["e3", "e6"], "Action Verify active membership, then a decision; the guard [membership active] is taken.",
    ["m2"], "Self message isMembershipActive() on :BookingService, with a nested activation bar.",
    "A decision node has one flow in and several out, each with a guard. For one booking attempt exactly one guard is true, so one token leaves.",
    "The service calls itself to check the membership, drawn as a small loop with a nested activation bar. The branching is drawn by the alt fragment, which starts with the next message.");
  var B2 = beat("Step 3. The system creates a booking (status Requested) and checks the session's capacity.",
    ["create", "cap"], ["e7"], "Actions Create booking (Requested) and Check class capacity, in order.",
    ["m3", "m4", "m5"], "A create message makes :Booking, then checkCapacity() to :ClassSession and its hasSpace reply.",
    "Two plain actions in order. The word Requested names the Booking's state, which ties this diagram to the Booking state machine in Lecture 7B.",
    "The create message is dashed with an open head and ends at the top of the new lifeline, so :Booking begins here. The capacity check is a synchronous call with a dashed reply, and that reply is the answer the next branch depends on.");
  // Builder for the shared closing step (merge, read the outcome, final node). uc = step text, edges = which arrows light up,
  // sayA = explanation for the activity view. The third parameter (post) is not used.
  var BEND = function (uc, edges, post, sayA) {
    return beat(uc, ["merge", "read", "fin2"], edges, "Merge, action Read the outcome in the Member lane, then the activity final node.",
      [], "No new message. The last arrow already delivered the outcome to :Member.", sayA,
      "The interaction simply ends when its last message has been sent. No symbol is needed, and the lifelines carry on. A destroy cross would appear only if an object were deleted.", { end: true });
  };

  // The three scenarios: ok (seats available, main flow), full (alternate flow 3a, class full) and lapsed (alternate flow 2a, membership not active).
  // Each has a label and a list of beats.
  var SCEN = {
    ok: {
      label: "Seats available (main flow)",
      beats: [B0, B1, B2,
        beat("Step 4. Seats are available, so the system confirms the booking (status Confirmed).",
          ["dc", "conf"], ["e8", "e11"], "Decision on capacity; the guard [seats available] is taken; action Confirm the booking.",
          ["m6"], "Inner alt operand [seats available]: confirm() sent to :Booking.",
          "The second decision offers [seats available] and [class full]. The guards must not overlap and must cover every case, so one and only one token continues.",
          "The alt fragment draws the same decision as a box. The guard sits in the operand, and only the operand whose guard holds runs."),
        beat("Step 5. The system adds the booking to the session roster and sends the confirmation, in either order.",
          ["fork", "add", "send", "join"], ["e12", "e13", "e14", "e15", "e16"], "Fork bar, then Add booking to the roster and Send confirmation in parallel, then a join bar.",
          ["m7", "m8"], "addBooking(b) to :ClassSession, then notifyConfirmed() to :Member.",
          "The fork starts both actions at once and the join waits for both. The diagram says the order does not matter and neither action blocks the other.",
          "A plain sequence diagram has to draw one message above the other, so it picks an order. To say either order, or at the same time, wrap the two in a par fragment. The content agrees with the activity diagram, but the sequence diagram is more specific."),
        BEND("Step 6. The member reads the outcome. Postcondition: the booking is Confirmed and on the roster.", ["e17", "e19", "e20"], "",
          "The merge lets the single arriving token continue. A join here would wait forever for a second token that never comes. The activity final node ends the whole activity.")]
    },
    full: {
      label: "Class full (alternate flow 3a)",
      beats: [B0, B1, B2,
        beat("3a. The class is full, so the system places the booking on the waitlist (status Waitlisted).",
          ["dc", "wait"], ["e8", "e9"], "Decision on capacity; the guard [class full] is taken; action Place booking on waitlist.",
          ["m9", "m10"], "Inner alt operand [class full]: waitlist() to :Booking and its position reply.",
          "This is alternate flow 3a. It is a guarded branch off the decision, and the diagram needs it because the use case has it.",
          "The same alternate flow is the second operand of the inner alt. The [seats available] operand is skipped in this scenario.", { alt: true }),
        beat("3a, continued. The system sends the member a waitlist notice with their position.",
          ["wnote"], ["e10"], "Action Send waitlist notice.",
          ["m11"], "notifyWaitlisted() to :Member.",
          "The notice is a separate action on the waitlist branch, so a reader can see the member is told.",
          "One more message, still inside the [class full] operand, arriving at :Member.", { alt: true }),
        BEND("Step 6. The member reads the outcome. Postcondition: the booking is Waitlisted.", ["e18", "e19", "e20"], "",
          "Both branches reach the same merge. A merge fits because only one of the two paths is ever taken.")]
    },
    lapsed: {
      label: "Membership not active (alternate flow 2a)",
      beats: [B0,
        beat("Step 2. The system verifies that the membership is active.",
          ["ver", "dm"], ["e3", "e4"], "Action Verify active membership, then the decision; the guard [membership not active] is taken.",
          ["m2"], "Self message isMembershipActive(), the same message as in the main flow.",
          "The verification and the decision look the same as before. Only the guard that is true has changed, and the token leaves by the other branch.",
          "The self message is identical to the main flow. Which operand of the outer alt runs depends on its result, drawn on the next message."),
        beat("2a. The membership is not active: the system shows a renewal prompt and the use case ends. No booking is created.",
          ["renew", "fin1"], ["e5"], "Action Show renewal prompt, then an activity final node.",
          ["m12"], "Outer alt operand [membership not active]: promptRenewal() to :Member.",
          "This path ends at its own activity final node. No Booking object ever exists here, so there is no state to record.",
          "Notice what is absent: there is no create message in this operand. The :Booking lifeline never starts in this scenario, which matches the postcondition that no booking exists.", { alt: true, end: true })]
    }
  };

  // st = widget state: view (act or seq), scen = scenario key, i = current step index, gap = draft with a gap switched on.
  // actEls and seqEls map ids to the drawn SVG groups; bands, placeholders and bookingGroup are other drawn parts that render() restyles.
  /* ---------------------------------------------------------------- state */
  var st = { view: "act", scen: "ok", i: 0, gap: false };
  var actEls = {}, seqEls = {}, bands = [], placeholders = [], bookingGroup = null;

  // Create the page parts: title, help, the view switch, scenario drop-down, Back, Next and Restart buttons, the gap checkbox and the three-row trace panel.
  /* ----------------------------------------------------------------- DOM */
  var title = el("p", { "class": "widget-title", text: "Book a Class, one step at a time" });
  var help = el("p", { "class": "widget-help", text: "Pick a scenario, press Next to walk the use case, and switch between the activity diagram and the sequence diagram at any step. The panel above the diagram shows the same step in all three artifacts." });
  var out = el("div", { "class": "widget-out", "aria-live": "polite" });
  var step = el("span", { "class": "asw-step" });

  var btnAct = ctx.button("Activity diagram", function () { setView("act"); }, { "aria-pressed": "true" });
  var btnSeq = ctx.button("Sequence diagram", function () { setView("seq"); }, { "aria-pressed": "false" });
  var scenId = uid + "-scen";
  var sel = el("select", { id: scenId });
  Object.keys(SCEN).forEach(function (k) { sel.appendChild(el("option", { value: k, text: SCEN[k].label })); });
  sel.addEventListener("change", function () { st.scen = sel.value; st.i = 0; render(); });
  var btnBack = ctx.button("Back", function () { if (st.i > 0) { st.i--; } render(); });
  var btnNext = ctx.button("Next step", function () { if (st.i < SCEN[st.scen].beats.length - 1) { st.i++; } render(); });
  var btnReset = ctx.button("Restart", function () { st.i = 0; render(); });
  var gapId = uid + "-gap";
  var gapBox = el("input", { type: "checkbox", id: gapId });
  gapBox.addEventListener("change", function () { st.gap = gapBox.checked; render(); });

  var bar1 = el("div", { "class": "widget-controls" }, [
    el("div", { "class": "asw-seg", role: "group", "aria-label": "Diagram view" }, [btnAct, btnSeq]),
    el("label", { "for": scenId }, ["Scenario", sel])
  ]);
  var bar2 = el("div", { "class": "asw-bar" }, [btnBack, btnNext, btnReset, step]);
  var chk = el("label", { "class": "asw-check", "for": gapId }, [gapBox,
    el("span", { text: "Draft with a gap: leave the alternate flows out of the sequence diagram, then see whether the check catches it." })]);

  var plate = el("div", { "class": "asw-plate" });
  var rowUC = el("div", { "class": "asw-row" }), rowAct = el("div", { "class": "asw-row" }), rowSeq = el("div", { "class": "asw-row" });
  // The trace panel shows the same step in three artifacts side by side: the use-case text, the activity diagram and the sequence diagram.
  var trace = el("div", { "class": "asw-trace" }, [rowUC, rowAct, rowSeq]);

  root.appendChild(el("div", null, [title, help, bar1, bar2, chk, trace, out, plate]));

  // Drawing helpers and the two diagram builders. Both diagrams are drawn once at start-up and then only restyled.
  /* ------------------------------------------------------------ drawing */
  /**
   * Add four arrowhead markers to the SVG defs: open or filled (o, f) in a cool (idle) or hot (highlighted) color.
   */
  function markers(defs) {
    var specs = [["o", "asw-mk", "M1 1L11 6L1 11"], ["f", "asw-mkf", "M1 1L11 6L1 11Z"]];
    specs.forEach(function (s) {
      ["cool", "hot"].forEach(function (c) {
        var m = svg("marker", { id: uid + "-" + s[0] + "-" + c, viewBox: "0 0 12 12", refX: 11, refY: 6, markerWidth: 11, markerHeight: 11, markerUnits: "userSpaceOnUse", orient: "auto-start-reverse" });
        m.appendChild(svg("path", { "class": s[1] + " " + c, d: s[2] }));
        defs.appendChild(m);
      });
    });
  }
  /**
   * Return the url(#id) reference to the right arrowhead: filled for sync calls, open otherwise, hot when highlighted.
   */
  function mk(kind, hot) { return "url(#" + uid + "-" + (kind === "sync" ? "f" : "o") + "-" + (hot ? "hot" : "cool") + ")"; }
  /**
   * Add a text label s to parent at (x, y). Optional class, text anchor (default middle), font size (default 13) and weight. Returns the element.
   */
  function txt(parent, s, x, y, cls, anchor, size, weight) {
    var st2 = "font-size:" + (size || 13) + "px;" + (weight ? "font-weight:" + weight + ";" : "");
    var t = svg("text", { "class": cls || "dg-text", x: x, y: y, "text-anchor": anchor || "middle", style: st2 });
    t.textContent = s;
    parent.appendChild(t);
    return t;
  }
  /**
   * Turn a list of [x, y] points into an SVG path string: move to the first point, then line to each next point.
   */
  function pathD(pts) { return "M" + pts.map(function (p) { return p[0] + " " + p[1]; }).join(" L"); }

  /**
   * Draw the activity diagram once: two swimlanes (Member and Booking system), every arrow in AE and every node in AN.
   * Node shapes: ini = filled circle, fin = ringed circle, bar = filled bar (fork or join), dec = diamond, act = rounded rectangle with text.
   * Returns the SVG element.
   */
  function drawAct() {
    actEls = {};
    var s = svg("svg", { viewBox: "0 0 720 676", role: "img", "aria-label": "Activity diagram for Book a Class with a Member lane and a Booking system lane" });
    var defs = svg("defs"); markers(defs); s.appendChild(defs);
    s.appendChild(svg("rect", { "class": "dg-lane", x: 10, y: 8, width: 180, height: 660 }));
    s.appendChild(svg("rect", { "class": "dg-lane-head", x: 10, y: 8, width: 180, height: 24 }));
    txt(s, "Member", 100, 25, "dg-text", "middle", 13, 700);
    s.appendChild(svg("rect", { "class": "dg-lane", x: 190, y: 8, width: 520, height: 660 }));
    s.appendChild(svg("rect", { "class": "dg-lane-head", x: 190, y: 8, width: 520, height: 24 }));
    txt(s, "Booking system (PBMS)", 450, 25, "dg-text", "middle", 13, 700);
    txt(s, "fork: both start", 496, 474, "dg-muted", "start", 12);
    txt(s, "join: waits for both", 496, 568, "dg-muted", "start", 12);
    txt(s, "merge: whichever path arrives continues", 306, 636, "dg-muted", "start", 12);
    Object.keys(AE).forEach(function (id) {
      var e = AE[id], g = svg("g", { "class": "asw-el asw-todo" });
      var p = svg("path", { "class": "asw-edge", d: pathD(e.p), "marker-end": mk("open", false) });
      g.appendChild(p); g._p = p; g._kind = "open";
      if (e.g) txt(g, e.g[0], e.g[1], e.g[2], "dg-text", e.g[3], 12);
      s.appendChild(g); actEls[id] = g;
    });
    Object.keys(AN).forEach(function (id) {
      var n = AN[id], g = svg("g", { "class": "asw-el asw-todo" });
      if (n.t === "ini") g.appendChild(svg("circle", { "class": "asw-solid", cx: n.x, cy: n.y, r: 8 }));
      else if (n.t === "fin") {
        g.appendChild(svg("circle", { "class": "asw-shape", cx: n.x, cy: n.y, r: 11 }));
        g.appendChild(svg("circle", { "class": "asw-solid", cx: n.x, cy: n.y, r: 6.5 }));
      } else if (n.t === "bar") g.appendChild(svg("rect", { "class": "asw-solid", x: n.x, y: n.y, width: n.w, height: 7, rx: 2 }));
      else if (n.t === "dec") g.appendChild(svg("path", { "class": "asw-shape", d: "M" + n.x + " " + (n.y - n.h / 2) + "L" + (n.x + n.w / 2) + " " + n.y + "L" + n.x + " " + (n.y + n.h / 2) + "L" + (n.x - n.w / 2) + " " + n.y + "Z" }));
      else {
        g.appendChild(svg("rect", { "class": "asw-shape", x: n.x, y: n.y, width: n.w, height: n.h, rx: n.h / 2.4 }));
        var parts = n.l.split("|");
        parts.forEach(function (ln, i) { txt(g, ln, n.x + n.w / 2, n.y + n.h / 2 + 5 + (i - (parts.length - 1) / 2) * 15, "dg-text", "middle", 13); });
      }
      s.appendChild(g); actEls[id] = g;
    });
    return s;
  }

  /**
   * Draw the sequence diagram once: lifelines with heads, the :Booking lifeline (which starts late, at the create message), the alt fragments,
   * activation bars, hidden gap placeholder text and every message in SM. Returns the SVG element.
   */
  function drawSeq() {
    seqEls = {}; bands = []; placeholders = [];
    var s = svg("svg", { viewBox: "0 0 720 668", role: "img", "aria-label": "Sequence diagram for Book a Class with Member, BookingService, ClassSession and Booking lifelines" });
    var defs = svg("defs"); markers(defs); s.appendChild(defs);
    BANDS.forEach(function (b) {
      var r = svg("rect", { "class": "asw-band", x: b.x, y: b.y, width: b.w, height: b.h });
      s.appendChild(r); bands.push({ el: r, m: b.m });
    });
    /**
     * Draw a lifeline head: a box of width w centered on x at height y with a label. Returns the SVG group.
     */
    function head(x, label, w, y) {
      var g = svg("g");
      g.appendChild(svg("rect", { "class": "dg-box", x: x - w / 2, y: y, width: w, height: 30, rx: 4 }));
      txt(g, label, x, y + 20, "dg-text", "middle", 13, 600);
      return g;
    }
    txt(s, "«actor»", SX.member, 36, "dg-muted", "middle", 11);
    [["member", ":Member", 100], ["svc", ":BookingService", 140], ["cls", ":ClassSession", 120]].forEach(function (a) {
      s.appendChild(head(SX[a[0]], a[1], a[2], 44));
      s.appendChild(svg("line", { "class": "dg-dash", x1: SX[a[0]], y1: 74, x2: SX[a[0]], y2: 644 }));
    });
    bookingGroup = svg("g", { "class": "asw-el" });
    bookingGroup.appendChild(head(SX.bk, ":Booking", 110, 209));
    bookingGroup.appendChild(svg("line", { "class": "dg-dash", x1: SX.bk, y1: 239, x2: SX.bk, y2: 644 }));
    s.appendChild(bookingGroup);
    // Alt fragments: the outer one (membership active or not) and the inner one (seats available or class full), each drawn with a pentagon tab
    // showing the operator and guard; dashed lines separate the operands.
    // fragments
    /**
     * Draw one fragment box at (x, y) with size w by h, an operator tab (such as alt) and a guard text.
     */
    function frag(x, y, w, h, op, guard) {
      s.appendChild(svg("rect", { "class": "dg-fragment", x: x, y: y, width: w, height: h }));
      s.appendChild(svg("path", { "class": "dg-box", d: "M" + x + " " + y + "h46v16l-8 8h-38z" }));
      txt(s, op, x + 22, y + 15, "dg-text", "middle", 11, 700);
      txt(s, "[" + guard + "]", x + 56, y + 15, "dg-muted", "start", 11);
    }
    frag(30, 176, 670, 470, "alt", "membership active");
    frag(50, 312, 634, 242, "alt", "seats available");
    s.appendChild(svg("line", { "class": "dg-dash", x1: 50, y1: 446, x2: 684, y2: 446 }));
    txt(s, "[class full]", 96, 462, "dg-muted", "start", 11);
    s.appendChild(svg("line", { "class": "dg-dash", x1: 30, y1: 572, x2: 700, y2: 572 }));
    txt(s, "[membership not active]", 96, 588, "dg-muted", "start", 11);
    // Activation bars: [center x, top y, bottom y, width]. The second one (offset by 6) is the nested bar for the self message.
    // activations
    [[SX.svc, 104, 638, 12], [SX.svc + 6, 138, 158, 10], [SX.cls, 266, 292, 12], [SX.cls, 384, 402, 12], [SX.bk, 350, 368, 12], [SX.bk, 480, 504, 12]].forEach(function (a) {
      s.appendChild(svg("rect", { "class": "dg-box", x: a[0] - a[3] / 2, y: a[1], width: a[3], height: a[2] - a[1] }));
    });
    // Red notes shown only in the draft-with-a-gap mode where alternate flows are missing from the sequence diagram. An empty text entry is skipped.
    // gap placeholders
    [[300, 500, "(left out of this draft)"], [300, 530, ""], [100, 606, "(left out of this draft)"]].forEach(function (p) {
      if (!p[2]) return;
      var t = txt(s, p[2], p[0], p[1], "asw-gap", "start", 12); t.setAttribute("style", "display:none"); placeholders.push(t);
    });
    // One group per message: an arrow (dashed for replies) with its label.
    // messages
    Object.keys(SM).forEach(function (id) {
      var m = SM[id], g = svg("g", { "class": "asw-el asw-todo" });
      var p = svg("path", { "class": "asw-edge" + (m.k === "reply" ? " asw-dash" : ""), d: pathD(m.p), "marker-end": mk(m.k, false) });
      g.appendChild(p); g._p = p; g._kind = m.k;
      txt(g, m.lab[0], m.lab[1], m.lab[3], "dg-text", m.lab[2], 12);
      s.appendChild(g); seqEls[id] = g;
    });
    return s;
  }
  // Both diagrams are built once here and swapped into the plate by render().
  var actSvg = drawAct(), seqSvg = drawSeq();

  // Rendering: restyle the diagrams and refresh the trace panel for the current step.
  /* ------------------------------------------------------------ rendering */
  /**
   * Give a drawn element (group g) the display state off, todo, done or now, and switch its arrowhead to the highlighted one when done or now.
   */
  function setState(g, state) {
    g.setAttribute("class", "asw-el asw-" + state);
    if (g._p) g._p.setAttribute("marker-end", mk(g._kind, state === "now" || state === "done"));
  }
  /**
   * Fill one trace row with a small heading (key) and text; cls is an optional extra style (current or bad).
   */
  function row(node, key, text, cls) {
    ctx.clear(node);
    node.setAttribute("class", "asw-row" + (cls ? " " + cls : ""));
    node.appendChild(el("span", { "class": "asw-k", text: key }));
    node.appendChild(el("span", { "class": "asw-v", text: text }));
  }
  /**
   * Switch between the activity (act) and sequence (seq) views and redraw.
   */
  function setView(v) {
    st.view = v;
    btnAct.setAttribute("aria-pressed", String(v === "act"));
    btnSeq.setAttribute("aria-pressed", String(v === "seq"));
    render();
  }
  /**
   * Redraw for the current scenario and step. Elements in earlier steps are "done", elements in the current step are "now",
   * elements later in the scenario are "todo" and elements not on this scenario's path are "off". Then update the fragment bands, the trace rows,
   * the step counter, the buttons and the explanation (including the gap warning).
   */
  function render() {
    var sc = SCEN[st.scen], beats = sc.beats, b = beats[st.i];
    var onPath = {}, i, k;
    beats.forEach(function (bb) { bb.an.concat(bb.ae, bb.sm).forEach(function (id) { onPath[id] = true; }); });
    var cur = {}, done = {};
    beats.forEach(function (bb, idx) {
      bb.an.concat(bb.ae, bb.sm).forEach(function (id) { if (idx < st.i) done[id] = true; else if (idx === st.i) cur[id] = true; });
    });
    Object.keys(actEls).forEach(function (id) { setState(actEls[id], cur[id] ? "now" : done[id] ? "done" : onPath[id] ? "todo" : "off"); });
    Object.keys(seqEls).forEach(function (id) {
      var gone = st.gap && GAPSET[id];
      seqEls[id].style.display = gone ? "none" : "";
      setState(seqEls[id], cur[id] ? "now" : done[id] ? "done" : onPath[id] ? "todo" : "off");
    });
    var bookingUsed = beats.some(function (bb) { return bb.sm.indexOf("m3") >= 0; });
    bookingGroup.setAttribute("class", "asw-el " + (bookingUsed ? "asw-todo" : "asw-off"));
    bands.forEach(function (bd) {
      var lit = bd.m.some(function (id) { return (cur[id] || done[id]) && !(st.gap && GAPSET[id]); });
      bd.el.setAttribute("class", "asw-band" + (lit ? " asw-on" : ""));
    });
    placeholders.forEach(function (p, idx) { p.setAttribute("style", st.gap ? "font-size:12px" : "display:none"); });

    ctx.clear(plate);
    plate.appendChild(st.view === "act" ? actSvg : seqSvg);

    // A gap shows when the sequence view is open, the draft-with-a-gap option is on and this step belongs to an alternate flow.
    var gapHere = st.view === "seq" && st.gap && b.alt;
    row(rowUC, "Use-case description", b.uc, "");
    row(rowAct, "Activity diagram", b.at, st.view === "act" ? "asw-cur" : "");
    row(rowSeq, "Sequence diagram", gapHere ? "No message found for this step in the draft." : b.st, gapHere ? "asw-bad" : (st.view === "seq" ? "asw-cur" : ""));
    step.textContent = "Step " + (st.i + 1) + " of " + beats.length;
    btnBack.disabled = st.i === 0;
    btnNext.disabled = st.i === beats.length - 1;

    ctx.clear(out);
    if (gapHere) {
      out.appendChild(el("b", { "class": "widget-bad", text: "Gap found. " }));
      out.appendChild(document.createTextNode("The use case and the activity diagram both have this alternate flow, but this draft of the sequence diagram has no message for it. Fix: add the operand to the alt fragment, or draw a second sequence diagram for the scenario."));
    } else if (st.gap && b.alt && st.view === "act") {
      out.appendChild(el("b", { "class": "widget-ok", text: "Activity view. " }));
      out.appendChild(document.createTextNode(b.sayA + " Now switch to the sequence view: in this draft the same step has no message, so the two diagrams disagree."));
    } else {
      out.appendChild(el("b", { "class": "widget-ok", text: (st.view === "act" ? "Activity view. " : "Sequence view. ") }));
      out.appendChild(document.createTextNode(st.view === "act" ? b.sayA : b.sayS));
    }
  }
  // Draw the first step.
  render();
});
