/* System block-diagram builder (IST 420, Week 1 Lecture B).
   The learner builds the block diagram of a Pulse Fitness system. Each candidate item gets one of four
   places: input, element (inside the boundary), output, or outside (the environment). Inputs and outputs
   also get a flow type: matter, energy or information. The diagram redraws as items are placed, and a
   boundary switch shows what an open and a closed boundary mean. "Check" explains every row; "Show answer"
   fills in the model answer. Three systems: a treadmill (all three flow types), class booking in PBMS
   (information only) and equipment tracking in PBMS (the records are the system, the machines are not).
   Pulse figures come from the case packet. Nothing here depends on the course schedule; no network. */
ISTW.register("system-builder", function (root, ctx) {
  var el = ctx.el, svg = ctx.svg;

  ctx.css("system-builder",
    ".sb-row-btns{display:flex;flex-wrap:wrap;gap:.35rem;margin:.3rem 0}" +
    ".sb-row-btns button[aria-pressed=true],.sb-toggle button[aria-pressed=true]{background:var(--accent);color:var(--surface);border-color:var(--accent)}" +
    ".sb-scn{margin:.3rem 0 .6rem;font-size:.92rem;color:var(--ink)}" +
    ".sb-toggle{display:flex;flex-wrap:wrap;gap:.5rem;align-items:center;margin:.4rem 0}" +
    ".sb-legend{font-size:.78rem;color:var(--muted);margin:.2rem 0 .6rem}" +
    ".sb-svg{width:100%;height:auto;display:block;max-width:34rem;margin:.2rem 0}" +
    ".sb-env{fill:none;stroke:var(--line-strong);stroke-width:1.3;stroke-dasharray:6 4}" +
    ".sb-bnd{fill:color-mix(in srgb,var(--accent) 6%,var(--surface));stroke:var(--ink-soft);stroke-width:1.6;stroke-dasharray:7 4}" +
    ".sb-bnd.sb-closed{stroke-dasharray:none;stroke-width:3.4;stroke:var(--ink)}" +
    ".sb-box{fill:var(--surface-2);stroke:var(--ink-soft);stroke-width:1.3}" +
    ".sb-el{fill:color-mix(in srgb,var(--accent) 16%,var(--surface));stroke:var(--accent);stroke-width:1.5}" +
    ".sb-arrow{stroke:var(--ink-soft);stroke-width:1.8;fill:none}" +
    ".sb-arrow.sb-blocked{stroke-dasharray:4 4;opacity:.6}" +
    ".sb-head{fill:var(--ink-soft);stroke:var(--ink-soft);stroke-width:1}" +
    ".sb-x{stroke:var(--incorrect);stroke-width:2.4;fill:none}" +
    ".sb-t{fill:var(--ink);font:12px 'Public Sans',system-ui,sans-serif}" +
    ".sb-s{fill:var(--ink);font:11px 'Public Sans',system-ui,sans-serif}" +
    ".sb-m{fill:var(--muted);font:11px 'Public Sans',system-ui,sans-serif}" +
    ".sb-b{fill:var(--ink);font:700 13px 'Public Sans',system-ui,sans-serif}" +
    ".sb-rows{margin:.6rem 0}" +
    ".sb-row{border:1px solid var(--line);border-radius:8px;background:var(--surface-2);padding:.45rem .6rem;margin:.4rem 0}" +
    ".sb-row.sb-ok{border-color:var(--correct);background:var(--correct-bg)}" +
    ".sb-row.sb-bad{border-color:var(--incorrect);background:var(--incorrect-bg)}" +
    ".sb-name{font-size:.9rem;color:var(--ink);font-weight:600}" +
    ".sb-ctl{display:flex;flex-wrap:wrap;gap:.35rem;align-items:center}" +
    ".sb-ctl button{font-size:.8rem;padding:.25rem .55rem}" +
    ".sb-ctl select{font-size:.8rem;max-width:100%}" +
    ".sb-ctl select[hidden]{display:none}" +
    ".sb-fb{margin:.3rem 0 0;font-size:.82rem;color:var(--ink)}" +
    ".sb-fb[hidden]{display:none}" +
    ".sb-actions{display:flex;flex-wrap:wrap;gap:.5rem;margin:.6rem 0}");

  var CATS = [{ k: "in", l: "Input" }, { k: "el", l: "Element" }, { k: "out", l: "Output" }, { k: "env", l: "Outside" }];
  var CATNAME = { "in": "an input", el: "an element inside the boundary", out: "an output", env: "part of the environment, outside the boundary" };
  var FLOWS = [{ k: "", l: "Flow type?" }, { k: "M", l: "Matter" }, { k: "E", l: "Energy" }, { k: "I", l: "Information" }];
  var FLOWNAME = { M: "matter", E: "energy", I: "information" };

  /* Each item: full text, short label for the diagram, category, flow (inputs and outputs only), explanation. */
  var SYSTEMS = [
    { id: "treadmill", name: "Treadmill", fn: "Move belt at set speed",
      scn: "A treadmill on the cardio floor at one Pulse studio. Draw the boundary around the machine itself.",
      closed: "Closed: no electricity arrives, no setting is read and nothing leaves. The belt cannot move. A closed treadmill is a model that ignores its surroundings, not a machine anyone could use.",
      lesson: "All three flow types appear: lubricant is matter, electricity and belt motion are energy, and the speed setting and pace display are information. The heat and noise are an output nobody asked for, and a good block diagram still lists them.",
      items: [
        ["Electricity from the wall socket", "Electricity", "in", "E", "Electrical energy crosses the boundary from outside. Without it the motor does nothing."],
        ["Speed and incline chosen by the member", "Speed setting", "in", "I", "A setting is information. It carries no matter or energy worth counting, but it controls what the system does."],
        ["Belt lubricant added at servicing", "Belt lubricant", "in", "M", "The one matter input: a physical material that is used up over time."],
        ["Drive motor", "Motor", "el", "", "An internal part. It converts electrical energy into motion inside the boundary."],
        ["Belt and deck", "Belt and deck", "el", "", "An internal part that carries the runner's steps."],
        ["Control board", "Control board", "el", "", "An internal part that turns the speed setting into commands for the motor."],
        ["Belt motion under the runner", "Belt motion", "out", "E", "Kinetic energy, the useful output that is the whole point of the machine."],
        ["Heat and noise from the motor", "Heat, noise", "out", "E", "A by-product, but still an output: thermal and sound energy leave the system whether or not anyone wanted them."],
        ["Pace and distance shown on the display", "Pace display", "out", "I", "Readings are information: signals that mean something to the runner."],
        ["The member who sets the speed", "Member", "env", "", "A person outside the boundary who supplies the setting and receives the benefit."],
        ["The studio's air and floor", "Studio air, floor", "env", "", "Surroundings that absorb the heat and noise. They are not parts of the treadmill."]
      ] },
    { id: "booking", name: "Class booking in PBMS", fn: "Reserve class place",
      scn: "The class-booking part of the Pulse Booking & Membership System (PBMS). Draw the boundary around the software that holds bookings and the waitlist.",
      closed: "Closed: no request can come in and no confirmation can go out. The booking records and the waitlist would sit there, intact and useless.",
      lesson: "Every flow here is information. The payment gateway and the studio manager stay outside the boundary, yet they shape the system through what crosses it.",
      items: [
        ["Booking request from a member", "Booking request", "in", "I", "Information arriving from an actor outside the boundary."],
        ["Class schedule and capacity set by managers", "Schedule, capacity", "in", "I", "The capacity figure is what the capacity check compares against. It arrives as information."],
        ["Cancellation from a member", "Cancellation", "in", "I", "A cancellation is information, and it is what frees a seat for the waitlist."],
        ["Booking records", "Booking records", "el", "", "Stored inside the boundary: the system's memory of who holds which seat."],
        ["Capacity check", "Capacity check", "el", "", "A rule inside the boundary that compares confirmed bookings with capacity."],
        ["Waitlist queue", "Waitlist", "el", "", "An internal ordered list of members waiting for a seat."],
        ["Notification sender", "Notifier", "el", "", "An internal part that prepares messages. The message that leaves is the output."],
        ["Booking confirmation sent to the member", "Confirmation", "out", "I", "Information leaving the system for the member."],
        ["Waitlist position sent to the member", "Waitlist spot", "out", "I", "Information that tells a member where they stand in line."],
        ["Class roster for the instructor", "Class roster", "out", "I", "A report is information produced for someone outside the boundary."],
        ["Payment gateway", "Payment gateway", "env", "", "Another company's system. PBMS exchanges information with it across the boundary, but it is not part of PBMS."],
        ["Studio manager who sets the schedule", "Studio manager", "env", "", "A person outside the boundary who supplies input."]
      ] },
    { id: "equipment", name: "Equipment tracking in PBMS", fn: "Record equipment condition",
      scn: "The equipment-tracking part of PBMS, which replaces the paper binder. The records are the system. Draw the boundary around the records, not the machines.",
      closed: "Closed: faults go unrecorded and nothing reaches corporate. That is close to the paper binder today, where what each studio knows stays in that studio.",
      lesson: "The records are the system, not the machines. The treadmills and bikes sit in the environment, and the value of the system comes from the arrows that reach corporate.",
      items: [
        ["Fault report from a coordinator", "Fault report", "in", "I", "Information from a person outside the boundary."],
        ["Maintenance work logged after a repair", "Repair log", "in", "I", "Information that extends an item's maintenance history."],
        ["Condition change entered by a coordinator", "Condition update", "in", "I", "A status change is information. The machine itself does not cross the boundary."],
        ["Equipment inventory", "Inventory", "el", "", "A record for each major item (about 35 per studio in the case packet). Held inside the boundary."],
        ["Condition status", "Condition status", "el", "", "A stored value for each item, such as in service or out of service."],
        ["Maintenance history", "Maint. history", "el", "", "Stored records of past repairs, kept inside the boundary."],
        ["Company-wide equipment view for corporate", "Corporate view", "out", "I", "The output the paper binder cannot produce: information flowing to corporate."],
        ["Equipment downtime report", "Downtime report", "out", "I", "A report is information produced for someone outside the boundary."],
        ["Equipment coordinator", "Coordinator", "env", "", "A person who supplies input. People who use the system are outside it."],
        ["The treadmills and bikes themselves", "Machines", "env", "", "The physical machines are what the records describe. They are in the environment, not part of the record system."],
        ["Corporate operations lead", "Corporate ops lead", "env", "", "The person who reads the output sits outside the boundary."]
      ] }
  ];
  SYSTEMS.forEach(function (s) {
    s.items = s.items.map(function (r) { return { t: r[0], s: r[1], cat: r[2], flow: r[3], why: r[4] }; });
  });

  var st = SYSTEMS.map(function () { return { a: {}, f: {}, closed: false, checked: false, shown: false }; });
  var cur = 0;
  var mid = ctx.uid("sb-head");

  var title = el("p", { "class": "widget-title", text: "Build the block diagram" });
  var help = el("p", { "class": "widget-help", text: "Pick a system. For each item choose Input, Element, Output or Outside. For inputs and outputs, also choose what flows: matter, energy or information." });
  var picker = el("div", { "class": "sb-row-btns", role: "group", "aria-label": "Choose a system" });
  var scn = el("p", { "class": "sb-scn" });
  var tog = el("div", { "class": "sb-toggle" });
  var legend = el("p", { "class": "sb-legend", text: "Dashed boundary: open, flows cross it. Solid heavy boundary: closed, nothing crosses." });
  var drawing = svg("svg", { viewBox: "0 0 480 330", "class": "sb-svg", role: "img", "aria-label": "Block diagram of the chosen system" });
  var rowsBox = el("div", { "class": "sb-rows" });
  var actions = el("div", { "class": "sb-actions" });
  var out = el("div", { "class": "widget-out", "aria-live": "polite" });

  var sysBtns = SYSTEMS.map(function (s, i) {
    var b = ctx.button(s.name, function () { cur = i; renderAll(); say(intro()); }, { "aria-pressed": "false" });
    picker.appendChild(b);
    return b;
  });
  var togBtn = ctx.button("Close the boundary", function () {
    st[cur].closed = !st[cur].closed;
    renderTog(); drawDiagram();
    say(st[cur].closed ? SYSTEMS[cur].closed : "Open: flows cross the boundary in both directions, as they do in every real technological system. 'Closed' is a simplification that ignores the environment.");
  }, { "aria-pressed": "false" });
  tog.appendChild(togBtn);
  var checkBtn = ctx.button("Check my diagram", function () { doCheck(); });
  var showBtn = ctx.button("Show the model answer", function () { doShow(); });
  var resetBtn = ctx.button("Reset this system", function () {
    st[cur] = { a: {}, f: {}, closed: false, checked: false, shown: false };
    renderAll(); say("Cleared. Place each item again.");
  });
  actions.appendChild(checkBtn); actions.appendChild(showBtn); actions.appendChild(resetBtn);

  root.appendChild(el("div", null, [title, help, picker, scn, tog, legend, drawing, rowsBox, actions, out]));

  var rowEls = [];

  function say(t) { out.textContent = t; }
  function intro() { return "Placed 0 of " + SYSTEMS[cur].items.length + " items. Start with the function: " + SYSTEMS[cur].fn.toLowerCase() + "."; }
  function counts() {
    var s = SYSTEMS[cur], x = st[cur], n = 0;
    s.items.forEach(function (it, i) { if (x.a[i]) n++; });
    return n;
  }
  function itemOk(i) {
    var it = SYSTEMS[cur].items[i], x = st[cur];
    if (x.a[i] !== it.cat) return false;
    if (it.cat === "in" || it.cat === "out") return x.f[i] === it.flow;
    return true;
  }

  function renderTog() {
    var c = st[cur].closed;
    togBtn.textContent = c ? "Open the boundary" : "Close the boundary";
    togBtn.setAttribute("aria-pressed", String(c));
  }

  function renderRows() {
    ctx.clear(rowsBox);
    rowEls = [];
    var s = SYSTEMS[cur], x = st[cur];
    s.items.forEach(function (it, i) {
      var name = el("div", { "class": "sb-name", text: it.t });
      var btns = CATS.map(function (c) {
        return ctx.button(c.l, function () {
          x.a[i] = (x.a[i] === c.k) ? undefined : c.k;
          if (x.a[i] !== "in" && x.a[i] !== "out") x.f[i] = "";
          x.checked = false;
          refreshRow(i); drawDiagram(); clearFeedback();
          say("Placed " + counts() + " of " + s.items.length + " items.");
        }, { "aria-pressed": "false", "aria-label": c.l + ": " + it.t });
      });
      var sel = el("select", { "aria-label": "Flow type for " + it.t, hidden: true }, FLOWS.map(function (f) {
        return el("option", { value: f.k, text: f.l });
      }));
      sel.addEventListener("change", function () {
        x.f[i] = sel.value; x.checked = false;
        drawDiagram(); clearFeedback();
      });
      var fb = el("p", { "class": "sb-fb", hidden: true });
      var row = el("div", { "class": "sb-row" }, [name, el("div", { "class": "sb-ctl", role: "group", "aria-label": "Place: " + it.t }, btns.concat([sel])), fb]);
      rowsBox.appendChild(row);
      rowEls.push({ row: row, btns: btns, sel: sel, fb: fb });
      refreshRow(i);
    });
  }

  function refreshRow(i) {
    var r = rowEls[i], x = st[cur];
    CATS.forEach(function (c, j) { r.btns[j].setAttribute("aria-pressed", String(x.a[i] === c.k)); });
    var needFlow = x.a[i] === "in" || x.a[i] === "out";
    if (needFlow) r.sel.removeAttribute("hidden"); else r.sel.setAttribute("hidden", "");
    r.sel.value = x.f[i] || "";
  }

  function clearFeedback() {
    rowEls.forEach(function (r) {
      r.row.setAttribute("class", "sb-row");
      r.fb.setAttribute("hidden", ""); r.fb.textContent = "";
    });
  }

  function feedbackFor(i) {
    var it = SYSTEMS[cur].items[i], x = st[cur];
    if (!x.a[i]) return { ok: false, text: "Not placed yet. This one is " + CATNAME[it.cat] + ". " + it.why };
    if (x.a[i] !== it.cat) return { ok: false, text: "Not quite. This is " + CATNAME[it.cat] + ". " + it.why };
    if ((it.cat === "in" || it.cat === "out") && x.f[i] !== it.flow) {
      return { ok: false, text: "Right place, but check the flow type: it is " + FLOWNAME[it.flow] + ". " + it.why };
    }
    return { ok: true, text: "Correct. " + it.why };
  }

  function doCheck() {
    var s = SYSTEMS[cur], x = st[cur], good = 0;
    x.checked = true;
    s.items.forEach(function (it, i) {
      var f = feedbackFor(i), r = rowEls[i];
      if (f.ok) good++;
      r.row.setAttribute("class", "sb-row " + (f.ok ? "sb-ok" : "sb-bad"));
      r.fb.textContent = f.text; r.fb.removeAttribute("hidden");
    });
    if (good === s.items.length) say("All " + good + " items are correct. " + s.lesson);
    else say(good + " of " + s.items.length + " items fully correct. Read the red rows: each says what is wrong and why.");
  }

  function doShow() {
    var s = SYSTEMS[cur], x = st[cur];
    s.items.forEach(function (it, i) { x.a[i] = it.cat; x.f[i] = (it.cat === "in" || it.cat === "out") ? it.flow : ""; refreshRow(i); });
    x.shown = true;
    drawDiagram();
    doCheck();
    say("Model answer shown. " + s.lesson);
  }

  /* ---------------------------------------------------------------- drawing */
  function node(tag, attrs, kids) { return svg(tag, attrs, kids); }
  function ys(n, lo, hi) {
    var out = [], step = Math.min(56, (hi - lo) / Math.max(n, 1)), mid2 = (lo + hi) / 2;
    for (var i = 0; i < n; i++) out.push(mid2 + (i - (n - 1) / 2) * step);
    return out;
  }
  function tag(f) { return f ? " [" + f + "]" : " [?]"; }

  function drawDiagram() {
    var s = SYSTEMS[cur], x = st[cur], closed = x.closed;
    ctx.clear(drawing);
    drawing.appendChild(node("defs", null, [node("marker", { id: mid, viewBox: "0 0 10 10", refX: 9, refY: 5, markerWidth: 8, markerHeight: 8, orient: "auto" },
      [node("path", { d: "M1 1L9 5L1 9Z", "class": "sb-head" })])]));
    drawing.appendChild(node("rect", { "class": "sb-env", x: 2, y: 2, width: 476, height: 326, rx: 10 }));
    drawing.appendChild(node("text", { "class": "sb-m", x: 12, y: 18, text: "Environment" }));
    drawing.appendChild(node("rect", { "class": "sb-bnd" + (closed ? " sb-closed" : ""), x: 140, y: 26, width: 200, height: 204, rx: 6 }));
    drawing.appendChild(node("text", { "class": "sb-m", x: 240, y: 43, "text-anchor": "middle", text: "Function" }));
    drawing.appendChild(node("text", { "class": "sb-b", x: 240, y: 59, "text-anchor": "middle", text: s.fn }));

    var ins = [], els = [], outs = [], envs = [];
    s.items.forEach(function (it, i) {
      var c = x.a[i];
      if (c === "in") ins.push(i); else if (c === "el") els.push(i); else if (c === "out") outs.push(i); else if (c === "env") envs.push(i);
    });

    var step = Math.min(36, 150 / Math.max(els.length, 1)), bh = step - 8;
    els.forEach(function (i, k) {
      var y = 72 + k * step;
      drawing.appendChild(node("rect", { "class": "sb-el", x: 156, y: y, width: 168, height: bh, rx: 5 }));
      drawing.appendChild(node("text", { "class": "sb-t", x: 240, y: y + bh / 2 + 4, "text-anchor": "middle", text: s.items[i].s }));
    });

    function arrows(list, x1, x2, isInput) {
      var yy = ys(list.length, 40, 220);
      list.forEach(function (i, k) {
        var y = yy[k], it = s.items[i], lab = it.s + tag(x.f[i]);
        drawing.appendChild(node("text", { "class": "sb-s", x: (x1 + x2) / 2, y: y - 10, "text-anchor": "middle", text: lab }));
        if (closed) {
          /* the flow is stopped at the boundary: a dashed stub and a cross on the boundary side */
          var cx = isInput ? x2 - 8 : x1 + 8;
          drawing.appendChild(node("line", { "class": "sb-arrow sb-blocked", x1: isInput ? x1 : x1 + 16, y1: y, x2: isInput ? x2 - 16 : x2, y2: y }));
          drawing.appendChild(node("path", { "class": "sb-x", d: "M" + (cx - 4) + " " + (y - 5) + "L" + (cx + 4) + " " + (y + 5) + "M" + (cx - 4) + " " + (y + 5) + "L" + (cx + 4) + " " + (y - 5) }));
        } else {
          drawing.appendChild(node("line", { "class": "sb-arrow", x1: x1, y1: y, x2: x2, y2: y, "marker-end": "url(#" + mid + ")" }));
        }
      });
    }
    arrows(ins, 8, 140, true);
    arrows(outs, 340, 472, false);
    if (envs.length) {
      drawing.appendChild(node("text", { "class": "sb-m", x: 8, y: 252, text: "Outside the boundary (the environment):" }));
      envs.forEach(function (i, k) {
        var bx = 8 + (k % 3) * 159, by = 260 + Math.floor(k / 3) * 32;
        drawing.appendChild(node("rect", { "class": "sb-box", x: bx, y: by, width: 146, height: 26, rx: 5 }));
        drawing.appendChild(node("text", { "class": "sb-s", x: bx + 73, y: by + 17, "text-anchor": "middle", text: s.items[i].s }));
      });
    }
    if (!ins.length && !els.length && !outs.length && !envs.length) {
      drawing.appendChild(node("text", { "class": "sb-m", x: 240, y: 140, "text-anchor": "middle", text: "Place items below to build the diagram" }));
    }
  }

  function renderAll() {
    sysBtns.forEach(function (b, i) { b.setAttribute("aria-pressed", String(i === cur)); });
    scn.textContent = SYSTEMS[cur].scn;
    renderTog();
    renderRows();
    drawDiagram();
    if (st[cur].checked) doCheck();
  }

  renderAll();
  say(intro());
});
