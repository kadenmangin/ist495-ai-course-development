/* which-diagram: a Pulse Fitness quiz on choosing the right model.
   Each scenario asks one question about the system; the learner picks the diagram that answers it.
   First attempt counts toward the score; a wrong pick explains what that diagram does answer. */
ISTW.register("which-diagram", function (root, ctx) {
  var el = ctx.el;
  ctx.css("which-diagram",
    ".wd-card{border:1px solid var(--ink-soft);border-radius:8px;padding:.7rem .8rem;background:var(--surface-2);margin:.5rem 0}" +
    ".wd-card p{margin:0}" +
    ".wd-opts{display:flex;flex-wrap:wrap;gap:.4rem;margin:.5rem 0}" +
    ".wd-opts button{flex:1 1 9rem;min-height:2.4rem}" +
    ".wd-opts button.wd-right{border-color:var(--correct);background:color-mix(in srgb,var(--correct) 18%,var(--surface))}" +
    ".wd-opts button.wd-wrong{border-color:var(--incorrect);background:color-mix(in srgb,var(--incorrect) 14%,var(--surface))}" +
    ".wd-meta{display:flex;flex-wrap:wrap;gap:.6rem;align-items:center;justify-content:space-between}" +
    ".wd-tag{font-size:.8em;opacity:.8}" +
    ".wd-score{font-weight:600}");

  var OPTS = [
    { id: "usecase", label: "Use-case diagram", does: "shows who uses the system and for what goal, seen from outside" },
    { id: "class", label: "Class diagram", does: "shows what things the system knows about and how they are linked" },
    { id: "activity", label: "Activity diagram", does: "shows the order of work, with decisions, parallel steps and who does each step" },
    { id: "sequence", label: "Sequence diagram", does: "shows the messages that pass between parties in time order for one scenario" },
    { id: "state", label: "State machine diagram", does: "shows the conditions one object passes through, and the events and guards that move it" },
    { id: "package", label: "Package diagram", does: "shows groups of classes, their layers and which group depends on which" }
  ];
  var BY = {};
  OPTS.forEach(function (o) { BY[o.id] = o; });

  var S = [
    { t: "Renee wants a single page showing what a member, an instructor and a front-desk associate can each do with PBMS.", a: "usecase", hard: false,
      cue: "Cue: who does what with the system, from outside.",
      why: "The question is about actors and goals at the system boundary. That is the use-case diagram." },
    { t: "A teammate asks how many Bookings one ClassSession may hold, and whether a Booking can exist without a ClassSession.", a: "class", hard: false,
      cue: "Cue: how many, and what depends on what existing.",
      why: "Counting objects at each end of a link is multiplicity, and that lives on the class diagram." },
    { t: "Show the steps from choosing a class to confirmation, with a branch when the class is full.", a: "activity", hard: false,
      cue: "Cue: steps, in order, with a branch.",
      why: "Order of work with a decision is an activity diagram. The full-class branch is a guarded flow.",
      near: { sequence: "A sequence diagram would show who sends which message, not the order of the whole process with its branch." } },
    { t: "Show which messages the check-in console, the booking service and the Booking object exchange when an associate checks a member in.", a: "sequence", hard: false,
      cue: "Cue: messages between named participants.",
      why: "Messages between participants in time order for one scenario is the sequence diagram." },
    { t: "A studio manager asks whether a booking that was Cancelled can ever become CheckedIn.", a: "state", hard: false,
      cue: "Cue: one object, its status, what can follow what.",
      why: "The question is about legal moves between statuses of one object. Cancelled has no outgoing transition in the Booking machine, so the answer is no.",
      near: { class: "A class diagram can hold a status attribute, but it cannot say which status may follow which." } },
    { t: "Decide where NotificationGateway belongs and whether the Booking class may depend on it.", a: "package", hard: false,
      cue: "Cue: where it belongs, and who may depend on whom.",
      why: "Layers and dependency direction are shown on a package diagram. NotificationGateway sits in the physical architecture layer, and domain classes should not point at it." },
    { t: "When a class ends, the roster is closed and no-shows are flagged at the same time, and both must finish before the utilization report runs.", a: "activity", hard: true,
      cue: "Cue: at the same time, then wait for both.",
      why: "Parallel work that must all finish before the next step is a fork and a join, which are activity diagram nodes.",
      near: { state: "States describe one object's condition. Here the point is parallel steps in a process, not a lifecycle." } },
    { t: "Document that a Frozen membership ignores a tier-change request until it is unfrozen, then handles it.", a: "state", hard: true,
      cue: "Cue: an object that holds a request until its condition changes.",
      why: "Holding an event until a later state can handle it is a deferred event, a state machine feature.",
      near: { activity: "An activity diagram follows work through a process. It has no notion of an object deferring an event." } },
    { t: "Show that Join Waitlist is optional behavior added to Book a Class, while Verify Active Membership happens every time.", a: "usecase", hard: true,
      cue: "Cue: optional versus every time between two goals.",
      why: "Include (every time) and extend (only when a condition holds) are use-case relationships.",
      near: { activity: "The activity diagram of Book a Class would show the same steps, but include and extend are relationships between use cases, drawn on the use-case diagram." } },
    { t: "Show that Instructor and PersonalTrainer are both kinds of StaffMember and share its attributes.", a: "class", hard: true,
      cue: "Cue: is a kind of, shared attributes.",
      why: "Generalization with shared attributes in the superclass is class diagram notation: a hollow triangle at StaffMember.",
      near: { usecase: "Use-case diagrams can generalize actors, but the question is about the data the two roles share, which is structure." } },
    { t: "Explain who calls whom when a member books a full class: the app asks the booking service, which asks the ClassSession whether it has space, and a reply comes back.", a: "sequence", hard: true,
      cue: "Cue: calls and replies between named parties.",
      why: "Calls and replies in order between participants is a sequence diagram, even though a full class adds an alt fragment.",
      near: { activity: "The branch for a full class is present, but the question asks who calls whom, which is a message question." } },
    { t: "Show who does each step of reporting a broken treadmill: the coordinator logs it, the system notifies the manager, the manager decides.", a: "activity", hard: true,
      cue: "Cue: who does each step, in order.",
      why: "Steps in order grouped by who performs them is an activity diagram with swimlanes.",
      near: { sequence: "A sequence diagram shows messages between parties, but swimlanes show responsibility for steps in a process." } },
    { t: "List what a PersonalTrainingSession must know: its scheduled time, its status, its trainer and its member.", a: "class", hard: false,
      cue: "Cue: what it knows, and what it is linked to.",
      why: "Attributes plus links to the trainer and member classes are class diagram content." },
    { t: "Show the life of a Membership from Pending to Active to Frozen to Cancelled, and the events that move it.", a: "state", hard: false,
      cue: "Cue: a life, with events.",
      why: "One object, several named conditions, and events that move it between them: a state machine diagram.",
      near: { class: "Membership has a status attribute, but the attribute does not say which events change it." } },
    { t: "Show that the payment gateway takes part in buying a membership but sits outside PBMS.", a: "usecase", hard: true,
      cue: "Cue: an outside party, and the system boundary.",
      why: "An outside system that takes part in a goal is a supporting actor, drawn outside the boundary of a use-case diagram.",
      near: { sequence: "A sequence diagram could include the gateway as a participant, but showing it as outside the system boundary is a use-case idea." } },
    { t: "Decide which classes belong in the data management layer and which stay in the problem domain.", a: "package", hard: false,
      cue: "Cue: which group, which layer.",
      why: "Grouping classes into layers is package diagram work. Repositories go to data management; Booking and Member stay in the problem domain." }
  ];

  var st = { order: [], pos: 0, solved: false, firstTry: true, hinted: false, score: 0, asked: 0, filter: "all" };

  function build() {
    var pool = [];
    S.forEach(function (s, i) { if (st.filter === "all" || (st.filter === "hard" && s.hard) || (st.filter === "clear" && !s.hard)) pool.push(i); });
    for (var i = pool.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)); var t = pool[i]; pool[i] = pool[j]; pool[j] = t;
    }
    st.order = pool; st.pos = 0;
  }

  var title = el("p", { "class": "widget-title", text: "Which diagram would you draw?" });
  var help = el("p", { "class": "widget-help", text: "Read the Pulse Fitness question, then press the diagram that answers it. Your first pick counts toward the score." });
  var sel = el("select", { "aria-label": "Which scenarios to practice" }, [
    el("option", { value: "all", text: "All scenarios" }),
    el("option", { value: "clear", text: "Clear-cut scenarios" }),
    el("option", { value: "hard", text: "Tricky: two diagrams look plausible" })
  ]);
  var tag = el("span", { "class": "wd-tag" });
  var score = el("span", { "class": "wd-score" });
  var q = el("p", { "class": "wd-q" });
  var card = el("div", { "class": "wd-card" }, q);
  var btns = {};
  var optRow = el("div", { "class": "wd-opts", role: "group", "aria-label": "Diagram choices" });
  OPTS.forEach(function (o) {
    var b = ctx.button(o.label, function () { pick(o.id); });
    btns[o.id] = b; optRow.appendChild(b);
  });
  var out = el("div", { "class": "widget-out", "aria-live": "polite" });
  var hintBtn = ctx.button("Show the cue", function () {
    st.hinted = true; out.textContent = cur().cue;
  });
  var nextBtn = ctx.button("Next scenario", function () { next(); });
  var resetBtn = ctx.button("Restart and reshuffle", function () {
    st.score = 0; st.asked = 0; build(); show();
  });
  var ref = el("details", null, [
    el("summary", { text: "What each diagram answers" }),
    el("ul", null, OPTS.map(function (o) { return el("li", { text: o.label + ": " + o.does + "." }); }))
  ]);

  function cur() { return S[st.order[st.pos % st.order.length]]; }

  function show() {
    var s = cur();
    st.solved = false; st.firstTry = true; st.hinted = false;
    q.textContent = s.t;
    tag.textContent = s.hard ? "Tricky" : "Clear-cut";
    OPTS.forEach(function (o) { btns[o.id].className = ""; btns[o.id].removeAttribute("aria-pressed"); });
    nextBtn.disabled = true;
    updateScore();
    out.textContent = "Scenario " + ((st.pos % st.order.length) + 1) + " of " + st.order.length + ". Choose a diagram.";
  }

  function updateScore() {
    score.textContent = "Score: " + st.score + " of " + st.asked + " on first try";
    var best = ctx.store.get("which-diagram-best", 0);
    if (st.score > best) ctx.store.set("which-diagram-best", st.score);
  }

  function pick(id) {
    var s = cur();
    if (st.solved) return;
    if (id === s.a) {
      st.solved = true;
      if (st.firstTry) { st.score++; st.asked++; }
      btns[id].className = "wd-right"; btns[id].setAttribute("aria-pressed", "true");
      nextBtn.disabled = false;
      updateScore();
      out.textContent = (st.firstTry ? "Correct on the first try. " : "Correct. ") + BY[id].label + ": " + s.why;
    } else {
      if (st.firstTry) { st.asked++; st.firstTry = false; }
      btns[id].className = "wd-wrong"; btns[id].setAttribute("aria-pressed", "true");
      updateScore();
      var extra = (s.near && s.near[id]) ? s.near[id] : "A " + BY[id].label.toLowerCase() + " " + BY[id].does + ". That is not what this question asks.";
      out.textContent = "Not that one. " + extra + " Try again, or press Show the cue.";
    }
  }

  function next() {
    st.pos++;
    if (st.pos >= st.order.length) { build(); }
    show();
  }

  sel.addEventListener("change", function () {
    st.filter = sel.value; st.score = 0; st.asked = 0; build(); show();
  });

  root.appendChild(el("div", null, [
    title, help,
    el("div", { "class": "wd-meta" }, [el("label", null, ["Practice set ", sel]), tag, score]),
    card, optRow,
    el("div", { "class": "widget-controls" }, [hintBtn, nextBtn, resetBtn]),
    out, ref
  ]));
  build();
  show();
});
