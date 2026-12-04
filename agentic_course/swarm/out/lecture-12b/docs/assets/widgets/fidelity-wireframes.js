/* Fidelity wireframes (IST 420, Week 12 Lecture B).
   One idea in two modes: fidelity is a choice about how much detail to pay for, and each level answers
   different design questions.
     1. Compare fidelity: the same Pulse Fitness "Book a Class" phone screen drawn at low, mid and high
        fidelity, in four screen states (browsing, booked, class full and waitlisted, class filled during
        the tap). Notes can be switched on to see what each region is doing. A side panel says what the
        level can decide, what it cannot, what it costs to change and what feedback it invites.
     2. Which level answers it: six design questions about Pulse Fitness screens. Pick the cheapest
        fidelity that can answer each one; the drawing switches to your choice so you can see what is
        and is not visible there.
   The class names, times and seat counts on the drawn screen are illustrative content for the exercise.
   The status words (Confirmed, Waitlisted) are Booking states from the case model. No schedule facts live
   in this file, and nothing here touches the network. */
ISTW.register("fidelity-wireframes", function (root, ctx) {
  var el = ctx.el, svg = ctx.svg;

  ctx.css("fidelity-wireframes",
    ".fw-tabs,.fw-seg{display:flex;flex-wrap:wrap;gap:.35rem;align-items:center}" +
    ".fw-tabs{margin:.2rem 0 .7rem}" +
    ".fw-tabs button[aria-pressed=true],.fw-seg button[aria-pressed=true]{background:var(--accent);color:var(--accent-ink);border-color:var(--accent)}" +
    ".fw-ctl{display:flex;flex-wrap:wrap;gap:.5rem .9rem;align-items:center;margin:.2rem 0 .8rem}" +
    ".fw-ctl label{display:flex;align-items:center;gap:.4rem;font-size:.84rem;color:var(--ink-soft)}" +
    ".fw-ctl select{max-width:100%;font-size:.86rem}" +
    ".fw-cols{display:flex;flex-wrap:wrap;gap:.9rem;align-items:flex-start}" +
    ".fw-phonewrap{flex:1 1 17rem;min-width:0;max-width:22rem}" +
    ".fw-phone-svg{display:block;width:100%;height:auto}" +
    ".fw-side{flex:1 1 15rem;min-width:0}" +
    ".fw-card{border:1px solid var(--line);border-radius:8px;background:var(--surface-2);padding:.5rem .7rem;margin:0 0 .55rem;font-size:.85rem;color:var(--ink-soft)}" +
    ".fw-card h4{margin:0 0 .15rem;font-size:.74rem;letter-spacing:.08em;text-transform:uppercase;color:var(--accent)}" +
    ".fw-card p{margin:0}" +
    ".fw-legend{margin:.5rem 0 0;padding-left:1.3rem;font-size:.8rem;color:var(--ink-soft)}" +
    ".fw-legend li{margin:.15rem 0}" +
    ".fw-q{font-size:.95rem;color:var(--ink);margin:.1rem 0 .6rem;font-weight:600}" +
    ".fw-prog{font-size:.78rem;color:var(--muted);margin:0 0 .3rem}" +
    ".fw-ans{display:flex;flex-wrap:wrap;gap:.4rem;margin:.2rem 0 .6rem}" +
    ".fw-ans button.fw-right{border-color:var(--correct);background:var(--correct-bg);color:var(--ink)}" +
    ".fw-ans button.fw-wrong{border-color:var(--incorrect);background:var(--incorrect-bg);color:var(--ink)}" +
    ".fw-phone{fill:var(--surface);stroke:var(--line-strong);stroke-width:2}" +
    ".fw-phone-svg text{font-size:12px}" +
    ".fw-t{fill:var(--ink)}" +
    ".fw-b{font-weight:700}" +
    ".fw-s{fill:var(--ink-soft)}" +
    ".fw-m{fill:var(--muted)}" +
    ".fw-lo{fill:var(--surface-2);stroke:var(--ink-soft);stroke-width:1.3;stroke-dasharray:5 3}" +
    ".fw-bar{fill:var(--line-strong)}" +
    ".fw-md{fill:var(--surface);stroke:var(--ink-soft);stroke-width:1.2}" +
    ".fw-md2{fill:var(--surface-2);stroke:var(--ink-soft);stroke-width:1.2}" +
    ".fw-hi{fill:var(--surface-2);stroke:var(--line);stroke-width:1}" +
    ".fw-bar-hi{fill:var(--accent);stroke:var(--accent)}" +
    ".fw-onacc{fill:var(--accent-ink)}" +
    ".fw-pillw{fill:var(--surface);stroke:var(--surface)}" +
    ".fw-prim{fill:var(--accent);stroke:var(--accent)}" +
    ".fw-outl{fill:var(--surface);stroke:var(--accent);stroke-width:1.6}" +
    ".fw-ghost{fill:var(--surface);stroke:var(--line-strong);stroke-width:1.4}" +
    ".fw-acc{fill:var(--accent)}" +
    ".fw-neutral{fill:var(--surface);stroke:var(--line-strong)}" +
    ".fw-ok{fill:var(--correct-bg);stroke:var(--correct)}" +
    ".fw-ok-t{fill:var(--correct)}" +
    ".fw-bad{fill:var(--incorrect-bg);stroke:var(--incorrect)}" +
    ".fw-bad-t{fill:var(--incorrect)}" +
    ".fw-wait{fill:var(--partial-bg);stroke:var(--partial)}" +
    ".fw-wait-t{fill:var(--partial)}" +
    ".fw-chip{fill:var(--surface);stroke:var(--accent);stroke-width:1.2}" +
    ".fw-note{fill:var(--accent);stroke:var(--surface);stroke-width:1.5}" +
    ".fw-note-t{fill:var(--accent-ink);font-weight:700}");

  /* ================================================================ data */
  var W = 320, H = 452;
  var LEVELS = [
    { id: "low", name: "Low" },
    { id: "mid", name: "Mid" },
    { id: "high", name: "High" }
  ];
  function levelIndex(id) { for (var i = 0; i < LEVELS.length; i++) if (LEVELS[i].id === id) return i; return 0; }

  var STATES = [
    { id: "browse", name: "Browsing (default)", booking: "No booking exists yet. Every row offers the action that fits its class.",
      key: 2, note: "The control follows the class: Book where seats remain, Join Waitlist on the full class. The member never taps a button that is bound to fail.",
      status: ["Riverside | 4 classes shown"],
      alt: "Browsing: Cycling, Yoga and Pilates offer Book; the full HIIT class offers Join Waitlist." },
    { id: "booked", name: "Booked (success)", booking: "The Booking is Confirmed (Requested to Confirmed when the capacity check finds seats).",
      key: 0, note: "The row now says Confirmed in words. Cancel booking is offered only while the class has not started, matching the guard on the Confirmed to Cancelled transition.",
      status: ["You're booked: Cycling, Tue 6:00 am", "You can cancel until class starts."],
      alt: "Booked: the Cycling row shows Confirmed and a Cancel booking button." },
    { id: "wait", name: "Class full, joined waitlist", booking: "The Booking is Waitlisted (Requested to Waitlisted when the class is full). If a spot opens, it moves to Confirmed.",
      key: 2, note: "The row says Waitlisted in words. The waitlist order is an open question: the case says Elite members get a priority waitlist but does not say how it orders the line, so no position number is shown.",
      status: ["You're on the waitlist: HIIT, Tue 6:00 pm", "We confirm you if a spot opens."],
      alt: "Waitlisted: the HIIT row shows Waitlisted and a Cancel booking button." },
    { id: "race", name: "Class filled during the tap", booking: "The Booking is Waitlisted, reached by an unplanned route: the class filled between loading the screen and tapping Book.",
      key: 1, note: "The state machine puts a booking on the waitlist when the capacity check finds the class full. Whether to ask first is a design question the case leaves open, so the screen explains what happened and offers Cancel booking as the undo.",
      status: ["Yoga filled as you tapped Book, so you", "are on the waitlist. Cancel to undo."],
      alt: "Class filled during the tap: the Yoga row shows Waitlisted with a message explaining why." }
  ];
  function stateById(id) { for (var i = 0; i < STATES.length; i++) if (STATES[i].id === id) return STATES[i]; return STATES[0]; }

  function rowsFor(stateId) {
    var rows = [
      { name: "Cycling", icon: "C", when: "Tue 6:00 am", kind: "open", text: "3 seats left", btn: "Book" },
      { name: "Yoga", icon: "Y", when: "Tue 7:30 am", kind: "open", text: "6 seats left", btn: "Book" },
      { name: "HIIT", icon: "H", when: "Tue 6:00 pm", kind: "full", text: "Full: 0 seats left", btn: "Join Waitlist" },
      { name: "Pilates", icon: "P", when: "Wed 9:00 am", kind: "open", text: "8 seats left", btn: "Book" }
    ];
    if (stateId === "booked") { rows[0].kind = "confirmed"; rows[0].text = "Confirmed"; rows[0].btn = "Cancel booking"; }
    if (stateId === "wait") { rows[2].kind = "waitlisted"; rows[2].text = "Waitlisted"; rows[2].btn = "Cancel booking"; }
    if (stateId === "race") { rows[1].kind = "waitlisted"; rows[1].text = "Waitlisted"; rows[1].btn = "Cancel booking"; }
    return rows;
  }

  var INFO = {
    low: {
      head: "Low fidelity: boxes, placeholders and a few labels",
      decides: "What the screen is for, which areas it has, where the menu and the main action sit, and how a member arrives and leaves.",
      cannot: "Whether real words fit, how the hierarchy reads, what color or type will do to the meaning.",
      cost: "Cheapest. Redrawing takes a minute or two, and nobody minds crossing out a box.",
      feedback: "\"Should Book sit on the right of every row? Do we need filters on this screen at all?\""
    },
    mid: {
      head: "Mid fidelity: real labels and content, still grayscale",
      decides: "Whether real content fits, whether labels match the Booking states, whether every state is covered, and how many steps a task takes.",
      cannot: "Color and contrast, brand feel, comfort of the touch targets at real size, anything about motion.",
      cost: "Moderate. Labels and states must stay consistent across frames, so one change can touch several screens.",
      feedback: "\"The word Held is not what the front desk calls it. Where is the state for a full class?\""
    },
    high: {
      head: "High fidelity: visual design added",
      decides: "Whether it looks right and reads clearly, whether color carries meaning alone, and whether stakeholders can sign off and developers can build from it.",
      cannot: "It is still not the system: no real data and no real timing, and it cannot rescue a structure nobody checked earlier.",
      cost: "Highest. Color, icons and spacing are tied together, and polish makes people reluctant to cut anything.",
      feedback: "\"Could the blue be a little brighter? I am not sure about that icon.\""
    }
  };

  var QUESTIONS = [
    { q: "Should the member app keep its four menu destinations on every screen, and should the menu sit at the top?", min: 0,
      why: "This is a structure decision: which areas exist and where they sit. Boxes and labels show it completely, and spending time on type and color first would be wasted if the answer moves the menu.",
      lowWhy: "" },
    { q: "Will the words Join Waitlist and Cancel booking fit on one line inside a class row on a small phone, beside the class name and time?", min: 1,
      why: "Fit depends on real words at realistic proportions. Color adds nothing to the answer.",
      lowWhy: "Placeholder bars and generic boxes cannot tell you whether the real words fit; a box can look fine and the actual label can still overflow." },
    { q: "Is the front desk better served by a console that opens on today's class roster than by one that opens on a blank search box?", min: 0,
      why: "This is a question about structure and flow. Two box sketches of the first screen are enough, and the answer shapes every screen after it.",
      lowWhy: "" },
    { q: "Do the status words on each roster row match the Booking states: Confirmed, Waitlisted, CheckedIn and NoShow?", min: 1,
      why: "You need the actual words on the screen to compare them with the model. Color is not needed for the comparison.",
      lowWhy: "Placeholder bars hide the words, so there is nothing to compare with the Booking states." },
    { q: "Can a member who cannot tell red from green still see that a class is full?", min: 2,
      why: "The test needs the real colors shown together with the word Full, to check whether color is doing the work alone.",
      lowWhy: "A grayscale drawing has no color to test, so the question cannot even be asked until color is on the screen." },
    { q: "Will the owner approve the look of the member app before developers start building it?", min: 2,
      why: "Approval of the look needs the look. Show it only after structure and content have settled, so approval is not wasted on a layout that will change.",
      lowWhy: "A sign-off on the look cannot be given on a drawing that deliberately has none." }
  ];

  /* ============================================================== state */
  var st = { level: "low", state: "browse", notes: false, mode: "compare", q: 0, score: 0, answered: false, done: false };

  /* ================================================================ dom */
  var title = el("p", { "class": "widget-title", text: "One screen, three fidelities" });
  var help = el("p", { "class": "widget-help", text: "Switch the fidelity to see the same Pulse Fitness Book a Class screen at each level, then try the six questions to practice choosing the cheapest level that can answer a design question." });
  var out = el("div", { "class": "widget-out", "aria-live": "polite" });

  var tabBtns = {};
  var tabs = el("div", { "class": "fw-tabs", role: "group", "aria-label": "Mode" });
  [["compare", "Compare fidelity"], ["test", "Which level answers it?"]].forEach(function (t) {
    var b = ctx.button(t[1], function () { setMode(t[0]); }, { "aria-pressed": t[0] === "compare" ? "true" : "false" });
    tabBtns[t[0]] = b;
    tabs.appendChild(b);
  });

  var levelBtns = {};
  var levelGroup = el("span", { "class": "fw-seg", role: "group", "aria-label": "Fidelity shown" });
  LEVELS.forEach(function (lv) {
    var b = ctx.button(lv.name, function () { setLevel(lv.id, true); }, { "aria-pressed": lv.id === st.level ? "true" : "false" });
    levelBtns[lv.id] = b;
    levelGroup.appendChild(b);
  });
  var stateSel = el("select", { "aria-label": "Screen state" });
  STATES.forEach(function (s) { stateSel.appendChild(el("option", { value: s.id, text: s.name })); });
  stateSel.addEventListener("change", function () { st.state = stateSel.value; draw(); announceCompare(); });
  var notesBtn = ctx.button("Show notes", function () {
    st.notes = !st.notes;
    notesBtn.setAttribute("aria-pressed", String(st.notes));
    notesBtn.textContent = st.notes ? "Hide notes" : "Show notes";
    draw();
  }, { "aria-pressed": "false" });

  var controls = el("div", { "class": "fw-ctl" }, [
    el("label", null, ["Fidelity", levelGroup]),
    el("label", null, ["Screen state", stateSel]),
    notesBtn
  ]);

  var drawing = svg("svg", { "class": "fw-phone-svg", viewBox: "0 0 " + W + " " + H, role: "img" });
  var legend = el("ol", { "class": "fw-legend" });
  var phoneWrap = el("div", { "class": "fw-phonewrap" }, [drawing, legend]);

  /* compare panel */
  var cards = {};
  var comparePanel = el("div");
  [["head", "Level"], ["decides", "What it can decide"], ["cannot", "What it cannot tell you"],
   ["cost", "Cost to change"], ["feedback", "Feedback it tends to invite"], ["booking", "Booking state this screen shows"]].forEach(function (c) {
    var p = el("p");
    cards[c[0]] = p;
    comparePanel.appendChild(el("div", { "class": "fw-card" }, [el("h4", { text: c[1] }), p]));
  });

  /* test panel */
  var qProg = el("p", { "class": "fw-prog" });
  var qText = el("p", { "class": "fw-q" });
  var ansBtns = [];
  var ansWrap = el("div", { "class": "fw-ans", role: "group", "aria-label": "Cheapest fidelity that can answer the question" });
  LEVELS.forEach(function (lv, i) {
    var b = ctx.button(lv.name + " fidelity", function () { answer(i); });
    ansBtns.push(b);
    ansWrap.appendChild(b);
  });
  var nextBtn = ctx.button("Next question", function () { next(); });
  nextBtn.hidden = true;
  var testPanel = el("div", null, [qProg, qText, ansWrap, nextBtn]);
  testPanel.hidden = true;

  var side = el("div", { "class": "fw-side" }, [comparePanel, testPanel]);
  root.appendChild(el("div", null, [title, help, tabs, controls, el("div", { "class": "fw-cols" }, [phoneWrap, side]), out]));

  /* ============================================================== drawing */
  function R(x, y, w, h, cls, rx) {
    return svg("rect", { "class": cls, x: x, y: y, width: w, height: h, rx: rx || 0 });
  }
  function T(x, y, s, cls, anchor, size) {
    var a = { "class": cls, x: x, y: y, "text-anchor": anchor || "start" };
    if (size) a.style = "font-size:" + size + "px";
    return svg("text", a, s);
  }
  function add(n) { drawing.appendChild(n); }
  function pillW(s, size) { return Math.round(14 + s.length * (size || 10.5) * 0.56); }

  function drawNav(lv) {
    var labels = ["Classes", "My bookings", "Membership", "Profile"];
    if (lv === "low") {
      add(R(10, 10, 300, 34, "fw-lo", 6));
      add(T(160, 31, "Menu: four destinations", "fw-t fw-m", "middle", 11));
    } else if (lv === "mid") {
      add(R(10, 10, 300, 34, "fw-md2", 6));
      labels.forEach(function (s, i) {
        add(T(47.5 + i * 75, 31, s, i === 0 ? "fw-t fw-b" : "fw-t", "middle", 11));
      });
      add(R(20, 36, 55, 2, "fw-acc", 0));
    } else {
      add(R(10, 10, 300, 34, "fw-prim", 10));
      add(R(14, 14, 66, 26, "fw-pillw", 13));
      labels.forEach(function (s, i) {
        add(T(47.5 + i * 75, 31, s, i === 0 ? "fw-t fw-b" : "fw-onacc", "middle", 11));
      });
    }
  }

  function drawTitle(lv) {
    if (lv === "low") {
      add(R(10, 56, 170, 14, "fw-bar", 3));
    } else if (lv === "mid") {
      add(T(10, 70, "Classes > Riverside > This week", "fw-t fw-b", "start", 13));
    } else {
      add(T(10, 72, "Classes", "fw-t fw-b", "start", 19));
      add(T(310, 72, "Riverside, this week", "fw-t fw-m", "end", 11.5));
    }
  }

  function drawChips(lv) {
    if (lv === "low") {
      add(R(10, 82, 70, 22, "fw-lo", 11));
      add(R(86, 82, 70, 22, "fw-lo", 11));
    } else if (lv === "mid") {
      add(R(10, 82, 86, 22, "fw-md", 11));
      add(T(53, 97, "Riverside ×", "fw-t", "middle", 11.5));
      add(R(102, 82, 86, 22, "fw-md", 11));
      add(T(145, 97, "This week ×", "fw-t", "middle", 11.5));
    } else {
      add(R(10, 82, 86, 22, "fw-chip", 11));
      add(T(53, 97, "Riverside ×", "fw-t fw-acc", "middle", 11.5));
      add(R(102, 82, 86, 22, "fw-chip", 11));
      add(T(145, 97, "This week ×", "fw-t fw-acc", "middle", 11.5));
    }
  }

  function pillClasses(kind) {
    if (kind === "full") return ["fw-bad", "fw-bad-t"];
    if (kind === "confirmed") return ["fw-ok", "fw-ok-t"];
    if (kind === "waitlisted") return ["fw-wait", "fw-wait-t"];
    return ["fw-neutral", "fw-s"];
  }

  function drawRow(lv, r, i) {
    var y = 112 + i * 73, bx = 196, by = y + 19, bw = 104, bh = 30;
    var cx = bx + bw / 2, cy = by + bh / 2 + 4;
    if (lv === "low") {
      add(R(10, y, 300, 68, "fw-lo", 6));
      add(R(20, y + 14, 120, 10, "fw-bar", 3));
      add(R(20, y + 32, 84, 8, "fw-bar", 3));
      add(R(20, y + 48, 60, 8, "fw-bar", 3));
      add(R(bx, by, bw, bh, "fw-lo", 6));
      add(T(cx, cy, r.btn, "fw-t", "middle", 11.5));
    } else if (lv === "mid") {
      add(R(10, y, 300, 68, "fw-md", 6));
      add(T(20, y + 24, r.name, "fw-t fw-b", "start", 13));
      add(T(20, y + 42, r.when, "fw-t fw-s", "start", 11.5));
      add(T(20, y + 58, r.text, r.kind === "open" ? "fw-t fw-s" : "fw-t fw-b", "start", 11.5));
      add(R(bx, by, bw, bh, "fw-md", 6));
      add(T(cx, cy, r.btn, "fw-t", "middle", 12));
    } else {
      add(R(10, y, 300, 68, "fw-hi", 10));
      add(svg("circle", { "class": "fw-chip", cx: 33, cy: y + 34, r: 15 }));
      add(T(33, y + 39, r.icon, "fw-t fw-b fw-acc", "middle", 13));
      add(T(58, y + 23, r.name, "fw-t fw-b", "start", 14));
      add(T(58, y + 39, r.when, "fw-t fw-m", "start", 11.5));
      var pc = pillClasses(r.kind);
      var pw = pillW(r.text, 10.5);
      add(R(58, y + 46, pw, 16, pc[0], 8));
      add(T(58 + pw / 2, y + 58, r.text, "fw-t fw-b " + pc[1], "middle", 10.5));
      if (r.btn === "Book") {
        add(R(bx, by, bw, bh, "fw-prim", 15));
        add(T(cx, cy, r.btn, "fw-t fw-b fw-onacc", "middle", 12));
      } else if (r.btn === "Join Waitlist") {
        add(R(bx, by, bw, bh, "fw-outl", 15));
        add(T(cx, cy, r.btn, "fw-t fw-b fw-acc", "middle", 12));
      } else {
        add(R(bx, by, bw, bh, "fw-ghost", 15));
        add(T(cx, cy, r.btn, "fw-t", "middle", 12));
      }
    }
  }

  function drawStatus(lv, lines, stateId) {
    var y = 408, h = 36;
    if (lv === "low") {
      add(R(10, y, 300, h, "fw-lo", 6));
      add(R(20, y + 9, 150, 7, "fw-bar", 3));
      add(R(20, y + 21, 100, 7, "fw-bar", 3));
    } else if (lv === "mid") {
      add(R(10, y, 300, h, "fw-md2", 6));
      lines.forEach(function (s, i) {
        add(T(20, lines.length === 1 ? y + 23 : y + 15 + i * 13, s, "fw-t", "start", 11));
      });
    } else {
      add(R(10, y, 300, h, "fw-hi", 10));
      var dot = stateId === "booked" ? "fw-ok" : (stateId === "wait" || stateId === "race") ? "fw-wait" : "fw-chip";
      add(svg("circle", { "class": dot, cx: 24, cy: y + h / 2, r: 5 }));
      lines.forEach(function (s, i) {
        add(T(36, lines.length === 1 ? y + 23 : y + 15 + i * 13, s, i === 0 ? "fw-t fw-b" : "fw-t fw-s", "start", 11));
      });
    }
  }

  function marker(n, x, y) {
    add(svg("circle", { "class": "fw-note", cx: x, cy: y, r: 9 }));
    add(T(x, y + 4, String(n), "fw-note-t", "middle", 11));
  }

  function draw() {
    var s = stateById(st.state);
    var rows = rowsFor(st.state);
    ctx.clear(drawing);
    drawing.setAttribute("aria-label", "Wireframe of the Pulse Fitness Book a Class screen at " +
      LEVELS[levelIndex(st.level)].name.toLowerCase() + " fidelity. " + s.alt);
    add(R(1, 1, W - 2, H - 2, "fw-phone", 18));
    drawNav(st.level);
    drawTitle(st.level);
    drawChips(st.level);
    rows.forEach(function (r, i) { drawRow(st.level, r, i); });
    drawStatus(st.level, s.status, st.state);
    ctx.clear(legend);
    if (st.notes) {
      marker(1, 304, 12);
      marker(2, 302, 54);
      marker(3, 300, 112 + s.key * 73 + 19);
      marker(4, 304, 410);
      [
        "Navigation area: the same four destinations in the same place on every screen (layout).",
        "The title and filter chips tell the member what the list holds (content awareness).",
        s.note,
        "Status area: says what just happened and what the member can do next."
      ].forEach(function (t) { legend.appendChild(el("li", { text: t })); });
      legend.hidden = false;
    } else {
      legend.hidden = true;
    }
    fillCompare();
  }

  function fillCompare() {
    var info = INFO[st.level], s = stateById(st.state);
    cards.head.textContent = info.head;
    cards.decides.textContent = info.decides;
    cards.cannot.textContent = info.cannot;
    cards.cost.textContent = info.cost;
    cards.feedback.textContent = info.feedback;
    cards.booking.textContent = s.booking;
  }

  /* ============================================================== actions */
  function say(parts) {
    ctx.clear(out);
    parts.forEach(function (p) {
      out.appendChild(typeof p === "string" ? document.createTextNode(p) : el("b", { text: p.b }));
    });
  }

  function announceCompare() {
    var lv = LEVELS[levelIndex(st.level)].name, s = stateById(st.state);
    say([{ b: lv + " fidelity, " + s.name + ". " }, INFO[st.level].decides]);
  }

  function setLevel(id, announce) {
    st.level = id;
    LEVELS.forEach(function (lv) { levelBtns[lv.id].setAttribute("aria-pressed", String(lv.id === id)); });
    draw();
    if (announce && st.mode === "compare") announceCompare();
  }

  function setMode(m) {
    st.mode = m;
    tabBtns.compare.setAttribute("aria-pressed", String(m === "compare"));
    tabBtns.test.setAttribute("aria-pressed", String(m === "test"));
    comparePanel.hidden = m !== "compare";
    testPanel.hidden = m !== "test";
    if (m === "test") {
      startTest();
    } else {
      announceCompare();
    }
  }

  function startTest() {
    st.q = 0; st.score = 0; st.answered = false; st.done = false;
    showQuestion();
  }

  function showQuestion() {
    var q = QUESTIONS[st.q];
    st.answered = false;
    qProg.textContent = "Question " + (st.q + 1) + " of " + QUESTIONS.length + ". Score so far: " + st.score;
    qText.textContent = q.q;
    ansBtns.forEach(function (b) { b.className = ""; b.disabled = false; });
    ansWrap.hidden = false;
    nextBtn.hidden = true;
    say([{ b: "Pick the cheapest fidelity that can answer this. " }, "Switch the Fidelity buttons to look at what each level shows before you decide."]);
  }

  function answer(i) {
    if (st.done || st.answered) return;
    var q = QUESTIONS[st.q];
    st.answered = true;
    var ok = i === q.min;
    if (ok) st.score++;
    ansBtns.forEach(function (b, j) {
      b.disabled = true;
      if (j === q.min) b.className = "fw-right";
      else if (j === i) b.className = "fw-wrong";
    });
    setLevel(LEVELS[i].id, false);
    var best = LEVELS[q.min].name.toLowerCase();
    if (ok) {
      say([{ b: "Right: " + best + " fidelity is the cheapest that works. " }, q.why]);
    } else if (i < q.min) {
      say([{ b: "Too low. " }, q.lowWhy + " The cheapest level that works is " + best + ". " + q.why]);
    } else {
      say([{ b: "That works, but it costs more than it needs to. " }, "The cheapest level that can answer it is " + best + ". " + q.why]);
    }
    qProg.textContent = "Question " + (st.q + 1) + " of " + QUESTIONS.length + ". Score so far: " + st.score;
    nextBtn.textContent = st.q === QUESTIONS.length - 1 ? "See your result" : "Next question";
    nextBtn.hidden = false;
  }

  function next() {
    if (st.done) { startTest(); return; }
    if (!st.answered) return;
    if (st.q < QUESTIONS.length - 1) {
      st.q++;
      showQuestion();
      return;
    }
    st.done = true;
    qProg.textContent = "Finished.";
    qText.textContent = "You picked the cheapest level on " + st.score + " of " + QUESTIONS.length + " questions.";
    ansWrap.hidden = true;
    nextBtn.textContent = "Try again";
    nextBtn.hidden = false;
    say([{ b: "Result: " + st.score + " of " + QUESTIONS.length + ". " },
      "The pattern to keep: structure questions go to low fidelity, content and label questions to mid, and questions about look and color to high. Use the lowest level that can answer, and move up only when the question needs it."]);
  }

  /* ================================================================= start */
  draw();
  announceCompare();
});
