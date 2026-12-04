/* Activity and sequence stepper (IST 420, Week 7 Lecture A).
   One Pulse Fitness use case, Cancel a Booking, drawn twice: as an activity diagram with swimlanes and
   as a sequence diagram. The learner picks one of four scenarios and steps through it. Every step lights the
   same moment in both diagrams, so the link between an action and the messages behind it is visible. Parts
   the scenario never reaches stay faint, which shows that a diagram describes every path while one run
   follows one path. At the decisions the learner can predict the branch before it is revealed.
   Teaching logic only: nothing is fetched, nothing is stored, no schedule facts are used. */
ISTW.register("activity-sequence-stepper", function (root, ctx) {
  var el = ctx.el, svg = ctx.svg;
  var id = ctx.uid("ast");
  ctx.css("ast",
    ".ast-row{display:flex;flex-wrap:wrap;gap:.4rem .6rem;align-items:center;margin:.45rem 0}" +
    ".ast-row .ast-lab{font-size:.84rem;color:var(--ink-soft)}" +
    ".ast-row select{max-width:100%}" +
    ".ast-views{display:flex;flex-wrap:wrap;gap:.6rem;margin:.5rem 0}" +
    ".ast-view{flex:1 1 20rem;min-width:0}" +
    ".ast-view[hidden]{display:none}" +
    ".ast-view svg{display:block;width:100%;height:auto;max-width:34rem;margin:0 auto}" +
    ".ast-cap{font-size:.75rem;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);margin:0 0 .2rem;text-align:center}" +
    ".ast-lane{fill:var(--surface);stroke:var(--line-strong);stroke-width:1.1}" +
    ".ast-lanehead{fill:var(--surface-2);stroke:var(--line-strong);stroke-width:1.1}" +
    ".ast-t{fill:var(--ink);font-size:11.5px;font-family:inherit}" +
    ".ast-tb{fill:var(--ink);font-size:11.5px;font-weight:700;font-family:inherit}" +
    ".ast-m{fill:var(--muted);font-size:10.5px;font-family:inherit}" +
    ".ast-n{fill:var(--surface-2);stroke:var(--ink-soft);stroke-width:1.3}" +
    ".ast-dot{fill:var(--ink);stroke:var(--ink)}" +
    ".ast-ring{fill:var(--surface);stroke:var(--ink);stroke-width:1.3}" +
    ".ast-e{fill:none;stroke:var(--ink-soft);stroke-width:1.3}" +
    ".ast-dash{stroke-dasharray:5 4}" +
    ".ast-fr{fill:none;stroke:var(--ink-soft);stroke-width:1.2}" +
    ".ast-tag{fill:var(--surface-2);stroke:var(--ink-soft);stroke-width:1.1}" +
    ".ast-note{fill:var(--partial-bg);stroke:var(--partial);stroke-width:1.1}" +
    ".ast-life{stroke:var(--ink-soft);stroke-width:1.2;stroke-dasharray:5 4}" +
    ".ast-on .ast-fut{opacity:.38}" +
    ".ast-g.ast-done .ast-n,.ast-g.ast-done .ast-tag{fill:color-mix(in srgb,var(--accent) 12%,var(--surface));stroke:var(--accent)}" +
    ".ast-g.ast-done .ast-e,.ast-g.ast-done .ast-fr{stroke:var(--accent)}" +
    ".ast-g.ast-now .ast-n,.ast-g.ast-now .ast-tag{fill:color-mix(in srgb,var(--accent) 32%,var(--surface));stroke:var(--accent);stroke-width:2.6}" +
    ".ast-g.ast-now .ast-e,.ast-g.ast-now .ast-fr{stroke:var(--accent);stroke-width:2.6}" +
    ".ast-g.ast-now .ast-dot{fill:var(--accent);stroke:var(--accent)}" +
    ".ast-g.ast-skip{opacity:.45}" +
    ".ast-g.ast-skip .ast-fr{stroke-dasharray:2 4}" +
    ".ast-ask{margin:.5rem 0 0;padding:.5rem .8rem;border:1px dashed var(--line-strong);border-radius:8px;font-size:.88rem;color:var(--ink-soft)}" +
    ".ast-ask[hidden]{display:none}" +
    ".ast-ask p{margin:.15rem 0 .4rem}" +
    ".ast-ask .ast-ans{margin:.4rem 0 0}" +
    ".ast-step{font-size:.84rem;color:var(--muted)}" +
    ".ast-out p{margin:.3rem 0}");

  /* ---------------------------------------------------------------- scenarios --- */
  var SCN = [
    { name: "Confirmed booking, class is full, a member is waiting", key: "A" },
    { name: "Confirmed booking, nobody is waiting", key: "B" },
    { name: "Waitlisted booking is cancelled", key: "C" },
    { name: "Confirmed booking, but the class has started", key: "D" }
  ];

  function S(n, e, m, fr, sk, a, s, ask) {
    return { n: n, e: e, m: m, fr: fr || [], sk: sk || [], a: a, s: s, ask: ask || null };
  }
  var YES = ["Yes: it is cancellable", "No: refuse"];

  function common(scn) {
    var st = [];
    st.push(S(["S", "A1"], ["e1"], ["m1"], [], [],
      "The activity starts and the member chooses Cancel on a booking. The action sits in the Member lane because the member does it.",
      "The same moment is the first message, from the actor to the screen. Time runs down the page, so this arrow comes first."));
    st.push(S(["A2"], ["e2"], ["m2"], [], [],
      "The system checks that the booking can be cancelled. That is one action, in the PBMS lane.",
      "The check becomes a call, cancel(now), sent to the Booking. The Booking knows its own status and the class start time, so it is the right object to ask."));
    return st;
  }

  function build(k) {
    var st = common(k), q = "Which flow leaves the cancellable? decision in this scenario?";
    if (k === "D") {
      st.push(S(["D1"], ["e3"], [], ["altElse"], [],
        "The decision node asks: cancellable? The booking is Confirmed and the class has already started, so the answer is no.",
        "The same decision is the alt fragment. This run takes the else operand, the second half of the box.",
        { q: q, opts: YES, ans: 1, why: "A Confirmed booking can be cancelled only before the class starts. The guard fails, so the no flow is taken." }));
      st.push(S(["R1"], ["e4"], ["m10", "m11"], ["altElse"], [],
        "Refuse and say why. Nothing is changed: the booking is still Confirmed and the seat is still held.",
        "The Booking replies refused(reason) and the screen shows the reason to the member. That is two messages for one action."));
      st.push(S(["F1"], ["e5"], [], [], [],
        "The activity final node ends the whole activity. The refusal path has no later steps.",
        "The interaction simply stops. Nothing more is drawn because nothing more happens."));
      return st;
    }
    var why3 = k === "C"
      ? "A Waitlisted booking holds no seat, so it can be cancelled at any time in this model. The guard is true."
      : "A Confirmed booking before the class starts passes the guard, so the yes flow is taken.";
    st.push(S(["D1"], ["e3"], [], ["alt"], [],
      "The decision node asks: cancellable? " + (k === "C" ? "The booking is Waitlisted, which can always be cancelled, so the answer is yes." : "The booking is Confirmed and the class has not started, so the answer is yes."),
      "The alt fragment holds the same decision. Its first operand, guard cancellable, is the yes path.",
      { q: q, opts: YES, ans: 0, why: why3 }));
    st.push(S(["A3"], ["e6"], ["m3", "m4"], ["alt"], [],
      "Set booking to Cancelled. Next lecture shows this as a state change: Confirmed or Waitlisted to Cancelled, on the memberCancels event.",
      "Inside the Booking a self message changes its status, and then the Booking replies cancelled to the screen."));
    st.push(S(["FK", "A4", "D2"], ["e7", "e8", "e9"], [], ["alt"], [],
      "The fork starts two paths at once: send a receipt, and decide whether to promote someone. Neither waits for the other.",
      "A sequence diagram has no fork bar. It must show one order, or use a par fragment. Here promotion is drawn first and the receipt last."));
    if (k === "A") {
      st.push(S(["D2"], [], ["m5", "m6"], ["alt", "opt1"], [],
        "Promote? The booking held a seat and a waitlist exists, so the answer is yes.",
        "Two messages supply the answer. The cancelled reply said a seat was held, and nextInLine() finds the first waiting booking.",
        { q: "Which flow leaves the promote? decision?", opts: ["Yes: promote the next member", "No: skip to the merge"], ans: 0, why: "The booking held a seat and a waitlist exists, so someone is promoted." }));
      st.push(S(["A5"], ["e10"], ["m7", "m8"], ["alt", "opt1", "opt2"], [],
        "Confirm the first waitlisted booking. In the Booking state machine this is Waitlisted to Confirmed on spotOpened.",
        "confirm() goes to the next Booking, which replies confirmed. This is the inner opt fragment: it runs only because a next booking exists."));
      st.push(S(["A6"], ["e11"], ["n1"], ["alt", "opt1", "opt2"], [],
        "The waitlisted member reads the seat-opened message. It sits in a third lane because a different person does it.",
        "A note records that the message is sent. If the message exchange mattered, a lifeline for that member would be added."));
      st.push(S(["MG", "A4", "JN"], ["e12", "e14", "e15"], ["m9"], ["alt"], [],
        "The promotion path rejoins at the merge, and the receipt was sent. The join waits for both paths, then lets one flow continue.",
        "The receipt arrives last in the sequence diagram. Show receipt is the confirmation the member sees."));
      st.push(S(["F2"], ["e16"], [], [], [],
        "The activity ends: the booking is Cancelled, the receipt is sent and the waiting member has a seat.",
        "The interaction ends after the last reply. Nothing is drawn for the end."));
    } else if (k === "B") {
      st.push(S(["D2"], [], ["m5", "m6"], ["alt", "opt1"], ["opt2"],
        "Promote? The booking held a seat, but nobody is waiting, so the answer is no. The seat returns to the pool.",
        "nextInLine() returns none, so the inner opt fragment, guarded by a next booking existing, is skipped.",
        { q: "Which flow leaves the promote? decision?", opts: ["Yes: promote the next member", "No: skip to the merge"], ans: 1, why: "Nobody is on the waitlist, so there is nobody to promote." }));
      st.push(S(["MG", "A4", "JN"], ["e13", "e14", "e15"], ["m9"], ["alt"], [],
        "The no flow goes straight to the merge. The receipt path is done, and the join lets one flow continue.",
        "Only the receipt message is left. Show receipt is the confirmation the member sees."));
      st.push(S(["F2"], ["e16"], [], [], [],
        "The activity ends: the booking is Cancelled, the receipt is sent and the seat is free for the next booking attempt.",
        "The interaction ends after the last reply."));
    } else {
      st.push(S(["D2"], [], [], ["alt"], ["opt1", "opt2"],
        "Promote? A Waitlisted booking never held a seat, so there is nothing to hand to anyone. The answer is no.",
        "The first opt fragment is skipped, so no message goes to ClassSession at all. Compare scenario B, where nextInLine() was still asked.",
        { q: "Which flow leaves the promote? decision?", opts: ["Yes: promote the next member", "No: skip to the merge"], ans: 1, why: "Only a booking that held a seat frees one when it is cancelled." }));
      st.push(S(["MG", "A4", "JN"], ["e13", "e14", "e15"], ["m9"], ["alt"], [],
        "The no flow goes to the merge, the receipt is sent, and the join lets one flow continue.",
        "Only the receipt message is left. Show receipt is the confirmation the member sees."));
      st.push(S(["F2"], ["e16"], [], [], [],
        "The activity ends: the booking is Cancelled and the receipt is sent. No other booking changed.",
        "The interaction ends after the last reply."));
    }
    return st;
  }

  /* --------------------------------------------------------------- activity drawing --- */
  var reg = { act: { nodes: {}, edges: {} }, seq: { msgs: {}, frames: {} } };

  function T(parent, x, y, s, cls, anchor) {
    var t = svg("text", { x: x, y: y, "class": cls || "ast-t", "text-anchor": anchor || "middle" });
    t.textContent = s;
    parent.appendChild(t);
    return t;
  }
  function lines(parent, cx, cy, arr, cls) {
    var n = arr.length;
    arr.forEach(function (s, i) { T(parent, cx, cy + 4 + (i - (n - 1) / 2) * 13.5, s, cls); });
  }
  function group(parent, cls) {
    var g = svg("g", { "class": "ast-g " + (cls || "") });
    parent.appendChild(g);
    return g;
  }
  function path(g, pts, cls, marker) {
    var d = "M" + pts.map(function (p) { return p[0] + " " + p[1]; }).join(" L");
    var attrs = { "class": cls || "ast-e", d: d };
    if (marker) attrs["marker-end"] = "url(#" + marker + ")";
    g.appendChild(svg("path", attrs));
  }
  function defs(root2) {
    var d = svg("defs");
    d.appendChild(svg("marker", { id: id + "-o", viewBox: "0 0 12 12", refX: "11", refY: "6", markerWidth: "9", markerHeight: "9", orient: "auto" },
      svg("path", { "class": "dg-head", d: "M1 1L11 6L1 11" })));
    d.appendChild(svg("marker", { id: id + "-f", viewBox: "0 0 12 12", refX: "11", refY: "6", markerWidth: "9", markerHeight: "9", orient: "auto" },
      svg("path", { "class": "dg-head-fill", d: "M1 1L11 6L1 11Z" })));
    root2.appendChild(d);
  }

  var actSvg = svg("svg", { viewBox: "0 0 470 500", role: "img", "aria-label": "Activity diagram for Cancel a Booking with Member, PBMS and Next in line swimlanes" });
  var seqSvg = svg("svg", { viewBox: "0 0 470 500", role: "img", "aria-label": "Sequence diagram for Cancel a Booking with Member, MemberApp, Booking, ClassSession and next Booking lifelines" });

  function drawActivity() {
    var s = actSvg;
    defs(s);
    [[0, 100, "Member"], [100, 280, "PBMS"], [380, 90, "Next in line"]].forEach(function (l) {
      s.appendChild(svg("rect", { "class": "ast-lane", x: l[0], y: 0, width: l[1], height: 500 }));
      s.appendChild(svg("rect", { "class": "ast-lanehead", x: l[0], y: 0, width: l[1], height: 22 }));
      T(s, l[0] + l[1] / 2, 16, l[2], "ast-tb");
    });
    var OH = id + "-o";
    function act(key, x, y, w, h, ls) {
      var g = group(s);
      g.appendChild(svg("rect", { "class": "ast-n", x: x, y: y, width: w, height: h, rx: 14 }));
      lines(g, x + w / 2, y + h / 2, ls);
      reg.act.nodes[key] = g;
    }
    function dec(key, cx, cy, w, h, label) {
      var g = group(s);
      g.appendChild(svg("path", { "class": "ast-n", d: "M" + cx + " " + (cy - h / 2) + "L" + (cx + w / 2) + " " + cy + "L" + cx + " " + (cy + h / 2) + "L" + (cx - w / 2) + " " + cy + "Z" }));
      if (label) T(g, cx, cy + 4, label, "ast-t");
      reg.act.nodes[key] = g;
    }
    function bar(key, x, y, w) {
      var g = group(s);
      g.appendChild(svg("rect", { "class": "ast-dot", x: x, y: y, width: w, height: 6, rx: 2 }));
      reg.act.nodes[key] = g;
    }
    function fin(key, cx, cy) {
      var g = group(s);
      g.appendChild(svg("circle", { "class": "ast-ring", cx: cx, cy: cy, r: 9 }));
      g.appendChild(svg("circle", { "class": "ast-dot", cx: cx, cy: cy, r: 5 }));
      reg.act.nodes[key] = g;
    }
    function edge(key, pts) {
      var g = group(s);
      path(g, pts, "ast-e", OH);
      reg.act.edges[key] = g;
    }
    // edges first, so nodes sit on top
    edge("e1", [[50, 49], [50, 58]]);
    edge("e2", [[94, 78], [160, 78]]);
    edge("e3", [[225, 98], [225, 117]]);
    edge("e4", [[275, 136], [306, 136]]);
    edge("e5", [[340, 154], [340, 176]]);
    edge("e6", [[225, 155], [225, 168]]);
    edge("e7", [[225, 206], [225, 226]]);
    edge("e8", [[146, 232], [146, 248]]);
    edge("e9", [[296, 232], [296, 250]]);
    edge("e10", [[296, 286], [296, 306]]);
    edge("e11", [[346, 325], [385, 325]]);
    edge("e12", [[425, 344], [425, 378], [309, 378]]);
    edge("e13", [[250, 268], [219, 268], [219, 378], [283, 378]]);
    edge("e14", [[296, 388], [296, 410]]);
    edge("e15", [[146, 286], [146, 410]]);
    edge("e16", [[226, 416], [226, 443]]);
    var g0 = group(s);
    g0.appendChild(svg("circle", { "class": "ast-dot", cx: 50, cy: 42, r: 7 }));
    reg.act.nodes.S = g0;
    act("A1", 6, 58, 88, 40, ["Choose Cancel", "on a booking"]);
    act("A2", 160, 58, 130, 40, ["Check booking", "can be cancelled"]);
    dec("D1", 225, 136, 100, 38, "cancellable?");
    act("R1", 306, 118, 68, 36, ["Refuse,", "say why"]);
    fin("F1", 340, 184);
    act("A3", 175, 168, 100, 38, ["Set booking", "to Cancelled"]);
    bar("FK", 126, 226, 200);
    act("A4", 104, 248, 84, 38, ["Send receipt", "to member"]);
    dec("D2", 296, 268, 92, 36, "promote?");
    act("A5", 246, 306, 100, 38, ["Confirm first", "waitlisted"]);
    act("A6", 385, 306, 80, 38, ["Read seat", "message"]);
    dec("MG", 296, 378, 26, 20, "");
    bar("JN", 126, 410, 200);
    fin("F2", 226, 452);
    T(s, 233, 164, "[yes]", "ast-m", "start");
    T(s, 290, 131, "[no]", "ast-m", "end");
    T(s, 304, 302, "[yes]", "ast-m", "start");
    T(s, 214, 262, "[no]", "ast-m", "end");
    T(s, 50, 478, "fork starts both paths, join waits for both", "ast-m", "start");
  }

  /* --------------------------------------------------------------- sequence drawing --- */
  function drawSequence() {
    var s = seqSvg;
    defs(s);
    var OH = id + "-o", FH = id + "-f";
    var X = { M: 38, P: 133, B: 228, C: 330, N: 424 };
    var heads = [["M", "Member", 60], ["P", ":MemberApp", 82], ["B", "b:Booking", 72], ["C", ":ClassSession", 88], ["N", "next:Booking", 86]];
    heads.forEach(function (h) {
      s.appendChild(svg("line", { "class": "ast-life", x1: X[h[0]], y1: 30, x2: X[h[0]], y2: 494 }));
    });
    function frame(key, x, y, w, h, tag, tw) {
      var g = group(s);
      g.appendChild(svg("rect", { "class": "ast-fr", x: x, y: y, width: w, height: h }));
      g.appendChild(svg("path", { "class": "ast-tag", d: "M" + x + " " + y + "h" + tw + "v12l-7 7h-" + (tw - 7) + "z" }));
      T(g, x + tw / 2 - 2, y + 13, tag, "ast-tb");
      reg.seq.frames[key] = g;
      return g;
    }
    var fAlt = frame("alt", 4, 100, 462, 384, "alt", 32);
    T(fAlt, 42, 112, "[cancellable]", "ast-m", "start");
    var fEls = group(s);
    fEls.appendChild(svg("line", { "class": "ast-fr ast-dash", x1: 4, y1: 410, x2: 466, y2: 410 }));
    T(fEls, 42, 424, "[else: class started]", "ast-m", "start");
    reg.seq.frames.altElse = fEls;
    var fO1 = frame("opt1", 112, 186, 350, 168, "opt", 32);
    T(fO1, 150, 198, "[held a seat]", "ast-m", "start");
    var fO2 = frame("opt2", 150, 256, 308, 90, "opt", 32);
    T(fO2, 188, 268, "[next booking exists]", "ast-m", "start");
    heads.forEach(function (h) {
      var g = group(s);
      g.appendChild(svg("rect", { "class": "ast-n", x: X[h[0]] - h[2] / 2, y: 4, width: h[2], height: 26, rx: 4 }));
      T(g, X[h[0]], 21, h[1], "ast-tb");
    });
    function msg(key, from, to, y, label, kind) {
      var g = group(s);
      var x1 = X[from] + (X[to] > X[from] ? 3 : -3), x2 = X[to] + (X[to] > X[from] ? -3 : 3);
      path(g, [[x1, y], [x2, y]], kind === "ret" ? "ast-e ast-dash" : "ast-e", kind === "ret" ? OH : FH);
      T(g, (x1 + x2) / 2, y - 5, label, "ast-m");
      reg.seq.msgs[key] = g;
    }
    msg("m1", "M", "P", 56, "Cancel booking", "call");
    msg("m2", "P", "B", 82, "cancel(now)", "call");
    var g3 = group(s);
    path(g3, [[231, 126], [264, 126], [264, 142], [233, 142]], "ast-e", FH);
    T(g3, 270, 138, "set status", "ast-m", "start");
    reg.seq.msgs.m3 = g3;
    msg("m4", "B", "P", 168, "cancelled", "ret");
    msg("m5", "P", "C", 216, "nextInLine()", "call");
    msg("m6", "C", "P", 240, "next, or none", "ret");
    msg("m7", "P", "N", 288, "confirm()", "call");
    msg("m8", "N", "P", 312, "confirmed", "ret");
    var gn = group(s);
    gn.appendChild(svg("rect", { "class": "ast-note", x: 326, y: 322, width: 132, height: 18 }));
    T(gn, 392, 335, "seat-opened message sent", "ast-m");
    reg.seq.msgs.n1 = gn;
    msg("m9", "P", "M", 384, "show receipt", "ret");
    msg("m10", "B", "P", 446, "refused(reason)", "ret");
    msg("m11", "P", "M", 470, "show reason", "ret");
  }

  drawActivity();
  drawSequence();

  /* -------------------------------------------------------------------- controls --- */
  var state = { scn: 0, i: -1, view: "act", timer: null, steps: build(SCN[0].key), answered: false };

  var title = el("p", { "class": "widget-title", text: "One use case, two diagrams: Cancel a Booking" });
  var help = el("p", { "class": "widget-help", text: "Pick a scenario and press Next. Each step lights the same moment in the activity diagram and the sequence diagram." });
  var sel = el("select", { "aria-label": "Scenario" });
  SCN.forEach(function (c, k) { sel.appendChild(el("option", { value: String(k), text: (k + 1) + ". " + c.name })); });
  sel.addEventListener("change", function () { setScenario(sel.selectedIndex); });

  var viewBtns = {};
  var viewRow = el("div", { "class": "ast-row", role: "group", "aria-label": "Show diagram" });
  viewRow.appendChild(el("span", { "class": "ast-lab", text: "Show:" }));
  [["act", "Activity"], ["seq", "Sequence"], ["both", "Both"]].forEach(function (v) {
    var b = ctx.button(v[1], function () { state.view = v[0]; render(); }, { "aria-pressed": v[0] === "act" ? "true" : "false" });
    viewBtns[v[0]] = b;
    viewRow.appendChild(b);
  });

  var back = ctx.button("Back", function () { stopPlay(); go(state.i - 1); });
  var next = ctx.button("Next step", function () { stopPlay(); go(state.i + 1); });
  var reset = ctx.button("Reset", function () { stopPlay(); go(-1); });
  var play = null;
  if (!ctx.reduced) {
    play = ctx.button("Play", function () {
      if (state.timer) { stopPlay(); return; }
      if (state.i >= state.steps.length - 1) go(-1);
      startPlay();
    }, { "aria-pressed": "false" });
  }
  var stepLab = el("span", { "class": "ast-step" });
  var ctl = el("div", { "class": "ast-row" }, [back, next, reset, play, stepLab]);

  var actView = el("div", { "class": "ast-view" }, [el("p", { "class": "ast-cap", text: "Activity diagram" }), actSvg]);
  var seqView = el("div", { "class": "ast-view" }, [el("p", { "class": "ast-cap", text: "Sequence diagram" }), seqSvg]);
  var views = el("div", { "class": "ast-views" }, [actView, seqView]);

  var ask = el("div", { "class": "ast-ask", hidden: "" });
  var out = el("div", { "class": "widget-out ast-out", "aria-live": "polite" });

  root.appendChild(el("div", null, [title, help,
    el("div", { "class": "ast-row" }, [el("span", { "class": "ast-lab", text: "Scenario:" }), sel]),
    viewRow, ctl, views, ask, out]));

  function startPlay() {
    play.setAttribute("aria-pressed", "true");
    play.textContent = "Pause";
    state.timer = setTimeout(tick, 2600);
  }
  function tick() {
    state.timer = null;
    if (state.i < state.steps.length - 1) {
      go(state.i + 1);
      if (state.i < state.steps.length - 1) { state.timer = setTimeout(tick, 2600); return; }
    }
    stopPlay();
  }
  function stopPlay() {
    if (state.timer) { clearTimeout(state.timer); state.timer = null; }
    if (play) { play.setAttribute("aria-pressed", "false"); play.textContent = "Play"; }
  }
  function setScenario(k) {
    stopPlay();
    state.scn = k;
    state.steps = build(SCN[k].key);
    go(-1);
  }
  function go(i) {
    state.i = Math.max(-1, Math.min(state.steps.length - 1, i));
    state.answered = false;
    render();
  }

  /* ---------------------------------------------------------------------- render --- */
  function setClass(g, st) { g.setAttribute("class", "ast-g " + st); }

  function render() {
    var steps = state.steps, i = state.i, cur = i >= 0 ? steps[i] : null;
    var seenN = {}, seenE = {}, seenM = {}, seenF = {};
    for (var k = 0; k <= i; k++) {
      steps[k].n.forEach(function (x) { seenN[x] = true; });
      steps[k].e.forEach(function (x) { seenE[x] = true; });
      steps[k].m.forEach(function (x) { seenM[x] = true; });
      steps[k].fr.forEach(function (x) { seenF[x] = true; });
    }
    function mark(map, key, set, nowList) {
      var g = map[key];
      if (!g) return;
      var st = "ast-fut";
      if (cur && nowList.indexOf(key) >= 0) st = "ast-now";
      else if (set[key]) st = "ast-done";
      setClass(g, st);
    }
    Object.keys(reg.act.nodes).forEach(function (key) { mark(reg.act.nodes, key, seenN, cur ? cur.n : []); });
    Object.keys(reg.act.edges).forEach(function (key) { mark(reg.act.edges, key, seenE, cur ? cur.e : []); });
    Object.keys(reg.seq.msgs).forEach(function (key) { mark(reg.seq.msgs, key, seenM, cur ? cur.m : []); });
    Object.keys(reg.seq.frames).forEach(function (key) {
      var g = reg.seq.frames[key];
      var st = "ast-fut";
      if (cur && cur.sk.indexOf(key) >= 0) st = "ast-skip";
      else if (cur && cur.fr.indexOf(key) >= 0) st = "ast-now";
      else if (seenF[key]) st = "ast-done";
      setClass(g, st);
    });
    var on = i >= 0 ? " ast-on" : "";
    actSvg.setAttribute("class", on.trim());
    seqSvg.setAttribute("class", on.trim());

    var showAct = state.view !== "seq", showSeq = state.view !== "act";
    if (showAct) actView.removeAttribute("hidden"); else actView.setAttribute("hidden", "");
    if (showSeq) seqView.removeAttribute("hidden"); else seqView.setAttribute("hidden", "");
    Object.keys(viewBtns).forEach(function (v) { viewBtns[v].setAttribute("aria-pressed", String(state.view === v)); });

    back.disabled = i < 0;
    next.disabled = i >= steps.length - 1;
    stepLab.textContent = "Step " + (i + 1) + " of " + steps.length;

    ctx.clear(out);
    if (!cur) {
      out.appendChild(el("p", null, [el("b", { text: "Ready. " }), "Scenario: " + SCN[state.scn].name + ". Press Next step to begin. Parts of the diagrams that stay faint at the end are paths this scenario never takes."]));
    } else {
      out.appendChild(el("p", null, [el("b", { text: "In the activity diagram: " }), cur.a]));
      out.appendChild(el("p", null, [el("b", { text: "In the sequence diagram: " }), cur.s]));
      if (i === steps.length - 1) out.appendChild(el("p", { "class": "widget-ok", text: "Done. Try another scenario and compare which parts light up." }));
    }
    renderAsk(cur);
  }

  function renderAsk(cur) {
    ctx.clear(ask);
    if (!cur || !cur.ask) { ask.setAttribute("hidden", ""); return; }
    ask.removeAttribute("hidden");
    ask.appendChild(el("p", null, [el("b", { text: "Predict: " }), cur.ask.q]));
    var res = el("p", { "class": "ast-ans", "aria-live": "polite" });
    var row = el("div", { "class": "widget-controls" });
    cur.ask.opts.forEach(function (o, k) {
      row.appendChild(ctx.button(o, function () {
        state.answered = true;
        res.textContent = "";
        res.appendChild(el("span", { "class": k === cur.ask.ans ? "widget-ok" : "widget-bad", text: k === cur.ask.ans ? "Right. " : "Not quite. " }));
        res.appendChild(document.createTextNode(cur.ask.why));
      }));
    });
    ask.appendChild(row);
    ask.appendChild(res);
  }

  render();
});
