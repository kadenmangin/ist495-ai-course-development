/* course-map: read the semester by work windows, not just due dates.
   Lecture 1A widget. The grid is drawn from window.ISTW_PLAN (weeks, quiz weeks, labs, assignments,
   midterm week), so nothing about the schedule is typed here. Each lab and assignment is a bar from the
   week it is assigned to the week it is due: its work window. Pick a week to see what is assigned, what
   is already open and what falls due. "Show full work windows" can be switched off to see due dates
   alone, which makes the point of the widget: two weeks can have the same number of due dates and very
   different amounts of work in flight. "Predict first" asks for a guess about the heaviest week and then
   checks it against the plan. No network; vanilla DOM; theme colours only. */
ISTW.register("course-map", function (root, ctx) {
  var el = ctx.el;

  ctx.css("course-map",
    ".cm-ctl{display:flex;flex-wrap:wrap;gap:.45rem .6rem;align-items:center;margin:.55rem 0}" +
    ".cm-ctl label{font-size:.84rem;color:var(--ink-soft);display:flex;align-items:center;gap:.4rem;flex-wrap:wrap}" +
    ".cm-head,.cm-track{display:grid;grid-template-columns:repeat(var(--cm-cols),minmax(0,1fr));gap:2px}" +
    ".cm-wk{font:inherit;font-size:.7rem;font-weight:600;padding:.28rem 0;border:1px solid var(--line-strong);background:var(--surface-2);color:var(--ink);border-radius:4px;cursor:pointer;min-width:0}" +
    ".cm-wk:hover{border-color:var(--accent)}" +
    ".cm-wk[aria-pressed=true]{background:var(--accent);color:var(--accent-ink);border-color:var(--accent)}" +
    ".cm-cap{font-size:.72rem;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);margin:.7rem 0 .15rem}" +
    ".cm-row{margin:.3rem 0}" +
    ".cm-label{font-size:.76rem;line-height:1.25;color:var(--ink-soft);margin:0 0 .12rem}" +
    ".cm-cell{height:1.15rem;border-radius:3px;background:var(--surface-2);border:1px solid var(--line);font-size:.62rem;line-height:1.05rem;text-align:center;color:var(--ink);overflow:hidden}" +
    ".cm-cell.cm-on{background:color-mix(in srgb,var(--accent) 24%,var(--surface));border-color:var(--accent)}" +
    ".cm-cell.cm-due{background:var(--accent);border-color:var(--accent);color:var(--accent-ink);font-weight:700}" +
    ".cm-cell.cm-q{background:var(--correct-bg);border-color:var(--correct);color:var(--correct);font-weight:700}" +
    ".cm-cell.cm-x{background:var(--partial-bg);border-color:var(--partial);color:var(--partial);font-weight:700}" +
    ".cm-cell.cm-sel{outline:2px solid var(--ink);outline-offset:0}" +
    ".cm-panel{border:1px solid var(--line);border-radius:8px;background:var(--surface);padding:.65rem .8rem;margin:.8rem 0 0}" +
    ".cm-panel h4{margin:0 0 .3rem;font-size:.98rem}" +
    ".cm-panel p{margin:.28rem 0;font-size:.86rem;line-height:1.5}" +
    ".cm-k{font-weight:600;color:var(--accent)}" +
    ".cm-meter{height:.55rem;border-radius:99px;background:var(--surface-2);border:1px solid var(--line-strong);margin:.35rem 0;overflow:hidden}" +
    ".cm-meter span{display:block;height:100%;background:var(--accent)}" +
    ".cm-legend{font-size:.76rem;color:var(--muted);margin:.4rem 0 0}");

  var PLAN = window.ISTW_PLAN;
  var title = el("p", { "class": "widget-title", text: "Course map: read the semester by work windows" });
  var help = el("p", { "class": "widget-help", text: "Select a week to see what is assigned, already open and due. Each bar runs from the week a lab or assignment is assigned to the week it is due. A marks the week it is assigned, D the week it is due, Q a quiz, M the midterm and F the final exam." });
  var out = el("div", { "class": "widget-out", "aria-live": "polite" });

  if (!PLAN || !PLAN.weeks || !PLAN.weeks.length) {
    root.appendChild(el("div", null, [title,
      el("p", { "class": "widget-help", text: "The course plan is not available on this page, so the map cannot be drawn. Open the week overview instead." }),
      ctx.button("Try again", function () { out.textContent = "The plan is still not available."; }), out]));
    return;
  }

  var weeks = PLAN.weeks, N = weeks.length, F = N + 1;
  var sel = 1, fullWindows = true;

  function col(v) { return typeof v === "number" ? v : F; }
  function pretty(id) { return String(id).replace(/^lab-/, "Lab ").replace(/^assignment-/, "Assignment "); }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function colName(c) { return c <= N ? "week " + weeks[c - 1].n : String(PLAN.final_label || "finals week").toLowerCase(); }
  function colShort(c) { return c <= N ? String(weeks[c - 1].n) : "F"; }
  function list(cs) { return cs.map(function (c) { return colName(c); }).join(" and "); }

  var items = [];
  (PLAN.labs || []).forEach(function (x) { items.push({ id: x.id, name: pretty(x.id), title: x.title, kind: "Lab", a: col(x.assigned), d: col(x.due) }); });
  (PLAN.assignments || []).forEach(function (x) { items.push({ id: x.id, name: pretty(x.id), title: x.title, kind: "Assignment", a: col(x.assigned), d: col(x.due) }); });
  var quiz = {};
  (PLAN.quiz_weeks || []).forEach(function (n) { quiz[n] = true; });
  var midterm = PLAN.midterm_week;

  function openAt(c) { return items.filter(function (i) { return i.a <= c && c <= i.d; }); }
  function dueAt(c) { return items.filter(function (i) { return i.d === c; }); }
  function newAt(c) { return items.filter(function (i) { return i.a === c; }); }
  function carriedAt(c) { return items.filter(function (i) { return i.a < c && c < i.d; }); }
  function names(arr) { return arr.map(function (i) { return i.name + " (" + i.title + ")"; }).join("; "); }

  var maxOpen = 0, maxDue = 0, heavy = [], dueHeavy = [], c;
  for (c = 1; c <= F; c++) { maxOpen = Math.max(maxOpen, openAt(c).length); maxDue = Math.max(maxDue, dueAt(c).length); }
  for (c = 1; c <= F; c++) {
    if (openAt(c).length === maxOpen) heavy.push(c);
    if (dueAt(c).length === maxDue) dueHeavy.push(c);
  }

  /* ---------------------------------------------------------------- grid */
  var cells = [];
  var cols = "--cm-cols:" + F;
  var head = el("div", { "class": "cm-head", style: cols });
  var weekBtns = [];
  for (c = 1; c <= F; c++) {
    (function (cc) {
      var b = el("button", { type: "button", "class": "cm-wk", "aria-pressed": "false", "aria-label": cap(colName(cc)), text: colShort(cc) });
      b.addEventListener("click", function () { select(cc, true); });
      weekBtns[cc] = b;
      head.appendChild(b);
    })(c);
  }

  function track(label, build, aria) {
    var t = el("div", { "class": "cm-track", style: cols, role: "img", "aria-label": aria });
    for (var cc = 1; cc <= F; cc++) {
      var cell = el("div", { "class": "cm-cell", "aria-hidden": "true" });
      cells.push({ node: cell, c: cc, build: build });
      t.appendChild(cell);
    }
    return el("div", { "class": "cm-row" }, [el("p", { "class": "cm-label", text: label }), t]);
  }

  var grid = el("div", { "class": "cm-grid" });
  grid.appendChild(head);
  var qWeeks = (PLAN.quiz_weeks || []).map(function (n) { return "week " + n; }).join(", ");
  grid.appendChild(el("p", { "class": "cm-cap", text: "Quizzes and exams" }));
  grid.appendChild(track("Weekly quiz", function (cc) { return cc <= N && quiz[weeks[cc - 1].n] ? { cls: "cm-q", t: "Q" } : null; }, "Weekly quiz in " + (qWeeks || "no weeks")));
  grid.appendChild(track("Midterm and final exam", function (cc) {
    if (cc === F) return { cls: "cm-x", t: "F" };
    return weeks[cc - 1].n === midterm ? { cls: "cm-x", t: "M" } : null;
  }, "Midterm exam in week " + midterm + ", final exam in " + colName(F)));
  grid.appendChild(el("p", { "class": "cm-cap", text: "Labs" }));
  items.filter(function (i) { return i.kind === "Lab"; }).forEach(function (i) { grid.appendChild(rowFor(i)); });
  grid.appendChild(el("p", { "class": "cm-cap", text: "Assignments" }));
  items.filter(function (i) { return i.kind === "Assignment"; }).forEach(function (i) { grid.appendChild(rowFor(i)); });

  function rowFor(i) {
    return track(i.name + ": " + i.title, function (cc, due) {
      if (cc === i.d) return { cls: "cm-due", t: "D" };
      if (due) return null;
      if (cc === i.a) return { cls: "cm-on", t: "A" };
      if (cc > i.a && cc < i.d) return { cls: "cm-on", t: "" };
      return null;
    }, i.name + ", " + i.title + ": assigned in " + colName(i.a) + ", due in " + colName(i.d));
  }

  function paint() {
    cells.forEach(function (x) {
      var r = x.build(x.c, !fullWindows);
      var cls = "cm-cell" + (r ? " " + r.cls : "") + (x.c === sel ? " cm-sel" : "");
      x.node.setAttribute("class", cls);
      x.node.textContent = r ? r.t : "";
    });
    for (var k = 1; k <= F; k++) weekBtns[k].setAttribute("aria-pressed", String(k === sel));
  }

  /* --------------------------------------------------------------- panel */
  var panel = el("div", { "class": "cm-panel" });

  function line(k, v) { return el("p", null, [el("span", { "class": "cm-k", text: k + " " }), v]); }

  function renderPanel() {
    ctx.clear(panel);
    var open = openAt(sel), due = dueAt(sel), fresh = newAt(sel), carried = carriedAt(sel);
    var wk = sel <= N ? weeks[sel - 1] : null;
    panel.appendChild(el("h4", { text: wk ? "Week " + wk.n + ": " + wk.title : String(PLAN.final_label || "Finals week") }));
    if (wk) {
      panel.appendChild(line("Lectures:", (wk.lectures || []).map(function (l) { return String(l.id).toUpperCase() + " " + l.title; }).join("; ") || "none listed"));
    } else {
      panel.appendChild(line("Lectures:", "none; the cumulative final exam is this week."));
    }
    var flags = [];
    if (wk && quiz[wk.n]) flags.push("a weekly quiz covering both lectures");
    if (wk && wk.n === midterm) flags.push("the midterm exam");
    if (!wk) flags.push("the final exam");
    panel.appendChild(line("Exams and quizzes:", flags.length ? "this week has " + flags.join(" and ") + "." : "none this week."));
    panel.appendChild(line("Due:", due.length ? names(due) : "no lab or assignment."));
    panel.appendChild(line("Assigned:", fresh.length ? names(fresh) : "nothing new."));
    panel.appendChild(line("Already open, due later:", carried.length ? names(carried) : "nothing."));
    var ratio = maxOpen ? open.length / maxOpen : 0;
    var tag = open.length === 0 ? "No deliverable is open."
      : (open.length === maxOpen ? "This is a heaviest week by open work." : (open.length > 1 ? "Busy." : "Light."));
    panel.appendChild(el("div", { "class": "cm-meter", "aria-hidden": "true" }, el("span", { style: { width: Math.round(ratio * 100) + "%" } })));
    panel.appendChild(line("Open work:", open.length + " of at most " + maxOpen + " (" + due.length + " due, " + (open.length - due.length) + " still running). " + tag));
    var move = fresh.length ? "Start the new work now: the window is longer than it looks and the next week may add more."
      : (open.length === 0 ? "A good week to read ahead and clear the quiz early." : "Finish what is open before the next assignment arrives.");
    panel.appendChild(el("p", { "class": "cm-legend", text: move }));
  }

  function select(cc, announce) {
    sel = cc;
    paint();
    renderPanel();
    if (announce) {
      var o = openAt(cc).length, d = dueAt(cc).length;
      out.textContent = cap(colName(cc)) + ": " + d + " due, " + (o - d) + " still running, " + o + " open in all.";
    }
  }

  /* ------------------------------------------------------------ controls */
  var prev = ctx.button("Previous week", function () { select(sel === 1 ? F : sel - 1, true); });
  var next = ctx.button("Next week", function () { select(sel === F ? 1 : sel + 1, true); });
  var toggle = ctx.button("Show full work windows", function () {
    fullWindows = !fullWindows;
    toggle.setAttribute("aria-pressed", String(fullWindows));
    paint();
    out.textContent = fullWindows
      ? "Work windows on: the bars show every week a deliverable is open."
      : "Due dates only: the bars show only the week each deliverable is due. Compare how light the map looks.";
  }, { "aria-pressed": "true" });
  var heavyBtn = ctx.button("Find the heaviest week", function () {
    select(heavy[0], false);
    var msg = "Most open work: " + list(heavy) + " with " + maxOpen + " deliverables in play.";
    msg += " Most due dates in a single week: " + list(dueHeavy) + " with " + maxDue + ".";
    var same = dueHeavy.length === heavy.length && dueHeavy.every(function (x, k) { return x === heavy[k]; });
    msg += same ? " Here the two views agree, but compare the next busiest weeks." : " The two views disagree, so due dates alone would mislead you about when the work is heaviest.";
    out.textContent = msg;
  });

  var guessSel = el("select", { "aria-label": "Your guess for the week with the most open work" });
  for (c = 1; c <= F; c++) guessSel.appendChild(el("option", { value: String(c), text: cap(colName(c)) }));
  var check = ctx.button("Check my guess", function () {
    var g = Number(guessSel.value) || 1;
    var og = openAt(g).length;
    select(g, false);
    if (heavy.indexOf(g) >= 0) {
      out.textContent = "Yes: " + colName(g) + " carries the most open work, " + og + " deliverables. Turn off work windows to see how much of that load a due-date list hides.";
    } else {
      out.textContent = "Not quite: " + colName(g) + " has " + og + " open. The heaviest is " + list(heavy) + " with " + maxOpen + ". Press the heaviest-week button to jump there and read the bars.";
    }
  });

  var legend = el("p", { "class": "cm-legend", text: "Reading tip: a due date is when you hand work in, not when you should start it. Every bar begins on the week the work is assigned." });

  root.appendChild(el("div", null, [
    title, help,
    el("div", { "class": "cm-ctl" }, [prev, next, toggle, heavyBtn]),
    el("div", { "class": "cm-ctl" }, [el("label", null, ["Predict first: which week carries the most open work?", guessSel]), check]),
    grid, panel, legend, out
  ]));

  select(1, false);
  out.textContent = "Select a week, or make a guess about the heaviest week and check it.";
});
