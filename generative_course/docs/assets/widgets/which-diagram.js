/* Which diagram would you draw? A Pulse Fitness question is shown; the learner picks the UML
   diagram that answers it (use case, class, activity, sequence, state machine, package,
   deployment). Feedback explains the reasoning and why the tempting choice fails, a running
   score is kept, and the end screen shows which diagrams were confused with which.
   The lesson: the question being asked chooses the diagram, not the topic. No network. */
// HOW TO USE: the student reads one of 14 Pulse Fitness questions (shown in random order) and picks the UML diagram
// that answers it, by clicking a button or pressing a number key from 1 to 7. A hint button gives a clue. After each
// answer the widget explains the reasoning and, for a wrong pick, why that diagram does not fit. The end screen shows
// the score, the best score on this device (browser storage through the shared helper) and which diagrams were
// confused with which.
// HOW IT REGISTERS: ISTW.register(name, function (root, ctx)) is supplied by the shared widget runtime, which calls
// the function with root (DOM node to fill) and ctx (helpers: el builds elements, css injects a stylesheet once,
// clear empties a node, button builds a button, store.get and store.set read and write the saved best score).
ISTW.register("which-diagram", function (root, ctx) {
  var el = ctx.el;
  // Inject this widget's stylesheet (wd- prefix keeps the class names unique).
  ctx.css("which-diagram",
    ".wd-card{border:2px solid var(--ink-soft);border-radius:10px;background:var(--surface-2);padding:.9rem 1rem;margin:.4rem 0 .8rem;font-size:1.02rem;line-height:1.45;color:var(--ink)}" +
    ".wd-meta{font-size:.74rem;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);margin:0 0 .25rem}" +
    ".wd-opts{display:grid;grid-template-columns:repeat(auto-fit,minmax(8.5rem,1fr));gap:.5rem}" +
    ".wd-opts button{min-height:2.6rem;font-weight:600}" +
    ".wd-opts button.wd-right{border-color:var(--correct);background:var(--correct-bg)}" +
    ".wd-opts button.wd-wrong{border-color:var(--incorrect);background:var(--incorrect-bg)}" +
    ".wd-opts button[disabled]{opacity:.9;cursor:default}" +
    ".wd-dots{display:flex;flex-wrap:wrap;gap:.25rem;margin:.2rem 0 .6rem}" +
    ".wd-dot{width:14px;height:14px;border-radius:50%;border:1.5px solid var(--ink-soft);background:var(--surface)}" +
    ".wd-dot.ok{background:var(--correct);border-color:var(--correct)}" +
    ".wd-dot.bad{background:var(--incorrect);border-color:var(--incorrect)}" +
    ".wd-dot.now{border-color:var(--accent);box-shadow:0 0 0 2px var(--accent)}" +
    ".wd-fb p{margin:.25rem 0}" +
    ".wd-tip{color:var(--muted);font-size:.84rem}" +
    ".wd-list{margin:.4rem 0 0;padding-left:1.1rem;font-size:.88rem}" +
    ".wd-score{font-size:.9rem;margin:.1rem 0 .5rem;color:var(--ink-soft)}");

  // The seven diagram types: k = short key, n = name, q = the kind of question that diagram answers.
  var D = [
    { k: "uc", n: "Use case", q: "what the system does for each role, seen from outside (actors, goals, include and extend)" },
    { k: "cl", n: "Class", q: "what the business keeps and how many of each (attributes, operations, multiplicity, whole and part, is-a)" },
    { k: "ac", n: "Activity", q: "the flow of work: every path, parallel steps and hand-offs between performers" },
    { k: "sq", n: "Sequence", q: "which objects send which messages, in what order, for one scenario" },
    { k: "st", n: "State machine", q: "which states one object can be in, and which events, guards and deferrals move it between them" },
    { k: "pk", n: "Package", q: "how classes are grouped into units, and which unit depends on which" },
    { k: "dp", n: "Deployment", q: "which software runs on which hardware, over which network links" }
  ];
  // Look-ups from the key: NAME gives the diagram name, ANSWERS gives the kind of question it answers.
  var NAME = {}, ANSWERS = {};
  D.forEach(function (d) { NAME[d.k] = d.n; ANSWERS[d.k] = d.q; });

  // The 14 questions: t = question text, a = key of the correct diagram, cue = hint phrase, why = reasoning shown afterwards,
  // wrong = optional explanation of why a particular tempting diagram (keyed by diagram key) is wrong.
  var S = [
    { t: "The steering group asks what a front-desk associate, an instructor and a member can each do with PBMS, and which outside system helps with payments.",
      a: "uc", cue: "who can do what with the system, seen from outside",
      why: "Actors, their goals and the system boundary are the job of a use-case diagram. It is a behavioral, black-box view: it says what the system offers each role and nothing about how.",
      wrong: { cl: "A class diagram lists Member, Booking and ClassSession and how they link. That is what the business keeps, not what each role can do.",
               ac: "An activity diagram follows one process in detail. The group has not asked about the order of any steps." } },
    { t: "A developer asks whether one Booking can belong to several ClassSessions, and how many Bookings one Member may hold.",
      a: "cl", cue: "how many of each, as a rule that always holds",
      why: "Multiplicity is structure, so the class diagram answers. Read both ends: one Member has zero or more Bookings, and each Booking belongs to exactly one ClassSession.",
      wrong: { sq: "A sequence diagram shows messages in one scenario. It cannot state a counting rule that holds in every scenario.",
               uc: "A use-case diagram names goals, not the data behind them." } },
    { t: "Studio managers want every route from choosing a class to being confirmed or waitlisted, and which steps the system can perform at the same time.",
      a: "ac", cue: "every path, with steps that can run in parallel",
      why: "Branches, a fork and join for parallel steps, and the whole flow of work are what an activity diagram is for.",
      wrong: { sq: "A sequence diagram follows one scenario between objects. Managers asked for every path of the work, not for one conversation.",
               st: "A state machine follows one object across many events. It does not lay out the flow of work inside one use case." } },
    { t: "A reviewer asks which object receives checkCapacity() in the main flow of Book a Class, and what it sends back.",
      a: "sq", cue: "which object receives which message",
      why: "Messages between named objects, in time order, are a sequence diagram. It also tests the class model: whichever class receives checkCapacity() must own that operation, and here that class is ClassSession.",
      wrong: { ac: "An activity diagram has actions, not objects exchanging messages, so it cannot say who receives the call.",
               cl: "A class diagram lists the operation but cannot show it being called during a scenario." } },
    { t: "Can a Booking that is Cancelled ever become CheckedIn, and which events are legal while a Booking is Waitlisted?",
      a: "st", cue: "which states one object can be in, and which events move it",
      why: "The legal states and events of one object over its whole life are the question a state machine answers. Cancelled is an ending state with no way out, so the answer to the first question is no.",
      wrong: { ac: "An activity diagram shows a process. It does not list the legal moves of one object across days.",
               cl: "A class diagram shows that Booking has a status attribute, not which status changes are allowed." } },
    { t: "An architect asks whether the booking rules depend on the screens, or the screens on the booking rules.",
      a: "pk", cue: "which group of classes depends on which",
      why: "Dependencies between groups of classes are drawn on a package diagram. In PBMS the interface, data and physical layers depend on the problem domain, so a new screen or database leaves the rules alone.",
      wrong: { cl: "A class diagram shows associations among domain classes. It does not show layers as units, or the direction of dependency between them.",
               dp: "A deployment diagram shows where software runs, not how code is grouped." } },
    { t: "IT asks which devices sit at the front desk, where the booking server runs, and what network link joins a studio to it.",
      a: "dp", cue: "software on hardware, over network links",
      why: "Nodes, the software placed on them and the links between them are what a deployment diagram draws. Diagrams of this kind are only previewed so far in the course.",
      wrong: { pk: "A package diagram groups classes in the design. It does not say which machine runs them.",
               uc: "Use cases say what the system does, not where it runs." } },
    { t: "After confirm(), which participant sends the notification, and does it go out before or after addBooking()?",
      a: "sq", cue: "who sends it, and in what order",
      why: "Sender, receiver and order of messages make a sequence diagram. An activity diagram could only say that the two steps are independent, by drawing a fork.",
      wrong: { ac: "An activity diagram can show the two steps as parallel, but it does not name a sender or a receiver.",
               st: "A state machine is about the Booking's status, not the messages around it." } },
    { t: "A walk-in books at the front desk. Where are the hand-offs between the member, the associate and the system?",
      a: "ac", cue: "hand-offs between performers",
      why: "Swimlanes group actions by performer, and a flow that crosses a lane boundary is a hand-off. That is an activity diagram feature.",
      wrong: { sq: "A sequence diagram shows who calls whom, but it is poor at showing a whole process with several branches.",
               uc: "A use-case diagram shows that the associate takes part in a goal, not the order of the hand-offs." } },
    { t: "A membership can be Active, Frozen or PastDue. Which requests should a Frozen membership hold on to until it can handle them?",
      a: "st", cue: "events deferred by a state",
      why: "Deferral is a state machine idea: the state lists the event with defer, and the event waits in the pool until the object reaches a state that can handle it.",
      wrong: { ac: "Activity diagrams have decisions and forks but no event pool.",
               sq: "A sequence diagram shows messages in one scenario. It cannot express an event waiting across states." } },
    { t: "Does an Equipment item own its maintenance history, and does that history survive when the item is retired?",
      a: "cl", cue: "what owns what, and how long each lives",
      why: "Whole and part, multiplicity and lifetime are class diagram questions: a plain association, aggregation or composition from Equipment to MaintenanceRecord, chosen by the lifetime test.",
      wrong: { st: "A state machine could show Equipment becoming retired, but it does not say what the equipment owns.",
               ac: "An activity diagram would show the steps of logging a fault, not who owns the records." } },
    { t: "Which behavior is mandatory on every booking, and which is added only when the class is full?",
      a: "uc", cue: "mandatory versus optional behavior of a use case",
      why: "Include (mandatory, reusable) and extend (optional, conditional) are use-case relationships. Verify Active Membership is included by Book a Class, and Join Waitlist extends it at the extension point class is full.",
      wrong: { ac: "An activity diagram would draw the class-full branch as a decision, but it would not name the reusable use case or say who wants it.",
               st: "A state machine is about one object's life, not the optional parts of a goal." } },
    { t: "Do Booking and Membership depend on each other in a loop?",
      a: "pk", cue: "a dependency cycle between groups of classes",
      why: "A cycle between units is found by reading dependency arrows on a package diagram. The repair is a one-way dependency, for example an event, which is a design decision.",
      wrong: { cl: "Associations on a class diagram look circular all the time (a Member has Bookings and a Booking has a Member) without being a design problem. A package cycle is about dependency between units.",
               sq: "A sequence diagram follows one scenario. It can hint at a loop but does not show the dependencies of the whole design." } },
    { t: "Because studio Wi-Fi is unreliable, a copy of the day's roster should live on the front-desk tablet. Which node holds it?",
      a: "dp", cue: "which node holds a piece of software",
      why: "Placing software, such as a local cache, on a particular device is a deployment decision, and a deployment diagram shows it.",
      wrong: { pk: "A package diagram would say which layer a LocalCache class belongs to, but not which device runs it.",
               cl: "A class diagram can list a LocalCache class, but it says nothing about the device it sits on." } }
  ];

  // state = the quiz progress (see fresh); node = references to the DOM pieces built in build().
  var state, node = {};

  // Return the question numbers in random order (Fisher-Yates shuffle).
  function shuffled() {
    var a = S.map(function (_, i) { return i; });
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  // A new quiz state: shuffled order, current position, answers, and flags for answered, finished and hint use.
  function fresh() { return { order: shuffled(), i: 0, picks: [], answered: false, done: false, hint: false, hinted: {} }; }
  // The question currently on screen.
  function cur() { return S[state.order[state.i]]; }
  // Number of questions answered correctly so far.
  function score() { return state.picks.filter(function (p) { return p && p.ok; }).length; }

  // Build the static page pieces: title, help text, progress dots, question card, one button per diagram, and the
  // Hint, Next and Start over buttons. Also adds the number-key shortcut (keys 1 to 7 pick a diagram unless typing in a field).
  function build() {
    ctx.clear(root);
    node.title = el("p", { "class": "widget-title", text: "Which diagram would you draw?" });
    node.help = el("p", { "class": "widget-help", text: "Read the question about Pulse Fitness and pick the UML diagram that answers it. Look for what is being asked, not for the topic. Deployment is only previewed so far, so it is the odd one out." });
    node.dots = el("div", { "class": "wd-dots", "aria-hidden": "true" });
    node.meta = el("p", { "class": "wd-meta", "aria-hidden": "true" });
    node.card = el("div", { "class": "wd-card", "aria-live": "polite" });
    node.opts = el("div", { "class": "wd-opts", role: "group", "aria-label": "Choose a diagram" });
    node.btns = {};
    D.forEach(function (d) {
      var b = ctx.button(d.n, function () { answer(d.k); }, { "data-k": d.k });
      node.btns[d.k] = b;
      node.opts.appendChild(b);
    });
    node.hintBtn = ctx.button("Hint", function () { showHint(); });
    node.next = ctx.button("Next question", function () { advance(); }, { "class": "on" });
    node.restart = ctx.button("Start over", function () { state = fresh(); render(); });
    node.controls = el("div", { "class": "widget-controls" }, [node.hintBtn, node.next, node.restart]);
    node.score = el("p", { "class": "wd-score", "aria-live": "polite" });
    node.out = el("div", { "class": "widget-out wd-fb", "aria-live": "polite" });
    root.appendChild(el("div", null, [node.title, node.help, node.dots, node.meta, node.card, node.opts, node.controls, node.score, node.out]));
    root.addEventListener("keydown", function (e) {
      if (state.answered || state.done) return;
      var n = parseInt(e.key, 10);
      if (n >= 1 && n <= D.length && e.target && e.target.tagName !== "INPUT") answer(D[n - 1].k);
    });
  }

  // Progress dots, one per question: green when right, red when wrong, outlined for the current one.
  function renderDots() {
    ctx.clear(node.dots);
    S.forEach(function (_, n) {
      var cls = "wd-dot";
      if (state.picks[n]) cls += state.picks[n].ok ? " ok" : " bad";
      else if (n === state.i && !state.done) cls += " now";
      node.dots.appendChild(el("span", { "class": cls }));
    });
  }

  // Show the current question (or the final summary when the quiz is done) and reset the buttons.
  function render() {
    renderDots();
    ctx.clear(node.out);
    D.forEach(function (d) { node.btns[d.k].className = ""; node.btns[d.k].disabled = false; });
    if (state.done) { renderSummary(); return; }
    var sc = cur();
    node.meta.textContent = "Question " + (state.i + 1) + " of " + S.length;
    node.card.textContent = sc.t;
    node.next.style.display = "none";
    node.hintBtn.style.display = "";
    node.hintBtn.disabled = false;
    node.score.textContent = "Score so far: " + score() + " of " + state.i;
    state.answered = false;
    state.hint = false;
    node.out.appendChild(el("p", { "class": "wd-tip", text: "Tip: press a number from 1 to 7, or choose a button. Ask first what the question wants to know." }));
  }

  // Hint button: shows the cue for this question and records that a hint was used.
  function showHint() {
    if (state.answered || state.done) return;
    state.hint = true;
    state.hinted[state.i] = true;
    ctx.clear(node.out);
    node.out.appendChild(el("p", null, [el("b", { text: "Hint: " }), "the question is about " + cur().cue + "."]));
    node.hintBtn.disabled = true;
  }

  // Handle the pick of diagram k: record whether it is right, colour the buttons, explain the answer and show Next.
  function answer(k) {
    if (state.answered || state.done) return;
    var sc = cur();
    var ok = k === sc.a;
    state.picks[state.i] = { pick: k, ok: ok, sc: state.order[state.i], hinted: !!state.hinted[state.i] };
    state.answered = true;
    renderDots();
    D.forEach(function (d) {
      node.btns[d.k].disabled = true;
      if (d.k === sc.a) node.btns[d.k].className = "wd-right";
      else if (d.k === k) node.btns[d.k].className = "wd-wrong";
    });
    node.hintBtn.style.display = "none";
    ctx.clear(node.out);
    if (ok) {
      node.out.appendChild(el("p", null, el("span", { "class": "widget-ok", text: "Correct: " + NAME[sc.a] + " diagram." })));
    } else {
      node.out.appendChild(el("p", null, [el("span", { "class": "widget-bad", text: "Not quite. " }),
        "You chose " + NAME[k] + ", which answers " + ANSWERS[k] + ". The question here is about " + sc.cue + ", so the answer is the ",
        el("b", { text: NAME[sc.a] + " diagram" }), "."]));
      if (sc.wrong && sc.wrong[k]) node.out.appendChild(el("p", { text: "Why not " + NAME[k] + ": " + sc.wrong[k] }));
    }
    node.out.appendChild(el("p", { text: "Reasoning: " + sc.why }));
    node.score.textContent = "Score so far: " + score() + " of " + (state.i + 1);
    node.next.textContent = state.i === S.length - 1 ? "See results" : "Next question";
    node.next.style.display = "";
  }

  // Next question or See results; after the last question the best score is saved.
  function advance() {
    if (!state.answered) return;
    if (state.i >= S.length - 1) { state.done = true; finish(); }
    else { state.i += 1; }
    render();
  }

  // Save the score as the new best if it beats the stored best (the stored default is 0).
  function finish() {
    var s = score();
    var best = ctx.store.get("which-diagram-best", 0);
    if (s > best) ctx.store.set("which-diagram-best", s);
  }

  // Final screen: score, hint-free count, best on this device, and a tally of mix-ups such as 'Class for Sequence'.
  function renderSummary() {
    var s = score(), n = S.length;
    var unaided = state.picks.filter(function (p) { return p && p.ok && !p.hinted; }).length;
    node.meta.textContent = "Finished";
    node.card.textContent = "You chose the diagram the question calls for in " + s + " of " + n + " scenarios, " + unaided + " without a hint.";
    D.forEach(function (d) { node.btns[d.k].disabled = true; });
    node.next.style.display = "none";
    node.hintBtn.style.display = "none";
    node.score.textContent = "Score: " + s + " of " + n;
    var best = ctx.store.get("which-diagram-best", s);
    node.out.appendChild(el("p", null, [el("b", { text: "Best on this device: " + Math.max(best, s) + " of " + n + ". " })]));
    // conf counts each mix-up kind (picked diagram for correct diagram) so repeated confusions are grouped.
    var conf = {};
    state.picks.forEach(function (p) {
      if (p && !p.ok) {
        var key = NAME[p.pick] + " for " + NAME[S[p.sc].a];
        conf[key] = (conf[key] || 0) + 1;
      }
    });
    var keys = Object.keys(conf);
    if (!keys.length) {
      node.out.appendChild(el("p", { text: "No mix-ups. On the exam the same skill shows up as a short scenario and a choice of diagrams: name the question first, then the diagram." }));
    } else {
      node.out.appendChild(el("p", { text: "Your mix-ups, and what to practice:" }));
      var ul = el("ul", { "class": "wd-list" });
      keys.forEach(function (key) { ul.appendChild(el("li", { text: key + (conf[key] > 1 ? " (" + conf[key] + " times)" : "") })); });
      node.out.appendChild(ul);
    }
    node.out.appendChild(el("p", { "class": "wd-tip", text: "Takeaway: activity answers what happens and who does it; sequence answers who sends what to whom and in what order; state machine answers what one object can become; class answers what is kept and how many." }));
    // window.ISTW_PLAN is an optional course-plan object set by the host page; when it names a midterm week the end screen mentions it.
    // Nothing is shown if it is absent.
    var plan = window.ISTW_PLAN;
    if (plan && plan.midterm_week) {
      node.out.appendChild(el("p", { "class": "wd-tip", text: "The midterm is in Week " + plan.midterm_week + ". See the exam page for its format and rules." }));
    }
  }

  // Start the quiz.
  state = fresh();
  build();
  render();
});
