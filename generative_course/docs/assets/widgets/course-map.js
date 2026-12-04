/*
 * course-map.js: an interactive map of the IST 420 semester.
 *
 * What it teaches: work starts when an item is assigned, not when it is due, so the heavy weeks are the ones with
 * several labs and assignments in flight at once.
 *
 * How a student uses it: click a week (on the chart or the numbered buttons) to see that week's lectures, what is
 * due, what is newly assigned, whether there is a quiz and the Pulse Fitness focus. Checkboxes hide labs or
 * assignments, and "Find the busiest week" jumps to the week with the most items in progress.
 *
 * Registration: ISTW.register("course-map", function (root, ctx) {...}) runs when the page loads this file.
 * The schedule data comes from window.ISTW_PLAN, which the page builder injects from course/plan.json.
 */
/* course-map: an interactive map of the IST 420 semester.
   Teaches one idea: work starts when an item is assigned, not when it is due, so the weeks
   that feel heavy are the ones where several items are "in flight" at once.
   All schedule data comes from course/plan.json through window.ISTW_PLAN (injected by the page builder). */
ISTW.register("course-map", function (root, ctx) {
  // Shortcuts to the host helpers: el builds HTML elements, svg builds SVG elements.
  var el = ctx.el, svg = ctx.svg;

  // The semester schedule (weeks, labs, assignments, quiz weeks, exam weeks). It is not stored in this file:
  // the page builder injects it as window.ISTW_PLAN from course/plan.json. Without it the widget cannot run.
  var PLAN = window.ISTW_PLAN;
  if (!PLAN) throw new Error("course plan data (ISTW_PLAN) was not provided by the page");
  // NW = number of regular weeks; FINALS = the extra column used for finals week (one past the last week).
  var NW = PLAN.weeks.length, FINALS = NW + 1;
  // One sentence per week describing the Pulse Fitness focus of that week, keyed by week number.
  // The midterm week has no entry on purpose: its text is built below.
  var PULSE = { 1: "Read the case packet: the company, the problem and the project.",
    2: "Who will welcome PBMS and who will resist it: instructors, front desk, members.",
    3: "Feasibility and a business case for the project budget in the case packet.",
    4: "Choose a methodology and plan how to gather Pulse requirements.",
    5: "Use cases for the Member, Front-Desk Associate, Studio Manager and the other actors.",
    6: "The class model: Member, Membership, Booking, ClassSession and the rest.",
    7: "The life of a Booking: requested, confirmed, waitlisted, checked in.",
    8: "Check the models against each other, then weigh build, buy and outsource.",
    10: "Method contracts and patterns for the booking classes.",
    11: "Where Pulse data lives and how the system reads and writes it.",
    12: "Wireframes for the check-in console and the member booking screens.",
    13: "Where PBMS runs and how four studios, and soon a fifth, connect to it.",
    14: "A test plan for the booking and check-in rules.",
    15: "A phased rollout by studio, and helping staff and members through the change." };
  // Build one record per week: week number n, topic, the two lecture titles (a and b) and the Pulse focus text.
  // The midterm week gets a generated sentence instead of an entry from PULSE.
  var WEEKS = PLAN.weeks.map(function (w) {
    var pulse = PULSE[w.n];
    if (w.n === PLAN.midterm_week) pulse = "The midterm draws its scenarios from Weeks 1 to " + (w.n - 1) + " and the Pulse case.";
    return { n: w.n, topic: w.title, a: w.lectures[0].title, b: w.lectures[1].title, pulse: pulse || "" };
  });
  // Add the finals-week record at the end (no lectures, cumulative exam).
  WEEKS.push({ n: FINALS, topic: PLAN.final_label, a: "No lecture session this week", b: "Final exam (cumulative)",
    pulse: "The final is cumulative, weighted toward Weeks " + PLAN.final_late_weeks[0] + " to " + PLAN.final_late_weeks[1] + "." });
  /**
   * Shorten an item id for the small bar labels: "lab-03" becomes "L3", "assignment-02" becomes "A2".
   */
  function shortId(id) { return id.replace("lab-0", "L").replace("assignment-0", "A"); }
  /**
   * Build the full display name, for example "Lab 3: <title>". The regex splits ids like "lab-03" into the kind and the number.
   */
  function longName(it) {
    var m = /^(lab|assignment)-(\d+)$/.exec(it.id);
    return (m[1] === "lab" ? "Lab " : "Assignment ") + m[2] + ": " + it.title;
  }
  // One flat list of all labs and assignments. Each has id (short label), kind (lab or asg), name, s (week assigned) and e (week due).
  // An item due in "finals" is placed in the finals column.
  var ITEMS = PLAN.labs.map(function (l) { return { id: shortId(l.id), kind: "lab", name: longName(l), s: l.assigned, e: l.due === "finals" ? FINALS : l.due }; })
    .concat(PLAN.assignments.map(function (a) { return { id: shortId(a.id), kind: "asg", name: longName(a), s: a.assigned, e: a.due === "finals" ? FINALS : a.due }; }));
  // Week numbers that have a quiz.
  var QUIZ_WEEKS = PLAN.quiz_weeks;

  // Widget styles (prefix cmap-): highlighted column, clickable overlay, thick outline for due items, week buttons and the detail list.
  ctx.css("course-map",
    ".cmap-col{fill:color-mix(in srgb,var(--accent) 12%,var(--surface));stroke:none}" +
    ".cmap-hit{fill:transparent;cursor:pointer}" +
    ".cmap-due{stroke-width:3}" +
    ".cmap-weeks{display:flex;flex-wrap:wrap;gap:.3rem;margin:.5rem 0}" +
    ".cmap-weeks button{min-width:2.3rem;padding:.3rem .45rem}" +
    ".cmap-detail{margin:.4rem 0 0;font-size:.88rem}" +
    ".cmap-detail dt{font-weight:600;color:var(--ink);margin-top:.35rem}" +
    ".cmap-detail dd{margin:0;color:var(--ink-soft)}");

  // Widget state: the selected week (starts at 6) and whether labs and assignments are included in the chart.
  var state = { week: 6, labs: true, asg: true };

  /**
   * Return the items allowed by the two checkboxes (labs and/or assignments).
   */
  function active() {
    return ITEMS.filter(function (it) { return (it.kind === "lab" && state.labs) || (it.kind === "asg" && state.asg); });
  }
  /**
   * Items in progress during week w (assigned on or before w and due on or after w).
   */
  function inFlight(w) { return active().filter(function (it) { return it.s <= w && w <= it.e; }); }
  /**
   * Items due in week w.
   */
  function dueIn(w) { return active().filter(function (it) { return it.e === w; }); }
  /**
   * Items assigned in week w.
   */
  function startIn(w) { return active().filter(function (it) { return it.s === w; }); }
  /**
   * Human label for a week number: "Finals week" or "Week N".
   */
  function label(w) { return w === FINALS ? "Finals week" : "Week " + w; }
  /**
   * Join the short ids of a list of items into "L1, A2" style text.
   */
  function names(list) { return list.map(function (i) { return i.id; }).join(", "); }

  // Static text and containers: title, instructions, the SVG chart, the live result area and the row of week buttons.
  var title = el("p", { "class": "widget-title", text: "The semester map: what is in flight each week" });
  var help = el("p", { "class": "widget-help", text: "Pick a week to see its lectures, deliverables and Pulse Fitness focus. Bar height is the number of labs and assignments in progress. A thick outline means due that week." });
  var chart = svg("svg", { viewBox: "0 0 640 236", role: "img", "aria-label": "Bar chart of labs and assignments in progress for each week plus finals week" });
  var out = el("div", { "class": "widget-out", "aria-live": "polite" });
  var weekRow = el("div", { "class": "cmap-weeks", role: "group", "aria-label": "Choose a week" });
  var buttons = {};

  /**
   * Select week w and redraw.
   */
  function select(w) { state.week = w; render(); }

  // Create one button per week (the last one is labelled Fin for finals week).
  WEEKS.forEach(function (wk) {
    var b = ctx.button(wk.n === FINALS ? "Fin" : String(wk.n), function () { select(wk.n); },
      { "aria-pressed": "false", "aria-label": label(wk.n) });
    buttons[wk.n] = b;
    weekRow.appendChild(b);
  });

  /**
   * Build a labelled checkbox that sets state[key] (labs or asg) and redraws. ctx.uid makes a unique id to link label and box.
   */
  function check(labelText, key) {
    var id = ctx.uid("cmap");
    var cb = el("input", { type: "checkbox", id: id, checked: "checked" });
    cb.addEventListener("change", function () { state[key] = cb.checked; render(); });
    return el("label", { "for": id }, [cb, labelText]);
  }
  // Button that finds the week with the most items in progress and selects it (first such week wins ties).
  var busiest = ctx.button("Find the busiest week", function () {
    var best = 1, bestN = -1;
    for (var w = 1; w <= FINALS; w++) { var c = inFlight(w).length; if (c > bestN) { bestN = c; best = w; } }
    state.week = best; render();
  });
  var controls = el("div", { "class": "widget-controls" }, [
    check("Show labs", "labs"), check("Show assignments", "asg"), busiest
  ]);

  // Chart geometry: colW = width of each week column (608 drawing units shared by all columns), x0 = left margin,
  // base = y of the bars' baseline, unit = height of one stacked bar.
  var colW = Math.floor(608 / FINALS), x0 = 26, base = 190, unit = 30;
  /**
   * Redraw the whole chart and the text below it from the current state.
   * Per week column: optional highlight, quiz dot, exam marker, a stack of bars (assignments at the bottom, labs above),
   * the week number and an invisible click target. Then the detail text for the selected week.
   */
  function render() {
    ctx.clear(chart);
    var w, i;
    for (w = 1; w <= FINALS; w++) {
      var cx = x0 + (w - 1) * colW;
      if (w === state.week) chart.appendChild(svg("rect", { "class": "cmap-col", x: cx, y: 12, width: colW, height: 200 }));
    }
    chart.appendChild(svg("line", { "class": "dg-line", x1: x0, y1: base + 2, x2: x0 + FINALS * colW, y2: base + 2 }));
    for (w = 1; w <= FINALS; w++) {
      var left = x0 + (w - 1) * colW;
      var mid = left + colW / 2;
      // The dot and the M/F boxes sit near the top of the column (y 17 to 39).
      // quiz dot or exam marker
      if (QUIZ_WEEKS.indexOf(w) >= 0) chart.appendChild(svg("circle", { "class": "dg-good", cx: mid, cy: 28, r: 7 }));
      if (w === PLAN.midterm_week || w === FINALS) {
        chart.appendChild(svg("rect", { "class": "dg-warn", x: mid - 13, y: 17, width: 26, height: 22, rx: 5 }));
        chart.appendChild(svg("text", { "class": "dg-text", x: mid, y: 33, "text-anchor": "middle", style: { fontSize: "12px" }, text: w === PLAN.midterm_week ? "M" : "F" }));
      }
      var flight = inFlight(w);
      // assignments at the bottom, labs above
      // Sort so that assignments go first (bottom of the stack), then ids in alphabetical order.
      flight.sort(function (a, b) { return (a.kind === b.kind ? a.id.localeCompare(b.id) : (a.kind === "asg" ? -1 : 1)); });
      for (i = 0; i < flight.length; i++) {
        var it = flight[i];
        var y = base - (i + 1) * unit + 3;
        var cls = (it.kind === "asg" ? "dg-accent" : "dg-box") + (it.e === w ? " cmap-due" : "");
        chart.appendChild(svg("rect", { "class": cls, x: left + 3, y: y, width: colW - 6, height: unit - 6, rx: 4 }));
        chart.appendChild(svg("text", { "class": "dg-text", x: mid, y: y + 15, "text-anchor": "middle", style: { fontSize: "11px" }, text: it.id }));
      }
      chart.appendChild(svg("text", { "class": w === state.week ? "dg-text" : "dg-muted", x: mid, y: 208, "text-anchor": "middle",
        style: { fontSize: "12px", fontWeight: w === state.week ? "700" : "400" }, text: w === FINALS ? "Fin" : String(w) }));
      // Wrap in a function so each click target remembers its own week number (avoids the loop-variable closure bug).
      (function (wn) {
        var hit = svg("rect", { "class": "cmap-hit", x: left, y: 12, width: colW, height: 200 });
        hit.addEventListener("click", function () { select(wn); });
        chart.appendChild(hit);
      })(w);
    }
    chart.appendChild(svg("text", { "class": "dg-muted", x: x0, y: 228, style: { fontSize: "12px" }, text: "Green dot: quiz week.  M and F: midterm and final.  Thick outline: due that week." }));

    // Now the text part: the record for the selected week, button pressed states, and the lists of items in progress, due and starting.
    var wk = WEEKS[state.week - 1];
    Object.keys(buttons).forEach(function (k) {
      buttons[k].setAttribute("aria-pressed", String(Number(k) === state.week));
    });
    var flightNow = inFlight(state.week);
    var due = dueIn(state.week), started = startIn(state.week);
    var parts = [];
    parts.push("<b>" + label(state.week) + ": " + wk.topic + ".</b>");
    parts.push("<dl class=\"cmap-detail\">" +
      "<dt>Lecture A</dt><dd>" + wk.a + "</dd>" +
      "<dt>Lecture B</dt><dd>" + wk.b + "</dd>" +
      "<dt>Pulse Fitness focus</dt><dd>" + wk.pulse + "</dd>" +
      "<dt>Due this week</dt><dd>" + (due.length ? due.map(function (d) { return d.name; }).join("; ") : "No lab or assignment is due.") + (state.week === PLAN.midterm_week ? " Midterm exam." : "") + (state.week === FINALS ? " Final exam." : "") + "</dd>" +
      "<dt>Assigned this week</dt><dd>" + (started.length ? started.map(function (d) { return d.name; }).join("; ") : "Nothing new is assigned.") + "</dd>" +
      "<dt>Quiz</dt><dd>" + (QUIZ_WEEKS.indexOf(state.week) >= 0 ? "Yes, covering both lectures of the week." : "No quiz this week.") + "</dd></dl>");
    var msg;
    if (flightNow.length === 0) msg = "Nothing in progress with the current filter.";
    // Four or more items at once is treated as the heaviest stretch and gets a warning message.
    else if (flightNow.length >= 4) msg = flightNow.length + " items are in progress (" + names(flightNow) + "). This is the heaviest stretch of the term: start the newly assigned work the day it is assigned.";
    else msg = flightNow.length + " item" + (flightNow.length === 1 ? " is" : "s are") + " in progress (" + names(flightNow) + ").";
    parts.push("<p style=\"margin:.5rem 0 0\">" + msg + "</p>");
    out.innerHTML = parts.join("");
  }

  // A one-line total of labs, assignments, quizzes and exams.
  var countLine = el("p", { "class": "widget-help", text: "Totals: " + ITEMS.filter(function (i) { return i.kind === "lab"; }).length + " labs, " +
    ITEMS.filter(function (i) { return i.kind === "asg"; }).length + " assignments, " + QUIZ_WEEKS.length + " weekly quizzes, a midterm and a final." });

  // Attach the widget to the container the host gave us, then draw the first view.
  root.appendChild(el("div", null, [title, help, chart, weekRow, controls, countLine, out]));
  render();
});
