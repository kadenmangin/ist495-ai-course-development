/*
 * fidelity-wireframes.js: how finished should a wireframe be? (IST 420, Week 12 Lecture B).
 *
 * What it teaches: fidelity is a choice of how finished a wireframe looks, and the right level is the lowest one that can still answer
 * the question you are asking (structure questions need low, wording questions need mid, visual design questions need high).
 *
 * How a student uses it: Tab 1 (Compare the screen) shows the Pulse Fitness "Book a class" screen at low, mid and high fidelity in three
 * states (browsing, class full with waitlist, booked), with optional numbered annotations. Tab 2 (Match the question) gives six design
 * questions; the student picks the lowest fidelity that can answer each one and reads the reasoning. Seat counts and times are illustrative.
 *
 * Registration: ISTW.register("fidelity-wireframes", function (root, ctx) {...}) runs when the page loads this file.
 */
/* Fidelity wireframes (IST 420, Week 12 Lecture B).
   One idea: fidelity is a choice of how finished a wireframe looks, and the right level is the lowest one that
   can still answer the question you are asking.
     1. Compare: the same Pulse Fitness "Book a class" screen at low, mid and high fidelity, in three states
        (browsing, a full class that offers the waitlist, and a successful booking). Annotations can be switched on.
     2. Match the question: six design questions from the Pulse project. Pick the lowest fidelity that can answer
        each one and read why.
   The seat counts and class times are illustrative and are not part of the case packet. The state names
   (Confirmed, Waitlisted) are the canonical Booking states. No schedule facts live in this file. */
