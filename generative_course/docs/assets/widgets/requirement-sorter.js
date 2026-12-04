/* Requirement sorter: classify Pulse Fitness requirement statements as functional,
   non-functional, or mixed (one statement hiding two requirements). Every answer gets
   reasoning, and vague non-functional statements get a measurable rewrite.
   Drag the card onto an answer button, or just press the button. No network. */
// HOW TO USE: the student reads one requirement statement at a time (15 in all) and presses
// Functional, Non-functional or Mixed (or drags the card onto one of those buttons). The widget
// then says whether the answer was right and why, shows a quality category or a better wording
// where relevant, and moves on with "Next statement". A row of dots tracks progress and a final
// screen lists the missed statements. The best score is remembered on the same device only
// (browser storage through the shared helper, nothing is sent anywhere).
// HOW IT REGISTERS: ISTW.register(name, function (root, ctx)) is supplied by the shared widget
// runtime, which calls the function with root (DOM node to fill) and ctx (helpers: el builds
// elements, css injects a stylesheet once, clear empties a node, button builds a button,
// store.get and store.set read and write the saved best score).
ISTW.register("requirement-sorter", function (root, ctx) {
  var el = ctx.el;
  // Inject this widget's stylesheet (rs- prefix keeps the class names unique).
  ctx.css("requirement-sorter",
    ".rs-card{border:2px solid var(--ink-soft);border-radius:10px;background:var(--surface-2);padding:.9rem 1rem;margin:.4rem 0 .8rem;font-size:1.02rem;line-height:1.45;color:var(--ink);cursor:grab}" +
    ".rs-card.rs-drag{opacity:.6}" +
    ".rs-meta{font-size:.74rem;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);margin:0 0 .25rem}" +
    ".rs-zones{display:flex;flex-wrap:wrap;gap:.5rem}" +
    ".rs-zones button{flex:1 1 9rem;min-height:2.6rem;border:2px dashed var(--line-strong);font-weight:600}" +
    ".rs-zones button.rs-over{border-color:var(--accent);background:color-mix(in srgb,var(--accent) 14%,var(--surface))}" +
    ".rs-zones button[disabled]{opacity:.55;cursor:default}" +
    ".rs-bar{height:8px;border-radius:99px;background:var(--surface-2);border:1px solid var(--line);overflow:hidden;margin:.2rem 0 .6rem}" +
    ".rs-bar span{display:block;height:100%;background:var(--accent)}" +
    ".rs-dots{display:flex;flex-wrap:wrap;gap:.25rem;margin:.2rem 0 .6rem}" +
    ".rs-dot{width:14px;height:14px;border-radius:50%;border:1.5px solid var(--ink-soft);background:var(--surface)}" +
    ".rs-dot.ok{background:var(--correct);border-color:var(--correct)}" +
    ".rs-dot.bad{background:var(--incorrect);border-color:var(--incorrect)}" +
    ".rs-dot.now{border-color:var(--accent);box-shadow:0 0 0 2px var(--accent)}" +
    ".rs-fb p{margin:.25rem 0}" +
    ".rs-fb .rs-tip{color:var(--muted);font-size:.84rem}" +
    ".rs-list{margin:.4rem 0 0;padding-left:1.1rem;font-size:.86rem}");

  // The 15 statements. t = text shown, a = correct answer (F functional, N non-functional, M mixed),
  // why = explanation, cat = quality category for non-functional items, vague = marks a statement that is too
  // vague to test, fix = a better wording for vague or mixed statements.
  var ITEMS = [
    { t: "A member can join the waitlist for a class that is full.", a: "F",
      why: "It names something a person does with the system, so it is a function. The test: could you demonstrate it by walking through a screen?" },
    { t: "Front-desk check-in, from search to confirmation, takes 5 seconds or less for 95 percent of members at peak (illustrative target).", a: "N",
      why: "It says how well check-in must perform, not what check-in is. Speed targets with a number are performance requirements.", cat: "Performance" },
    { t: "The system sends a confirmation message when a booking becomes Confirmed.", a: "F",
      why: "Sending a message in response to an event is behavior the system performs.", },
    { t: "Booking screens must meet WCAG 2.1 level AA accessibility guidelines.", a: "N",
      why: "It constrains the quality of every screen rather than adding a feature. WCAG (Web Content Accessibility Guidelines) is a published, testable standard.", cat: "Usability and accessibility" },
    { t: "An equipment coordinator can record that a treadmill is out of service and note the fault.", a: "F",
      why: "Recording a condition and a note is data the system must capture, so it is a function.", },
    { t: "Card numbers must be encrypted when stored and when sent over the network.", a: "N",
      why: "Nothing new is added for the user; the statement sets the level of protection for data the system already handles.", cat: "Security" },
    { t: "A studio manager can run a report of class fill rates for all four studios.", a: "F",
      why: "A report is an output the system must produce on request, which is a function. Note that the number of studios is data, not a quality.", },
    { t: "The system should be user-friendly.", a: "N", vague: true,
      why: "It is a quality, so it is non-functional. It is also untestable as written.",
      fix: "Rewrite with a measure, for example: a new front-desk associate completes a check-in unaided after 30 minutes of training (illustrative target)." , cat: "Usability" },
    { t: "Booking must be available 99.9 percent of the time during studio opening hours (illustrative target).", a: "N",
      why: "Availability describes how dependable the service is. A percentage over a stated period can be measured.", cat: "Reliability" },
    { t: "A member can cancel a Confirmed booking before the class starts.", a: "F",
      why: "It is an action with a rule attached (before the class starts). A business rule inside a function does not make it non-functional.", },
    { t: "The system must add the fifth studio, Northside, without redesigning the data model.", a: "N",
      why: "It limits how the system may be built so that growth stays cheap. That is scalability and maintainability, a quality of the design.", cat: "Scalability" },
    { t: "The system lets a member book a class and shows the confirmation in under 2 seconds (illustrative target).", a: "M",
      why: "Two requirements share one sentence: booking a class (function) and the 2 second response (performance). Split them so each can be tested, prioritized and traced on its own.",
      fix: "FR: the system lets a member book a class. NFR: the booking confirmation appears within 2 seconds for 95 percent of bookings." },
    { t: "Instructors can see a live roster of who is booked into each of their classes.", a: "F",
      why: "Showing a roster is information the system must contain and present. The word live hints at timeliness, but the thing required is the roster." },
    { t: "The system must work with the existing payment gateway rather than replace it.", a: "N",
      why: "It is a constraint on the solution (the technical environment) and does not describe a user task. The task that uses the gateway, charging a renewal, would be its own function.", cat: "Constraint" },
    { t: "The system sends class reminders to members, and each reminder must arrive within 1 minute of its scheduled time (illustrative target).", a: "M",
      why: "Sending reminders is a function; the 1 minute delivery window is a performance requirement. Written together, a failure of either one makes the whole statement fail and hides which part broke.",
      fix: "FR: the system sends a reminder to each member with a Confirmed booking. NFR: reminders arrive within 1 minute of their scheduled time." }
  ];
  // Button and feedback labels for each answer code.
  var LABEL = { F: "Functional", N: "Non-functional", M: "Mixed: split it" };

  // state = quiz progress (see fresh); node = references to the DOM pieces created in build().
  var state, node = {};

  // A new, empty quiz state: i = statement index, answers = the student's picks, done = finished, answered = current statement answered.
  function fresh() { return { i: 0, answers: [], done: false, answered: false }; }

  // Number of statements answered correctly so far.
  function score() { return state.answers.filter(function (x) { return x.ok; }).length; }

  // Build the static page pieces: title, help, progress dots, the statement card, three answer buttons (which also accept
  // a dragged card), and the Next and Start over buttons.
  function build() {
    ctx.clear(root);
    node.title = el("p", { "class": "widget-title", text: "Requirement sorter: Pulse Fitness" });
    node.help = el("p", { "class": "widget-help", text: "Read the statement, then press Functional, Non-functional or Mixed. You can also drag the card onto a button. Some statements hide two requirements in one sentence." });
    node.meta = el("p", { "class": "rs-meta", "aria-hidden": "true" });
    node.card = el("div", { "class": "rs-card", draggable: "true", "aria-live": "polite" });
    node.dots = el("div", { "class": "rs-dots", "aria-hidden": "true" });
    node.zones = el("div", { "class": "rs-zones", role: "group", "aria-label": "Choose a category" });
    node.btns = {};
    ["F", "N", "M"].forEach(function (k) {
      var b = ctx.button(LABEL[k], function () { answer(k); }, { "data-k": k });
      b.addEventListener("dragover", function (e) { e.preventDefault(); b.classList.add("rs-over"); });
      b.addEventListener("dragleave", function () { b.classList.remove("rs-over"); });
      b.addEventListener("drop", function (e) { e.preventDefault(); b.classList.remove("rs-over"); if (!state.answered && !state.done) answer(k); });
      node.btns[k] = b;
      node.zones.appendChild(b);
    });
    node.card.addEventListener("dragstart", function (e) {
      node.card.classList.add("rs-drag");
      // Some browsers throw if dataTransfer is unavailable; the drag still works visually, so the error is ignored.
      try { e.dataTransfer.setData("text/plain", "statement"); e.dataTransfer.effectAllowed = "move"; } catch (x) {}
    });
    node.card.addEventListener("dragend", function () { node.card.classList.remove("rs-drag"); });
    node.next = ctx.button("Next statement", function () { advance(); }, { "class": "on" });
    node.restart = ctx.button("Start over", function () { state = fresh(); render(); });
    node.controls = el("div", { "class": "widget-controls" }, [node.next, node.restart]);
    node.out = el("div", { "class": "widget-out rs-fb", "aria-live": "polite" });
    root.appendChild(el("div", null, [node.title, node.help, node.dots, node.meta, node.card, node.zones, node.controls, node.out]));
  }

  // Redraw the progress dots: green when right, red when wrong, outlined for the current statement.
  function renderDots() {
    ctx.clear(node.dots);
    ITEMS.forEach(function (_, n) {
      var cls = "rs-dot";
      if (state.answers[n]) cls += state.answers[n].ok ? " ok" : " bad";
      else if (n === state.i && !state.done) cls += " now";
      node.dots.appendChild(el("span", { "class": cls }));
    });
  }

  // Show the current statement (or the final summary when done), re-enable the answer buttons and hide Next.
  function render() {
    renderDots();
    ctx.clear(node.out);
    if (state.done) { renderSummary(); return; }
    var it = ITEMS[state.i];
    node.meta.textContent = "Statement " + (state.i + 1) + " of " + ITEMS.length;
    node.card.textContent = it.t;
    node.card.setAttribute("draggable", "true");
    ["F", "N", "M"].forEach(function (k) { node.btns[k].disabled = false; });
    node.next.style.display = "none";
    state.answered = false;
    node.out.appendChild(el("p", { "class": "rs-tip", text: "Test to apply: does the statement name something the system does or holds (functional), or how well or under what conditions it must do it (non-functional)?" }));
  }

  // Record the student's answer k (F, N or M) for the current statement, lock the buttons and show the feedback:
  // correct or not, the explanation, the quality category and a better wording if the statement has one.
  function answer(k) {
    if (state.answered || state.done) return;
    var it = ITEMS[state.i];
    var ok = k === it.a;
    state.answers[state.i] = { pick: k, ok: ok };
    state.answered = true;
    renderDots();
    ["F", "N", "M"].forEach(function (x) { node.btns[x].disabled = true; });
    node.card.setAttribute("draggable", "false");
    ctx.clear(node.out);
    var head = ok ? el("p", null, el("span", { "class": "widget-ok", text: "Correct: " + LABEL[it.a] + "." })) :
      el("p", null, [el("span", { "class": "widget-bad", text: "Not quite. " }), "You chose " + LABEL[k] + "; the best answer is ", el("b", { text: LABEL[it.a] }), "."]);
    node.out.appendChild(head);
    node.out.appendChild(el("p", { text: it.why }));
    if (it.cat) node.out.appendChild(el("p", { "class": "rs-tip", text: "Quality category: " + it.cat + "." }));
    if (it.fix) node.out.appendChild(el("p", null, [el("b", { text: "Better wording: " }), it.fix]));
    node.next.textContent = state.i === ITEMS.length - 1 ? "See results" : "Next statement";
    node.next.style.display = "";
  }

  // Next / See results: move to the following statement, or finish the quiz after the last one.
  function advance() {
    if (!state.answered) return;
    if (state.i >= ITEMS.length - 1) { state.done = true; finish(); }
    else { state.i += 1; }
    render();
  }

  // Save the score as the new best if it beats the stored best (the stored default is 0).
  function finish() {
    var best = ctx.store.get("requirement-sorter-best", 0);
    var s = score();
    if (s > best) ctx.store.set("requirement-sorter-best", s);
  }

  // Final screen: the score, the best score on this device, and the list of statements that were missed.
  function renderSummary() {
    var s = score(), n = ITEMS.length;
    node.meta.textContent = "Finished";
    node.card.textContent = "You classified " + s + " of " + n + " statements the way the notes do.";
    node.card.setAttribute("draggable", "false");
    ["F", "N", "M"].forEach(function (k) { node.btns[k].disabled = true; });
    node.next.style.display = "none";
    var missed = [];
    // n2 is used so it does not shadow the total count n above.
    state.answers.forEach(function (a, n2) { if (a && !a.ok) missed.push(n2); });
    var best = ctx.store.get("requirement-sorter-best", s);
    node.out.appendChild(el("p", null, [el("b", { text: "Score: " + s + " of " + n + ". " }), "Best on this device: " + Math.max(best, s) + "."]));
    if (!missed.length) {
      node.out.appendChild(el("p", { text: "No misses. In real elicitation you would not argue over these labels with a stakeholder; you would write the statement down and classify it afterward." }));
    } else {
      node.out.appendChild(el("p", { text: "Review these, and ask what made each one tempting:" }));
      var ul = el("ul", { "class": "rs-list" });
      missed.forEach(function (m) {
        ul.appendChild(el("li", null, [ITEMS[m].t + " ", el("b", { text: "(" + LABEL[ITEMS[m].a] + ")" })]));
      });
      node.out.appendChild(ul);
    }
    node.out.appendChild(el("p", { "class": "rs-tip", text: "Takeaway: sorting is a later, quiet step. At the gathering stage, capture the statement in the stakeholder's words, then split mixed ones and give vague qualities a number." }));
  }

  // Start the quiz.
  state = fresh();
  build();
  render();
});
