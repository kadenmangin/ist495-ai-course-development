/* UI audit (IST 420, Week 12 Lecture A).
   Two ideas about the human-computer interaction (HCI) layer, one per tab.
     1. Audit a screen: a first-draft Pulse Fitness front-desk check-in roster is shown beside nine pieces of evidence.
        The learner files each piece of evidence under the interface principle or design area it belongs to (or marks
        it as fine), checks the audit, and can switch the drawing to a redesign that fixes the problems.
     2. Validate an input: a walk-in booking form runs the five validation checks in order (completeness, format,
        range, consistency, database compatibility) and shows which check stops each kind of bad entry.
   Everything here is an illustration. The member IDs, class times, seat counts, the peak and off-peak labels and the
   limit of two seats are illustrative assumptions for the exercise, not rules from the case packet. The Booking
   status words (Confirmed, Waitlisted) are the canonical states. No schedule facts live in this file. */
ISTW.register("ui-audit", function (root, ctx) {
  var el = ctx.el, svg = ctx.svg;

  ctx.css("ui-audit",
    ".ua-tabs{display:flex;flex-wrap:wrap;gap:.35rem;margin:.2rem 0 .8rem}" +
    ".ua-row{display:flex;flex-wrap:wrap;gap:1rem;margin:.4rem 0}" +
    ".ua-shot{flex:0 1 22rem;min-width:0;width:100%;max-width:24rem}" +
    ".ua-side{flex:1 1 17rem;min-width:0}" +
    ".ua-card{border:1px solid var(--line);border-radius:8px;padding:.5rem .65rem;margin:.4rem 0;background:var(--surface-2);font-size:.88rem;color:var(--ink)}" +
    ".ua-card.ua-ok{border-color:var(--correct);background:var(--correct-bg)}" +
    ".ua-card.ua-no{border-color:var(--incorrect);background:var(--incorrect-bg)}" +
    ".ua-card p{margin:0 0 .35rem}" +
    ".ua-ctl{display:flex;flex-wrap:wrap;gap:.4rem;align-items:center}" +
    ".ua-ctl select{max-width:100%;min-width:0}" +
    ".ua-why{margin:.4rem 0 0;font-size:.84rem;color:var(--ink-soft)}" +
    ".ua-score{font-size:.9rem;font-weight:600;margin:.5rem 0}" +
    ".ua-note{font-size:.8rem;color:var(--muted);margin:.4rem 0}" +
    ".ua-grp{display:flex;flex-wrap:wrap;gap:.35rem;margin:.4rem 0}" +
    ".ua-lab{font-size:.8rem;color:var(--muted);margin:.5rem 0 .1rem}" +
    ".ua-form{display:flex;flex-wrap:wrap;gap:.6rem;margin:.5rem 0}" +
    ".ua-form label{display:flex;flex-direction:column;gap:.15rem;font-size:.82rem;color:var(--ink-soft);min-width:9rem;flex:1 1 9rem}" +
    ".ua-form input,.ua-form select{min-width:0;width:100%;box-sizing:border-box}" +
    ".ua-chk{display:flex;flex-wrap:wrap;gap:.3rem .7rem;align-items:baseline;border:1px solid var(--line);border-radius:8px;padding:.45rem .65rem;margin:.35rem 0;font-size:.86rem;background:var(--surface-2);color:var(--ink)}" +
    ".ua-chk b{flex:0 0 11rem;min-width:0}" +
    ".ua-chk span.ua-rule{flex:1 1 14rem;min-width:0;color:var(--ink-soft)}" +
    ".ua-chk span.ua-res{flex:1 1 100%;min-width:0}" +
    ".ua-chk.ua-pass{border-color:var(--correct);background:var(--correct-bg)}" +
    ".ua-chk.ua-fail{border-color:var(--incorrect);background:var(--incorrect-bg)}" +
    ".ua-chk.ua-skip{opacity:.75}" +
    ".ua-frame{fill:var(--surface);stroke:var(--line-strong);stroke-width:1.5}" +
    ".ua-bar{fill:var(--surface-2);stroke:var(--line)}" +
    ".ua-line{stroke:var(--line);stroke-width:1;fill:none}" +
    ".ua-cell{fill:var(--line)}" +
    ".ua-box{fill:var(--surface);stroke:var(--ink-soft);stroke-width:1.2}" +
    ".ua-btn-grey{fill:var(--surface-2);stroke:var(--line-strong);stroke-width:1}" +
    ".ua-btn{fill:var(--accent)}" +
    ".ua-btn-off{fill:var(--surface-2);stroke:var(--line-strong);stroke-width:1.2;stroke-dasharray:4 3}" +
    ".ua-toast{fill:var(--ink);opacity:.88}" +
    ".ua-chip{fill:var(--correct-bg);stroke:var(--correct);stroke-width:1}" +
    ".ua-chipw{fill:var(--partial-bg);stroke:var(--partial);stroke-width:1}" +
    ".ua-okbar{fill:var(--correct-bg);stroke:var(--correct);stroke-width:1}" +
    ".ua-tabon{fill:var(--accent)}" +
    ".ua-hl{fill:none;stroke:var(--incorrect);stroke-width:2.4;stroke-dasharray:6 4}" +
    ".ua-t{fill:var(--ink)}.ua-ts{fill:var(--ink-soft)}.ua-tm{fill:var(--muted)}.ua-ta{fill:var(--accent-ink)}" +
    ".ua-tok{fill:var(--correct)}.ua-twarn{fill:var(--partial)}.ua-tinv{fill:var(--surface)}");

  /* ------------------------------------------------------------- data */
  var OPTIONS = [
    { id: "layout", name: "Layout" },
    { id: "content", name: "Content awareness" },
    { id: "aesthetics", name: "Aesthetics" },
    { id: "ux", name: "User experience" },
    { id: "consistency", name: "Consistency" },
    { id: "effort", name: "Minimal user effort" },
    { id: "nav", name: "Navigation design" },
    { id: "input", name: "Input design" },
    { id: "output", name: "Output design" },
    { id: "fine", name: "Not a problem" }
  ];
  var OPT_NAME = {};
  OPTIONS.forEach(function (o) { OPT_NAME[o.id] = o.name; });

  /* region = [x, y, w, h] in the 360 by 300 drawing; null when the evidence is not about this screen */
  var EVIDENCE = [
    { id: "e1", ans: "layout", region: [0, 262, 360, 38],
      text: "Navigation links sit at the bottom of this screen, a Saved message pops up over the middle of the roster, and the booking screens keep navigation at the top.",
      why: "Layout means stable areas for stable jobs: navigation, work and status. Here the areas change places from screen to screen and the status message covers the work area." },
    { id: "e2", ans: "content", region: [0, 34, 360, 30],
      text: "The heading says only Check-in. Nothing names the studio, the class or the start time, so an associate who covers two studios cannot tell which roster this is.",
      why: "Content awareness means the user always knows where they are and what the screen is showing. A heading that names the studio, class and time answers both." },
    { id: "e3", ans: "aesthetics", region: [0, 94, 360, 162],
      text: "Each row packs ten columns of small grey text edge to edge with no white space, so the eye cannot find the member's name or the action.",
      why: "Aesthetics is about functional, inviting use of space, colour and type. Dense small text with no white space is the classic failure, and less is usually more." },
    { id: "e4", ans: "ux", region: [8, 64, 96, 28],
      text: "Four icons at the top left have no labels, tooltips or help, so a new associate must guess, and an experienced associate has no keyboard shortcut to go faster.",
      why: "User experience covers two kinds of user: novices need ease of learning and experts need ease of use. This screen serves neither group." },
    { id: "e5", ans: "consistency", region: [276, 94, 84, 162],
      text: "The same action is called Check in on the roster, Arrive on the confirmation and Mark present on the report, and its button sits on the left of the walk-in screen but on the right here.",
      why: "Consistency lets users predict what will happen. Terminology and control placement must stay the same across every screen and report." },
    { id: "e6", ans: "effort", region: [0, 2, 360, 32],
      text: "Reaching this roster takes the associate through Studio, Day, Class, Member and Confirm screens, five steps, for a task repeated about 180 times on a weekday at one studio.",
      why: "Minimal user effort means the fewest clicks and keystrokes to reach a function. A repeated daily task should be a step or two, not five screens." },
    { id: "e7", ans: "nav", region: [236, 94, 44, 162],
      text: "A Cancel link beside every row removes the booking at once, with no confirmation and no way to undo it.",
      why: "Good navigation design prevents mistakes and simplifies recovery from them: a confirmation message before a destructive action, or an undo afterwards." },
    { id: "e8", ans: "input", region: [108, 64, 244, 28],
      text: "The search box accepts only an exact full name. Typing Priya finds nothing, and the box clears itself after a failed search.",
      why: "This is an input design problem: it makes the person type more, punishes partial entry and discards what they typed. Input should minimise keystrokes and be forgiving." },
    { id: "e9", ans: "fine", region: [0, 160, 360, 54],
      text: "Dana's row keeps Check in turned off and says in plain words that the membership is frozen.",
      why: "This is good design. Turning the action off prevents the mistake before it happens, and the plain-language reason tells the associate what to do next." }
  ];

  var MEMBERS = {
    PF1001: { name: "Priya Shah", tier: "Premium", active: true },
    PF1002: { name: "Marcus Reed", tier: "Basic", active: true },
    PF1003: { name: "Dana Ortiz", tier: "Elite", active: false }
  };
  var CLASSES = [
    { id: "cyc", label: "Cycling, Uptown, 6:00 pm (peak)", peak: true, left: 3 },
    { id: "yog", label: "Yoga, Riverside, 10:00 am (off-peak)", peak: false, left: 5 },
    { id: "hii", label: "HIIT, Harbor, 7:00 am (peak)", peak: true, left: 2 },
    { id: "pil", label: "Pilates, Eastgate, 1:00 pm (off-peak)", peak: false, left: 0 }
  ];
  var EXISTING = { "PF1001|yog": true };
  var PRESETS = [
    { id: "p-ok", name: "Valid booking", f: { id: "PF1001", cls: "cyc", seats: "1", guest: "" } },
    { id: "p-full", name: "Full class", f: { id: "PF1001", cls: "pil", seats: "1", guest: "" } },
    { id: "p-comp", name: "Missing class", f: { id: "PF1001", cls: "", seats: "1", guest: "" } },
    { id: "p-fmt", name: "Bad ID format", f: { id: "1001PF", cls: "yog", seats: "1", guest: "" } },
    { id: "p-rng", name: "Seats out of range", f: { id: "PF1001", cls: "cyc", seats: "5", guest: "" } },
    { id: "p-con", name: "Seats and guest disagree", f: { id: "PF1001", cls: "cyc", seats: "2", guest: "" } },
    { id: "p-db1", name: "Unknown member", f: { id: "PF9999", cls: "yog", seats: "1", guest: "" } },
    { id: "p-db2", name: "Basic member, peak class", f: { id: "PF1002", cls: "cyc", seats: "1", guest: "" } },
    { id: "p-db3", name: "Frozen membership", f: { id: "PF1003", cls: "yog", seats: "1", guest: "" } },
    { id: "p-db4", name: "Already booked", f: { id: "PF1001", cls: "yog", seats: "1", guest: "" } }
  ];
  var CHECKS = [
    { id: "completeness", name: "Completeness", rule: "Every required field has a value.", where: "Runs on the screen, instantly." },
    { id: "format", name: "Format", rule: "Each value has the right shape: member ID is PF and four digits, seats is a whole number.", where: "Runs on the screen, instantly." },
    { id: "range", name: "Range", rule: "Seats is between 1 and 2 (an illustrative limit).", where: "Runs on the screen, instantly." },
    { id: "consistency", name: "Consistency", rule: "Fields agree with each other: two seats needs a guest name, one seat needs none.", where: "Runs on the screen, comparing fields." },
    { id: "database", name: "Database compatibility", rule: "The values agree with stored data: the member exists, is active, may book this class, and has no booking for it already.", where: "Needs the server and the data layer." }
  ];

  /* ------------------------------------------------------------- frame */
  var title = el("p", { "class": "widget-title", text: "Audit a screen, then validate an input" });
  var help = el("p", { "class": "widget-help" });
  var out = el("div", { "class": "widget-out", "aria-live": "polite" });
  var tabsBox = el("div", { "class": "ua-tabs", role: "group", "aria-label": "Choose an activity" });
  var panel = el("div");
  var tab = "audit";
  var tabBtns = {};

  function setTab(t) {
    tab = t;
    Object.keys(tabBtns).forEach(function (k) { tabBtns[k].setAttribute("aria-pressed", String(k === t)); });
    ctx.clear(panel);
    if (t === "audit") { help.textContent = "Match each piece of evidence to the principle or design area it belongs to, then check your audit. Mark good design as Not a problem."; panel.appendChild(buildAudit()); }
    else { help.textContent = "Pick an example or edit the form, then run the validation. Each check runs in order and stops later checks that depend on it."; panel.appendChild(buildValidate()); }
  }
  tabBtns.audit = ctx.button("1. Audit a screen", function () { setTab("audit"); }, { "aria-pressed": "true" });
  tabBtns.validate = ctx.button("2. Validate an input", function () { setTab("validate"); }, { "aria-pressed": "false" });
  tabsBox.appendChild(tabBtns.audit); tabsBox.appendChild(tabBtns.validate);
  root.appendChild(el("div", null, [title, help, tabsBox, panel, out]));

  /* ------------------------------------------------------------- audit */
  function buildAudit() {
    var redesign = false, checked = false, sel = {}, hl = null;
    var wrap = el("div");
    var screen = svg("svg", { viewBox: "0 0 360 300", role: "img", style: { width: "100%", height: "auto", display: "block" }, "aria-label": "Front-desk check-in roster, first draft" });
    var cards = el("div");
    var score = el("p", { "class": "ua-score" });
    var cardEls = {}, selEls = {};

    function T(g, x, y, s, cls, size, anchor, weight) {
      g.appendChild(svg("text", { x: x, y: y, "class": cls, "font-size": size || 10, "text-anchor": anchor || "start", "font-weight": weight || 400, text: s }));
    }
    function R(g, x, y, w, h, cls, rx) { g.appendChild(svg("rect", { x: x, y: y, width: w, height: h, rx: rx == null ? 3 : rx, "class": cls })); }

    function drawDraft(g) {
      T(g, 10, 22, "Check-in", "ua-t", 13, "start", 700);
      T(g, 350, 22, "Step 4 of 5: Studio > Day > Class > Member > Confirm", "ua-tm", 7, "end");
      [20, 44, 68, 92].forEach(function (cx) { g.appendChild(svg("circle", { cx: cx, cy: 78, r: 8, "class": "ua-box" })); });
      R(g, 112, 66, 236, 24, "ua-box", 3);
      T(g, 120, 82, "name (exact)", "ua-tm", 8);
      var names = ["Priya S.", "Marcus R.", "Dana O.", "Lee K.", "Ana M."];
      names.forEach(function (n, k) {
        var y = 98 + k * 32;
        T(g, 8, y + 17, n, "ua-ts", 8);
        for (var c = 0; c < 8; c++) R(g, 58 + c * 22, y + 11, 18, 4, "ua-cell", 1);
        T(g, 240, y + 17, "Cancel", "ua-tm", 8);
        if (k === 2) {
          R(g, 284, y + 4, 68, 20, "ua-btn-off", 3);
          T(g, 318, y + 17, "Frozen: see lead", "ua-tm", 7, "middle");
        } else {
          R(g, 284, y + 4, 68, 20, "ua-btn-grey", 3);
          T(g, 318, y + 17, "Check in", "ua-tm", 8, "middle");
        }
      });
      R(g, 70, 140, 130, 22, "ua-toast", 4);
      T(g, 135, 155, "Saved!", "ua-tinv", 10, "middle");
      R(g, 0, 264, 360, 36, "ua-bar", 0);
      T(g, 20, 286, "Home", "ua-ts", 9); T(g, 90, 286, "Roster", "ua-ts", 9); T(g, 170, 286, "Reports", "ua-ts", 9);
    }
    function drawBetter(g) {
      R(g, 0, 0, 360, 34, "ua-bar", 0);
      R(g, 8, 6, 74, 22, "ua-tabon", 11); T(g, 45, 21, "Check-in", "ua-ta", 10, "middle", 600);
      R(g, 90, 6, 74, 22, "ua-box", 11); T(g, 127, 21, "Walk-ins", "ua-ts", 10, "middle");
      R(g, 172, 6, 74, 22, "ua-box", 11); T(g, 209, 21, "Reports", "ua-ts", 10, "middle");
      T(g, 10, 56, "Cycling, 6:00 pm, Uptown", "ua-t", 13, "start", 700);
      R(g, 8, 66, 344, 24, "ua-box", 12);
      T(g, 22, 82, "Find a member: start typing a name", "ua-tm", 9);
      var rows = [["Priya Shah", "Confirmed", true], ["Marcus Reed", "Confirmed", true], ["Dana Ortiz", "Membership frozen", false], ["Lee Kim", "Confirmed", true]];
      rows.forEach(function (r, k) {
        var y = 98 + k * 40;
        R(g, 6, y, 348, 34, "ua-box", 6);
        T(g, 16, y + 15, r[0], "ua-t", 11, "start", 600);
        if (r[2]) { R(g, 16, y + 20, 62, 11, "ua-chip", 5); T(g, 47, y + 29, r[1], "ua-tok", 8, "middle"); }
        else { R(g, 16, y + 20, 92, 11, "ua-chipw", 5); T(g, 62, y + 29, r[1], "ua-twarn", 8, "middle"); }
        if (r[2]) { R(g, 262, y + 5, 84, 24, "ua-btn", 5); T(g, 304, y + 21, "Check in", "ua-ta", 11, "middle", 600); }
        else { R(g, 262, y + 5, 84, 24, "ua-btn-off", 5); T(g, 304, y + 21, "Ask desk lead", "ua-ts", 9, "middle"); }
      });
      R(g, 6, 264, 348, 30, "ua-okbar", 5);
      T(g, 16, 283, "Check-in saved for Priya Shah. Press Undo within the minute to reverse it.", "ua-tok", 8);
    }
    function drawScreen() {
      ctx.clear(screen);
      var g = svg("g");
      g.appendChild(svg("rect", { x: 0, y: 0, width: 360, height: 300, rx: 8, "class": "ua-frame" }));
      if (redesign) drawBetter(g); else drawDraft(g);
      screen.appendChild(g);
      if (hl) screen.appendChild(svg("rect", { x: hl[0], y: hl[1], width: hl[2], height: hl[3], rx: 4, "class": "ua-hl" }));
      screen.setAttribute("aria-label", redesign ? "Front-desk check-in roster, redesigned" : "Front-desk check-in roster, first draft");
    }

    function pointTo(ev) {
      hl = ev.region;
      drawScreen();
      out.textContent = hl ? "The dashed box on the drawing marks where this evidence shows up." : "This evidence is about another screen.";
    }

    function buildCards() {
      ctx.clear(cards);
      EVIDENCE.forEach(function (ev, i) {
        var s = el("select", { "aria-label": "Principle for evidence " + (i + 1) });
        s.appendChild(el("option", { value: "", text: "Choose one..." }));
        OPTIONS.forEach(function (o) { s.appendChild(el("option", { value: o.id, text: o.name })); });
        s.value = sel[ev.id] || "";
        s.addEventListener("change", function () { sel[ev.id] = s.value; if (checked) { checked = false; refreshCards(); score.textContent = ""; } pointTo(ev); });
        selEls[ev.id] = s;
        var show = ctx.button("Show on screen", function () { pointTo(ev); });
        var card = el("div", { "class": "ua-card" }, [
          el("p", { text: (i + 1) + ". " + ev.text }),
          el("div", { "class": "ua-ctl" }, [s, show]),
          el("p", { "class": "ua-why" })
        ]);
        cardEls[ev.id] = card;
        cards.appendChild(card);
      });
    }
    function refreshCards() {
      EVIDENCE.forEach(function (ev) {
        var card = cardEls[ev.id];
        var why = card.querySelector(".ua-why");
        card.className = "ua-card";
        why.textContent = "";
        if (checked) {
          var right = sel[ev.id] === ev.ans;
          card.className = "ua-card " + (right ? "ua-ok" : "ua-no");
          why.textContent = (right ? "Right: " + OPT_NAME[ev.ans] + ". " : (sel[ev.id] ? "Not quite. " : "Not answered. ") + "Best answer: " + OPT_NAME[ev.ans] + ". ") + ev.why;
        }
      });
    }

    var checkBtn = ctx.button("Check my audit", function () {
      var right = 0, blank = 0;
      EVIDENCE.forEach(function (ev) { if (sel[ev.id] === ev.ans) right++; if (!sel[ev.id]) blank++; });
      checked = true;
      refreshCards();
      score.textContent = right + " of " + EVIDENCE.length + " filed correctly" + (blank ? " (" + blank + " not answered)." : ".");
      out.textContent = score.textContent + (right === EVIDENCE.length
        ? " The audit is complete. No evidence here was an output problem; output design is judged on reports."
        : " Read the notes under the cards that are marked, then try the redesign.");
    });
    var redBtn = ctx.button("Show the redesign", function () {
      redesign = !redesign;
      redBtn.textContent = redesign ? "Show the first draft" : "Show the redesign";
      redBtn.setAttribute("aria-pressed", String(redesign));
      drawScreen();
      out.textContent = redesign
        ? "Redesign: navigation on top, a heading that names the studio and class, a forgiving search box, labelled actions in one place, a status area at the bottom with Undo, and the frozen member explained."
        : "First draft: navigation at the bottom, an unnamed roster, dense grey text and a message floating over the work area.";
    }, { "aria-pressed": "false" });
    var resetBtn = ctx.button("Reset audit", function () {
      sel = {}; checked = false; hl = null; redesign = false;
      redBtn.textContent = "Show the redesign"; redBtn.setAttribute("aria-pressed", "false");
      EVIDENCE.forEach(function (ev) { if (selEls[ev.id]) selEls[ev.id].value = ""; });
      refreshCards(); score.textContent = ""; drawScreen();
      out.textContent = "Audit cleared. Nine pieces of evidence are waiting.";
    });

    buildCards(); drawScreen();
    wrap.appendChild(el("div", { "class": "ua-row" }, [
      el("div", { "class": "ua-shot" }, [screen, el("p", { "class": "ua-note", text: "Illustrative first draft of a front-desk check-in roster for one class. The names and the class are made up for the exercise." })]),
      el("div", { "class": "ua-side" }, [cards, el("div", { "class": "widget-controls ua-grp" }, [checkBtn, redBtn, resetBtn]), score])
    ]));
    out.textContent = "Nine pieces of evidence are waiting. Choose a principle for each one.";
    return wrap;
  }

  /* ------------------------------------------------------------- validate */
  function buildValidate() {
    var wrap = el("div");
    var idIn = el("input", { type: "text", id: ctx.uid("ua-id"), value: "", autocomplete: "off" });
    var clsSel = el("select", { id: ctx.uid("ua-cls") });
    clsSel.appendChild(el("option", { value: "", text: "Choose a class..." }));
    CLASSES.forEach(function (c) { clsSel.appendChild(el("option", { value: c.id, text: c.label })); });
    var seatsIn = el("input", { type: "text", id: ctx.uid("ua-seats"), value: "", inputmode: "numeric", autocomplete: "off" });
    var guestIn = el("input", { type: "text", id: ctx.uid("ua-guest"), value: "", autocomplete: "off" });
    function lab(text, input) { return el("label", null, [text, input]); }
    var form = el("div", { "class": "ua-form" }, [
      lab("Member ID (for example PF1001)", idIn),
      lab("Class", clsSel),
      lab("Seats to book", seatsIn),
      lab("Guest name (if two seats)", guestIn)
    ]);
    var list = el("div");
    var rows = {};
    CHECKS.forEach(function (c, i) {
      var r = el("div", { "class": "ua-chk" }, [
        el("b", { text: (i + 1) + ". " + c.name }),
        el("span", { "class": "ua-rule", text: c.rule + " " + c.where }),
        el("span", { "class": "ua-res", text: "Not run yet." })
      ]);
      rows[c.id] = r; list.appendChild(r);
    });

    function setRow(id, state, msg) {
      var r = rows[id];
      r.className = "ua-chk" + (state === "pass" ? " ua-pass" : state === "fail" ? " ua-fail" : state === "skip" ? " ua-skip" : "");
      r.querySelector(".ua-res").textContent = ({ pass: "Pass. ", fail: "Fail. ", skip: "Skipped. ", idle: "" }[state] || "") + msg;
    }
    function clsById(id) { for (var i = 0; i < CLASSES.length; i++) if (CLASSES[i].id === id) return CLASSES[i]; return null; }

    function run() {
      var id = idIn.value.replace(/^\s+|\s+$/g, ""), cid = clsSel.value;
      var seats = seatsIn.value.replace(/^\s+|\s+$/g, ""), guest = guestIn.value.replace(/^\s+|\s+$/g, "");
      var stopped = null, summary = "";
      function stop(check, msg) { stopped = check; summary = "Stopped at " + CHECKS[CHECKS.map(function (c) { return c.id; }).indexOf(check)].name.toLowerCase() + ": " + msg; }

      /* 1 completeness */
      var missing = [];
      if (!id) missing.push("member ID");
      if (!cid) missing.push("class");
      if (!seats) missing.push("seats to book");
      if (missing.length) { setRow("completeness", "fail", "Missing: " + missing.join(", ") + ". The screen can say so before anything is sent."); stop("completeness", "missing " + missing.join(", ") + "."); }
      else setRow("completeness", "pass", "All required fields have a value.");

      /* 2 format */
      if (!stopped) {
        var bad = [];
        if (!/^PF\d{4}$/.test(id)) bad.push("member ID must be PF followed by four digits");
        if (!/^\d+$/.test(seats)) bad.push("seats must be a whole number");
        if (bad.length) { setRow("format", "fail", bad.join("; ") + "."); stop("format", bad[0] + "."); }
        else setRow("format", "pass", "Member ID and seats have the right shape.");
      } else setRow("format", "skip", "Fix " + CHECKS[0].name.toLowerCase() + " first.");

      /* 3 range */
      if (!stopped) {
        var n = parseInt(seats, 10);
        if (n < 1 || n > 2) { setRow("range", "fail", "Seats is " + n + ", outside the allowed range of 1 to 2."); stop("range", "seats must be 1 or 2."); }
        else setRow("range", "pass", "Seats is " + n + ", inside 1 to 2.");
      } else setRow("range", "skip", "A value of the wrong shape cannot be compared with a range.");

      /* 4 consistency */
      if (!stopped) {
        var n2 = parseInt(seats, 10);
        if (n2 === 2 && !guest) { setRow("consistency", "fail", "Two seats are requested but there is no guest name."); stop("consistency", "two seats need a guest name."); }
        else if (n2 === 1 && guest) { setRow("consistency", "fail", "One seat is requested but a guest name was entered."); stop("consistency", "a guest name needs two seats."); }
        else setRow("consistency", "pass", "Seats and guest name agree.");
      } else setRow("consistency", "skip", "Earlier checks must pass before fields are compared.");

      /* 5 database compatibility */
      if (!stopped) {
        var m = MEMBERS[id], c = clsById(cid);
        if (!m) { setRow("database", "fail", "No member with ID " + id + " exists in the data layer."); stop("database", "unknown member ID."); }
        else if (!m.active) { setRow("database", "fail", m.name + " has a frozen membership, so booking is blocked until it is resolved."); stop("database", "membership is frozen."); }
        else if (m.tier === "Basic" && c.peak) { setRow("database", "fail", m.name + " is a Basic member and this is a peak class. Basic books off-peak only (peak labels here are illustrative)."); stop("database", "the member's tier does not allow this class."); }
        else if (EXISTING[id + "|" + cid]) { setRow("database", "fail", m.name + " already has a booking for this class."); stop("database", "duplicate booking."); }
        else setRow("database", "pass", m.name + " exists, is active, may book this class and has no booking for it.");
        if (!stopped) {
          var left = c.left;
          summary = left > 0
            ? "All five checks passed. The class has seats left, so the booking becomes Confirmed."
            : "All five checks passed. The class is full, so this is not an input error: the booking becomes Waitlisted.";
        }
      } else setRow("database", "skip", "No point asking the server until the cheap checks pass.");

      out.textContent = summary;
    }
    function load(f) {
      idIn.value = f.id; clsSel.value = f.cls; seatsIn.value = f.seats; guestIn.value = f.guest;
      run();
    }
    function resetAll() {
      idIn.value = ""; clsSel.value = ""; seatsIn.value = ""; guestIn.value = "";
      CHECKS.forEach(function (c) { setRow(c.id, "idle", "Not run yet."); });
      out.textContent = "Form cleared.";
    }

    var presetBox = el("div", { "class": "ua-grp", role: "group", "aria-label": "Example entries" });
    PRESETS.forEach(function (p) { presetBox.appendChild(ctx.button(p.name, function () { load(p.f); })); });
    var runBtn = ctx.button("Run validation", run);
    var clrBtn = ctx.button("Clear form", resetAll);

    wrap.appendChild(el("p", { "class": "ua-lab", text: "Examples that trigger each kind of check:" }));
    wrap.appendChild(presetBox);
    wrap.appendChild(el("p", { "class": "ua-lab", text: "Walk-in booking form (illustrative IDs and classes):" }));
    wrap.appendChild(form);
    wrap.appendChild(el("div", { "class": "widget-controls ua-grp" }, [runBtn, clrBtn]));
    wrap.appendChild(list);
    wrap.appendChild(el("p", { "class": "ua-note", text: "Known members for the exercise: PF1001 Priya Shah (Premium, already booked Yoga), PF1002 Marcus Reed (Basic), PF1003 Dana Ortiz (Elite, membership frozen). The domain layer repeats every check, because a screen can be bypassed." }));
    out.textContent = "Choose an example, or type your own entry and run the validation.";
    return wrap;
  }

  setTab("audit");
});
