/* Lecture 3B widget: the SDLC cycle for Pulse Fitness.
   Teaches three things in one place: what each phase produces, how one idea gets more
   detailed phase by phase (gradual refinement), and which analyst role leads when.
   A "what if" menu shows that work legitimately returns to earlier phases. */
// HOW TO USE: click a phase box in the diagram (or use the phase buttons, Previous, Next, or Play tour,
// which steps through the phases every few seconds) to read that phase's steps, deliverable and level
// of detail. The "Follow" menu picks one work item (waitlist, equipment tracking, check-in) and shows
// how it is described at the current phase. The "Roles" view shows which analyst role leads, supports
// or has a light part. The "What if" menu highlights a dashed backward arrow to show work returning to
// an earlier phase.
// HOW IT REGISTERS: ISTW.register(name, function (root, ctx)) is supplied by the shared widget runtime,
// which calls the function with root (DOM node to fill) and ctx (helpers: el and svg build elements,
// css injects a stylesheet once, button builds a button, reduced = the visitor prefers reduced motion).
ISTW.register("sdlc-cycle", function (root, ctx) {
  var el = ctx.el, svg = ctx.svg;

  // Inject this widget's stylesheet (sdlcw- prefix keeps the class names unique).
  ctx.css("sdlc-cycle",
    ".sdlcw-svg{width:100%;height:auto;max-width:30rem;display:block;margin:0 auto}" +
    ".sdlcw-node{fill:var(--surface-2);stroke:var(--ink-soft);stroke-width:1.4}" +
    ".sdlcw-node.done{fill:color-mix(in srgb,var(--accent) 8%,var(--surface));stroke:var(--accent)}" +
    ".sdlcw-node.on{fill:color-mix(in srgb,var(--accent) 24%,var(--surface));stroke:var(--accent);stroke-width:2.8}" +
    ".sdlcw-fwd{fill:none;stroke:var(--ink-soft);stroke-width:1.6}" +
    ".sdlcw-head{fill:var(--ink-soft);stroke:none}" +
    ".sdlcw-back{fill:none;stroke:var(--muted);stroke-width:1.3;stroke-dasharray:5 4}" +
    ".sdlcw-backhead{fill:var(--muted);stroke:none}" +
    ".sdlcw-hot{stroke:var(--incorrect);stroke-width:2.6;stroke-dasharray:none}" +
    ".sdlcw-hothead{fill:var(--incorrect)}" +
    ".sdlcw-name{fill:var(--ink);font:600 13px system-ui,sans-serif}" +
    ".sdlcw-sub{fill:var(--muted);font:11px system-ui,sans-serif}" +
    ".sdlcw-center{fill:var(--accent);font:700 13px system-ui,sans-serif}" +
    ".sdlcw-panel{border:1px solid var(--line);border-radius:8px;background:var(--surface-2);padding:.7rem .85rem;margin:.7rem 0}" +
    ".sdlcw-panel h4{margin:0 0 .35rem;font-size:.98rem}" +
    ".sdlcw-panel p{margin:.3rem 0;font-size:.88rem;line-height:1.5}" +
    ".sdlcw-k{font-weight:600;color:var(--accent)}" +
    ".sdlcw-meter{display:flex;gap:4px;margin:.45rem 0 .2rem}" +
    ".sdlcw-meter span{flex:1;height:9px;border-radius:5px;background:var(--line)}" +
    ".sdlcw-meter span.on{background:var(--accent)}" +
    ".sdlcw-roles{list-style:none;margin:.3rem 0 0;padding:0}" +
    ".sdlcw-roles li{margin:.3rem 0;font-size:.86rem;line-height:1.45}" +
    ".sdlcw-tag{display:inline-block;min-width:4.6rem;text-align:center;font-size:.72rem;font-weight:600;padding:.05rem .4rem;margin-right:.4rem;border-radius:99px;border:1px solid var(--line-strong)}" +
    ".sdlcw-tag.lead{background:var(--accent);color:var(--accent-ink);border-color:var(--accent)}" +
    ".sdlcw-tag.support{background:var(--surface);color:var(--ink)}" +
    ".sdlcw-tag.light{background:var(--partial-bg);color:var(--partial);border-color:var(--partial)}" +
    ".sdlcw-warn{border-left:4px solid var(--partial);background:var(--partial-bg);padding:.5rem .7rem;border-radius:6px;font-size:.86rem;margin:.6rem 0}" +
    ".sdlcw-row{display:flex;flex-wrap:wrap;gap:.4rem;margin:.5rem 0}");

  // The four SDLC phases: name and short label, q = guiding question, sub = text under the label in the diagram,
  // steps = the phase's steps, deliverable = what the phase produces, detail = how detailed the idea is by then.
  var PHASES = [
    { name: "Planning", short: "1 Planning", q: "Why build it, and how?", sub: "Why and how?",
      steps: ["Project initiation", "Project management"],
      deliverable: "Project plan: the workplan with milestones, staffing and a risk list, built around the month 8 ClassSpot sunset and the $310,000 one-time ceiling.",
      detail: "A first idea" },
    { name: "Analysis", short: "2 Analysis", q: "Who will use it, what will it do, and where and when?", sub: "Who, what, where?",
      steps: ["Analysis strategy", "Requirements gathering", "System proposal"],
      deliverable: "System proposal: requirements and business models (use cases, class model, booking lifecycle) plus a revised feasibility check, taken to Renee Okafor and the studio managers for a go or no-go.",
      detail: "Requirements" },
    { name: "Design", short: "3 Design", q: "How will it work?", sub: "How will it work?",
      steps: ["Design strategy", "Architecture and interface design", "Database and file specifications", "Program design"],
      deliverable: "System specification: the build, buy or outsource choice, the architecture, screens and reports, database and file layouts, and program designs, ready for whoever builds it.",
      detail: "A blueprint" },
    { name: "Implementation", short: "4 Implementation", q: "Build it, deliver it, keep it running.", sub: "Build and deliver",
      steps: ["Construction", "Installation", "Support plan"],
      deliverable: "A working system and a support plan: tested software, installed studio by studio with training and a conversion plan, plus how problems and change requests will be handled.",
      detail: "A working feature" }
  ];

  // Three work items followed through the phases; at[0..3] is how the item looks in each phase, in phase order.
  var ITEMS = [
    { id: "waitlist", label: "Waitlist for full classes", at: [
      "Vision: members double-book and popular classes overfill, which drives about 150 booking complaints a month. Target: under 40.",
      "Requirement: when a class is full, a member can join an ordered waitlist, and when a seat opens the next member is offered it. Modeled as the Waitlisted state of a booking.",
      "Blueprint: a booking record carries a status and a waitlist position, a promote-next-in-line program runs on every cancellation, and a class-full screen offers a join-waitlist button.",
      "Working feature: tests prove that a cancellation in a full class confirms the first member in line, desk staff are trained, and the support plan names who watches the no-show rate."] },
    { id: "equipment", label: "Equipment tracking", at: [
      "Vision: corporate cannot see which equipment is broken or under warranty across four studios, because each studio keeps a paper binder.",
      "Requirement: record each major item's condition and maintenance history so it is visible company-wide. Modeled as Equipment and MaintenanceRecord.",
      "Blueprint: equipment and maintenance tables, a tablet form coordinators fill in on the gym floor, and a downtime report for corporate.",
      "Working feature: binder entries migrated, coordinators trained to log repairs, and a plan for who corrects bad data."] },
    { id: "checkin", label: "Front-desk check-in", at: [
      "Vision: desk staff re-enter the same member data in two systems, and about 180 weekday check-ins per studio make every extra step visible.",
      "Requirement: staff find a member's booking, check the member in and handle a walk-in, in one step on one screen.",
      "Blueprint: a console screen that searches by name, shows today's booking and writes a check-in record, with layout tested on part-time staff.",
      "Working feature: tablets installed at each desk, a short training session for a team that turns over often, and a one-page guide kept with the support plan."] }
  ];

  // Five analyst roles.
  var ROLES = ["Business analyst", "Systems analyst", "Infrastructure analyst", "Change management analyst", "Project manager"];
  // emphasis[role][phase]: L lead, S support, N light (matches the roles-by-phase diagram)
  /* emphasis[role][phase]: L lead, S support, N light (matches the roles-by-phase diagram) */
  // One string per role (same order as ROLES); the character at position n is that role's emphasis in phase n.
  var EMPH = ["LLSS", "SLLS", "NSLL", "NSSL", "LSSL"];
  // TASKS[role][phase] = what that role does in that phase (same order as ROLES and PHASES).
  var TASKS = [
    ["Puts a value on fewer booking complaints and fewer no-shows for the business case.",
     "Maps how booking, waitlists and check-in work today and how they should work.",
     "Checks that screens and rules still deliver the business value that was promised.",
     "Confirms the new process works in a real studio and measures the first results."],
    ["Sketches what one system could replace: ClassSpot, FitBill and the equipment binder.",
     "Turns interviews and observation into requirements and models.",
     "Writes the design: data, screens and program logic.",
     "Answers design questions and signs off test results."],
    ["Is asked whether studio Wi-Fi and the payment gateway can carry the idea.",
     "Inventories the tools, data and networks the new system must live alongside.",
     "Chooses hosting, tablets, network and the payment gateway connection.",
     "Sets up hardware and connections at each studio."],
    ["Notes early that instructors are attached to ClassSpot.",
     "Learns which instructors and desk staff will have to change how they work.",
     "Reviews interface drafts with front-desk staff and plans training content.",
     "Trains desk staff, supports instructors and works through resistance."],
    ["Builds the workplan around the fixed month 8 deadline and the budget ceiling.",
     "Tracks progress and prepares the proposal review with the sponsor.",
     "Keeps the build, buy or outsource decision from slipping past its month.",
     "Runs the studio-by-studio rollout and reports to the sponsor."]
  ];
  // Emphasis code to [label text, CSS class suffix].
  var LABEL = { L: ["Lead", "lead"], S: ["Support", "support"], N: ["Light", "light"] };

  // What-if menu. phase = the phase the story happens in (null for none); back = id of the backward arrow to highlight;
  // text = the explanation shown.
  var SURPRISES = [
    { id: "none", label: "No surprises", phase: null, text: "" },
    { id: "trim", label: "Sponsor trims scope at the proposal review", phase: 1, back: "ap",
      text: "The system proposal is the go or no-go point. If Renee Okafor asks for a smaller scope, the project plan and budget are revised and analysis continues. Going back to planning is a normal loop, not a failure." },
    { id: "missing", label: "Design uncovers a missing requirement", phase: 2, back: "da",
      text: "While laying out the booking data, the team learns that Elite members get priority on the waitlist, a rule nobody captured. Work returns to analysis: add the requirement, update the models, then resume design." },
    { id: "launch", label: "Members ask for something new after launch", phase: 3, back: "ip",
      text: "A request such as class packs arrives through the support plan. It is treated like any new idea: initiation, a feasibility look and a plan. That is why the SDLC is drawn as a cycle." }
  ];

  // st = widget state: phase = selected phase index, item = followed work item, sur = chosen what-if,
  // view = deliverables or roles, timer = interval handle for the tour.
  var st = { phase: 0, item: 0, sur: 0, view: "deliverables", timer: null };

  var title = el("p", { "class": "widget-title", text: "The SDLC cycle for Pulse Fitness" });
  var help = el("p", { "class": "widget-help", text: "Pick a phase, or play the tour. Choose a work item to watch one idea become more detailed, switch to roles to see who leads, and try a what-if to see work flow backward." });
  var out = el("div", { "class": "widget-out", "aria-live": "polite" });

  // NODES = top-left corner of each phase box in the SVG (clockwise from top left); NW and NH = box width and height.
  /* ---------- cycle drawing ---------- */
  var NODES = [
    { x: 10, y: 24 }, { x: 210, y: 24 }, { x: 210, y: 142 }, { x: 10, y: 142 }
  ];
  var NW = 140, NH = 54;
  var drawing = svg("svg", { "class": "sdlcw-svg", viewBox: "0 0 360 224", role: "img",
    "aria-label": "Four SDLC phases in a cycle: planning, analysis, design and implementation, with arrows between them" });

  // Draw a small triangular arrowhead at (x, y) pointing in direction dir (r right, l left, d down, u up) with CSS class cls.
  // Returns the polygon.
  function arrowhead(x, y, dir, cls) {
    var pts;
    if (dir === "r") pts = (x - 9) + "," + (y - 5) + " " + x + "," + y + " " + (x - 9) + "," + (y + 5);
    else if (dir === "l") pts = (x + 9) + "," + (y - 5) + " " + x + "," + y + " " + (x + 9) + "," + (y + 5);
    else if (dir === "d") pts = (x - 5) + "," + (y - 9) + " " + x + "," + y + " " + (x + 5) + "," + (y - 9);
    else pts = (x - 5) + "," + (y + 9) + " " + x + "," + y + " " + (x + 5) + "," + (y + 9);
    return svg("polygon", { "class": cls, points: pts });
  }
  // Draw an arrow from (x1, y1) to (x2, y2). kind is fwd (solid, normal flow) or back (dashed, return to an earlier phase).
  // Returns a group that also keeps references to its line, head and kind so render() can restyle it.
  function link(x1, y1, x2, y2, dir, kind) {
    var g = svg("g");
    var line = svg("line", { "class": kind === "fwd" ? "sdlcw-fwd" : "sdlcw-back", x1: x1, y1: y1, x2: x2, y2: y2 });
    var head = arrowhead(x2, y2, dir, kind === "fwd" ? "sdlcw-head" : "sdlcw-backhead");
    g.appendChild(line); g.appendChild(head);
    g.line = line; g.head = head; g.kind = kind;
    return g;
  }
  // The six arrows. Forward: pa planning to analysis, ad analysis to design, di design to implementation.
  // Backward: ip implementation to planning (next round), ap analysis back to planning, da design back to analysis.
  var links = {
    pa: link(150, 40, 208, 40, "r", "fwd"),
    ad: link(300, 78, 300, 140, "d", "fwd"),
    di: link(210, 169, 152, 169, "l", "fwd"),
    ip: link(80, 142, 80, 80, "u", "back"),
    ap: link(210, 64, 152, 64, "l", "back"),
    da: link(258, 142, 258, 80, "u", "back")
  };
  Object.keys(links).forEach(function (k) { drawing.appendChild(links[k]); });
  drawing.appendChild(svg("text", { "class": "sdlcw-sub", x: 88, y: 116, "text-anchor": "start", text: "next round" }));
  drawing.appendChild(svg("text", { "class": "sdlcw-center", x: 180, y: 118, "text-anchor": "middle", text: "PBMS" }));
  drawing.appendChild(svg("text", { "class": "sdlcw-sub", x: 180, y: 133, "text-anchor": "middle", text: "life cycle" }));

  // Draw one clickable box per phase; clicking stops the tour and jumps to that phase. Returns the rectangles for restyling.
  var nodeEls = PHASES.map(function (p, i) {
    var g = svg("g", { style: { cursor: "pointer" } });
    var r = svg("rect", { "class": "sdlcw-node", x: NODES[i].x, y: NODES[i].y, width: NW, height: NH, rx: 10 });
    var t1 = svg("text", { "class": "sdlcw-name", x: NODES[i].x + NW / 2, y: NODES[i].y + 24, "text-anchor": "middle", text: p.short });
    var t2 = svg("text", { "class": "sdlcw-sub", x: NODES[i].x + NW / 2, y: NODES[i].y + 40, "text-anchor": "middle", text: p.sub });
    g.appendChild(r); g.appendChild(t1); g.appendChild(t2);
    g.addEventListener("click", function () { stopTour(); go(i); });
    drawing.appendChild(g);
    return r;
  });

  // Controls.
  /* ---------- controls ---------- */
  var phaseBtns = PHASES.map(function (p, i) {
    return ctx.button(p.short, function () { stopTour(); go(i); }, { "aria-pressed": "false" });
  });
  // The modulo arithmetic (+ 3, + 1, % 4) wraps around the four phases for Previous and Next.
  var prevBtn = ctx.button("Previous", function () { stopTour(); go((st.phase + 3) % 4); });
  var nextBtn = ctx.button("Next", function () { stopTour(); go((st.phase + 1) % 4); });
  var playBtn = null;
  // The tour button is not offered to visitors who prefer reduced motion. The tour changes phase every 3400 ms.
  if (!ctx.reduced) {
    playBtn = ctx.button("Play tour", function () {
      if (st.timer) { stopTour(); return; }
      st.timer = setInterval(function () { go((st.phase + 1) % 4); }, 3400);
      playBtn.textContent = "Pause tour";
      playBtn.setAttribute("aria-pressed", "true");
    }, { "aria-pressed": "false" });
  }
  // Stop the automatic tour and reset its button.
  function stopTour() {
    if (st.timer) { clearInterval(st.timer); st.timer = null; }
    if (playBtn) { playBtn.textContent = "Play tour"; playBtn.setAttribute("aria-pressed", "false"); }
  }

  var viewBtns = {
    deliverables: ctx.button("Deliverables", function () { st.view = "deliverables"; render(); }, { "aria-pressed": "true" }),
    roles: ctx.button("Roles", function () { st.view = "roles"; render(); }, { "aria-pressed": "false" })
  };
  var itemSel = el("select", { "aria-label": "Work item to follow through the phases" },
    ITEMS.map(function (it, i) { return el("option", { value: String(i), text: it.label }); }));
  itemSel.addEventListener("change", function () { st.item = Number(itemSel.value) || 0; render(); });
  // What-if menu: choosing a story jumps to the phase it happens in and stops the tour.
  var surSel = el("select", { "aria-label": "What-if scenario" },
    SURPRISES.map(function (s, i) { return el("option", { value: String(i), text: s.label }); }));
  surSel.addEventListener("change", function () {
    stopTour();
    st.sur = Number(surSel.value) || 0;
    var sp = SURPRISES[st.sur].phase;
    if (sp != null) st.phase = sp;
    render();
  });

  var panel = el("div", { "class": "sdlcw-panel" });
  var warn = el("div", { "class": "sdlcw-warn", style: { display: "none" } });

  // Select phase i; leaves any what-if that belongs to a different phase.
  function go(i) { st.phase = i; if (SURPRISES[st.sur].phase != null && SURPRISES[st.sur].phase !== i) { st.sur = 0; surSel.value = "0"; } render(); }

  // One labelled line of text in the panel: a bold key followed by the value.
  function line(k, v) { return el("p", null, [el("span", { "class": "sdlcw-k", text: k + " " }), v]); }

  // Redraw everything for the current state: phase boxes (earlier phases shown as done), buttons, backward arrows,
  // the what-if note, the detail panel (deliverable or roles view) and the screen-reader summary.
  function render() {
    var p = PHASES[st.phase];
    nodeEls.forEach(function (r, i) {
      r.setAttribute("class", "sdlcw-node" + (i === st.phase ? " on" : (i < st.phase ? " done" : "")));
    });
    phaseBtns.forEach(function (b, i) { b.setAttribute("aria-pressed", String(i === st.phase)); });
    viewBtns.deliverables.setAttribute("aria-pressed", String(st.view === "deliverables"));
    viewBtns.roles.setAttribute("aria-pressed", String(st.view === "roles"));
    var sur = SURPRISES[st.sur];
    Object.keys(links).forEach(function (k) {
      var l = links[k];
      var hot = sur.back === k;
      if (l.kind === "back") {
        l.line.setAttribute("class", hot ? "sdlcw-back sdlcw-hot" : "sdlcw-back");
        l.head.setAttribute("class", hot ? "sdlcw-backhead sdlcw-hothead" : "sdlcw-backhead");
      }
    });
    if (sur.text) { warn.style.display = ""; warn.textContent = sur.text; } else { warn.style.display = "none"; warn.textContent = ""; }

    ctx.clear(panel);
    panel.appendChild(el("h4", { text: p.short + ": " + p.q }));
    panel.appendChild(line("Steps:", p.steps.join(", ")));
    if (st.view === "deliverables") {
      panel.appendChild(line("Deliverable:", p.deliverable));
      var meter = el("div", { "class": "sdlcw-meter", "aria-hidden": "true" },
        PHASES.map(function (q, i) { return el("span", { "class": i <= st.phase ? "on" : "" }); }));
      panel.appendChild(meter);
      panel.appendChild(line("Level of detail:", p.detail));
      panel.appendChild(line(ITEMS[st.item].label + " at this stage:", ITEMS[st.item].at[st.phase]));
    } else {
      var ul = el("ul", { "class": "sdlcw-roles" });
      ROLES.forEach(function (r, ri) {
        var e = EMPH[ri].charAt(st.phase);
        ul.appendChild(el("li", null, [
          el("span", { "class": "sdlcw-tag " + LABEL[e][1], text: LABEL[e][0] }),
          el("strong", { text: r + ": " }), TASKS[ri][st.phase]]));
      });
      panel.appendChild(ul);
    }
    out.textContent = p.name + " selected. " +
      (st.view === "deliverables"
        ? "Deliverable: " + p.deliverable.split(":")[0] + ". " + ITEMS[st.item].label + " is at the level of " + p.detail.toLowerCase() + "."
        : "Showing which analyst roles lead, support or play a light part in this phase.") +
      (sur.text ? " What-if: " + sur.label + "." : "");
  }

  // Assemble the widget (the Play button is null when reduced motion is on) and draw the first state.
  root.appendChild(el("div", null, [
    title, help, drawing,
    el("div", { "class": "widget-controls", role: "group", "aria-label": "Choose a phase" }, phaseBtns),
    el("div", { "class": "widget-controls" }, [prevBtn, nextBtn, playBtn]),
    el("div", { "class": "widget-controls", role: "group", "aria-label": "View" }, [viewBtns.deliverables, viewBtns.roles]),
    el("div", { "class": "widget-controls" }, [
      el("label", null, ["Follow: ", itemSel]),
      el("label", null, ["What if: ", surSel])]),
    warn, panel, out
  ]));
  render();
});
