/* system-builder: build the block diagram of a Pulse Fitness system.
   The learner sorts twelve things into input, element, interaction, output or "outside the
   boundary", tags each flow as matter, energy or information, and can flip the boundary
   between open and closed. A scope selector shows that moving the boundary changes which
   things count as inputs and outputs. No network; vanilla DOM; theme colours only. */
// HOW TO USE: the student picks a system (the booking software or a studio spin bike), then chooses a role
// for each of twelve listed items from a drop-down (input, element, interaction, output, outside the
// environment) and a flow type (information, energy, matter) for inputs and outputs. A block diagram on
// the page fills in as items are placed. Buttons flip the boundary between open and closed, check the
// diagram, show the answer key, or reset. For the booking system a second menu moves the boundary
// outward to include members and the front desk, which changes the correct role of several items.
// HOW IT REGISTERS: ISTW.register(name, function (root, ctx)) is supplied by the shared widget runtime,
// which calls the function with root (DOM node to fill) and ctx (helpers: el builds elements, css
// injects a stylesheet once, clear empties a node, button builds a button).
ISTW.register("system-builder", function (root, ctx) {
  var el = ctx.el;
  // Inject this widget's stylesheet (sb- prefix keeps the class names unique). The final two rules adapt the layout for narrow screens.
  ctx.css("system-builder",
    ".sb-row{display:grid;grid-template-columns:minmax(0,1fr) auto auto;gap:.4rem .6rem;align-items:center;padding:.35rem 0;border-bottom:1px solid var(--line)}" +
    ".sb-row .sb-name{font-size:.86rem;min-width:0}" +
    ".sb-row select{max-width:100%}" +
    ".sb-row.sb-ok{border-left:4px solid var(--correct);padding-left:.5rem}" +
    ".sb-row.sb-bad{border-left:4px solid var(--incorrect);padding-left:.5rem}" +
    ".sb-fig{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1.4fr) auto minmax(0,1fr);gap:.4rem;align-items:stretch;margin:.8rem 0 .4rem}" +
    ".sb-col h4,.sb-env h4,.sb-bound h4{margin:0 0 .35rem;font-size:.74rem;letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}" +
    ".sb-arrow{align-self:center;font-size:1.4rem;color:var(--ink-soft);text-align:center;min-width:1.2rem}" +
    ".sb-bound{border:2px dashed var(--accent);border-radius:10px;padding:.55rem;background:color-mix(in srgb,var(--accent) 6%,var(--surface))}" +
    ".sb-bound.sb-closed{border:4px solid var(--ink);border-style:solid}" +
    ".sb-fn{font-size:.82rem;color:var(--ink-soft);margin:0 0 .4rem}" +
    ".sb-chip{display:block;font-size:.8rem;line-height:1.3;padding:.3rem .5rem;margin:.25rem 0;border-radius:8px;border:1px solid var(--line-strong);background:var(--surface-2);overflow-wrap:anywhere}" +
    ".sb-chip.sb-blocked{opacity:.55;text-decoration:line-through;border-style:dashed}" +
    ".sb-tag{display:inline-block;font-size:.66rem;letter-spacing:.05em;text-transform:uppercase;padding:0 .35rem;margin-left:.3rem;border-radius:99px;border:1px solid var(--accent);color:var(--accent)}" +
    ".sb-env{border:1px dotted var(--ink-soft);border-radius:10px;padding:.5rem .6rem;margin-top:.5rem}" +
    ".sb-empty{font-size:.78rem;color:var(--muted);margin:.2rem 0}" +
    ".sb-ctl{display:flex;flex-wrap:wrap;gap:.5rem .8rem;align-items:center;margin:.6rem 0}" +
    ".sb-ctl label{font-size:.84rem;color:var(--ink-soft);display:flex;align-items:center;gap:.4rem;flex-wrap:wrap}" +
    "@media (max-width:620px){.sb-fig{grid-template-columns:minmax(0,1fr)}.sb-arrow{transform:rotate(90deg);min-height:1.4rem}}" +
    "@media (max-width:520px){.sb-row{grid-template-columns:minmax(0,1fr)}}");

  // Role choices as [value, label]; the empty value means the item has not been placed.
  var ROLES = [["", "Not placed"], ["input", "Input"], ["element", "Element inside"], ["interaction", "Interaction inside"],
               ["output", "Output"], ["outside", "Outside (environment)"]];
  // Flow type choices as [value, label].
  var FLOWS = [["information", "Information"], ["energy", "Energy"], ["matter", "Matter"]];
  // Flow value to the word shown on a chip tag.
  var FLOWNAME = { information: "information", energy: "energy", matter: "matter" };

  // Each item: label, short chip text, narrow-scope key, optional wide-scope override, reason texts.
  /* Each item: label, short chip text, narrow-scope key, optional wide-scope override, reason texts. */
  // The two systems to model. For each item: t = full text, c = short chip text, flow = correct flow type (empty for parts
  // that are not flows), narrow / wide = the correct role and reason for each boundary scope. scopes = scope menu choices
  // (null when the system has only one scope); closedMsg = what happens if the boundary is closed.
  var SYSTEMS = {
    booking: {
      name: "PBMS booking system (software)",
      fn: "Reserve a class seat",
      closedMsg: "Closed boundary: no booking request can arrive and no confirmation can leave. The system still exists on paper but it has no function, because transforming inputs into outputs is what it is for. Real information systems are open systems.",
      scopes: [["narrow", "The booking software only"], ["wide", "Software plus front desk and members"]],
      items: [
        { t: "A member's booking request", c: "Booking request", flow: "information",
          narrow: { role: "input", why: "It comes from the member, who sits outside the software boundary, so it crosses the boundary as information flowing in." },
          wide: { role: "interaction", why: "With the member inside the boundary, the request is an exchange between two elements. It no longer crosses the boundary, so it is an interaction." } },
        { t: "Class schedule and capacity, set by a studio manager", c: "Class schedule", flow: "information",
          narrow: { role: "input", why: "The manager is outside the system and supplies the schedule as information." },
          wide: { role: "input", why: "The studio manager is still outside even with the wider boundary, so the schedule still flows in." } },
        { t: "Payment status returned by the payment gateway", c: "Payment status", flow: "information",
          narrow: { role: "input", why: "The gateway belongs to another company, outside the boundary. Its reply is information flowing in." },
          wide: { role: "input", why: "Still outside: the gateway is an external dependency, so its reply is an input." } },
        { t: "Electrical power for the servers that host it", c: "Server power", flow: "energy",
          narrow: { role: "input", why: "Every running system needs energy. Software is easy to forget here, but the hosting hardware draws power from outside." },
          wide: { role: "input", why: "Energy still arrives from the power grid, outside the boundary." } },
        { t: "The capacity check and waitlist logic", c: "Capacity and waitlist logic", flow: "",
          narrow: { role: "element", why: "It is a part inside the system that does the transforming, so it is an element." },
          wide: { role: "element", why: "It is a part of the software, so it stays an element." } },
        { t: "The booking records database", c: "Booking records", flow: "",
          narrow: { role: "element", why: "It is a part inside the system that stores state, so it is an element." },
          wide: { role: "element", why: "It is still a part of the software, so it stays an element." } },
        { t: "A booking confirmation sent to the member", c: "Confirmation", flow: "information",
          narrow: { role: "output", why: "It leaves the software and goes to the member, outside the boundary: information flowing out." },
          wide: { role: "interaction", why: "With the member inside the boundary, the confirmation passes between two elements, so it is an interaction." } },
        { t: "The utilization report for corporate", c: "Utilization report", flow: "information",
          narrow: { role: "output", why: "Corporate operations reads it from outside the boundary: information flowing out." },
          wide: { role: "output", why: "Corporate operations is still outside, so the report still flows out." } },
        { t: "The member", c: "Member", flow: "",
          narrow: { role: "outside", why: "A person using the software is outside a software-only boundary; they live in its environment." },
          wide: { role: "element", why: "The wider boundary includes the members as parts of the system, so a member is an element." } },
        { t: "The front-desk associate", c: "Front-desk associate", flow: "",
          narrow: { role: "outside", why: "Staff who use the software sit in its environment when the boundary is the software alone." },
          wide: { role: "element", why: "The wider boundary includes the front desk, so the associate is an element." } },
        { t: "The payment gateway provider", c: "Payment gateway", flow: "",
          narrow: { role: "outside", why: "It is an external company that PBMS integrates with, not a part of PBMS." },
          wide: { role: "outside", why: "Still an external company, so still outside." } },
        { t: "The corporate operations lead", c: "Corporate ops lead", flow: "",
          narrow: { role: "outside", why: "A stakeholder who consumes the output but is not a part of the system." },
          wide: { role: "outside", why: "Still outside the wider boundary, since this lead only receives reports." } }
      ]
    },
    bike: {
      name: "Studio spin bike (equipment)",
      fn: "Resist pedaling",
      closedMsg: "Closed boundary: no pedaling force in, no resistance or readout out. A bike that exchanges nothing with its environment is just a stationary frame. Technological systems work by exchanging flows with their surroundings.",
      scopes: null,
      items: [
        { t: "The rider's pedaling force", c: "Pedaling force", flow: "energy",
          narrow: { role: "input", why: "Force and power are energy. The rider is outside the bike, so this energy flows in." } },
        { t: "The resistance setting the rider chooses", c: "Resistance setting", flow: "information",
          narrow: { role: "input", why: "A setting is a signal that controls how the system behaves. That is information flowing in." } },
        { t: "Power for the console display", c: "Console power", flow: "energy",
          narrow: { role: "input", why: "The display and sensors need electrical energy from outside the bike." } },
        { t: "Lubricant and replacement parts added at service", c: "Lubricant, new parts", flow: "matter",
          narrow: { role: "input", why: "Physical material entering at maintenance time is matter flowing in." } },
        { t: "The flywheel and brake mechanism", c: "Flywheel and brake", flow: "",
          narrow: { role: "element", why: "It is an internal part that does the transforming, so it is an element." } },
        { t: "The console and its sensors", c: "Console and sensors", flow: "",
          narrow: { role: "element", why: "Sensors and display are parts inside the system that produce the readout." } },
        { t: "Resistance felt at the pedals", c: "Felt resistance", flow: "energy",
          narrow: { role: "output", why: "The opposing force is energy delivered back to the rider, across the boundary." } },
        { t: "Cadence and power readout on the console", c: "Cadence and power readout", flow: "information",
          narrow: { role: "output", why: "Numbers shown to the rider are information flowing out." } },
        { t: "Heat shed into the room", c: "Waste heat", flow: "energy",
          narrow: { role: "output", why: "Friction and electronics turn some energy into heat that leaves. Energy in equals energy out plus what the system stores, so heat is a real output." } },
        { t: "Worn parts removed at service", c: "Worn parts", flow: "matter",
          narrow: { role: "output", why: "Physical material leaving at maintenance time is matter flowing out." } },
        { t: "The Riverside cycling room (air temperature, other bikes)", c: "The cycling room", flow: "",
          narrow: { role: "outside", why: "It is the surroundings the bike exchanges flows with, so it is the environment." } },
        { t: "The studio's equipment coordinator", c: "Equipment coordinator", flow: "",
          narrow: { role: "outside", why: "A person who services the bike from outside; they are a source and sink of flows, not a part of the bike." } }
      ]
    }
  };

  // state: sys = current system, scope = narrow or wide boundary, open = boundary open, placed / flows = the student's role
  // and flow choices keyed by system plus item number, checked = diagram checked, key = answer key shown.
  var state = { sys: "booking", scope: "narrow", open: true, placed: {}, flows: {}, checked: false, key: false };
  var sysKeys = Object.keys(SYSTEMS);

  // The system currently selected.
  function currentSys() { return SYSTEMS[state.sys]; }
  // The correct role and reason for an item: the wide-scope answer when the wide boundary is chosen and the item has one,
  // otherwise the narrow-scope answer.
  function keyOf(item) {
    var s = state.scope === "wide" && item.wide ? item.wide : item.narrow;
    return s;
  }

  // Page chrome and controls.
  var title = el("p", { "class": "widget-title", text: "Build the block diagram of a Pulse Fitness system" });
  var help = el("p", { "class": "widget-help", text: "Choose a role for each item (and a flow type for inputs and outputs). The diagram fills in as you go. Then flip the boundary between open and closed, and press Check." });
  var out = el("div", { "class": "widget-out", "aria-live": "polite" });

  var sysSel = el("select", { "aria-label": "System to model" });
  sysKeys.forEach(function (k) { sysSel.appendChild(el("option", { value: k, text: SYSTEMS[k].name })); });
  var scopeSel = el("select", { "aria-label": "Where the boundary is drawn" });
  var scopeLabel = el("label", null, ["Boundary around: ", scopeSel]);
  // Open or closed toggle: a closed boundary blocks every flow chip and explains why real systems must be open.
  var boundBtn = ctx.button("Boundary: open", function () {
    state.open = !state.open;
    render();
    out.textContent = state.open ? "Boundary open: flows cross it, so the system can do its work."
      : currentSys().closedMsg;
  }, { "aria-pressed": "false" });
  var checkBtn = ctx.button("Check my diagram", function () { state.checked = true; render(); report(); });
  // Answer key: fill in every correct role and flow, mark the diagram as checked and show the reasons.
  var keyBtn = ctx.button("Show answer key", function () {
    var s = currentSys();
    s.items.forEach(function (it, i) {
      var k = keyOf(it);
      state.placed[state.sys + i] = k.role;
      if (k.role === "input" || k.role === "output") state.flows[state.sys + i] = it.flow;
    });
    state.checked = true; state.key = true; render();
    out.innerHTML = "";
    out.appendChild(el("span", null, "Answer key loaded. Read each row's reason below it, then press Reset and try to rebuild the diagram from memory."));
  });
  // Reset clears every choice and re-opens the boundary.
  var resetBtn = ctx.button("Reset", function () {
    state.placed = {}; state.flows = {}; state.checked = false; state.key = false; state.open = true;
    render(); out.textContent = "Cleared. Start again with the inputs: what crosses the boundary on the way in?";
  });

  // figure = the input / boundary / output diagram; envBox = the environment box; list = the rows where the student chooses roles.
  var figure = el("div", { "class": "sb-fig" });
  var envBox = el("div", { "class": "sb-env" });
  var list = el("div", { role: "list" });

  // Build a diagram chip with an optional flow tag; blocked chips are struck through (closed boundary).
  function chip(text, tag, blocked) {
    var c = el("span", { "class": "sb-chip" + (blocked ? " sb-blocked" : "") }, text);
    if (tag) c.appendChild(el("span", { "class": "sb-tag", text: FLOWNAME[tag] }));
    return c;
  }
  // Build a diagram column with a heading, its chips, or the placeholder text when it has none.
  function col(heading, chips, emptyText) {
    var d = el("div", { "class": "sb-col" }, el("h4", { text: heading }));
    if (!chips.length) d.appendChild(el("p", { "class": "sb-empty", text: emptyText }));
    chips.forEach(function (c) { d.appendChild(c); });
    return d;
  }

  // Fill the scope menu for the current system, or hide it when the system has no scope choice.
  function buildScope() {
    ctx.clear(scopeSel);
    var s = currentSys();
    if (!s.scopes) { scopeLabel.style.display = "none"; state.scope = "narrow"; return; }
    scopeLabel.style.display = "";
    s.scopes.forEach(function (sc) { scopeSel.appendChild(el("option", { value: sc[0], text: sc[1] })); });
    scopeSel.value = state.scope;
  }

  // Redraw the diagram and the item rows from the current state, including correct or incorrect marks and reasons after checking.
  function render() {
    var s = currentSys();
    var ins = [], elems = [], outs = [], envs = [];
    s.items.forEach(function (it, i) {
      var id = state.sys + i, r = state.placed[id] || "";
      var tag = state.flows[id] || it.flow || "information";
      if (r === "input") ins.push(chip(it.c, tag, !state.open));
      else if (r === "output") outs.push(chip(it.c, tag, !state.open));
      else if (r === "element") elems.push(chip(it.c));
      // \u2194 is a left-right arrow marking an interaction chip.
      else if (r === "interaction") elems.push(chip("\u2194 " + it.c));
      else if (r === "outside") envs.push(chip(it.c));
    });
    ctx.clear(figure);
    var bound = el("div", { "class": "sb-bound" + (state.open ? "" : " sb-closed") }, [
      el("h4", { text: "System boundary: " + (state.open ? "open" : "closed") }),
      el("p", { "class": "sb-fn", text: "Function (verb-noun): " + s.fn })
    ]);
    if (!elems.length) bound.appendChild(el("p", { "class": "sb-empty", text: "Nothing inside yet." }));
    elems.forEach(function (c) { bound.appendChild(c); });
    figure.appendChild(col("Inputs flow in", ins, "No inputs yet."));
    // \u2192 is a right arrow (flow allowed); \u2715 is a cross (flow blocked because the boundary is closed).
    figure.appendChild(el("div", { "class": "sb-arrow", "aria-hidden": "true", text: state.open ? "\u2192" : "\u2715" }));
    figure.appendChild(bound);
    figure.appendChild(el("div", { "class": "sb-arrow", "aria-hidden": "true", text: state.open ? "\u2192" : "\u2715" }));
    figure.appendChild(col("Outputs flow out", outs, "No outputs yet."));
    ctx.clear(envBox);
    envBox.appendChild(el("h4", { text: "Environment (outside the boundary)" }));
    if (!envs.length) envBox.appendChild(el("p", { "class": "sb-empty", text: "Nothing placed outside yet." }));
    envs.forEach(function (c) { envBox.appendChild(c); });
    boundBtn.textContent = "Boundary: " + (state.open ? "open" : "closed");
    boundBtn.setAttribute("aria-pressed", String(!state.open));

    ctx.clear(list);
    s.items.forEach(function (it, i) {
      var id = state.sys + i, r = state.placed[id] || "";
      var k = keyOf(it);
      var row = el("div", { "class": "sb-row", role: "listitem" });
      var cls = "";
      // A row is right when the role matches and, for inputs and outputs, the flow type matches too.
      if (state.checked && r) cls = (r === k.role && (!(k.role === "input" || k.role === "output") || (state.flows[id] || "") === it.flow)) ? " sb-ok" : " sb-bad";
      else if (state.checked && !r) cls = " sb-bad";
      row.setAttribute("class", "sb-row" + cls);
      var nm = el("div", { "class": "sb-name" }, it.t);
      var sel = el("select", { "aria-label": "Role of: " + it.t });
      ROLES.forEach(function (o) { sel.appendChild(el("option", { value: o[0], text: o[1] })); });
      sel.value = r;
      sel.addEventListener("change", function () {
        state.placed[id] = sel.value; state.checked = false; state.key = false;
        if (sel.value === "input" || sel.value === "output") { if (!state.flows[id]) state.flows[id] = "information"; }
        render();
        out.textContent = sel.value ? "Placed: " + it.t + ". The diagram has been updated." : "Removed from the diagram.";
      });
      row.appendChild(nm); row.appendChild(sel);
      if (r === "input" || r === "output") {
        var fs = el("select", { "aria-label": "Flow type of: " + it.t });
        FLOWS.forEach(function (o) { fs.appendChild(el("option", { value: o[0], text: o[1] })); });
        fs.value = state.flows[id] || "information";
        fs.addEventListener("change", function () { state.flows[id] = fs.value; state.checked = false; render(); out.textContent = "Flow type set to " + fs.value + "."; });
        row.appendChild(fs);
      }
      if (state.checked && (state.key || r)) {
        var flowOk = !(k.role === "input" || k.role === "output") || (state.flows[id] || "") === it.flow;
        var why = k.why;
        if (r === k.role && !flowOk) why = "Right role, wrong flow type. This one is " + it.flow + ". " + why;
        var note = el("div", { "class": "widget-help", style: { gridColumn: "1 / -1", margin: "0" }, text: (r === k.role && flowOk ? "Correct. " : "Not quite. ") + why });
        row.appendChild(note);
      }
      list.appendChild(row);
    });
  }

  // Count correct and unplaced items and write the summary message with the test for sorting items.
  function report() {
    var s = currentSys(), n = s.items.length, good = 0, miss = 0;
    s.items.forEach(function (it, i) {
      var id = state.sys + i, r = state.placed[id] || "", k = keyOf(it);
      var flowOk = !(k.role === "input" || k.role === "output") || (state.flows[id] || "") === it.flow;
      if (r === k.role && flowOk) good++;
      if (!r) miss++;
    });
    var msg = good + " of " + n + " correct.";
    if (miss) msg += " " + miss + " not placed yet.";
    if (good === n) msg += " Every item is where a systems analyst would put it. Now flip the boundary to closed and see why real systems must be open.";
    else msg += " Rows marked in red explain the reasoning. Remember the test: if it crosses the boundary it is an input or output, if it stays inside it is an element or interaction, and if it only exchanges flows with the system it is the environment.";
    if (s.scopes && state.scope === "wide") msg += " With the wider boundary, flows between members, the desk and the software become interactions inside the system.";
    out.textContent = msg;
  }

  // Switching system resets the scope to narrow and clears checks.
  sysSel.addEventListener("change", function () {
    state.sys = sysSel.value; state.scope = "narrow"; state.checked = false; state.key = false; state.open = true;
    buildScope(); render();
    out.textContent = "Now modeling: " + currentSys().name + ". Its function is to " + currentSys().fn.toLowerCase() + ".";
  });
  scopeSel.addEventListener("change", function () {
    state.scope = scopeSel.value; state.checked = false; state.key = false; render();
    out.textContent = state.scope === "wide"
      ? "Boundary moved outward. Members and the front desk are now parts of the system, so some flows become internal interactions."
      : "Boundary moved back to the software alone. Members and staff are in its environment again.";
  });

  // Build the scope menu, draw the first diagram and put everything on the page.
  buildScope();
  render();
  out.textContent = "Start with the inputs: what crosses the boundary on the way in?";

  root.appendChild(el("div", null, [
    title, help,
    el("div", { "class": "sb-ctl" }, [el("label", null, ["System: ", sysSel]), scopeLabel]),
    figure, envBox,
    el("div", { "class": "sb-ctl" }, [boundBtn, checkBtn, keyBtn, resetBtn]),
    out, list
  ]));
});
