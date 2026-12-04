/* Include, extend or neither? (IST 420, Week 5 Lecture B)
   A Pulse Fitness behavior is placed next to a base use case. The learner draws it as an include,
   an extend, or no relationship, and the diagram redraws with the correct arrow direction, label
   and extension point. Two experiments make the difference visible instead of memorized:
   (1) run the base use case with the optional condition true or false and watch what the chosen
   reading does to the flow, and (2) apply the delete test (remove the other use case and ask
   whether the base is still complete). "Check my answer" then explains the reasoning, including
   why the tempting wrong reading fails. Sequence in time is never a reason to draw either arrow.
   Pure teaching logic: no network, nothing stored. */
ISTW.register("include-extend", function (root, ctx) {
  var el = ctx.el, svg = ctx.svg;
  ctx.css("include-extend",
    ".iex-svg{width:100%;height:auto;display:block;max-width:560px;margin:.3rem auto}" +
    ".iex-uc{fill:var(--surface-2);stroke:var(--ink-soft);stroke-width:1.5}" +
    ".iex-uc.iex-hi{fill:color-mix(in srgb,var(--accent) 16%,var(--surface));stroke:var(--accent);stroke-width:2}" +
    ".iex-t{fill:var(--ink);font-size:13px;text-anchor:middle}" +
    ".iex-m{fill:var(--muted);font-size:12px;text-anchor:middle}" +
    ".iex-arrow{fill:none;stroke:var(--ink-soft);stroke-width:1.6;stroke-dasharray:6 4}" +
    ".iex-head{fill:none;stroke:var(--ink-soft);stroke-width:1.6}" +
    ".iex-note{fill:var(--partial-bg);stroke:var(--partial);stroke-width:1.2}" +
    ".iex-row{display:flex;flex-wrap:wrap;gap:.4rem .8rem;align-items:center;margin:.45rem 0}" +
    ".iex-row button{min-height:2.4rem}" +
    ".iex-row button[aria-pressed=true]{border-color:var(--accent);background:color-mix(in srgb,var(--accent) 16%,var(--surface));font-weight:700}" +
    ".iex-row label{display:inline-flex;gap:.4rem;align-items:center;font-size:.9rem;color:var(--ink-soft)}" +
    ".iex-row select{max-width:100%;min-height:2.3rem}" +
    ".iex-trace{margin:.4rem 0;padding:.5rem .8rem .5rem 1.8rem;border:1px solid var(--line-strong);border-radius:8px;background:var(--surface);font-size:.88rem}" +
    ".iex-trace li{margin:.15rem 0;color:var(--ink-soft)}" +
    ".iex-trace li.x{color:var(--ink);font-weight:700}" +
    ".iex-trace li.skip{color:var(--muted);font-style:italic}" +
    ".iex-verdict{margin:.2rem 0;font-size:.9rem}" +
    ".iex-verdict.ok{color:var(--correct)}" +
    ".iex-verdict.bad{color:var(--incorrect)}" +
    ".iex-score{font-size:.84rem;color:var(--muted);margin:.2rem 0}");

  var LABEL = { include: "include", extend: "extend", neither: "neither (no relationship)" };

  var SC = [
    { base: "Book a Class", baseL: ["Book a", "Class"], other: "Verify Active Membership", otherL: ["Verify Active", "Membership"],
      kind: "include", point: "", cond: "the member is new",
      steps: ["Member picks a class session", "System checks capacity", "System records the Booking and tells the member"], hook: 0,
      why: "Every booking needs a valid membership, so Book a Class is not complete without the check, and Schedule a Personal Training Session needs the same step. Mandatory and shared is the signature of include.",
      traps: {
        extend: "As an extension the check would be skipped whenever the condition is false, and Pulse would book classes for lapsed memberships.",
        neither: "With no line, nothing guarantees the check happens, and every use case that needs it must carry its own copy of the rule."
      } },
    { base: "Book a Class", baseL: ["Book a", "Class"], other: "Join Waitlist", otherL: ["Join", "Waitlist"],
      kind: "extend", point: "class is full", cond: "the class is full",
      steps: ["Member picks a class session", "System checks capacity", "System records the Booking and tells the member"], hook: 1,
      why: "A booking with seats left never touches the waitlist. Join Waitlist adds behavior only at the extension point class is full, and Book a Class is complete without it. Optional or conditional is the signature of extend.",
      traps: {
        include: "As an include, every booking would join the waitlist, even when seats are open.",
        neither: "With no line, the base use case has no named place where waitlist behavior attaches, so the full-class case is left undefined."
      } },
    { base: "Log an Equipment Issue", baseL: ["Log an Equipment", "Issue"], other: "Update Equipment Status", otherL: ["Update Equipment", "Status"],
      kind: "extend", point: "coordinator confirms severity", cond: "the coordinator confirms the fault is severe",
      steps: ["Coordinator selects the item", "Coordinator describes the fault", "System saves the issue to the maintenance history"], hook: 1,
      why: "Logging is finished when the issue is saved. Only when the coordinator confirms severity does the status change, so the status update is conditional and the base stands alone.",
      traps: {
        include: "As an include, every logged issue would change the item's status, even a scuffed grip that needs no action.",
        neither: "With no line, nothing says when a status change belongs inside the logging flow."
      } },
    { base: "Renew Membership", baseL: ["Renew", "Membership"], other: "Process Payment", otherL: ["Process", "Payment"],
      kind: "include", point: "", cond: "the plan has a fee",
      note: "Illustrative: assumes every plan renews for a fee. Process Payment is not in the Assignment 3 list.",
      steps: ["Member chooses to renew", "System shows the renewal price", "System extends the membership end date"], hook: 1,
      why: "If every renewal charges the plan fee through the payment gateway, the step is mandatory, and Purchase Membership needs the same step. A shared, mandatory step is an include. If some renewals were free, the answer would change.",
      traps: {
        extend: "As an extension, the member could renew without paying whenever the condition is false.",
        neither: "With no line, the payment rule is copied into each membership use case and can drift apart."
      } },
    { base: "Book a Class", baseL: ["Book a", "Class"], other: "Cancel a Booking", otherL: ["Cancel a", "Booking"],
      kind: "neither", point: "", cond: "the member changes their mind",
      steps: ["Member picks a class session", "System checks capacity", "System records the Booking and tells the member"], hook: 1,
      why: "Cancelling is a separate goal with its own trigger, usually days later, and it happens in a different sitting. Coming after something in time is not a relationship. Both use cases connect to the Member and stand on their own.",
      traps: {
        include: "As an include, every booking would cancel itself as one of its own steps.",
        extend: "An extension runs inside the base flow at an extension point. Cancellation happens in another sitting, not in the middle of booking."
      } },
    { base: "Book a Class", baseL: ["Book a", "Class"], other: "Click the Book button", otherL: ["Click the", "Book button"],
      kind: "neither", point: "", cond: "the member is on a phone",
      steps: ["Member picks a class session", "System checks capacity", "System records the Booking and tells the member"], hook: 0,
      why: "A button press is a step in the main flow of Book a Class, not a goal an actor wants achieved. Write it in the use-case description and leave it off the diagram.",
      traps: {
        include: "Included behavior must be a use case worth its own name. A single click is a step inside a flow.",
        extend: "An extension is also a use case. A click is just a line in the main flow of events."
      } }
  ];

  var st = { i: 0, pick: null, cond: false, done: {}, right: 0 };
  var node = {};

  function sc() { return SC[st.i]; }

  function marker(id) {
    var defs = svg("defs", null, svg("marker", { id: id, viewBox: "0 0 12 12", refX: "11", refY: "6", markerWidth: "11", markerHeight: "11", orient: "auto" },
      svg("path", { "class": "iex-head", d: "M1 1L11 6L1 11" })));
    return defs;
  }

  function ell(g, cx, cy, rx, ry, lines, hi) {
    g.appendChild(svg("ellipse", { "class": "iex-uc" + (hi ? " iex-hi" : ""), cx: cx, cy: cy, rx: rx, ry: ry }));
    lines.forEach(function (t, k) {
      g.appendChild(svg("text", { "class": "iex-t", x: cx, y: cy + 4 + (k - (lines.length - 1) / 2) * 16, text: t }));
    });
  }

  function draw() {
    var s = sc();
    var g = ctx.clear(node.g);
    ell(g, 115, 82, 98, 32, s.baseL, true);
    ell(g, 405, 82, 98, 32, s.otherL, false);
    var id = node.mid;
    if (st.pick === "include") {
      g.appendChild(svg("path", { "class": "iex-arrow", d: "M213 82L307 82", "marker-end": "url(#" + id + ")" }));
      g.appendChild(svg("text", { "class": "iex-m", x: 260, y: 70, text: "«include»" }));
      g.appendChild(svg("text", { "class": "iex-m", x: 260, y: 104, text: "arrow points to the included use case" }));
    } else if (st.pick === "extend") {
      g.appendChild(svg("path", { "class": "iex-arrow", d: "M307 82L213 82", "marker-end": "url(#" + id + ")" }));
      g.appendChild(svg("text", { "class": "iex-m", x: 260, y: 70, text: "«extend»" }));
      g.appendChild(svg("text", { "class": "iex-m", x: 260, y: 104, text: "arrow points to the base use case" }));
      var pt = s.point || "(name the extension point)";
      g.appendChild(svg("rect", { "class": "iex-note", x: 20, y: 128, width: 190, height: 34, rx: 3 }));
      g.appendChild(svg("text", { "class": "iex-m", x: 115, y: 143, text: "extension point:" }));
      g.appendChild(svg("text", { "class": "iex-t", x: 115, y: 158, text: pt, style: "font-size:12px" }));
    } else if (st.pick === "neither") {
      g.appendChild(svg("text", { "class": "iex-m", x: 260, y: 78, text: "no line" }));
      g.appendChild(svg("text", { "class": "iex-m", x: 260, y: 96, text: "separate goals or steps" }));
    } else {
      g.appendChild(svg("text", { "class": "iex-t", x: 260, y: 88, text: "?" }));
    }
  }

  function refresh() {
    var s = sc();
    node.pick.forEach(function (b) { b.setAttribute("aria-pressed", String(st.pick === b.getAttribute("data-k"))); });
    node.condLabel.firstChild.nodeValue = "Variation is true: " + s.cond + " ";
    node.cond.checked = st.cond;
    node.noteBox.textContent = s.note || "";
    node.noteBox.style.display = s.note ? "block" : "none";
    ctx.clear(node.trace);
    node.verdict.textContent = "";
    node.verdict.className = "iex-verdict";
    node.out.textContent = "Behavior " + (st.i + 1) + " of " + SC.length + ": where does \"" + s.other + "\" belong next to \"" + s.base + "\"? Choose include, extend or neither.";
    draw();
  }

  function addLi(cls, text) { node.trace.appendChild(el("li", { "class": cls, text: text })); }

  function outcome(s, ran) {
    var expected = s.kind === "include" ? true : (s.kind === "extend" ? st.cond : false);
    if (ran === expected) return { ok: true, msg: "Matches what Pulse Fitness needs in this run." };
    return { ok: false, msg: ran ? "Wrong for this run: \"" + s.other + "\" ran when it should not have." : "Wrong for this run: \"" + s.other + "\" was skipped when it was needed." };
  }

  function run() {
    var s = sc();
    ctx.clear(node.trace);
    if (!st.pick) { node.out.textContent = "Choose include, extend or neither first, then run the base use case."; return; }
    var ran = false;
    s.steps.forEach(function (t, k) {
      addLi("", t);
      if (k === s.hook) {
        if (st.pick === "include") { ran = true; addLi("x", "Included: " + s.other + " runs every time"); }
        else if (st.pick === "extend") {
          if (st.cond) { ran = true; addLi("x", "Extension point" + (s.point ? " (" + s.point + ")" : "") + ": condition true, " + s.other + " runs"); }
          else addLi("skip", "Extension point: condition false, " + s.other + " skipped");
        } else addLi("skip", "No line drawn: " + s.other + " is not part of this flow");
      }
    });
    var o = outcome(s, ran);
    node.verdict.textContent = o.msg + " (Variation " + (st.cond ? "true" : "false") + ".)";
    node.verdict.className = "iex-verdict " + (o.ok ? "ok" : "bad");
    node.out.textContent = "Ran \"" + s.base + "\" with the variation " + (st.cond ? "true" : "false") + " under the " + LABEL[st.pick] + " reading.";
  }

  function deleteTest() {
    var s = sc(), m;
    if (s.kind === "include") m = "Delete \"" + s.other + "\": \"" + s.base + "\" now has a hole in its flow, because a step it needs is gone. The base is incomplete, which points to include.";
    else if (s.kind === "extend") m = "Delete \"" + s.other + "\": \"" + s.base + "\" still runs from start to finish and only loses an option. The base is still complete, which points to extend.";
    else m = "Delete \"" + s.other + "\": \"" + s.base + "\" is unaffected, and \"" + s.other + "\" was never part of its flow. Nothing needs to connect them.";
    node.out.textContent = m;
  }

  function check() {
    var s = sc();
    if (!st.pick) { node.out.textContent = "Choose include, extend or neither first."; return; }
    var right = st.pick === s.kind;
    if (!st.done.hasOwnProperty(st.i)) { st.done[st.i] = right; if (right) st.right++; }
    var checked = Object.keys(st.done).length;
    var msg = right ? "Correct: " + LABEL[s.kind] + ". " + s.why
      : "Not quite. " + s.traps[st.pick] + " The better reading is " + LABEL[s.kind] + ". " + s.why;
    node.out.textContent = msg;
    node.verdict.textContent = "";
    node.score.textContent = "Checked " + checked + " of " + SC.length + ", " + st.right + " right on the first try.";
  }

  function choose(k) { st.pick = k; ctx.clear(node.trace); node.verdict.textContent = ""; draw(); node.pick.forEach(function (b) { b.setAttribute("aria-pressed", String(st.pick === b.getAttribute("data-k"))); }); node.out.textContent = "Drawn as " + LABEL[k] + ". Run the base use case, apply the delete test, or check your answer."; }

  // build the interface
  var title = el("p", { "class": "widget-title", text: "Include, extend or neither?" });
  var help = el("p", { "class": "widget-help", text: "Pick how the behavior connects to the base use case. Then run it with the variation true and false, and apply the delete test." });
  node.mid = ctx.uid("iex-m");
  node.g = svg("g", null);
  var drawing = svg("svg", { "class": "iex-svg", viewBox: "0 0 520 170", role: "img", "aria-label": "Two use cases and the relationship chosen between them" }, [marker(node.mid), node.g]);
  var sel = el("select", { "aria-label": "Behavior to place" });
  SC.forEach(function (s, k) { sel.appendChild(el("option", { value: String(k), text: s.other + " with " + s.base })); });
  sel.addEventListener("change", function () { st.i = Number(sel.value) || 0; st.pick = null; st.cond = false; refresh(); });
  node.pick = ["include", "extend", "neither"].map(function (k) {
    return ctx.button(k === "neither" ? "Neither" : "«" + k + "»", function () { choose(k); }, { "aria-pressed": "false", "data-k": k });
  });
  node.cond = el("input", { type: "checkbox", "aria-label": "Variation is true" });
  node.cond.addEventListener("change", function () { st.cond = node.cond.checked; });
  node.condLabel = el("label", null, ["Variation is true: ", node.cond]);
  node.noteBox = el("p", { "class": "widget-help", style: { display: "none" } });
  node.trace = el("ol", { "class": "iex-trace", "aria-label": "Steps of the base use case" });
  node.verdict = el("div", { "class": "iex-verdict" });
  node.score = el("div", { "class": "iex-score" });
  node.out = el("div", { "class": "widget-out", "aria-live": "polite" });
  var actions = el("div", { "class": "iex-row" }, [
    ctx.button("Run the base use case", run),
    ctx.button("Apply the delete test", deleteTest),
    ctx.button("Check my answer", check),
    ctx.button("Next behavior", function () { st.i = (st.i + 1) % SC.length; st.pick = null; st.cond = false; sel.value = String(st.i); refresh(); })
  ]);
  root.appendChild(el("div", null, [
    title, help,
    el("div", { "class": "iex-row" }, [el("label", null, ["Behavior: ", sel])]),
    drawing,
    el("div", { "class": "iex-row", role: "group", "aria-label": "Draw it as" }, node.pick),
    el("div", { "class": "iex-row" }, [node.condLabel]),
    node.noteBox,
    actions, node.trace, node.verdict, node.out, node.score
  ]));
  refresh();
});
