/* course-sdlc-map: the whole IST 420 lifecycle as 14 artifacts, with three views.
   1. Plain map: pick an artifact to see the question it answers, what feeds it, what checks it.
   2. Apply a change: predict which artifacts must change, which need review, and which is the
      earliest, then reveal a model answer. Teaches the ripple idea behind traceability.
   3. Seven ideas: shade the artifacts where each social informatics idea bites hardest.
   Pulse Fitness content only. Schedule facts (which weeks the final emphasizes) are read from
   window.ISTW_PLAN; the artifact "week" numbers below only say where a topic was taught. */
ISTW.register("course-sdlc-map", function (root, ctx) {
  var el = ctx.el;
  var PLAN = window.ISTW_PLAN || null;
  var LATE = PLAN && PLAN.final_late_weeks && PLAN.final_late_weeks.length === 2 ? PLAN.final_late_weeks : null;

  ctx.css("course-sdlc-map",
    ".csm-tabs,.csm-ctl{display:flex;flex-wrap:wrap;gap:.4rem;margin:.4rem 0;align-items:center}" +
    ".csm-tabs button[aria-pressed=true]{background:var(--accent);color:var(--accent-ink);border-color:var(--accent)}" +
    ".csm-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(9.5rem,1fr));gap:.5rem;margin:.5rem 0}" +
    ".csm-col{border:1px solid var(--line);border-radius:8px;padding:.4rem;background:var(--surface-2);min-width:0}" +
    ".csm-col h4{margin:0 0 .3rem;font-size:.82rem;color:var(--muted);text-transform:uppercase;letter-spacing:.04em}" +
    ".widget .csm-a{display:block;width:100%;text-align:left;margin:.2rem 0;padding:.3rem .45rem;font-size:.82rem;line-height:1.25;" +
    "border:2px solid var(--line-strong);border-radius:6px;background:var(--surface);color:var(--ink)}" +
    ".csm-a small{display:block;color:var(--muted);font-size:.72rem;min-height:.9rem}" +
    ".widget .csm-sel{border-color:var(--accent);box-shadow:0 0 0 2px color-mix(in srgb,var(--accent) 35%,transparent)}" +
    ".widget .csm-up{background:color-mix(in srgb,var(--accent) 14%,var(--surface))}" +
    ".widget .csm-down{background:var(--partial-bg)}" +
    ".widget .csm-must{background:var(--incorrect-bg);border-color:var(--incorrect)}" +
    ".widget .csm-look{background:var(--partial-bg);border-color:var(--partial)}" +
    ".widget .csm-ok{border-color:var(--correct)}" +
    ".widget .csm-bad{border-style:dashed;border-color:var(--incorrect)}" +
    ".widget .csm-idea{background:color-mix(in srgb,var(--accent) 20%,var(--surface));border-color:var(--accent)}" +
    ".csm-late{border-left:6px solid var(--correct)!important}" +
    ".csm-out p{margin:.3rem 0}.csm-out ul{margin:.2rem 0;padding-left:1.1rem}.csm-out dt{font-weight:600;margin-top:.3rem}.csm-out dd{margin:0;color:var(--ink-soft)}" +
    ".csm-key{display:flex;flex-wrap:wrap;gap:.3rem 1rem;font-size:.78rem;color:var(--ink-soft);margin:.2rem 0}");

  var PHASES = [["plan", "Planning"], ["ana", "Analysis"], ["des", "Design"], ["imp", "Implementation and operation"]];

  var ARTS = [
    { id: "bc", n: "Business case", ph: "plan", wk: 3, q: "Is this worth doing, and what happens if we do nothing?", from: [],
      chk: "The three feasibility lenses, payback, an honest do-nothing option.",
      ex: "PBMS against ClassSpot ending in 8 months, within a $310,000 one-time ceiling." },
    { id: "req", n: "Requirements", ph: "ana", wk: 4, q: "What do users need, and how well?", from: ["bc"],
      chk: "Traceability to a source; functional and nonfunctional kept apart.",
      ex: "FR-03: auto-promote the next waitlisted member when a spot opens." },
    { id: "uc", n: "Use cases", ph: "ana", wk: 5, q: "What can each actor do with the system?", from: ["req"],
      chk: "Every use case traces to a requirement; include and extend used correctly.",
      ex: "Join Waitlist extends Book a Class at the extension point class is full." },
    { id: "cm", n: "Class model", ph: "ana", wk: 6, q: "What must the system know?", from: ["req", "uc"],
      chk: "Balanced with the use cases; every class is used by some behavior.",
      ex: "A ClassSession holds Bookings, and a Booking has a status." },
    { id: "bm", n: "Behavioral models", ph: "ana", wk: 7, q: "What happens in what order, and how does an object's life run?", from: ["uc", "cm"],
      chk: "Events appear as messages elsewhere; guards on one event are exclusive.",
      ex: "Booking: Waitlisted to Confirmed on spotOpened when next in line." },
    { id: "st", n: "Strategy recommendation", ph: "des", wk: 8, q: "Build, buy or outsource?", from: ["req", "bm"],
      chk: "Hard-constraint screens before weighted scores; a scripted vendor demonstration.",
      ex: "Hybrid: buy booking and membership, build equipment tracking." },
    { id: "ms", n: "Method specifications", ph: "des", wk: 10, q: "Exactly what does each operation promise?", from: ["cm", "bm"],
      chk: "Pre- and postconditions agree with the state machine; unit tests point here.",
      ex: "promoteNext: a seat has opened; exactly one waitlisted booking becomes Confirmed." },
    { id: "dd", n: "Data design", ph: "des", wk: 11, q: "How is it stored and accessed?", from: ["cm", "ms"],
      chk: "Class model maps to storage; CRUD operations covered.",
      ex: "Tier and join time stored; waitlist order computed when needed." },
    { id: "sc", n: "Screens", ph: "des", wk: 12, q: "How do people see and use it?", from: ["req", "uc", "ms"],
      chk: "The six interface principles and a wireframe review, including full and error states.",
      ex: "Class-full screen with a join-waitlist button and the member's position." },
    { id: "ar", n: "Architecture", ph: "des", wk: 13, q: "Where does it run, and what does failure cost?", from: ["req", "st"],
      chk: "Each nonfunctional requirement traced to a decision; a failure walkthrough.",
      ex: "Promotion runs on the server; notices go through an outside provider." },
    { id: "tp", n: "Test plan", ph: "imp", wk: 14, q: "Does it work?", from: ["req", "ms", "ar"],
      chk: "Unit, integration, system and acceptance tests, each pointing back to what was specified.",
      ex: "Cancel a booking in a full class; the first member in line is confirmed." },
    { id: "cv", n: "Conversion plan", ph: "imp", wk: 15, q: "How do we move people and data?", from: ["st", "ar", "tp"],
      chk: "Style, location and scope chosen against the case constraints; training fits each audience.",
      ex: "Phased by studio, with ClassSpot kept as a fallback until each studio switches." },
    { id: "op", n: "Operations", ph: "imp", wk: 15, q: "Who keeps it running and changing?", from: ["cv", "ar"],
      chk: "Named owners for settings and requests; support and maintenance covered.",
      ex: "A super-user on each shift and an owner for the waitlist settings." },
    { id: "pr", n: "Post-implementation review", ph: "imp", wk: 15, q: "Did we get what the business case promised?", from: ["bc", "op"],
      chk: "Measured results against the business case, and a check that each metric still measures what it should.",
      ex: "Complaints under 40 a month and no-shows at 6 to 8 percent, against 150 and 12 percent." }
  ];
  var BYID = {};
  ARTS.forEach(function (a) { BYID[a.id] = a; a.to = []; });
  ARTS.forEach(function (a) { a.from.forEach(function (f) { BYID[f].to.push(a.id); }); });

  var CHANGES = [
    { id: "north", n: "Northside opens as the fifth studio",
      must: ["cv", "op"], look: ["bc", "st", "dd", "sc", "ar", "tp", "pr"], earliest: "cv",
      why: "Earlier choices absorbed it: a studio is an object and not a new class, and the growth requirement already said a fifth studio must arrive without a redesign. Only the conversion plan and operations must change, and a handful need a look." },
    { id: "pin", n: "Instructors ask to pin two seats per class for their regulars",
      must: ["req", "uc", "cm", "bm", "ms", "dd", "sc", "tp"], look: ["bc", "st", "cv", "op", "pr"], earliest: "req",
      why: "A change that begins in use is another lap of the lifecycle. It is a new requirement, so it needs a use case, a new attribute, a new guard on promotion, a new column, a new screen and new tests. Architecture is untouched." },
    { id: "premium", n: "The sponsor extends priority from Elite to Premium members",
      must: ["req", "bm", "ms", "tp"], look: ["uc", "cm", "st", "dd", "sc", "cv", "pr"], earliest: "req",
      why: "Four artifacts state the ordering rule: the requirement, the guard next in line, the promoteNext specification and the test plan. The others only depend on it and need review. The architecture does not change, which is information too." },
    { id: "gateway", n: "The payment gateway retires interface version 2 (illustrative)",
      must: ["ms", "tp", "op"], look: ["st", "ar", "cv"], earliest: "ms",
      why: "With the gateway behind an adapter, the change is one class and its specification, tests that exercise it, and an operational switch during the overlap window. The vendor contract, the deployment labels and the cutover timing need a look." }
  ];

  var IDEAS = [
    { n: "1 Context", q: "Where will this be used, and by whom?",
      mv: { bc: "Name every group around the system, not only the sponsor.", req: "Gather from each role and studio, then compare their descriptions of one feature.",
        uc: "Check each actor's goal against what that actor's day really looks like.", sc: "Test screens in the real setting, such as a busy desk on weak Wi-Fi.",
        cv: "Fit training and timing to each studio's staff and turnover.", op: "Give each shift a super-user who hears the local meaning first." } },
    { n: "2 Not value-neutral", q: "Who benefits, who pays, and who decided?",
      mv: { bc: "List who gains and who bears cost, and write the cost down.", req: "State rules such as cancellation cutoffs as requirements with a named decider.",
        uc: "Interview the groups likely to lose as carefully as those likely to gain.", st: "Ask what each option's defaults favor, and screen constraints before scores.",
        ms: "Make defaults such as waitlist order explicit and reviewable.", sc: "Check what a screen makes easy for one group and hard for another." } },
    { n: "3 Paradoxical effects", q: "What will a reasonable person do in response to this rule?",
      mv: { tp: "Add reasonable-misuse cases, such as joining many waitlists at once.", cv: "Hold a pre-mortem before go-live: assume the target has not moved and list why.",
        op: "Watch for numbers moving the wrong way and ask whether it is a paradox.", pr: "Compare results with the business case, and fix incentives, not people." } },
    { n: "4 Ethical aspects", q: "Do we need this data, and who sees it?",
      mv: { req: "Justify each item of personal data with a need and a purpose.", uc: "Record who sees what in steps and alternate flows.",
        dd: "Decide retention; a column that is never created can never leak.", sc: "Say plainly on screen what is shown and to whom.",
        ar: "Settle who may see data through roles and security choices.", op: "Review access and retention on a schedule." } },
    { n: "5 Configurable", q: "What did we choose, what did we configure, and who owns it?",
      mv: { st: "Inventory the components you would choose and who runs each.", ms: "Make rules such as tier order settings with owners, not code.",
        ar: "Draw the configuration honestly, including nodes other parties run." } },
    { n: "6 Trajectories", q: "Where is each component heading?",
      mv: { bc: "List components with fixed end dates, as ClassSpot's was.", st: "Ask vendors for roadmaps, support dates and data-export terms.",
        ms: "Wrap outside components behind an adapter so a new version touches one place.", ar: "Record versions and end-of-support dates beside each node.",
        op: "Budget maintenance on the operating line and watch vendor calendars." } },
    { n: "7 Co-evolution", q: "How will we hear what use teaches us?",
      mv: { tp: "Keep automated tests as memory of what was agreed.", cv: "Schedule a review at about 90 days before go-live, not after.",
        op: "Run a request channel with a named owner and a triage rule.", pr: "Revise a metric when behavior has changed what it measures." } }
  ];

  var state = { mode: "map", sel: "req", late: false, change: 0, marks: {}, revealed: false, idea: 0 };
  var buttons = {}, small = {};

  var title = el("p", { "class": "widget-title", text: "The whole course on one map: 14 artifacts" });
  var help = el("p", { "class": "widget-help" });
  var tabsBox = el("div", { "class": "csm-tabs", role: "group", "aria-label": "Choose a view" });
  var tabBtns = {};
  [["map", "Plain map"], ["change", "Apply a change"], ["ideas", "Seven ideas"]].forEach(function (t) {
    var b = ctx.button(t[1], function () { setMode(t[0]); }, { "aria-pressed": "false" });
    tabBtns[t[0]] = b; tabsBox.appendChild(b);
  });
  var grid = el("div", { "class": "csm-grid" });
  var ctl = el("div", { "class": "csm-ctl" });
  var key = el("p", { "class": "csm-key" });
  var out = el("div", { "class": "widget-out csm-out", "aria-live": "polite" });

  PHASES.forEach(function (p) {
    var col = el("div", { "class": "csm-col", role: "group", "aria-label": p[1] }, el("h4", { text: p[1] }));
    ARTS.filter(function (a) { return a.ph === p[0]; }).forEach(function (a) {
      var sm = el("small", { text: "" });
      var b = ctx.button([el("span", { text: a.n }), sm], function () { onArtifact(a.id); }, { "class": "csm-a", "aria-pressed": "false" });
      buttons[a.id] = b; small[a.id] = sm; col.appendChild(b);
    });
    grid.appendChild(col);
  });

  var lateId = ctx.uid("csm-late"), lateBox = el("input", { type: "checkbox", id: lateId });
  lateBox.addEventListener("change", function () { state.late = lateBox.checked; render(); });
  var lateLabel = el("label", { "for": lateId }, [lateBox, LATE ? " Mark topics from the late weeks the final emphasizes (Weeks " + LATE[0] + " to " + LATE[1] + ")" : " Mark late-week topics"]);
  var changeSel = el("select", { "aria-label": "Choose a change" });
  CHANGES.forEach(function (c, i) { changeSel.appendChild(el("option", { value: String(i), text: c.n })); });
  changeSel.addEventListener("change", function () { state.change = Number(changeSel.value); state.marks = {}; state.revealed = false; render(); });
  var revealBtn = ctx.button("Reveal the ripple", function () { state.revealed = true; render(); });
  var resetBtn = ctx.button("Clear my marks", function () { state.marks = {}; state.revealed = false; render(); });
  var ideaSel = el("select", { "aria-label": "Choose a social informatics idea" });
  IDEAS.forEach(function (c, i) { ideaSel.appendChild(el("option", { value: String(i), text: c.n })); });
  ideaSel.addEventListener("change", function () { state.idea = Number(ideaSel.value); render(); });

  function setMode(m) { state.mode = m; state.revealed = false; render(); }

  function onArtifact(id) {
    state.sel = id;
    if (state.mode === "change" && !state.revealed) {
      var cur = state.marks[id] || "";
      state.marks[id] = cur === "" ? "must" : (cur === "must" ? "look" : "");
    }
    render();
  }

  function markText(m) { return m === "must" ? "must change" : (m === "look" ? "needs review" : ""); }
  function modelOf(c, id) { return c.must.indexOf(id) >= 0 ? "must" : (c.look.indexOf(id) >= 0 ? "look" : ""); }
  function isLate(a) { return !!LATE && a.wk >= LATE[0] && a.wk <= LATE[1]; }
  function names(ids) { return ids.map(function (i) { return BYID[i].n; }).join(", "); }

  function renderOut() {
    ctx.clear(out);
    var a = BYID[state.sel], c = CHANGES[state.change], i;
    if (state.mode === "map") {
      var up = a.from, down = a.to;
      out.appendChild(el("p", null, el("b", { text: a.n + " answers: " }), a.q));
      out.appendChild(el("dl", null, [
        el("dt", { text: "Built from" }), el("dd", { text: up.length ? names(up) : "The problem itself: the ClassSpot sunset and the case packet." }),
        el("dt", { text: "Feeds" }), el("dd", { text: down.length ? names(down) : "Nothing further: it closes the loop." }),
        el("dt", { text: "Checked by" }), el("dd", { text: a.chk }),
        el("dt", { text: "Pulse Fitness example" }), el("dd", { text: a.ex })
      ]));
      if (state.late) out.appendChild(el("p", { text: isLate(a) ? "Taught in a late week, so it is weighted more heavily on the final." : "Taught in an earlier week; the final still covers it, with less weight." }));
    } else if (state.mode === "change") {
      if (!state.revealed) {
        var nm = 0, nl = 0;
        ARTS.forEach(function (x) { if (state.marks[x.id] === "must") nm++; if (state.marks[x.id] === "look") nl++; });
        out.appendChild(el("p", { text: "Change: " + c.n + ". Press an artifact to cycle: must change, needs review, no change. You have marked " + nm + " must change and " + nl + " needs review. Press Reveal the ripple when you are ready." }));
      } else {
        var exact = 0, missed = [], extra = [];
        ARTS.forEach(function (x) {
          var m = state.marks[x.id] || "", mo = modelOf(c, x.id);
          if (m === mo) exact++;
          if (mo === "must" && m !== "must") missed.push(x.id);
          if (m === "must" && mo !== "must") extra.push(x.id);
        });
        var mine = ""; for (i = 0; i < ARTS.length; i++) { if (state.marks[ARTS[i].id] === "must") { mine = ARTS[i].id; break; } }
        out.appendChild(el("p", null, el("b", { text: "You matched " + exact + " of " + ARTS.length + " artifacts. " }),
          "Earliest artifact that must change: " + BYID[c.earliest].n + (mine ? " (you chose " + BYID[mine].n + ")." : " (you marked none).")));
        out.appendChild(el("ul", null, [
          el("li", { text: "Must change in the model answer: " + names(c.must) + "." }),
          el("li", { text: "Needs review: " + names(c.look) + "." }),
          el("li", { text: missed.length ? "You missed as must change: " + names(missed) + "." : "You found every must-change artifact." }),
          el("li", { text: extra.length ? "You over-marked as must change: " + names(extra) + "." : "You marked no extra must-change artifacts." })
        ]));
        out.appendChild(el("p", { text: c.why }));
      }
    } else {
      var idea = IDEAS[state.idea];
      out.appendChild(el("p", null, el("b", { text: idea.n + ": " }), idea.q));
      var ul = el("ul");
      ARTS.forEach(function (x) { if (idea.mv[x.id]) ul.appendChild(el("li", { text: x.n + ": " + idea.mv[x.id] })); });
      out.appendChild(ul);
      if (idea.mv[state.sel]) out.appendChild(el("p", { text: "Selected: " + a.n + ". " + idea.mv[state.sel] }));
      else out.appendChild(el("p", { text: "Selected: " + a.n + ". This idea bites less here." }));
    }
  }

  function render() {
    var c = CHANGES[state.change], idea = IDEAS[state.idea];
    Object.keys(tabBtns).forEach(function (k) { tabBtns[k].setAttribute("aria-pressed", String(state.mode === k)); });
    ctx.clear(ctl);
    ctx.clear(key);
    if (state.mode === "map") {
      help.textContent = "Press an artifact to see the question it answers. Blue artifacts feed it; amber artifacts are built from it.";
      ctl.appendChild(lateLabel);
    } else if (state.mode === "change") {
      help.textContent = "Choose a change, mark the artifacts you expect to be rewritten (press once for must change, twice for needs review), then reveal the model answer.";
      ctl.appendChild(el("label", null, ["Change ", changeSel]));
      ctl.appendChild(revealBtn); ctl.appendChild(resetBtn);
    } else {
      help.textContent = "Choose an idea. Shaded artifacts are where it bites hardest; the list gives one move for the analyst at each.";
      ctl.appendChild(el("label", null, ["Idea ", ideaSel]));
    }
    ARTS.forEach(function (a) {
      var cls = ["csm-a"], note = "", up = false, down = false;
      if (state.sel === a.id) cls.push("csm-sel");
      if (state.mode === "map") {
        var s = BYID[state.sel];
        up = s.from.indexOf(a.id) >= 0; down = s.to.indexOf(a.id) >= 0;
        if (up) { cls.push("csm-up"); note = "feeds the selection"; }
        if (down) { cls.push("csm-down"); note = "built from the selection"; }
        if (state.late && isLate(a)) { cls.push("csm-late"); note = (note ? note + ", " : "") + "late week"; }
      } else if (state.mode === "change") {
        var m = state.marks[a.id] || "";
        if (m) { cls.push(m === "must" ? "csm-must" : "csm-look"); note = markText(m); }
        if (state.revealed) {
          var mo = modelOf(c, a.id);
          cls.push(m === mo ? "csm-ok" : "csm-bad");
          note = "model: " + (markText(mo) || "no change") + (m === mo ? "" : "; yours: " + (markText(m) || "no change"));
        }
      } else if (idea.mv[a.id]) {
        cls.push("csm-idea"); note = "bites here";
      }
      buttons[a.id].setAttribute("class", cls.join(" "));
      buttons[a.id].setAttribute("aria-pressed", String(state.sel === a.id));
      small[a.id].textContent = note;
    });
    ["Planning to implementation reads left to right; findings travel back."].forEach(function (t) { key.appendChild(el("span", { text: t })); });
    renderOut();
  }

  root.appendChild(el("div", null, [title, help, tabsBox, grid, ctl, key, out]));
  render();
});
