/* Lecture 2B widget: stakeholder who-wins-who-loses sorter.
   The learner picks one proposed PBMS change, sorts the six stakeholder groups into
   Gains / Mixed / Loses / Little effect, checks the sort against a model analysis with
   reasons, and can switch on a mitigation to see which verdicts move. The point it teaches:
   the same change lands differently on different groups, most groups are mixed rather than
   clean winners or losers, and a deliberate mitigation can shift a loss. Pulse Fitness only.
   The model verdicts are an analyst's judgment for discussion (gap-filled, instructor review). */
// HOW TO USE: the student chooses one of four proposed PBMS changes from the menu, then for each of six stakeholder
// groups presses one of four buttons (Gains, Mixed, Loses, Little effect). "Check my sort" compares the choices with a
// model analysis: each row turns green (exact match), amber (a defensible alternative) or red (a miss) and shows the
// reasoning. The "Apply the mitigation" checkbox switches to the mitigated verdicts so the student can see which ones
// move. "Reset this sort" clears the current sort. Each change/mitigation combination keeps its own sort.
// HOW IT REGISTERS: ISTW.register(name, function (root, ctx)) is supplied by the shared widget runtime, which calls
// the function with root (DOM node to fill) and ctx (helpers: el builds elements, css injects a stylesheet once,
// uid makes unique ids, button builds a button).
ISTW.register("winners-losers", function (root, ctx) {
  var el = ctx.el;
  // Inject this widget's stylesheet (wl- prefix keeps the class names unique).
  ctx.css("winners-losers",
    ".wl-row{border:1px solid var(--line);border-radius:8px;padding:.5rem .65rem;margin:.45rem 0;background:var(--surface)}" +
    ".wl-row.wl-exact{border-color:var(--correct);background:var(--correct-bg)}" +
    ".wl-row.wl-alt{border-color:var(--partial);background:var(--partial-bg)}" +
    ".wl-row.wl-miss{border-color:var(--incorrect);background:var(--incorrect-bg)}" +
    ".wl-who{font-weight:600;font-size:.92rem;margin:0}" +
    ".wl-role{font-size:.78rem;color:var(--muted);margin:0 0 .35rem}" +
    ".wl-opts{display:flex;flex-wrap:wrap;gap:.3rem}" +
    ".wl-opts button{padding:.25rem .6rem;font-size:.8rem;min-height:2rem}" +
    ".wl-why{font-size:.82rem;color:var(--ink-soft);margin:.45rem 0 0}" +
    ".wl-scn{font-size:.88rem;color:var(--ink-soft);margin:.4rem 0 .2rem}" +
    ".wl-mit{font-size:.82rem;color:var(--muted);margin:0 0 .4rem}");

  // The four verdict choices (id used in the data, label shown on the button).
  var VERDICTS = [
    { id: "gain", label: "Gains" },
    { id: "mixed", label: "Mixed" },
    { id: "lose", label: "Loses" },
    { id: "little", label: "Little effect" }
  ];
  // Display label for a verdict id (the id itself if unknown).
  function vlabel(id) { for (var i = 0; i < VERDICTS.length; i++) if (VERDICTS[i].id === id) return VERDICTS[i].label; return id; }

  // The six stakeholder groups with a short description; the order matters because the verdict lists below follow it.
  var WHO = [
    { name: "Members", role: "about 9,000 across four studios; no formal power, but they can cancel" },
    { name: "Instructors", role: "about 35, mostly part-time or contract; some have personal followings" },
    { name: "Front-desk associates", role: "about 20, high turnover, use the check-in console all day" },
    { name: "Studio managers", role: "4, run day-to-day operations per location" },
    { name: "Owner and corporate", role: "sponsor, budget holder, wants cross-studio reporting" },
    { name: "Equipment coordinators", role: "4, one per studio; currently invisible to corporate" }
  ];

  // For each change: a scenario, a mitigation, and for each stakeholder (same order as WHO)
  // a base verdict and reason, plus optional mitigated verdict and reason, plus defensible alternatives.
  /* For each change: a scenario, a mitigation, and for each stakeholder (same order as WHO)
     a base verdict and reason, plus optional mitigated verdict and reason, plus defensible alternatives. */
  // Row fields: v = model verdict, alt = other defensible verdicts, why = reason; mv, malt, mwhy = the same three when the mitigation is on.
  var CHANGES = [
    {
      name: "Real waitlist with automatic promotion; Elite members go first",
      scenario: "A full class now has a real waitlist. When a seat opens, the next person in line is promoted automatically, and Elite members are ahead of everyone else in that line.",
      mitigation: "Hold back a share of seats for open booking, and let instructors pin seats for their regulars.",
      rows: [
        { v: "mixed", why: "Everyone gets a working waitlist and classes stop silently overfilling, but Basic and Premium members now queue behind Elite.",
          mv: "mixed", mwhy: "Still behind Elite on the waitlist, but the open-booking seats keep a fair path to a spot. The loss shrinks without disappearing." },
        { v: "mixed", alt: ["lose"], why: "Rooms stop overfilling, but a loyal regular on a lower tier can be bumped by a newer Elite member.",
          mv: "gain", malt: ["mixed"], mwhy: "Pinned seats protect the regulars they care about, and the room stays at a safe size." },
        { v: "gain", alt: ["mixed"], why: "Fewer complaints and less manual juggling when a class is full. The waitlist does the work they do by hand today." },
        { v: "gain", alt: ["mixed"], why: "Fuller rooms, no overfills, fewer upset members at the desk, and a number to watch on fill rate." },
        { v: "gain", alt: ["mixed"], why: "Fewer no-shows and a concrete reason to upgrade to Elite. The risk is resentment among lower tiers, which shows up later as churn." },
        { v: "little", why: "Booking rules do not touch the equipment binder or the repair routine." }
      ]
    },
    {
      name: "Corporate report ranks instructors by class fill rate",
      scenario: "PBMS reports every instructor's fill rate to corporate, sorted from highest to lowest, across all four studios.",
      mitigation: "Show fill rate next to time slot, class type and trend, and use the report for coaching conversations instead of ranking.",
      rows: [
        { v: "little", why: "Members never see the report. Any effect on them is indirect, through how instructors react." },
        { v: "lose", alt: ["mixed"], why: "A number they only partly control (time slot, class type, season) now follows them, and it is read without that context.",
          mv: "mixed", malt: ["gain"], mwhy: "The same data now comes with context and a purpose. They still have more scrutiny, but they can point to evidence that a 6 a.m. class fills differently." },
        { v: "little", why: "The front desk is not the audience for the report." },
        { v: "mixed", alt: ["gain"], why: "They finally see utilization, but they are now answerable for their instructors' numbers and compared with the other studios.",
          mv: "gain", malt: ["mixed"], mwhy: "Context makes the numbers explainable, so visibility helps them manage rather than defend." },
        { v: "gain", alt: ["mixed"], why: "Cross-studio utilization is exactly what corporate lacked. The risk is reading raw rankings as if they were performance." },
        { v: "little", why: "Fill rate is about classes, not about equipment." }
      ]
    },
    {
      name: "Equipment tracking replaces the paper binder and spreadsheet",
      scenario: "Each studio logs equipment condition and repairs in PBMS. Corporate gets a company-wide view of what is broken, under warranty or due for replacement.",
      mitigation: "Give coordinators a quick mobile log form and report downtime by cause, so time spent waiting on parts is not blamed on them.",
      rows: [
        { v: "gain", why: "Broken equipment gets flagged before a member discovers it, which the case says happens today." },
        { v: "little", alt: ["gain"], why: "Instructors use bikes and racks in class, so they may benefit a little, but nothing about their own work changes." },
        { v: "little", alt: ["mixed"], why: "They may log a member's report of a broken machine, which is a small extra task, but the system does not change their daily work." },
        { v: "gain", why: "They get visibility of downtime and warranty status that the binder never gave them." },
        { v: "gain", why: "One view of condition, warranty and replacement timing supports budget decisions and the Northside opening." },
        { v: "mixed", alt: ["gain"], why: "The paper they dislike goes away, but their work is now recorded, measured and visible to corporate, and data entry takes time away from repairs.",
          mv: "gain", malt: ["mixed"], mwhy: "Faster logging and fair attribution of delays turn the new visibility into credit for the work they already do." }
      ]
    },
    {
      name: "Go-live: everyone moves from ClassSpot to PBMS",
      scenario: "Members and instructors stop using ClassSpot and start using PBMS. The front desk moves to the new check-in console. Existing bookings must carry over.",
      mitigation: "Phase the move studio by studio, migrate each instructor's regular list, run in parallel at first, and train the front desk before launch with a super-user on each shift.",
      rows: [
        { v: "mixed", alt: ["gain"], why: "A new app and login to learn, and a risk of lost reservations, in exchange for better waitlists and cross-studio visibility.",
          mv: "mixed", malt: ["gain"], mwhy: "Phased migration protects existing bookings, so the transition cost falls and the benefits arrive sooner." },
        { v: "lose", alt: ["mixed"], why: "Their followings and regulars live in ClassSpot. They bear the disruption first, and the benefits mostly go to others.",
          mv: "mixed", malt: ["lose"], mwhy: "Migrated regular lists and a named contact reduce the risk of losing their following, though the change is still on their schedule, not theirs." },
        { v: "mixed", alt: ["lose"], why: "They must learn a new console while still serving a full lobby, though double entry across tools finally ends.",
          mv: "mixed", malt: ["gain"], mwhy: "Training before launch and a super-user on each shift shrink the learning cost for a high-turnover group." },
        { v: "mixed", alt: ["lose"], why: "They carry the parallel running and the complaints of the conversion, and they gain visibility only afterward.",
          mv: "mixed", malt: ["gain"], mwhy: "A phased plan spreads the workload, so the burden is smaller and the visibility still arrives." },
        { v: "mixed", alt: ["gain"], why: "The deadline is met and the patchwork ends, but cost and member churn are on their desk.",
          mv: "gain", malt: ["mixed"], mwhy: "Lower churn risk and a protected deadline make the investment easier to defend." },
        { v: "little", alt: ["mixed"], why: "Binder records migrate later in the plan. Day-to-day routines at go-live barely change." }
      ]
    }
  ];

  // cur = index of the chosen change; withMit = mitigation switched on.
  var cur = 0, withMit = false;
  var picks = {};     /* key: change index + (mitigated ? "m" : "b") -> array of chosen verdict ids */
  var checked = {};   /* key -> boolean */
  // Key for the current change and mitigation state, for example 2m (change 2, mitigated) or 0b (change 0, base).
  function key() { return cur + (withMit ? "m" : "b"); }
  // The student's six verdicts for the current key (created as six empty slots on first use).
  function mine() { var k = key(); if (!picks[k]) picks[k] = [null, null, null, null, null, null]; return picks[k]; }
  // The model answer for stakeholder i: the mitigated version when the mitigation is on and one exists, otherwise the base version.
  // Returns {v, alt, why}.
  function model(i) {
    var r = CHANGES[cur].rows[i];
    if (withMit && r.mv) return { v: r.mv, alt: r.malt || [], why: r.mwhy };
    return { v: r.v, alt: r.alt || [], why: r.why };
  }

  // Page pieces: title, help text, change menu, mitigation checkbox, scenario and mitigation text, and the output area.
  var title = el("p", { "class": "widget-title", text: "Who wins and who loses?" });
  var help = el("p", { "class": "widget-help", text: "Pick a proposed PBMS change, then sort each stakeholder group into Gains, Mixed, Loses or Little effect. Press Check to compare with a model analysis, and switch on the mitigation to see which verdicts move." });
  var selId = ctx.uid("wl-sel"), mitId = ctx.uid("wl-mit");
  var select = el("select", { id: selId, "aria-label": "Proposed change" },
    CHANGES.map(function (c, i) { return el("option", { value: String(i), text: c.name }); }));
  var mitBox = el("input", { type: "checkbox", id: mitId });
  var controls = el("div", { "class": "widget-controls" }, [
    el("label", { "for": selId }, ["Change: ", select]),
    el("label", { "for": mitId }, [mitBox, "Apply the mitigation"])
  ]);
  var scn = el("p", { "class": "wl-scn" });
  var mitTxt = el("p", { "class": "wl-mit" });
  var out = el("div", { "class": "widget-out", "aria-live": "polite" });
  var rowsBox = el("div");

  // Build one row per stakeholder: name, description and the four verdict buttons. Pressing a button records the verdict,
  // clears any earlier check result for this sort and redraws.
  var rowEls = WHO.map(function (w, i) {
    var why = el("p", { "class": "wl-why" });
    var btns = VERDICTS.map(function (v) {
      var b = ctx.button(v.label, function () {
        if (checked[key()]) { checked[key()] = false; }
        mine()[i] = v.id;
        update();
        out.textContent = w.name + ": " + v.label + ". Sort the rest, then press Check.";
      }, { "aria-pressed": "false", "aria-label": w.name + ": " + v.label });
      return b;
    });
    var group = el("div", { "class": "wl-opts", role: "group", "aria-label": "Verdict for " + w.name }, btns);
    var row = el("div", { "class": "wl-row" }, [
      el("p", { "class": "wl-who", text: w.name }),
      el("p", { "class": "wl-role", text: w.role }),
      group, why
    ]);
    rowsBox.appendChild(row);
    return { row: row, btns: btns, why: why };
  });

  // Redraw the scenario text, the pressed buttons and, after checking, each row's colour and model explanation.
  function update() {
    var m = mine(), isChecked = !!checked[key()];
    var c = CHANGES[cur];
    scn.textContent = c.scenario;
    mitTxt.textContent = withMit ? "Mitigation applied: " + c.mitigation : "Mitigation available: " + c.mitigation;
    rowEls.forEach(function (re, i) {
      re.btns.forEach(function (b, j) { b.setAttribute("aria-pressed", String(m[i] === VERDICTS[j].id)); });
      var cls = "wl-row";
      re.why.textContent = "";
      if (isChecked) {
        var md = model(i);
        if (m[i] === md.v) cls += " wl-exact";
        else if (md.alt.indexOf(m[i]) >= 0) cls += " wl-alt";
        else cls += " wl-miss";
        re.why.textContent = "Model: " + vlabel(md.v) + (md.alt.length ? " (also defensible: " + md.alt.map(vlabel).join(", ") + ")" : "") + ". " + md.why;
      }
      re.row.setAttribute("class", cls);
    });
  }

  // Check the sort: all six groups must be sorted first; then count exact matches and defensible alternatives and summarise
  // who gains, who is mixed and who loses in the model analysis.
  function check() {
    var m = mine();
    var missing = m.filter(function (x) { return !x; }).length;
    if (missing) { out.textContent = "Sort all six groups first (" + missing + " left)."; return; }
    checked[key()] = true;
    var exact = 0, alt = 0, win = [], lose = [], mixed = [];
    for (var i = 0; i < WHO.length; i++) {
      var md = model(i);
      if (m[i] === md.v) exact++; else if (md.alt.indexOf(m[i]) >= 0) alt++;
      if (md.v === "gain") win.push(WHO[i].name); else if (md.v === "lose") lose.push(WHO[i].name); else if (md.v === "mixed") mixed.push(WHO[i].name);
    }
    update();
    var msg = "Exact matches: " + exact + " of 6; defensible alternatives: " + alt + ". ";
    msg += "Model view: gains for " + (win.join(", ") || "no one") + "; mixed for " + (mixed.join(", ") || "no one") + "; loses for " + (lose.join(", ") || "no one") + ". ";
    if (lose.length === 0 && !withMit) msg += "No clean losers here, but check the mixed groups for hidden costs.";
    else if (withMit) msg += "With the mitigation on, compare which verdicts moved against the unmitigated sort.";
    else msg += "Ask who has the least say over this project and whether the loss is theirs to carry.";
    out.textContent = msg;
  }

  // Changing the proposed change or the mitigation checkbox updates the display and shows a message.
  select.addEventListener("change", function () {
    cur = Number(select.value) || 0;
    update();
    out.textContent = "Changed to: " + CHANGES[cur].name + ". Sort the six groups.";
  });
  mitBox.addEventListener("change", function () {
    withMit = !!mitBox.checked;
    update();
    out.textContent = withMit ? "Mitigation on. Sort again or press Check to see which verdicts move." : "Mitigation off.";
  });

  // Check and reset buttons, then draw the first state.
  var checkBtn = ctx.button("Check my sort", check);
  var resetBtn = ctx.button("Reset this sort", function () {
    picks[key()] = [null, null, null, null, null, null];
    checked[key()] = false;
    update();
    out.textContent = "Sort cleared.";
  });
  var bar = el("div", { "class": "widget-controls" }, [checkBtn, resetBtn]);

  out.textContent = "Start with the first change, or choose another from the list.";
  update();
  root.appendChild(el("div", null, [title, help, controls, scn, mitTxt, rowsBox, bar, out]));
});
