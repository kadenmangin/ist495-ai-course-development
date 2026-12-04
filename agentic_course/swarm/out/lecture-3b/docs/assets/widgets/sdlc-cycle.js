/* Lecture 3B widget: the SDLC cycle, the analyst roles and the value test, with Pulse Fitness content.
   Three tabs:
     1. Walk the cycle: step or play through the four SDLC phases. For each phase see the question it
        answers, its steps, its deliverable and the same Pulse idea (a real waitlist) at the level of
        detail that phase produces, so "gradual refinement" is something you can watch.
     2. Who do you call: eight Pulse situations, pick the analyst role the task needs. A role-skill
        matrix shows each role's focus, core skills and typical emphasis per phase. The emphasis levels
        are a teaching guide, not a rule from the textbook; real teams vary and small teams combine roles.
     3. Value check: tick the features you would build and see which of the five case problems each
        one answers. A feature that answers no problem adds cost, not value.
   All company facts come from the Pulse Fitness case packet. Nothing is stored and nothing leaves the page. */
ISTW.register("sdlc-cycle", function (root, ctx) {
  var el = ctx.el, svg = ctx.svg;

  ctx.css("sdlc-cycle",
    ".scc-tabs{display:flex;flex-wrap:wrap;gap:.4rem;margin:.2rem 0 .7rem}" +
    ".scc-tabs button,.scc-views button,.scc-roles button{font-size:.84rem}" +
    ".scc-views{display:flex;flex-wrap:wrap;gap:.4rem;margin:.5rem 0}" +
    ".scc-roles{display:flex;flex-wrap:wrap;gap:.4rem;margin:.5rem 0}" +
    ".scc-roles button[disabled]{opacity:.55;cursor:default}" +
    ".scc-roles button.scc-right{border-color:var(--correct);background:var(--correct-bg)}" +
    ".scc-roles button.scc-wrong{border-color:var(--incorrect);background:var(--incorrect-bg)}" +
    ".scc-svg{width:100%;max-width:520px;height:auto;display:block;margin:.3rem auto}" +
    ".scc-token{fill:var(--accent);stroke:var(--surface);stroke-width:2}" +
    ".scc-head{fill:var(--ink-soft)}" +
    ".scc-meter{display:flex;gap:.25rem;margin:.35rem 0 .15rem}" +
    ".scc-meter span{flex:1 1 0;height:.5rem;border-radius:4px;background:var(--line)}" +
    ".scc-meter span.scc-on{background:var(--accent)}" +
    ".scc-box{border:1px solid var(--line);border-radius:8px;background:var(--surface);padding:.55rem .75rem;margin:.5rem 0;font-size:.88rem;line-height:1.5}" +
    ".scc-box h4{margin:0 0 .25rem;font-size:.95rem}" +
    ".scc-box p{margin:.25rem 0}" +
    ".scc-box ul{margin:.25rem 0 .25rem 1.1rem;padding:0}" +
    ".scc-k{font-weight:600;color:var(--accent)}" +
    ".scc-scn{font-size:.92rem;line-height:1.5;margin:.5rem 0 .2rem}" +
    ".scc-table{width:100%;border-collapse:collapse;font-size:.78rem;margin:.6rem 0 0}" +
    ".scc-table th,.scc-table td{border:1px solid var(--line);padding:.3rem .4rem;text-align:left;vertical-align:top}" +
    ".scc-table th{background:var(--surface-2);font-weight:600}" +
    ".scc-table tr.scc-hit td,.scc-table tr.scc-hit th{background:color-mix(in srgb,var(--accent) 12%,var(--surface))}" +
    ".scc-table td.scc-L{font-weight:700;color:var(--accent)}" +
    ".scc-table td.scc-M{font-weight:700;color:var(--partial)}" +
    ".scc-table td.scc-C{color:var(--muted)}" +
    ".scc-table td.scc-col{outline:2px solid var(--accent);outline-offset:-2px}" +
    ".scc-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(15rem,1fr));gap:.6rem;margin:.5rem 0}" +
    ".scc-list{list-style:none;margin:0;padding:0}" +
    ".scc-list li{padding:.3rem .4rem;border:1px solid var(--line);border-radius:8px;margin:.3rem 0;background:var(--surface-2);font-size:.84rem}" +
    ".scc-list li.scc-hot{border-color:var(--correct);background:var(--correct-bg)}" +
    ".scc-list li.scc-cold{border-color:var(--partial);background:var(--partial-bg)}" +
    ".scc-feat label{display:flex;gap:.45rem;align-items:flex-start;flex-wrap:wrap}" +
    ".scc-tag{font-size:.72rem;color:var(--muted);display:block}" +
    ".scc-scroll{overflow-x:auto;max-width:100%}" +
    ".scc-legend{font-size:.76rem;color:var(--muted);margin:.3rem 0 0}");

  /* ------------------------------------------------------------------ data */
  var PHASES = [
    { name: "Planning", short: "Plan",
      q: "Why should we build a system, and how will the team go about it?",
      steps: ["Project initiation: identify the business value, ask for a feasibility analysis, get the project approved.",
              "Project management: build the workplan, staff the project and put the tools in place."],
      deliverable: "A system request with its feasibility analysis, then the project plan (workplan, staffing and tools).",
      gate: "The approval committee decides whether the project goes ahead.",
      leads: "Business analyst and project manager",
      thread: "In the system request: \"ClassSpot has no real waitlist, so classes silently overfill and members complain (about 150 complaints a month).\" It is a business need, one sentence long.",
      specific: "One sentence of business need. Nobody could build from it yet.", meter: 1 },
    { name: "Analysis", short: "Analyze",
      q: "Who will use the system, what will it do, and where and when will it be used?",
      steps: ["Analysis strategy: decide how to study the current (as-is) process and the wanted (to-be) one.",
              "Requirements gathering: elicit what is needed and build business analysis models of how work will run.",
              "System proposal: present the concept and models to the sponsor and other decision makers."],
      deliverable: "The system proposal: requirements plus the business analysis models.",
      gate: "The sponsor and key decision makers decide whether the project continues.",
      leads: "Business analyst and systems analyst",
      thread: "FR-03: \"The system promotes the first Waitlisted member when a spot opens and notifies them.\" The Booking model gains a transition: Waitlisted to Confirmed on spotOpened [next in line].",
      specific: "A testable requirement and a model of the behavior. Gap to settle: the case does not say how the order of \"next in line\" is set.", meter: 2 },
    { name: "Design", short: "Design",
      q: "How will the system operate, in hardware, software, network, screens, reports and data?",
      steps: ["Design strategy: build in-house, outsource, or buy a packaged product.",
              "Architecture and interface design: the hardware, software and network, and the screens, forms and reports.",
              "Database and file specification: what is stored and how.",
              "Program design: what each program and class must do."],
      deliverable: "The system specification, handed to the programmers (or to the vendor for a purchased package).",
      gate: "The specification is reviewed and handed over for construction.",
      leads: "Systems analyst and infrastructure analyst",
      thread: "A design decision (illustrative): keep each class's waitlist ordered by membership tier, then by time joined; a promoteNext step runs when a booking is cancelled; the booking screen shows the member's place in line.",
      specific: "A specification a programmer could code from, with the ordering rule written down.", meter: 3 },
    { name: "Implementation", short: "Implement",
      q: "Is the system built, installed and supported, and are people ready to use it?",
      steps: ["Construction: build the system and test that it performs as designed.",
              "Installation: switch off the old system and switch on the new one, with training and change management.",
              "Support plan: how the system will be supported and maintained over time."],
      deliverable: "The working system and a support plan.",
      gate: "The system goes live; support takes over. A later change request starts another pass.",
      leads: "Infrastructure analyst, change management analyst and project manager",
      thread: "A test: fill a class, cancel one booking, check that the first member in line becomes Confirmed and is notified. Then train desk staff on what a waitlisted member sees, and roll out one studio at a time.",
      specific: "Running code, a passed test and trained people.", meter: 4 }
  ];

  var ROLES = [
    { id: "ba", name: "Business analyst",
      focus: "The business issues around the system, such as the value it will create and how processes could improve.",
      skills: "Business knowledge, process thinking, interviewing, building a business case.",
      lv: ["L", "L", "S", "S"] },
    { id: "sa", name: "Systems analyst",
      focus: "The information-system issues, such as how IS can improve the business, redesigned processes (with the business analyst) and new information systems that meet IS standards.",
      skills: "Modeling, requirements, design, knowledge of IS standards.",
      lv: ["S", "L", "L", "S"] },
    { id: "ia", name: "Infrastructure analyst",
      focus: "How the system fits the organization's technical infrastructure, meaning hardware, software, networks and databases.",
      skills: "Networking, databases, hardware and software products, performance.",
      lv: ["S", "C", "L", "L"] },
    { id: "cm", name: "Change management analyst",
      focus: "The people and management issues of installation, meaning documentation, support, user training and overcoming resistance to change.",
      skills: "Communication, training, documentation, facilitation, stakeholder management.",
      lv: ["C", "S", "S", "L"] },
    { id: "pm", name: "Project manager",
      focus: "On-time, on-budget delivery of the benefits the sponsor wants, through plans, resources, the team and being the main contact for people outside the team.",
      skills: "Planning, scheduling, leading and developing a team, risk and budget control, reporting.",
      lv: ["M", "M", "M", "M"] }
  ];
  var LV = { L: "Leads", S: "Supports", C: "Consulted", M: "Manages" };

  var SCEN = [
    { t: "The steering group asks what monthly benefit PBMS must create to beat doing nothing, and who will own that benefit.", r: "ba", p: 0,
      why: "Business value and a business case are the business analyst's territory, and they come first in Planning." },
    { t: "The booking and billing tools hold the same member twice. Someone must decide how one member record will flow through the new information system and check it follows the organization's IS standards.", r: "sa", p: 2,
      why: "Designing the information system and keeping to IS standards is the systems analyst's focus." },
    { t: "Tablets at the Harbor studio must reach the booking database and the payment gateway, but the Wi-Fi was never built for a business-critical system. Can it carry check-ins?", r: "ia", p: 2,
      why: "How the system interacts with networks, hardware and databases is the infrastructure analyst's question." },
    { t: "About 35 mostly part-time instructors fear losing their regulars. Someone must plan training, user guides and a strategy for resistance before go-live.", r: "cm", p: 3,
      why: "People, training, documentation and resistance to change are the change management analyst's focus." },
    { t: "It is Month 3 and requirements work is two weeks behind. The sponsor wants to know whether the Month 8 date still holds and what to cut or add.", r: "pm", p: 1,
      why: "Time, budget, team and the primary contact for the sponsor belong to the project manager." },
    { t: "Corporate wants cross-studio fill-rate and no-show reports. Someone must work out what decision each report supports and what it is worth to the business.", r: "ba", p: 1,
      why: "Linking a feature to the business value it creates is business analysis." },
    { t: "Will the equipment tracker run on the servers Pulse already has, or does the design call for new hosting? Compare the options for the existing technical environment.", r: "ia", p: 2,
      why: "Fit with the existing technical infrastructure is the infrastructure analyst's job." },
    { t: "The team must estimate effort for the next four weeks and assign the analysts, the studio managers and the front-desk representatives to tasks.", r: "pm", p: 0,
      why: "Workplans, staffing and resource assignment are core project management." }
  ];

  var PROBLEMS = [
    { id: "sunset", t: "Booking must be live at every studio before ClassSpot's small-business tier ends (Month 8)" },
    { id: "booking", t: "Booking chaos: no real waitlist, double-booking, silently overfilled classes" },
    { id: "equip", t: "No company-wide view of equipment condition and maintenance" },
    { id: "tools", t: "Three disconnected tools; staff re-enter member data" },
    { id: "growth", t: "Growth to the Northside studio is blocked by the patchwork" }
  ];
  var FEATS = [
    { n: "Class booking with a real waitlist", s: ["sunset", "booking"] },
    { n: "Cross-studio class visibility for members", s: ["booking"] },
    { n: "One member record shared by booking and billing", s: ["tools"] },
    { n: "Front-desk check-in console", s: ["tools", "sunset"] },
    { n: "Equipment inventory with condition and maintenance history", s: ["equip"] },
    { n: "Cross-studio utilization and downtime reports", s: ["equip"] },
    { n: "A data model that adds a fifth studio without a redesign", s: ["growth"] },
    { n: "Wearable heart-rate sync after class", s: [], note: "Not in the PBMS scope" },
    { n: "Loyalty points program", s: [], note: "Out of scope in the case packet" },
    { n: "Nutrition and wellness tracking", s: [], note: "Out of scope in the case packet" },
    { n: "Public marketing website", s: [], note: "Out of scope in the case packet" }
  ];

  /* ----------------------------------------------------------------- shell */
  var title = el("p", { "class": "widget-title", text: "The SDLC, the analyst roles and the value test" });
  var help = el("p", { "class": "widget-help", text: "Pick a tab. Walk the four phases, match tasks to analyst roles, or test which features answer a real Pulse problem." });
  var tabs = el("div", { "class": "scc-tabs", role: "group", "aria-label": "Choose an activity" });
  var panels = [];
  var tabBtns = [];
  function showTab(i) {
    stopPlay();
    panels.forEach(function (p, j) { if (j === i) p.removeAttribute("hidden"); else p.setAttribute("hidden", ""); });
    tabBtns.forEach(function (b, j) { b.setAttribute("aria-pressed", String(j === i)); });
  }
  ["Walk the cycle", "Who do you call?", "Value check"].forEach(function (lbl, i) {
    var b = el("button", { type: "button", "aria-pressed": "false" }, lbl);
    b.addEventListener("click", function () { showTab(i); });
    tabBtns.push(b);
    tabs.appendChild(b);
  });

  /* ================================================================ TAB 1 */
  var cur = 0, view = "steps", timer = null, ticks = 0;
  var p1 = el("div", { "class": "scc-panel" });
  var NODEXY = [[20, 22], [212, 22], [212, 134], [20, 134]];
  var NW = 128, NH = 56;
  var mid = ctx.uid("scc-arrow");
  var drawing = svg("svg", { "class": "scc-svg", viewBox: "0 0 360 214", role: "img",
    "aria-label": "Four SDLC phases in a loop: planning, analysis, design, implementation, with a dashed return arrow for the next release or a new need" });
  drawing.appendChild(svg("defs", null, svg("marker", { id: mid, viewBox: "0 0 10 10", refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: "auto-start-reverse" },
    svg("path", { d: "M0 0L10 5L0 10z", "class": "scc-head" }))));
  var nodeRects = [], nodeTexts = [];
  function arrow(d, cls) {
    drawing.appendChild(svg("path", { d: d, "class": cls || "dg-line", "marker-end": "url(#" + mid + ")" }));
  }
  arrow("M148 50H210");
  arrow("M276 78V132");
  arrow("M212 162H150");
  arrow("M84 134V80", "dg-dash");
  drawing.appendChild(svg("text", { "class": "dg-muted", x: 94, y: 112, "text-anchor": "start", text: "next release or new need" }));
  PHASES.forEach(function (ph, i) {
    var xy = NODEXY[i];
    var r = svg("rect", { "class": "dg-box", x: xy[0], y: xy[1], width: NW, height: NH, rx: 10 });
    var t1 = svg("text", { "class": "dg-text", x: xy[0] + NW / 2, y: xy[1] + 24, "text-anchor": "middle", style: { fontWeight: "600" }, text: (i + 1) + "  " + ph.name });
    var t2 = svg("text", { "class": "dg-muted", x: xy[0] + NW / 2, y: xy[1] + 42, "text-anchor": "middle", text: ["why and how", "who, what, when", "how it works", "build and install"][i] });
    nodeRects.push(r); nodeTexts.push([t1, t2]);
    drawing.appendChild(r); drawing.appendChild(t1); drawing.appendChild(t2);
  });
  var token = svg("circle", { "class": "scc-token", cx: 0, cy: 0, r: 7 });
  if (!ctx.reduced) token.style.transition = "transform .6s ease";
  drawing.appendChild(token);

  var phaseBtns = [];
  var phaseRow = el("div", { "class": "widget-controls", role: "group", "aria-label": "Choose a phase" });
  PHASES.forEach(function (ph, i) {
    var b = ctx.button((i + 1) + " " + ph.name, function () { stopPlay(); go(i); }, { "aria-pressed": "false" });
    phaseBtns.push(b); phaseRow.appendChild(b);
  });
  var backBtn = ctx.button("Back", function () { stopPlay(); go((cur + 3) % 4); });
  var nextBtn = ctx.button("Next phase", function () { stopPlay(); go((cur + 1) % 4); });
  var playBtn = null;
  var ctrlRow = el("div", { "class": "widget-controls" }, [backBtn, nextBtn]);
  if (!ctx.reduced) {
    playBtn = ctx.button("Play the cycle", function () { if (timer) stopPlay(); else startPlay(); }, { "aria-pressed": "false" });
    ctrlRow.appendChild(playBtn);
  }
  function startPlay() {
    if (ctx.reduced || timer) return;
    ticks = 0;
    timer = setInterval(function () { ticks++; go((cur + 1) % 4); if (ticks >= 8) stopPlay(); }, 2600);
    if (playBtn) { playBtn.textContent = "Pause"; playBtn.setAttribute("aria-pressed", "true"); }
  }
  function stopPlay() {
    if (timer) { clearInterval(timer); timer = null; }
    if (playBtn) { playBtn.textContent = "Play the cycle"; playBtn.setAttribute("aria-pressed", "false"); }
  }

  var views = el("div", { "class": "scc-views", role: "group", "aria-label": "What to show for the phase" });
  var viewBtns = {};
  [["steps", "Question and steps"], ["deliverable", "Deliverable"], ["thread", "One idea: the waitlist"]].forEach(function (v) {
    var b = ctx.button(v[1], function () { view = v[0]; render(); }, { "aria-pressed": "false" });
    viewBtns[v[0]] = b; views.appendChild(b);
  });
  var out1 = el("div", { "class": "widget-out", "aria-live": "polite" });

  function li(items) { return el("ul", null, items.map(function (s) { return el("li", { text: s }); })); }
  function render() {
    var ph = PHASES[cur];
    nodeRects.forEach(function (r, i) { r.setAttribute("class", i === cur ? "dg-accent" : "dg-box"); });
    var xy = NODEXY[cur];
    token.style.transform = "translate(" + (xy[0] + 14) + "px," + (xy[1] + 8) + "px)";
    phaseBtns.forEach(function (b, i) { b.setAttribute("aria-pressed", String(i === cur)); });
    Object.keys(viewBtns).forEach(function (k) { viewBtns[k].setAttribute("aria-pressed", String(k === view)); });
    ctx.clear(out1);
    var box = el("div", null);
    box.appendChild(el("h4", { text: "Phase " + (cur + 1) + ": " + ph.name }));
    if (view === "steps") {
      box.appendChild(el("p", null, [el("span", { "class": "scc-k", text: "Question: " }), ph.q]));
      box.appendChild(li(ph.steps));
      box.appendChild(el("p", null, [el("span", { "class": "scc-k", text: "Usually led by: " }), ph.leads + "."]));
    } else if (view === "deliverable") {
      box.appendChild(el("p", null, [el("span", { "class": "scc-k", text: "Deliverable: " }), ph.deliverable]));
      box.appendChild(el("p", null, [el("span", { "class": "scc-k", text: "Decision point: " }), ph.gate]));
      box.appendChild(el("p", { text: cur < 3 ? "The next phase starts from this deliverable and makes it more specific." : "A live system keeps changing, so the next request starts planning again, with this system as the baseline." }));
    } else {
      box.appendChild(el("p", null, [el("span", { "class": "scc-k", text: "The waitlist idea in this phase: " }), ph.thread]));
      var meter = el("div", { "class": "scc-meter", role: "img", "aria-label": "Specificity " + ph.meter + " of 4" });
      for (var m = 1; m <= 4; m++) meter.appendChild(el("span", { "class": m <= ph.meter ? "scc-on" : "" }));
      box.appendChild(meter);
      box.appendChild(el("p", null, [el("span", { "class": "scc-k", text: "How specific: " }), ph.specific]));
    }
    out1.appendChild(box);
  }
  function go(i) { cur = i; render(); }

  p1.appendChild(el("p", { "class": "widget-help", text: "Choose a phase, press Next or Play. Switch the view to see the deliverable, or the same waitlist idea getting more specific phase by phase." }));
  [drawing, phaseRow, ctrlRow, views, out1].forEach(function (n) { p1.appendChild(n); });

  /* ================================================================ TAB 2 */
  var p2 = el("div", { "class": "scc-panel" });
  var si = 0, score = 0, answered = false, scenOrder = SCEN;
  var scnText = el("p", { "class": "scc-scn" });
  var roleRow = el("div", { "class": "scc-roles", role: "group", "aria-label": "Choose the role to call" });
  var roleBtns = {};
  ROLES.forEach(function (r) {
    var b = ctx.button(r.name, function () { choose(r.id); });
    roleBtns[r.id] = b; roleRow.appendChild(b);
  });
  var out2 = el("div", { "class": "widget-out", "aria-live": "polite" });
  var nextScn = ctx.button("Next situation", function () {
    if (si >= SCEN.length - 1) { si = 0; score = 0; } else si++;
    showScenario();
  });
  var matrix = el("table", { "class": "scc-table" });
  var rowEls = {}, headCells = [];
  (function buildMatrix() {
    var head = el("tr", null, [el("th", { scope: "col", text: "Role" }), el("th", { scope: "col", text: "Focus and core skills" })]);
    PHASES.forEach(function (ph, i) {
      var th = el("th", { scope: "col", text: ph.short });
      headCells.push(th); head.appendChild(th);
    });
    matrix.appendChild(el("thead", null, head));
    var body = el("tbody");
    ROLES.forEach(function (r) {
      var tr = el("tr", null, [el("th", { scope: "row", text: r.name }),
        el("td", null, [r.focus + " ", el("span", { "class": "scc-tag", text: "Skills: " + r.skills })])]);
      r.lv.forEach(function (c, i) { tr.appendChild(el("td", { "class": "scc-" + c + " scc-p" + i, text: LV[c] })); });
      rowEls[r.id] = tr; body.appendChild(tr);
    });
    matrix.appendChild(body);
  })();
  function clearMatrixHits() {
    Object.keys(rowEls).forEach(function (k) {
      rowEls[k].className = "";
      Array.prototype.forEach.call(rowEls[k].querySelectorAll("td"), function (td) { td.className = td.className.replace(/\s*scc-col/g, ""); });
    });
  }
  function showScenario() {
    var s = SCEN[si];
    answered = false;
    clearMatrixHits();
    scnText.textContent = "Situation " + (si + 1) + " of " + SCEN.length + ": " + s.t;
    ROLES.forEach(function (r) { var b = roleBtns[r.id]; b.removeAttribute("disabled"); b.className = ""; });
    ctx.clear(out2);
    out2.appendChild(el("p", { text: "Which role does this task need? Score so far: " + score + " of " + si + "." }));
    nextScn.textContent = si >= SCEN.length - 1 ? "Start over" : "Next situation";
  }
  function choose(id) {
    if (answered) return;
    answered = true;
    var s = SCEN[si], good = id === s.r;
    if (good) score++;
    ROLES.forEach(function (r) {
      var b = roleBtns[r.id];
      b.setAttribute("disabled", "");
      if (r.id === s.r) b.className = "scc-right";
      else if (r.id === id) b.className = "scc-wrong";
    });
    clearMatrixHits();
    var row = rowEls[s.r];
    row.className = "scc-hit";
    var cell = row.querySelector(".scc-p" + s.p);
    if (cell) cell.className += " scc-col";
    var right = ROLES.filter(function (r) { return r.id === s.r; })[0];
    var picked = ROLES.filter(function (r) { return r.id === id; })[0];
    ctx.clear(out2);
    out2.appendChild(el("p", null, [el("b", { text: good ? "Right: " : "Not quite: " }),
      good ? "the " + right.name.toLowerCase() + ". " + s.why
           : "this one needs the " + right.name.toLowerCase() + ". " + s.why + " The " + picked.name.toLowerCase() + " has a different focus. That role covers " + picked.focus.charAt(0).toLowerCase() + picked.focus.slice(1)]));
    out2.appendChild(el("p", { text: "The highlighted cell shows the phase where this task usually peaks. Score: " + score + " of " + (si + 1) + ". In a small team one person may wear several hats; the question is which hat the task needs." }));
  }
  p2.appendChild(el("p", { "class": "widget-help", text: "Read the situation, then choose the role whose focus fits. The matrix shows each role's focus, skills and typical emphasis by phase." }));
  [scnText, roleRow, nextScn, out2, el("div", { "class": "scc-scroll" }, matrix),
   el("p", { "class": "scc-legend", text: "Leads: carries the main technical or business content of the phase. Supports: contributes regularly. Consulted: called on when needed. Manages: the project manager runs the whole project in every phase. This is a teaching guide; real teams vary." })
  ].forEach(function (n) { p2.appendChild(n); });
  p2.setAttribute("hidden", "");

  /* ================================================================ TAB 3 */
  var p3 = el("div", { "class": "scc-panel" });
  var checks = [];
  var featList = el("ul", { "class": "scc-list scc-feat" });
  FEATS.forEach(function (f, i) {
    var cb = el("input", { type: "checkbox" });
    cb.addEventListener("change", renderValue);
    checks.push(cb);
    featList.appendChild(el("li", null, el("label", null, [cb, el("span", null, [f.n,
      el("span", { "class": "scc-tag", text: f.s.length ? "Answers: " + f.s.map(function (id) { return probById(id).short; }).join(", ") : f.note + "; answers no listed problem" })])])));
  });
  function probById(id) {
    var short = { sunset: "ClassSpot deadline", booking: "booking chaos", equip: "equipment visibility", tools: "disconnected tools", growth: "Northside growth" };
    for (var i = 0; i < PROBLEMS.length; i++) if (PROBLEMS[i].id === id) return { t: PROBLEMS[i].t, short: short[id] };
    return { t: id, short: id };
  }
  var probList = el("ul", { "class": "scc-list" });
  var probEls = {};
  PROBLEMS.forEach(function (p) {
    var li2 = el("li", { text: p.t });
    probEls[p.id] = li2; probList.appendChild(li2);
  });
  var out3 = el("div", { "class": "widget-out", "aria-live": "polite" });
  function setAll(fn) { checks.forEach(function (cb, i) { cb.checked = fn(FEATS[i], i); }); renderValue(); }
  var b1 = ctx.button("Tick the problem-driven set", function () { setAll(function (f) { return f.s.length > 0; }); });
  var b2 = ctx.button("Tick everything", function () { setAll(function () { return true; }); });
  var b3 = ctx.button("Clear", function () { setAll(function () { return false; }); });
  function renderValue() {
    var covered = {}, orphans = [], picked = 0;
    checks.forEach(function (cb, i) {
      if (!cb.checked) return;
      picked++;
      var f = FEATS[i];
      if (!f.s.length) orphans.push(f.n);
      f.s.forEach(function (id) { covered[id] = true; });
    });
    var nCov = 0, missing = [];
    PROBLEMS.forEach(function (p) {
      var on = !!covered[p.id];
      if (on) nCov++; else missing.push(p.t);
      probEls[p.id].className = on ? "scc-hot" : "";
    });
    ctx.clear(out3);
    if (!picked) {
      out3.appendChild(el("p", { text: "Tick the features you would build. The five problems light up when something on your list answers them." }));
      return;
    }
    out3.appendChild(el("p", null, [el("b", { text: "Problems answered: " + nCov + " of " + PROBLEMS.length + ". " }),
      "Features that answer no listed problem: " + orphans.length + " of " + picked + " ticked."]));
    if (missing.length) out3.appendChild(el("p", { text: "Still unanswered: " + missing.join("; ") + "." }));
    if (orphans.length) out3.appendChild(el("p", { text: "These are not bad ideas, but each one spends part of the same one-time budget ceiling and the same eight months without answering a problem the case lists: " + orphans.join(", ") + ". Park them for a later phase or give each its own business case." }));
    if (!missing.length && !orphans.length) out3.appendChild(el("p", { text: "Every problem has an answer and nothing is here for its own sake. That is the analyst's goal: value traced to real problems, not the most impressive feature list." }));
  }
  p3.appendChild(el("p", { "class": "widget-help", text: "A wonderful system is not the goal; value is. Tick the features you would build and watch which case problems each one answers." }));
  p3.appendChild(el("div", { "class": "scc-grid" }, [
    el("div", null, [el("h4", { text: "Candidate features" }), featList]),
    el("div", null, [el("h4", { text: "Problems from the case packet" }), probList])]));
  p3.appendChild(el("div", { "class": "widget-controls" }, [b1, b2, b3]));
  p3.appendChild(out3);
  p3.setAttribute("hidden", "");

  panels.push(p1, p2, p3);
  root.appendChild(el("div", null, [title, help, tabs, p1, p2, p3]));
  showTab(0);
  render();
  showScenario();
  renderValue();
});