ISTW.register("fidelity-wireframes", function (root, ctx) {
  // Shortcuts to the host helpers: el builds HTML elements, svg builds SVG elements.
  var el = ctx.el, svg = ctx.svg;

  // Widget styles (prefix fw-): tabs and button groups, the information panel, and the three drawing styles of the wireframe:
  // fw-lo (low: dashed boxes), fw-md (mid: plain boxes with real text) and fw-hi-* (high: colored, finished look).
  ctx.css("fidelity-wireframes",
    ".fw-tabs{display:flex;flex-wrap:wrap;gap:.35rem;margin:.2rem 0 .8rem}" +
    ".fw-grp{display:flex;flex-wrap:wrap;gap:.35rem;align-items:center;margin:.3rem 0}" +
    ".fw-lab{font-size:.8rem;color:var(--muted);margin-right:.2rem}" +
    ".fw-row{display:flex;flex-wrap:wrap;gap:.9rem;margin:.5rem 0}" +
    ".fw-shot{flex:0 1 19rem;min-width:0;max-width:20rem;width:100%}" +
    ".fw-info{flex:1 1 14rem;min-width:0}" +
    ".fw-info h4{margin:.1rem 0 .3rem;font-size:.95rem}" +
    ".fw-info dl{margin:0}" +
    ".fw-info dt{font-weight:600;font-size:.8rem;color:var(--ink);margin-top:.5rem}" +
    ".fw-info dd{margin:.1rem 0 0;font-size:.86rem;color:var(--ink-soft)}" +
    ".fw-note{font-size:.8rem;color:var(--muted);margin:.4rem 0}" +
    ".fw-legend{margin:.4rem 0 0;padding-left:1.2rem;font-size:.82rem;color:var(--ink-soft)}" +
    ".fw-box{border:1px solid var(--line);border-radius:8px;padding:.6rem .8rem;margin:.5rem 0;background:var(--surface-2);font-size:.9rem;color:var(--ink)}" +
    ".fw-q{font-weight:600;font-size:.95rem;margin:.3rem 0}" +
    ".fw-frame{fill:var(--surface);stroke:var(--line-strong);stroke-width:1.5}" +
    ".fw-lo{fill:none;stroke:var(--ink-soft);stroke-width:1.2;stroke-dasharray:5 3}" +
    ".fw-md{fill:var(--surface-2);stroke:var(--ink-soft);stroke-width:1.2}" +
    ".fw-md-sel{fill:var(--line);stroke:var(--ink);stroke-width:2}" +
    ".fw-md-btn{fill:var(--surface);stroke:var(--ink);stroke-width:1.6}" +
    ".fw-hi-head{fill:var(--accent)}" +
    ".fw-hi-card{fill:var(--surface);stroke:var(--line-strong);stroke-width:1}" +
    ".fw-hi-chip{fill:var(--surface-2);stroke:var(--line)}" +
    ".fw-hi-chip-sel{fill:var(--accent)}" +
    ".fw-hi-btn{fill:var(--accent)}" +
    ".fw-hi-btn2{fill:var(--surface);stroke:var(--accent);stroke-width:1.6}" +
    ".fw-hi-ok{fill:var(--correct-bg);stroke:var(--correct);stroke-width:1.2}" +
    ".fw-hi-warn{fill:var(--partial-bg);stroke:var(--partial);stroke-width:1.2}" +
    ".fw-hi-info{fill:var(--surface-2);stroke:var(--line)}" +
    ".fw-hi-pill{fill:var(--correct-bg);stroke:var(--correct);stroke-width:1}" +
    ".fw-hi-navline{stroke:var(--accent);stroke-width:3}" +
    ".fw-icon{fill:none;stroke:var(--ink-soft);stroke-width:1.5}" +
    ".fw-mark{fill:var(--ink)}" +
    ".fw-chk{fill:none;stroke:var(--correct);stroke-width:1.6}" +
    ".fw-t{fill:var(--ink)}.fw-ts{fill:var(--ink-soft)}.fw-tm{fill:var(--muted)}.fw-ta{fill:var(--accent-ink)}" +
    ".fw-tacc{fill:var(--accent)}.fw-tok{fill:var(--correct)}.fw-twarn{fill:var(--partial)}.fw-tmark{fill:var(--surface)}" +
    ".fw-opt{display:block;width:100%;text-align:left;margin:.3rem 0}" +
    ".fw-score{font-size:.84rem;color:var(--muted);margin:.4rem 0}");

  /* ------------------------------------------------------------- data */
  // The three fidelity levels. For each: name and tag, answers = what it is good for answering, hides = what it cannot tell you,
  // ask = questions to put to a reviewer, effort = how costly a change is (illustrative).
  var FIDS = [
    { id: "low", name: "Low fidelity", tag: "Boxes and labels",
      answers: "Which regions the screen has, what order they come in, and where a person goes next.",
      hides: "Wording, spacing and emphasis. Nothing here can tell you whether a button looks tappable.",
      ask: "Is anything missing? Is anything here that nobody needs? What would you touch first?",
      effort: "Seconds to minutes: rub out a box and redraw it. Nobody minds throwing it away." },
    { id: "mid", name: "Mid fidelity", tag: "Real content, no styling",
      answers: "Whether the real labels, status words and sample data make sense, and whether the layout holds up with realistic content.",
      hides: "Colour, type and brand. It cannot tell you whether a status stands out in bright light.",
      ask: "Does the wording say what will happen? Does the layout survive a long class name or a full class?",
      effort: "Minutes to an hour: move components, reflow text, fix labels." },
    { id: "high", name: "High fidelity", tag: "Looks like the product",
      answers: "Whether the visual design works: contrast, size of tap targets, emphasis, and how the finished screen feels in a test.",
      hides: "Structure problems, because everyone argues about colours. People also hesitate to criticise something that looks finished.",
      ask: "Can you read the status at a glance? Is the main action the most obvious thing on the screen?",
      effort: "An hour or more: restyle, re-export and re-link. It is costly to change and so tempting to defend." }
  ];
  // The three states of the screen that can be shown, with a note explaining each.
  var STATES = [
    { id: "browse", name: "Browsing", note: "The default state: classes with seats left, and a Book action on each." },
    { id: "full", name: "Class full", note: "A full class offers Join waitlist, which leads to the Waitlisted status, not Confirmed." },
    { id: "booked", name: "Booked", note: "After a successful booking the message area says so and the card shows the Confirmed status." }
  ];
  // The four annotation labels, in the order of the numbered markers drawn on the screen.
  var LEGEND = [
    "Day picker: chooses which day's classes are listed.",
    "Class card: what the class is, when, where, and how many seats remain.",
    "Primary action: Book, Join waitlist, or the current booking status.",
    "Navigation: the four top-level destinations of the member app."
  ];
  // The three sample classes shown as cards (illustrative names and times).
  var CLASSES = [
    { name: "Cycling", when: "6:00 a.m. · Riverside" },
    { name: "Yoga", when: "7:30 a.m. · Riverside" },
    { name: "HIIT", when: "12:15 p.m. · Riverside" }
  ];
  // Day names for the day picker strip.
  var DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  // The four bottom navigation destinations of the member app.
  var NAV = ["Classes", "My bookings", "Membership", "Profile"];

  // The six design questions for the Match tab. q = the question, best = index of the lowest fidelity that can answer it
  // (0 low, 1 mid, 2 high), why = the explanation shown after the student answers.
  var QS = [
    { q: "The team is arguing about whether the Book a class screen should list classes by day first or by studio first. Which fidelity settles this?", best: 0,
      why: "This is a structure question: what comes first and how people move. Boxes and labels answer it in minutes, and a polished screen would only add colour arguments to a layout argument." },
    { q: "Instructors worry that a Join waitlist button will make members think they already have a seat. You need to test the exact words and the Confirmed and Waitlisted status labels. Which fidelity?", best: 1,
      why: "The question is about wording and status vocabulary, so real labels and sample data are needed. Colour and branding are not needed to test whether the words mislead." },
    { q: "Will a member standing outside the Riverside studio in bright morning light see at a glance that the Cycling class is Waitlisted and not Confirmed? Which fidelity?", best: 2,
      why: "Contrast, size and emphasis are visual-design properties. A grey sketch cannot answer this, so this is the question that justifies a high-fidelity version." },
    { q: "You have ten minutes with the sponsor before she leaves, and you need to know whether the member app should have four top-level destinations or six. Which fidelity?", best: 0,
      why: "A navigation structure question. A row of labelled boxes is enough, and a quick sketch invites the sponsor to change it on the spot." },
    { q: "Front-desk associates will read a check-in roster of twelve names during the 9 a.m. rush. You want to see whether the layout holds up with that many realistic rows. Which fidelity?", best: 1,
      why: "A layout with realistic content is the mid-fidelity question. Placeholder boxes hide the problem, because they never contain a name that is too long for the row." },
    { q: "A usability session will watch members tap through booking on a real phone and time how long they hesitate before pressing Join waitlist. Which fidelity?", best: 2,
      why: "Timing hesitation on a tap needs something that looks and responds like the product, so a clickable high-fidelity prototype fits. This only makes sense after the structure and wording questions are settled." }
  ];

  /* ------------------------------------------------------------- state */
  // Widget state: tab = open tab, fid = fidelity index, state = screen state index, notes = annotations on, qi = current question,
  // picks = answer chosen per question, score = number correct, focus = key of the control to refocus after a redraw.
  var st = { tab: 0, fid: 0, state: 0, notes: false, qi: 0, picks: {}, score: 0, focus: "" };

  /* ------------------------------------------------------------- svg helpers */
  /**
   * Drawing helper: add a rectangle to group g at (x, y) with width w and height h, CSS class cls and corner radius rx (default 6).
   */
  function R(g, x, y, w, h, cls, rx) { g.appendChild(svg("rect", { x: x, y: y, width: w, height: h, rx: rx == null ? 6 : rx, "class": cls })); }
  /**
   * Drawing helper: add text s to group g at (x, y). size defaults to 12, anchor to start, weight is optional (for example 700 for bold).
   */
  function T(g, x, y, s, cls, size, anchor, weight) {
    var a = { x: x, y: y, "class": cls, "font-size": size || 12, "text-anchor": anchor || "start", "font-family": "inherit" };
    if (weight) a["font-weight"] = weight;
    g.appendChild(svg("text", a, s));
  }
  /**
   * Drawing helper: add a circle with center (cx, cy) and radius r to group g.
   */
  function C(g, cx, cy, r, cls) { g.appendChild(svg("circle", { cx: cx, cy: cy, r: r, "class": cls })); }

  /**
   * Text for class card i in a given screen state. Only the first class (Cycling) changes between states: 4 seats left, then Full with a
   * Join waitlist button, then Confirmed with a Cancel link. Returns {title, meta, seats, action, kind} where kind is the button style
   * (primary, secondary or link). The fid argument is not used.
   */
  function cardTexts(i, fid, state) {
    var c = CLASSES[i];
    var o = { title: c.name, meta: c.when, seats: "", action: "Book", kind: "primary" };
    if (i === 0) {
      if (state === 0) { o.seats = "4 seats left"; }
      if (state === 1) { o.seats = "Full"; o.action = "Join waitlist"; o.kind = "secondary"; }
      if (state === 2) { o.seats = "Confirmed"; o.action = "Cancel"; o.kind = "link"; }
    } else {
      o.seats = i === 1 ? "9 seats left" : "12 seats left";
    }
    return o;
  }
  /**
   * The message-area text for a screen state (browsing, class full, booked).
   */
  function message(state) {
    if (state === 0) return "Showing 3 classes for Tuesday";
    if (state === 1) return "Cycling, 6:00 a.m. is full. Join the waitlist.";
    return "You're booked: Cycling, 6:00 a.m.";
  }

  /**
   * Draw the whole Book a class screen as an SVG for one fidelity level and one state. Rows from top: header, day strip, message area,
   * three class cards, bottom navigation, then optional numbered annotation markers. lo, mid and hi pick which style is drawn.
   * Returns the SVG element.
   */
  function drawScreen(fidIdx, state, notes) {
    var d = svg("svg", { viewBox: "0 0 300 470", role: "img",
      "aria-label": FIDS[fidIdx].name + " wireframe of the Book a class screen, " + STATES[state].name.toLowerCase() + " state" });
    var g = svg("g");
    d.appendChild(g);
    R(g, 10, 4, 280, 462, "fw-frame", 20);
    var i, y, x, o, lo = fidIdx === 0, mid = fidIdx === 1, hi = fidIdx === 2;

    // Header bar.
    /* header */
    if (lo) { R(g, 20, 14, 260, 36, "fw-lo", 4); T(g, 150, 37, "Header: title, studio", "fw-tm", 12, "middle"); }
    if (mid) { R(g, 20, 14, 260, 36, "fw-md", 4); T(g, 30, 37, "Book a class", "fw-t", 14, "start", 700); T(g, 270, 37, "Riverside", "fw-ts", 12, "end"); }
    if (hi) { R(g, 20, 14, 260, 36, "fw-hi-head", 8); T(g, 32, 37, "Book a class", "fw-ta", 15, "start", 700); T(g, 268, 37, "Riverside", "fw-ta", 12, "end"); }

    // Day picker: five days, Tuesday is shown as selected.
    /* day strip */
    for (i = 0; i < 5; i++) {
      x = 20 + i * 52;
      var sel = i === 1;
      if (lo) { R(g, x, 56, 48, 28, "fw-lo", 4); T(g, x + 24, 74, "Day", "fw-tm", 11, "middle"); }
      if (mid) { R(g, x, 56, 48, 28, sel ? "fw-md-sel" : "fw-md", 4); T(g, x + 24, 74, DAYS[i], "fw-t", 12, "middle", sel ? 700 : 400); }
      if (hi) { R(g, x, 56, 48, 28, sel ? "fw-hi-chip-sel" : "fw-hi-chip", 14); T(g, x + 24, 74, DAYS[i], sel ? "fw-ta" : "fw-ts", 12, "middle", sel ? 700 : 400); }
    }

    // Message area under the day picker; at high fidelity it is colored by state (warning when full, success when booked).
    /* message area */
    if (lo) {
      R(g, 20, 90, 260, 28, "fw-lo", 4);
      T(g, 150, 108, state === 0 ? "Message area (empty)" : state === 1 ? "Message: class is full" : "Message: booking confirmed", "fw-tm", 12, "middle");
    }
    if (mid) { R(g, 20, 90, 260, 28, "fw-md", 4); T(g, 30, 108, message(state), "fw-t", 12); }
    if (hi) {
      R(g, 20, 90, 260, 28, state === 1 ? "fw-hi-warn" : state === 2 ? "fw-hi-ok" : "fw-hi-info", 6);
      if (state === 1) { C(g, 34, 104, 7, "fw-hi-warn"); T(g, 34, 108, "!", "fw-twarn", 11, "middle", 700); }
      if (state === 2) { C(g, 34, 104, 7, "fw-hi-ok"); g.appendChild(svg("path", { d: "M30.5 104.5 L33 107 L38 101.5", "class": "fw-chk" })); }
      T(g, state === 0 ? 30 : 46, 108, message(state), state === 1 ? "fw-twarn" : state === 2 ? "fw-tok" : "fw-ts", 12, "start", state === 0 ? 400 : 600);
    }

    // Class cards, 90 units apart starting at y = 124.
    /* cards */
    for (i = 0; i < 3; i++) {
      y = 124 + i * 90;
      o = cardTexts(i, fidIdx, state);
      if (lo) {
        R(g, 20, y, 260, 82, "fw-lo", 6);
        T(g, 32, y + 24, "Class name", "fw-ts", 13);
        T(g, 32, y + 42, "time · studio", "fw-tm", 11);
        T(g, 32, y + 64, i === 0 && state > 0 ? (state === 1 ? "full" : "status") : "seats", "fw-tm", 11);
        R(g, 186, y + 46, 84, 26, "fw-lo", 4);
        T(g, 228, y + 63, i === 0 && state === 1 ? "Join waitlist" : i === 0 && state === 2 ? "Cancel" : "Book", "fw-ts", 11, "middle");
      }
      if (mid) {
        R(g, 20, y, 260, 82, "fw-md", 6);
        T(g, 32, y + 24, o.title, "fw-t", 14, "start", 700);
        T(g, 32, y + 42, o.meta, "fw-ts", 11);
        T(g, 32, y + 64, o.seats, "fw-t", 12, "start", i === 0 && state > 0 ? 700 : 400);
        R(g, 186, y + 46, 84, 26, o.kind === "link" ? "fw-md" : "fw-md-btn", 4);
        T(g, 228, y + 63, o.action, "fw-t", 12, "middle", 600);
      }
      if (hi) {
        R(g, 20, y, 260, 82, "fw-hi-card", 10);
        T(g, 32, y + 24, o.title, "fw-t", 14, "start", 700);
        T(g, 32, y + 42, o.meta, "fw-ts", 11);
        if (i === 0 && state === 2) {
          R(g, 30, y + 52, 74, 20, "fw-hi-pill", 10);
          T(g, 67, y + 66, "Confirmed", "fw-tok", 11, "middle", 600);
        } else {
          T(g, 32, y + 64, o.seats, i === 0 && state === 1 ? "fw-twarn" : "fw-ts", 12, "start", i === 0 && state === 1 ? 700 : 400);
        }
        if (o.kind === "primary") { R(g, 186, y + 46, 84, 26, "fw-hi-btn", 13); T(g, 228, y + 63, o.action, "fw-ta", 12, "middle", 600); }
        if (o.kind === "secondary") { R(g, 186, y + 46, 84, 26, "fw-hi-btn2", 13); T(g, 228, y + 63, o.action, "fw-tacc", 12, "middle", 600); }
        if (o.kind === "link") { T(g, 228, y + 63, o.action, "fw-tacc", 12, "middle", 600); g.appendChild(svg("line", { x1: 206, y1: y + 67, x2: 250, y2: y + 67, "class": "fw-icon", "stroke-width": 1 })); }
      }
    }

    // Bottom navigation: four tabs, the first is selected.
    /* bottom navigation */
    for (i = 0; i < 4; i++) {
      x = 20 + i * 65;
      if (lo) { R(g, x, 400, 61, 52, "fw-lo", 4); T(g, x + 30, 430, "Nav", "fw-tm", 11, "middle"); }
      if (mid) {
        R(g, x, 400, 61, 52, i === 0 ? "fw-md-sel" : "fw-md", 4);
        T(g, x + 30, 430, NAV[i] === "My bookings" ? "Bookings" : NAV[i], "fw-t", 10, "middle", i === 0 ? 700 : 400);
      }
      if (hi) {
        C(g, x + 30, 416, 8, "fw-icon");
        T(g, x + 30, 441, NAV[i] === "My bookings" ? "Bookings" : NAV[i], i === 0 ? "fw-tacc" : "fw-ts", 10, "middle", i === 0 ? 700 : 400);
        if (i === 0) g.appendChild(svg("line", { x1: x + 10, y1: 400, x2: x + 51, y2: 400, "class": "fw-hi-navline" }));
      }
    }

    // Numbered markers (1 to 4) placed at the day picker, a class card, the primary action and the navigation; they match LEGEND.
    /* annotation markers */
    if (notes) {
      var pts = [[286, 70], [286, 128], [180, 172], [286, 408]];
      pts.forEach(function (p, k) {
        C(g, p[0], p[1], 9, "fw-mark");
        T(g, p[0], p[1] + 4, String(k + 1), "fw-tmark", 11, "middle", 700);
      });
    }
    return d;
  }

  // Page parts: title, help, result area, tab buttons and the body that is redrawn for each tab.
  /* ------------------------------------------------------------- chrome */
  var title = el("p", { "class": "widget-title", text: "Fidelity wireframes: one screen, three levels of finish" });
  var help = el("p", { "class": "widget-help", text: "Compare the Pulse Fitness Book a class screen at low, mid and high fidelity in three states, then match six design questions to the lowest fidelity that can answer them." });
  var out = el("div", { "class": "widget-out", "aria-live": "polite" });
  var body = el("div");
  var tabNames = ["Compare the screen", "Match the question"];
  var tabBtns = tabNames.map(function (n, i) {
    return ctx.button(n, function () { st.tab = i; st.focus = "tab" + i; render(); }, { "aria-pressed": String(i === 0), "data-k": "tab" + i });
  });
  var tabBar = el("div", { "class": "fw-tabs", role: "group", "aria-label": "Widget sections" }, tabBtns);

  /**
   * Replace the result text with the given parts (a mix of elements and plain text).
   */
  function put(parts) {
    ctx.clear(out);
    parts.forEach(function (p) { out.appendChild(p && p.nodeType ? p : document.createTextNode(p)); });
  }

  /* ------------------------------------------------------------- tab 1 */
  /**
   * Tab 1: choose a fidelity and a state, optionally show annotations, and see the screen next to what that fidelity can and cannot tell you.
   */
  function renderCompare() {
    var f = FIDS[st.fid], s = STATES[st.state];
    var fidBtns = FIDS.map(function (x, i) {
      return ctx.button(x.name, function () { st.fid = i; st.focus = "fid" + i; render(); }, { "aria-pressed": String(i === st.fid), "data-k": "fid" + i });
    });
    var stBtns = STATES.map(function (x, i) {
      return ctx.button(x.name, function () { st.state = i; st.focus = "st" + i; render(); }, { "aria-pressed": String(i === st.state), "data-k": "st" + i });
    });
    var chkId = ctx.uid("fwn");
    var chk = el("input", { type: "checkbox", id: chkId });
    chk.checked = st.notes;
    chk.addEventListener("change", function () { st.notes = chk.checked; render(); var n = body.querySelector("#" + chkId); if (n && n.focus) n.focus(); });

    body.appendChild(el("div", { "class": "fw-grp", role: "group", "aria-label": "Fidelity" }, [el("span", { "class": "fw-lab", text: "Fidelity:" })].concat(fidBtns)));
    body.appendChild(el("div", { "class": "fw-grp", role: "group", "aria-label": "Screen state" }, [el("span", { "class": "fw-lab", text: "State:" })].concat(stBtns)));
    body.appendChild(el("div", { "class": "fw-grp" }, el("label", { "for": chkId }, [chk, " Show annotations"])));

    var shot = el("div", { "class": "fw-shot" }, drawScreen(st.fid, st.state, st.notes));
    var info = el("div", { "class": "fw-info" });
    info.appendChild(el("h4", { text: f.name + ": " + f.tag }));
    info.appendChild(el("dl", null, [
      el("dt", { text: "Good for answering" }), el("dd", { text: f.answers }),
      el("dt", { text: "Cannot tell you" }), el("dd", { text: f.hides }),
      el("dt", { text: "Questions to ask a reviewer" }), el("dd", { text: f.ask }),
      el("dt", { text: "Cost to change one thing (illustrative)" }), el("dd", { text: f.effort })
    ]));
    if (st.notes) {
      info.appendChild(el("ol", { "class": "fw-legend" }, LEGEND.map(function (t) { return el("li", { text: t }); })));
    }
    body.appendChild(el("div", { "class": "fw-row" }, [shot, info]));
    body.appendChild(el("p", { "class": "fw-note", text: "Seat counts and class times are illustrative. The state names Confirmed and Waitlisted come from the Booking state machine. A finished wireframe set shows at least the browsing, success and full-class states." }));
    put([el("b", { text: f.name + ", " + s.name.toLowerCase() + " state. " }), s.note + " At this level you can learn: " + f.answers.charAt(0).toLowerCase() + f.answers.slice(1)]);
  }

  /* ------------------------------------------------------------- tab 2 */
  /**
   * Tab 2: show the current question with one button per fidelity. The first answer is final for that question (counted once);
   * then the reasoning is shown. Buttons move between questions and reset the score.
   */
  function renderMatch() {
    var q = QS[st.qi];
    var picked = st.picks[st.qi];
    body.appendChild(el("p", { "class": "fw-score", text: "Question " + (st.qi + 1) + " of " + QS.length + ". Rule of thumb: choose the lowest fidelity that can still answer the question. Score so far: " + st.score + " correct." }));
    body.appendChild(el("p", { "class": "fw-q", text: q.q }));
    var opts = el("div", { role: "group", "aria-label": "Choose a fidelity" });
    FIDS.forEach(function (x, i) {
      var b = ctx.button(x.name + " (" + x.tag.toLowerCase() + ")", function () {
        if (st.picks[st.qi] != null) return;
        st.picks[st.qi] = i;
        if (i === q.best) st.score += 1;
        st.focus = "opt" + i;
        render();
      }, { "class": "fw-opt", "aria-pressed": String(picked === i), "data-k": "opt" + i });
      if (picked != null) b.setAttribute("aria-disabled", "true");
      opts.appendChild(b);
    });
    body.appendChild(opts);
    var nav = el("div", { "class": "fw-grp" }, [
      ctx.button("Previous question", function () { st.qi = (st.qi + QS.length - 1) % QS.length; st.focus = "prev"; render(); }, { "data-k": "prev" }),
      ctx.button("Next question", function () { st.qi = (st.qi + 1) % QS.length; st.focus = "next"; render(); }, { "data-k": "next" }),
      ctx.button("Reset score", function () { st.picks = {}; st.score = 0; st.qi = 0; st.focus = "reset"; render(); }, { "data-k": "reset" })
    ]);
    body.appendChild(nav);
    if (picked == null) {
      put(["Pick a fidelity to see the reasoning. Think about what the question is really asking: structure, content, or visual design."]);
    } else {
      var right = picked === q.best;
      put([el("b", { "class": right ? "widget-ok" : "widget-bad", text: right ? "Right. " : "Not quite. " }),
        "The best answer is " + FIDS[q.best].name.toLowerCase() + ". " + q.why +
        (right ? "" : " You picked " + FIDS[picked].name.toLowerCase() + (picked < q.best ? ", which cannot show what this question needs." : ", which costs more than the question requires and invites the wrong kind of feedback."))]);
    }
  }

  /* ------------------------------------------------------------- render */
  /**
   * Redraw the active tab, then put keyboard focus back on the control the student just used (found by its data-k attribute),
   * so keyboard users do not lose their place.
   */
  function render() {
    tabBtns.forEach(function (b, i) { b.setAttribute("aria-pressed", String(i === st.tab)); });
    ctx.clear(body);
    if (st.tab === 0) renderCompare(); else renderMatch();
    if (st.focus) {
      var f = root.querySelector('[data-k="' + st.focus + '"]');
      if (f && f.focus) f.focus();
      st.focus = "";
    }
  }

  // Attach the widget to the container the host gave us and draw the first view.
  root.appendChild(el("div", null, [title, help, tabBar, body, out]));
  // Draw the first view.
  render();
});
