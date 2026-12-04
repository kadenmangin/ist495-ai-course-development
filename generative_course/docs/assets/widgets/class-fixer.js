/*
 * class-fixer.js: find and fix seven planted defects in a UML class diagram of Pulse Fitness.
 *
 * What it teaches: how to read a class diagram critically (multiplicities, generalization vs has-a, aggregation
 * diamonds, attributes that should be classes, association classes and redundant derived attributes).
 *
 * How a student uses it: click a numbered marker on the diagram (or a row in the list) to read what is wrong, why it
 * matters and how to fix it; press Apply this fix for one defect, or Show fixed version to flip the whole diagram
 * between the flawed and the corrected version. Counters show how many defects were inspected and fixed.
 *
 * Registration: ISTW.register("class-fixer", function (root, ctx) {...}) runs when the page loads this file.
 */
/* Class fixer: a flawed excerpt of the Pulse Fitness class diagram with seven planted
   defects. Select a numbered marker (or a row in the list) to see what is wrong, why it
   matters and how to fix it. Apply one fix at a time, or flip the whole diagram between
   the original and the corrected version. Offline, vanilla JS, theme colours only. */
ISTW.register("class-fixer", function (root, ctx) {
  // Shortcuts to the host helpers: el builds HTML elements, svg builds SVG elements.
  var el = ctx.el, svg = ctx.svg;
  // Widget styles (prefix cf-): class boxes and lines, the dashed highlight, green "fixed" outline, numbered badges,
  // the defect list buttons and the detail panel.
  ctx.css("class-fixer",
    ".cf-box{fill:var(--surface-2);stroke:var(--ink-soft);stroke-width:1.3}" +
    ".cf-sep{stroke:var(--ink-soft);stroke-width:1}" +
    ".cf-line{fill:none;stroke:var(--ink-soft);stroke-width:1.5}" +
    ".cf-name{fill:var(--ink);font:700 11.5px 'Public Sans',system-ui,sans-serif}" +
    ".cf-mono{fill:var(--ink);font:10px 'IBM Plex Mono',ui-monospace,monospace}" +
    ".cf-mult{fill:var(--muted);font:10.5px 'Public Sans',system-ui,sans-serif}" +
    ".cf-hollow{fill:var(--surface);stroke:var(--ink-soft);stroke-width:1.5}" +
    ".cf-hl{fill:color-mix(in srgb,var(--accent) 12%,transparent);stroke:var(--accent);stroke-width:2;stroke-dasharray:5 3}" +
    ".cf-fx{fill:none;stroke:var(--correct);stroke-width:2}" +
    ".cf-badge{fill:var(--partial-bg);stroke:var(--partial);stroke-width:1.5;cursor:pointer}" +
    ".cf-badge.cf-sel{fill:var(--accent);stroke:var(--accent)}" +
    ".cf-badge.cf-done{fill:var(--correct-bg);stroke:var(--correct)}" +
    ".cf-bnum{fill:var(--ink);font:700 9.5px 'Public Sans',system-ui,sans-serif;pointer-events:none}" +
    ".cf-badge.cf-sel + .cf-bnum{fill:var(--surface)}" +
    ".cf-wrap{display:block;width:100%;max-width:640px;margin:.2rem auto}" +
    ".cf-tools{display:flex;flex-wrap:wrap;gap:.5rem;align-items:center;margin:.4rem 0}" +
    ".cf-tools label{display:inline-flex;gap:.35rem;align-items:center;font-size:.86rem}" +
    ".cf-list{list-style:none;margin:.5rem 0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(15rem,1fr));gap:.35rem}" +
    ".cf-list button{width:100%;text-align:left;font-size:.86rem;line-height:1.3;padding:.45rem .6rem}" +
    ".cf-list button[aria-current=true]{border-color:var(--accent);background:color-mix(in srgb,var(--accent) 14%,var(--surface))}" +
    ".cf-list .cf-ok{color:var(--correct);font-weight:700}" +
    ".cf-detail h4{margin:.1rem 0 .35rem;font-size:1rem}" +
    ".cf-detail p{margin:.3rem 0;font-size:.92rem;line-height:1.45}" +
    ".cf-detail .cf-tag{font-weight:700;color:var(--ink-soft)}" +
    ".cf-detail .cf-fixtext{border-left:3px solid var(--correct);padding-left:.6rem}" +
    ".cf-count{font-size:.84rem;color:var(--muted);margin:.2rem 0}");

  // The seven planted defects. Each has: id (1 to 7, also the badge number), title, wrong (what is wrong in the diagram),
  // why (why it matters) and fix (how to correct it). draw() decides what the diagram looks like for each defect
  // being present or fixed.
  var DEFECTS = [
    { id: 1, title: "Two contradictory associations",
      wrong: "Booking and ClassSession are joined by two lines. One says a session has many bookings and each booking has one session. The other says the opposite: a booking has many sessions.",
      why: "Two associations between the same pair of classes are legitimate only if they mean different things, each with its own role name. Here the author drew one fact twice, once backwards, so the diagram disagrees with itself. This is the defect Assignment 4 penalizes with a flat 5 points, whatever else is right.",
      fix: "Keep one association: one ClassSession to zero or more Bookings, so the 1 sits at the ClassSession end and 0..* at the Booking end." },
    { id: 2, title: "Backwards multiplicity: Member and Booking",
      wrong: "The 0..* sits at the Member end and the 1 at the Booking end. Read it aloud: one Booking goes with many Members, and each Member has exactly one Booking.",
      why: "A multiplicity describes how many of the class at its own end go with ONE instance of the class at the other end. Writing it from the near side instead of the far side is the most common way to say the opposite of what you mean. A member with two bookings would break this diagram.",
      fix: "Put 1 at the Member end and 0..* at the Booking end: one Member has zero or more Bookings, and each Booking belongs to exactly one Member." },
    { id: 3, title: "Generalization used for has-a",
      wrong: "A hollow triangle sits at the MaintenanceRecord end of the line, so the arrow runs from Equipment to MaintenanceRecord. That claims Equipment is a kind of MaintenanceRecord.",
      why: "Apply the is-a test in both directions. A treadmill is not a repair note and a repair note is not a treadmill, so neither class could be used wherever the other is expected. The real relationship is that an equipment item has maintenance records. Generalization is for is-a, never for has-a.",
      fix: "Replace the triangle with a plain association, Equipment 1 to 0..* MaintenanceRecord (the canonical Pulse model). Composition at the Equipment end is a defensible alternative, because a record has no meaning without its machine." },
    { id: 4, title: "Diamond on the wrong end",
      wrong: "A hollow diamond sits at the Equipment end of the Studio line, which says Equipment is the whole and a Studio is one of its parts.",
      why: "The diamond always sits at the whole. Studio is the whole that holds equipment, and a studio is not a component of a treadmill. A reader who trusts the diamond will draw the ownership backwards in code or in the database.",
      fix: "Move the hollow diamond to the Studio end. It stays hollow (aggregation) because a machine can be moved to another studio or sold and its record can live on." },
    { id: 5, title: "Attribute that is really a class",
      wrong: "ClassSession stores instructor as a String, so the instructor's name is typed into every session.",
      why: "An instructor has data of their own (certifications), behavior of their own (teachClass) and teaches many sessions. A string copy cannot be shared, corrected in one place or queried (\"which sessions does this person teach?\"). When a thing has its own attributes or its own relationships, it is a class.",
      fix: "Delete the attribute, add an Instructor class and draw Instructor 1 to 0..* ClassSession." },
    { id: 6, title: "Missing association class",
      wrong: "Member and PersonalTrainer are linked many-to-many, and the session time is stuck on Member as nextPtTime.",
      why: "A session time belongs to the pairing of one member with one trainer, not to either of them. One attribute on Member holds a single time, so a member with two trainers or two upcoming sessions has nowhere to record the second one. Facts about a link need a home on the link.",
      fix: "Promote the link to a class: PersonalTrainingSession with scheduledTime, status and confirm(), joined to Member and PersonalTrainer by two one-to-zero-or-more associations. (UML also allows a dashed association class when the link needs no relationships of its own.)" },
    { id: 7, title: "Redundant derived attribute",
      wrong: "ClassSession stores bookedCount, but the number of bookings is already known by counting that session's Booking objects.",
      why: "A stored copy of something you can compute can disagree with the truth: a cancellation or a promotion from the waitlist changes the Bookings, and someone must remember to update the counter. If a derived value is worth showing, UML marks it with a leading slash.",
      fix: "Remove the stored attribute. checkCapacity() derives the count from the session's Confirmed bookings. If you want to show the idea, write it as /bookedCount to mark it derived." }
  ];

  // Layout constants for the drawing: X = left edge of the three columns of class boxes, W = box width,
  // Y = top edge of the three rows (all in SVG units of a 640 by 445 drawing).
  var X = { a: 4, b: 238, c: 472 }, W = 164;
  var Y = { r1: 12, r2: 195, r3: 335 };
  // state holds what the student has done (see fresh); node collects the page elements so other functions can reach them.
  var state, node = {};

  /**
   * Return a brand new state: sel = selected defect id (or null), fixed = which defects have been fixed,
   * seen = which defects the student has looked at, markers = whether numbered badges are shown.
   */
  function fresh() { return { sel: null, fixed: {}, seen: {}, markers: true }; }
  /**
   * Count how many defects are currently fixed.
   */
  function nFixed() { var n = 0; DEFECTS.forEach(function (d) { if (state.fixed[d.id]) n++; }); return n; }

  /**
   * Create an SVG element with attributes and optional text content (a shorthand around svg()). Returns the element.
   */
  function S(tag, attrs, text) { var n = svg(tag, attrs); if (text != null) n.textContent = text; return n; }

  /**
   * Create the static page parts once: title, help text, the buttons (show fixed or original, reset, marker checkbox),
   * the SVG area, the counter, the defect list and the detail panel. Content is filled in later by render().
   */
  function build() {
    ctx.clear(root);
    node.title = el("p", { "class": "widget-title", text: "Class fixer: find the defects in a Pulse Fitness class diagram" });
    node.help = el("p", { "class": "widget-help", text: "This is an excerpt of the Pulse Fitness model (StaffMember is left out for space). Seven defects are planted. Select a numbered marker or a row in the list to see what is wrong, then apply the fix or flip the whole diagram." });
    // Toggle: if any defect is still unfixed, fix them all; otherwise undo every fix to show the original. Fixing all counts them as seen.
    node.toggle = ctx.button("Show fixed version", function () {
      var all = nFixed() < DEFECTS.length;
      DEFECTS.forEach(function (d) { state.fixed[d.id] = all; if (all) state.seen[d.id] = true; });
      render();
    }, { "aria-pressed": "false", "class": "on" });
    // Reset: start over with a fresh state and show the markers again.
    node.reset = ctx.button("Reset", function () { state = fresh(); node.cb.checked = true; render(); });
    node.cb = el("input", { type: "checkbox", checked: "checked" });
    node.cb.checked = true;
    node.cb.addEventListener("change", function () { state.markers = node.cb.checked; render(); });
    node.tools = el("div", { "class": "cf-tools" }, [node.toggle, node.reset, el("label", null, [node.cb, "Show numbered markers"])]);
    node.drawing = svg("svg", { viewBox: "0 0 640 445", "class": "cf-wrap", role: "img" });
    node.count = el("p", { "class": "cf-count", "aria-live": "polite" });
    node.list = el("ol", { "class": "cf-list" });
    node.out = el("div", { "class": "widget-out cf-detail", "aria-live": "polite" });
    root.appendChild(el("div", null, [node.title, node.help, node.tools, node.drawing, node.count, node.list, node.out]));
  }

  // g is the SVG group that the helpers below draw into (set at the start of draw).
  /* Drawing helpers: every coordinate is hand-placed because text cannot be measured here. */
  var g;
  /**
   * Draw a UML class box at (x, y): name compartment, attribute compartment and operation compartment.
   * attrs and ops are arrays of text lines. Heights grow with the number of lines (15 units per line plus padding).
   * Returns the box geometry (x, y, w, h, rows = y of each attribute line, bottom, right) so lines can attach to it.
   */
  function cbox(x, y, name, attrs, ops) {
    var head = 24, ah = Math.max(attrs.length, 1) * 15 + 8, oh = Math.max(ops.length, 1) * 15 + 8;
    var h = head + ah + oh;
    g.appendChild(S("rect", { "class": "cf-box", x: x, y: y, width: W, height: h }));
    g.appendChild(S("line", { "class": "cf-sep", x1: x, y1: y + head, x2: x + W, y2: y + head }));
    g.appendChild(S("line", { "class": "cf-sep", x1: x, y1: y + head + ah, x2: x + W, y2: y + head + ah }));
    g.appendChild(S("text", { "class": "cf-name", x: x + W / 2, y: y + 16, "text-anchor": "middle" }, name));
    var rows = [];
    attrs.forEach(function (t, i) {
      var by = y + head + 13 + i * 15;
      rows.push(by);
      g.appendChild(S("text", { "class": "cf-mono", x: x + 5, y: by }, t));
    });
    ops.forEach(function (t, i) { g.appendChild(S("text", { "class": "cf-mono", x: x + 5, y: y + head + ah + 13 + i * 15 }, t)); });
    return { x: x, y: y, w: W, h: h, rows: rows, bottom: y + h, right: x + W };
  }
  /**
   * Draw a plain association line between two points.
   */
  function ln(x1, y1, x2, y2) { g.appendChild(S("line", { "class": "cf-line", x1: x1, y1: y1, x2: x2, y2: y2 })); }
  /**
   * Draw a multiplicity label t (for example "1" or "0..*") at (x, y). anchor is the SVG text-anchor (default start).
   */
  function mult(x, y, t, anchor) { g.appendChild(S("text", { "class": "cf-mult", x: x, y: y, "text-anchor": anchor || "start" }, t)); }
  /**
   * Draw a hollow diamond (aggregation symbol) whose tip touches tipX. dir is +1 to point it to the right of the tip or -1 to the left.
   */
  function diamond(tipX, y, dir) {
    var p = [tipX, y, tipX + dir * 12, y - 6, tipX + dir * 24, y, tipX + dir * 12, y + 6].join(" ");
    g.appendChild(S("polygon", { "class": "cf-hollow", points: p }));
  }
  /**
   * Draw a hollow triangle (generalization symbol) with its tip at tipX, opening to the left.
   */
  function triangle(tipX, y) {
    g.appendChild(S("polygon", { "class": "cf-hollow", points: [tipX, y, tipX - 14, y - 8, tipX - 14, y + 8].join(" ") }));
  }

  /**
   * Redraw the class diagram for the current state. Each defect is drawn in its flawed form, or in its corrected form when fixed (F[id]).
   * marks[id] collects highlight rectangles and badge[id] the marker position for each defect.
   */
  function draw() {
    ctx.clear(node.drawing);
    g = S("g", {});
    node.drawing.appendChild(g);
    var F = state.fixed, marks = {}, badge = {};
    node.drawing.setAttribute("aria-label", nFixed() === DEFECTS.length
      ? "Pulse Fitness class diagram excerpt, corrected version."
      : "Pulse Fitness class diagram excerpt with " + (DEFECTS.length - nFixed()) + " of " + DEFECTS.length + " planted defects still present.");

    // Class boxes. Attribute and class lists change when a defect is fixed (for example nextPtTime leaves Member when defect 6 is fixed).
    /* classes */
    var memAttrs = ["- memberId : String", "- name : String"];
    if (!F[6]) memAttrs.push("- nextPtTime : DateTime");
    var member = cbox(X.a, Y.r1, "Member", memAttrs, ["+ purchaseMembership()"]);
    var booking = cbox(X.b, Y.r1, "Booking", ["- bookingId : String", "- status : String", "- createdAt : DateTime"], ["+ cancel() : void"]);
    var csAttrs = ["- sessionId : String", "- startTime : DateTime", "- capacity : Integer"];
    var instrRow = -1, countRow = -1;
    if (!F[5]) { instrRow = csAttrs.length; csAttrs.push("- instructor : String"); }
    if (!F[7]) { countRow = csAttrs.length; csAttrs.push("- bookedCount : Integer"); }
    var cs = cbox(X.c, Y.r1, "ClassSession", csAttrs, ["+ checkCapacity()"]);
    var trainer = cbox(X.a, Y.r2, "PersonalTrainer", ["- staffId : String", "- hourlyRate : Decimal"], ["+ bookSession() : void"]);
    var pts = null, instr = null;
    if (F[6]) pts = cbox(X.b, Y.r2, "PersonalTrainingSession", ["- scheduledTime : DateTime", "- status : String"], ["+ confirm() : void"]);
    if (F[5]) instr = cbox(X.c, Y.r2, "Instructor", ["- staffId : String", "- certifications : String"], ["+ teachClass() : void"]);
    var studio = cbox(X.a, Y.r3, "Studio", ["- studioId : String", "- name : String"], ["+ addEquipment() : void"]);
    var equip = cbox(X.b, Y.r3, "Equipment", ["- equipmentId : String", "- status : String"], ["+ markNeedsMaintenance()"]);
    var rec = cbox(X.c, Y.r3, "MaintenanceRecord", ["- recordId : String", "- description : String", "- resolvedAt : DateTime"], []);

    // Defect 2: the multiplicities are written backwards until fixed.
    /* 2: Member to Booking */
    var y2 = 60;
    ln(member.right, y2, booking.x, y2);
    if (F[2]) { mult(member.right + 5, y2 - 5, "1"); mult(booking.x - 4, y2 - 5, "0..*", "end"); }
    else { mult(member.right + 5, y2 - 5, "0..*"); mult(booking.x - 4, y2 - 5, "1", "end"); }
    marks[2] = [{ x: member.right - 2, y: y2 - 18, w: booking.x - member.right + 4, h: 26 }];
    badge[2] = [203, 40];

    // Defect 1: two contradictory lines until fixed, then one line (1 session to many bookings).
    /* 1: Booking to ClassSession */
    if (F[1]) {
      ln(booking.right, 60, cs.x, 60);
      mult(booking.right + 4, 55, "0..*"); mult(cs.x - 4, 55, "1", "end");
      marks[1] = [{ x: booking.right - 2, y: 42, w: cs.x - booking.right + 4, h: 26 }];
      badge[1] = [437, 78];
    } else {
      ln(booking.right, 36, cs.x, 36);
      mult(booking.right + 4, 31, "0..*"); mult(cs.x - 4, 31, "1", "end");
      ln(booking.right, 84, cs.x, 84);
      mult(booking.right + 4, 79, "1"); mult(cs.x - 4, 79, "0..*", "end");
      marks[1] = [{ x: booking.right - 2, y: 18, w: cs.x - booking.right + 4, h: 76 }];
      badge[1] = [437, 60];
    }

    // Defect 5: a String attribute until fixed, then a separate Instructor class linked to ClassSession.
    /* 5: instructor attribute or Instructor class */
    if (F[5]) {
      var xi = cs.x + W / 2;
      ln(xi, cs.bottom, xi, instr.y);
      mult(xi + 5, cs.bottom + 14, "0..*"); mult(xi + 5, instr.y - 6, "1");
      marks[5] = [{ x: instr.x - 3, y: instr.y - 3, w: W + 6, h: instr.h + 6 }];
      badge[5] = [xi + 24, (cs.bottom + instr.y) / 2];
    } else {
      marks[5] = [{ x: cs.x + 2, y: cs.rows[instrRow] - 11, w: W - 4, h: 14 }];
      badge[5] = [cs.x - 9, cs.rows[instrRow] - 4];
    }

    // Defect 7: the redundant stored count disappears when fixed (the highlight then points at the empty spot).
    /* 7: bookedCount attribute removed */
    if (F[7]) {
      marks[7] = [{ x: cs.x + 2, y: cs.bottom - 25, w: W - 4, h: 20 }];
      badge[7] = [cs.x - 9, cs.bottom - 15];
    } else {
      marks[7] = [{ x: cs.x + 2, y: cs.rows[countRow] - 11, w: W - 4, h: 14 }];
      badge[7] = [cs.x - 9, cs.rows[countRow] - 4];
    }

    // Defect 6: a direct many-to-many link plus an attribute on Member, until fixed, then a PersonalTrainingSession class between them.
    /* 6: Member and PersonalTrainer, or PersonalTrainingSession */
    if (F[6]) {
      var mx = member.x + 70, my = member.bottom;
      ln(mx, my, pts.x + 55, pts.y);
      mult(mx - 5, my + 14, "1", "end"); mult(pts.x + 60, pts.y - 6, "0..*");
      ln(trainer.right, pts.y + 40, pts.x, pts.y + 40);
      mult(trainer.right + 4, pts.y + 35, "1"); mult(pts.x - 4, pts.y + 35, "0..*", "end");
      marks[6] = [{ x: pts.x - 3, y: pts.y - 3, w: W + 6, h: pts.h + 6 }];
      badge[6] = [pts.x + 6, pts.y - 26];
    } else {
      var vx = member.x + 82;
      ln(vx, member.bottom, vx, trainer.y);
      mult(vx + 6, member.bottom + 14, "0..*"); mult(vx + 6, trainer.y - 6, "0..*");
      marks[6] = [{ x: vx - 28, y: member.bottom + 2, w: 56, h: trainer.y - member.bottom - 4 },
                  { x: member.x + 2, y: member.rows[2] - 11, w: W - 4, h: 14 }];
      badge[6] = [vx - 16, (member.bottom + trainer.y) / 2];
    }

    // Defect 4: the diamond sits at the Equipment end until fixed, then moves to the Studio end.
    /* 4: Studio to Equipment with the diamond */
    var y4 = Y.r3 + 50;
    ln(studio.right, y4, equip.x, y4);
    if (F[4]) { diamond(studio.right, y4, 1); mult(studio.right + 4, y4 - 10, "1"); mult(equip.x - 4, y4 - 5, "0..*", "end"); }
    else { diamond(equip.x, y4, -1); mult(studio.right + 4, y4 - 5, "1"); mult(equip.x - 4, y4 - 10, "0..*", "end"); }
    marks[4] = [{ x: studio.right - 2, y: y4 - 18, w: equip.x - studio.right + 4, h: 36 }];
    badge[4] = [203, y4 - 38];

    // Defect 3: a generalization triangle until fixed, then a plain 1 to 0..* association.
    /* 3: Equipment to MaintenanceRecord */
    ln(equip.right, y4, rec.x, y4);
    if (F[3]) { mult(equip.right + 4, y4 - 5, "1"); mult(rec.x - 4, y4 - 5, "0..*", "end"); }
    else triangle(rec.x, y4);
    marks[3] = [{ x: equip.right - 2, y: y4 - 18, w: rec.x - equip.right + 4, h: 36 }];
    badge[3] = [437, y4 - 38];

    // Draw a dashed highlight (or a green outline once fixed) around the selected defect, then the clickable numbered badges
    // (a check mark replaces the number after a fix).
    /* highlight for the selected defect, then markers */
    if (state.sel && marks[state.sel]) {
      marks[state.sel].forEach(function (m) {
        g.appendChild(S("rect", { "class": F[state.sel] ? "cf-fx" : "cf-hl", x: m.x, y: m.y, width: m.w, height: m.h, rx: 5 }));
      });
    }
    if (state.markers) {
      DEFECTS.forEach(function (d) {
        var p = badge[d.id];
        var cls = "cf-badge" + (F[d.id] ? " cf-done" : "") + (state.sel === d.id ? " cf-sel" : "");
        var c = S("circle", { "class": cls, cx: p[0], cy: p[1], r: 8.5 });
        c.addEventListener("click", function () { select(d.id); });
        g.appendChild(c);
        g.appendChild(S("text", { "class": "cf-bnum", x: p[0], y: p[1] + 3.5, "text-anchor": "middle" }, F[d.id] ? "\u2713" : String(d.id)));
      });
    }
  }

  /**
   * Rebuild the list of defect buttons, marking the selected one and adding "(fixed)" where applicable.
   */
  function renderList() {
    ctx.clear(node.list);
    DEFECTS.forEach(function (d) {
      var b = ctx.button("", function () { select(d.id); }, state.sel === d.id ? { "aria-current": "true" } : {});
      b.appendChild(document.createTextNode(d.id + ". " + d.title));
      if (state.fixed[d.id]) b.appendChild(el("span", { "class": "cf-ok", text: "  (fixed)" }));
      node.list.appendChild(el("li", null, b));
    });
  }

  /**
   * Fill the detail panel: a prompt if nothing is selected, otherwise the title, what is wrong, why it matters, the fix and an apply/undo button.
   */
  function renderDetail() {
    ctx.clear(node.out);
    var n = nFixed();
    if (!state.sel) {
      node.out.appendChild(el("p", { text: "Select a numbered marker on the diagram or a row in the list. Fixes applied so far: " + n + " of " + DEFECTS.length + "." }));
      if (n === DEFECTS.length) node.out.appendChild(el("p", { text: "All seven fixes are applied. Compare this with the canonical model in the Pulse Fitness worked example." }));
      return;
    }
    var d = DEFECTS[state.sel - 1], done = !!state.fixed[d.id];
    node.out.appendChild(el("h4", { text: "Defect " + d.id + ": " + d.title + (done ? " (fixed)" : "") }));
    node.out.appendChild(el("p", null, [el("span", { "class": "cf-tag", text: "What is wrong. " }), d.wrong]));
    node.out.appendChild(el("p", null, [el("span", { "class": "cf-tag", text: "Why it matters. " }), d.why]));
    node.out.appendChild(el("p", { "class": "cf-fixtext" }, [el("span", { "class": "cf-tag", text: "The fix. " }), d.fix]));
    node.out.appendChild(el("div", { "class": "widget-controls" },
      ctx.button(done ? "Undo this fix" : "Apply this fix", function () {
        state.fixed[d.id] = !state.fixed[d.id];
        state.seen[d.id] = true;
        render();
      })));
    node.out.appendChild(el("p", { "class": "cf-count", text: "Fixes applied so far: " + n + " of " + DEFECTS.length + "." }));
  }

  /**
   * Select defect id, mark it as seen and redraw.
   */
  function select(id) { state.sel = id; state.seen[id] = true; render(); }

  /**
   * Refresh everything that depends on state: toggle button text, the counters, the diagram, the list and the detail panel.
   */
  function render() {
    var n = nFixed();
    node.toggle.textContent = n === DEFECTS.length ? "Show original (flawed) version" : "Show fixed version";
    node.toggle.setAttribute("aria-pressed", n === DEFECTS.length ? "true" : "false");
    var seen = 0; DEFECTS.forEach(function (d) { if (state.seen[d.id]) seen++; });
    node.count.textContent = "Defects inspected: " + seen + " of " + DEFECTS.length + ". Fixes applied: " + n + " of " + DEFECTS.length + ".";
    draw();
    renderList();
    renderDetail();
  }

  // Start-up: create the initial state, build the page parts and draw them.
  state = fresh();
  build();
  render();
});
