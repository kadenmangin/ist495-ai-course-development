/* Test-type finder (IST 420, Week 14 Lecture A).
   Two modes that teach one idea: every test belongs to a level (unit, integration, system, acceptance)
   and a type within that level, and the type is chosen by two questions: what is under test, and what
   question are we asking about it. Finder mode answers those two questions and shows the type, the
   model its test plan comes from, and when to use it. Practice mode shows a Pulse Fitness testing
   situation and asks the learner to name the level and the type, then explains the answer.
   Pure teaching logic: no network, no stored data beyond a per-viewer score kept in memory. */
ISTW.register("test-type-finder", function (root, ctx) {
  var el = ctx.el;
  ctx.css("test-type-finder",
    ".ttf-tabs{display:flex;flex-wrap:wrap;gap:.4rem;margin:.4rem 0}" +
    ".ttf-tabs button[aria-pressed=true]{background:color-mix(in srgb,var(--accent) 22%,var(--surface));border-color:var(--accent);font-weight:700}" +
    ".ttf-pyr{display:grid;grid-template-columns:repeat(4,1fr);gap:.3rem;margin:.5rem 0}" +
    ".ttf-lv{border:2px solid var(--line-strong);border-radius:8px;padding:.3rem .4rem;text-align:center;font-size:.8rem;color:var(--ink-soft);background:var(--surface)}" +
    ".ttf-lv.on{border-color:var(--accent);background:color-mix(in srgb,var(--accent) 20%,var(--surface));color:var(--ink);font-weight:700}" +
    ".ttf-lv.bad{border-color:var(--incorrect)}" +
    ".ttf-row{display:flex;flex-wrap:wrap;gap:.4rem .9rem;align-items:flex-end;margin:.5rem 0}" +
    ".ttf-row label{display:flex;flex-direction:column;gap:.2rem;font-size:.84rem;color:var(--ink-soft);min-width:13rem;flex:1 1 13rem}" +
    ".ttf-row select{font:inherit;padding:.3rem .4rem;border-radius:6px;border:1px solid var(--line-strong);background:var(--surface);color:var(--ink);max-width:100%}" +
    ".ttf-card{border:1px solid var(--line-strong);border-radius:8px;padding:.5rem .8rem;margin:.5rem 0;background:var(--surface);font-size:.88rem}" +
    ".ttf-card h4{margin:0 0 .25rem;font-size:.92rem;color:var(--ink)}" +
    ".ttf-card dl{margin:0;display:grid;grid-template-columns:max-content 1fr;gap:.15rem .7rem}" +
    ".ttf-card dt{font-weight:600;color:var(--ink)}" +
    ".ttf-card dd{margin:0;color:var(--ink-soft)}" +
    ".ttf-scn{border-left:4px solid var(--accent);padding:.3rem .7rem;margin:.5rem 0;font-size:.92rem;color:var(--ink)}" +
    ".ttf-ok{color:var(--correct);font-weight:700}" +
    ".ttf-no{color:var(--incorrect);font-weight:700}" +
    ".ttf-score{font-size:.84rem;color:var(--ink-soft);margin:.3rem 0}");

  var LEVELS = [
    { id: "unit", name: "Unit", under: "One class or method on its own" },
    { id: "integration", name: "Integration", under: "Classes, screens, use cases or other systems working together" },
    { id: "system", name: "System", under: "The whole system against the business requirements" },
    { id: "acceptance", name: "Acceptance", under: "The whole system in the hands of the people who will accept it" }
  ];

  /* Types follow the textbook's four stages. `ask` is the question that picks the type. */
  var TYPES = [
    { id: "ubb", lv: "unit", name: "Black-box testing", ask: "Does the class do what its specification promises, judged only from outside?",
      src: "CRC cards, class diagram and contracts", when: "Normal unit testing",
      ex: "Call the booking-decision operation with 19, 20 and 21 existing bookings and compare the result with the contract, without reading the code." },
    { id: "uwb", lv: "unit", name: "White-box testing", ask: "Do the branches and assumptions inside a complex method hold up when we read the code?",
      src: "Method specifications", when: "When the method is complex",
      ex: "Read the waitlist-promotion method and write tests so every branch of its conditions runs at least once." },
    { id: "iui", lv: "integration", name: "User interface testing", ask: "Does every menu item, button and screen in the interface work?",
      src: "Interface design", when: "Normal integration testing",
      ex: "Walk every menu item and button of the front-desk console, top-down, and note what each one does." },
    { id: "iuc", lv: "integration", name: "Use case testing", ask: "Does each use case run correctly from start to finish, including its alternate flows?",
      src: "Use cases", when: "When the user interface is important",
      ex: "Run Check In at Front Desk: the main flow, the walk-in alternate and the frozen-membership alternate." },
    { id: "iint", lv: "integration", name: "Interaction testing", ask: "Do the classes work together as the design says, one added at a time?",
      src: "Class diagram and sequence diagram", when: "When the system processes data",
      ex: "Start with stubs, add the real Booking class, then the real ClassSession class, and rerun the Book a Class sequence after each addition." },
    { id: "isys", lv: "integration", name: "System interface testing", ask: "Does data exchanged with another system arrive and return correctly?",
      src: "Use case diagram", when: "When the system exchanges data with other systems",
      ex: "Send a renewal charge to the payment gateway test service, check the reply, and check what happens when the gateway does not answer." },
    { id: "sreq", lv: "system", name: "Requirements testing", ask: "Are the original business requirements met, and does the system resist improper actions?",
      src: "System design, unit tests and integration tests", when: "Normal system testing",
      ex: "A tester plays an uninformed user and tries to check in a Cancelled booking; the system must refuse." },
    { id: "susa", lv: "system", name: "Usability testing", ask: "How convenient is the system for its real users?",
      src: "Interface design and use cases", when: "When the user interface is important",
      ex: "Time a new part-time associate checking in a member with no coaching, and note every hesitation." },
    { id: "ssec", lv: "system", name: "Security testing", ask: "Can unauthorized people get in, and does the system recover from a disaster?",
      src: "Infrastructure design", when: "When the system is important",
      ex: "Change a booking number in a web address to try to read another member's booking, and restore the database from backup." },
    { id: "sperf", lv: "system", name: "Performance testing", ask: "Does the system hold up under high load?",
      src: "System proposal", when: "When the system is important",
      ex: "Generate a weekend-morning surge of bookings and check-ins against all four studios at once and time the responses." },
    { id: "sdoc", lv: "system", name: "Documentation testing", ask: "Are the help, procedures and tutorials accurate?",
      src: "Help system, procedures and tutorials", when: "Normal system testing",
      ex: "Follow the printed walk-in procedure step by step and confirm each screen and result matches the page." },
    { id: "aalpha", lv: "acceptance", name: "Alpha testing", ask: "Do internal users, working on test data, accept the system?",
      src: "System tests, repeated by users", when: "Normal acceptance testing",
      ex: "Front-desk associates at one studio run the earlier system tests themselves on a copy of the data." },
    { id: "abeta", lv: "acceptance", name: "Beta testing", ask: "Do real users, working with real data, accept the system?",
      src: "No scripted plan; users watch for errors and improvements", when: "When the system is important",
      ex: "Members and staff at one studio use the new system for real bookings while the team watches for problems." }
  ];

  var SCENARIOS = [
    { t: "A developer calls the booking-decision operation with 19, 20 and 21 existing bookings and compares each answer with the class contract. Nobody reads the code.", a: "ubb",
      why: "One class judged from outside against its contract is black-box unit testing." },
    { t: "A developer reads the waitlist-promotion method and writes tests so every branch of its nested conditions runs at least once.", a: "uwb",
      why: "Looking inside a single complex method is white-box unit testing." },
    { t: "A tester opens every menu item and button on the front-desk console, working from the main menu downward.", a: "iui",
      why: "Moving through each interface function is user interface testing, an integration test." },
    { t: "A tester runs Check In at Front Desk end to end, including the walk-in alternate flow.", a: "iuc",
      why: "A use case run through all its flows is use case testing." },
    { t: "The team replaces stubs with real classes one at a time, rerunning the Book a Class sequence after each addition.", a: "iint",
      why: "Adding classes in turn and comparing results with the design is interaction testing." },
    { t: "Renewal charges are sent to the payment gateway's test service, and the team also checks what PBMS does when no reply comes back.", a: "isys",
      why: "Data exchanged with another system is system interface testing." },
    { t: "A tester pretends to be a first-day associate and tries to check in a Cancelled booking. The system must refuse.", a: "sreq",
      why: "Improper actions by an uninformed user, checked against the business rules, belong to requirements testing." },
    { t: "A new part-time associate checks in members with no coaching while an analyst times each check-in and notes every hesitation.", a: "susa",
      why: "How convenient the system is to use is usability testing." },
    { t: "A tester edits a booking number in a web address to try to read another member's booking, then restores the database from backup.", a: "ssec",
      why: "Unauthorized access and disaster recovery are security testing." },
    { t: "Test software floods all four studios with a Saturday-morning surge of bookings and check-ins and records the response times.", a: "sperf",
      why: "High volumes against the whole system are performance testing." },
    { t: "An analyst follows the printed walk-in procedure card step by step and confirms each screen and result matches what the card says.", a: "sdoc",
      why: "Checking that the help and procedures are accurate is documentation testing." },
    { t: "Front-desk associates at Riverside repeat the earlier system tests themselves on a copy of Pulse data before signing off.", a: "aalpha",
      why: "Internal users repeating tests on test data is alpha testing." },
    { t: "Members and staff at one studio use the new system for their real bookings for two weeks while the team watches for errors and improvements.", a: "abeta",
      why: "Real users working with real data, without a scripted plan, is beta testing." }
  ];

  function byId(id) { for (var i = 0; i < TYPES.length; i++) if (TYPES[i].id === id) return TYPES[i]; return null; }
  function levelName(id) { for (var i = 0; i < LEVELS.length; i++) if (LEVELS[i].id === id) return LEVELS[i].name; return id; }
  function typesFor(lv) { return TYPES.filter(function (t) { return t.lv === lv; }); }
  function fill(sel, items, valueKey, textKey, placeholder) {
    ctx.clear(sel);
    if (placeholder) sel.appendChild(el("option", { value: "", text: placeholder }));
    items.forEach(function (it) { sel.appendChild(el("option", { value: it[valueKey], text: it[textKey] })); });
  }

  var mode = "finder";
  var title = el("p", { "class": "widget-title", text: "Which test is this?" });
  var help = el("p", { "class": "widget-help" });
  var out = el("div", { "class": "widget-out", "aria-live": "polite" });
  var pyr = el("div", { "class": "ttf-pyr", role: "group", "aria-label": "The four testing levels" });
  var lvEls = {};
  LEVELS.forEach(function (l) { lvEls[l.id] = el("div", { "class": "ttf-lv", text: l.name }); pyr.appendChild(lvEls[l.id]); });
  function lightLevel(id, bad) {
    LEVELS.forEach(function (l) { lvEls[l.id].setAttribute("class", "ttf-lv" + (l.id === id ? (bad ? " bad" : " on") : "")); });
  }

  var tabF = ctx.button("Finder", function () { setMode("finder"); }, { "aria-pressed": "true" });
  var tabP = ctx.button("Practice", function () { setMode("practice"); }, { "aria-pressed": "false" });
  var tabs = el("div", { "class": "ttf-tabs" }, [tabF, tabP]);

  /* ---------- finder ---------- */
  var selLevel = el("select", { id: ctx.uid("ttf-lv") });
  var selQ = el("select", { id: ctx.uid("ttf-q") });
  var finder = el("div", null, [
    el("div", { "class": "ttf-row" }, [
      el("label", null, ["1. What is under test?", selLevel]),
      el("label", null, ["2. What question are you asking?", selQ])
    ]),
    el("div", { "class": "ttf-card-slot" })
  ]);
  var slot = finder.querySelector(".ttf-card-slot");
  fill(selLevel, LEVELS, "id", "under");
  function refreshQ() {
    fill(selQ, typesFor(selLevel.value), "id", "ask");
    showFinder();
  }
  function showFinder() {
    var t = byId(selQ.value);
    ctx.clear(slot);
    if (!t) { out.textContent = "Pick what is under test."; return; }
    lightLevel(t.lv, false);
    slot.appendChild(el("div", { "class": "ttf-card" }, [
      el("h4", { text: levelName(t.lv) + " testing: " + t.name }),
      el("dl", null, [
        el("dt", { text: "Test plan comes from" }), el("dd", { text: t.src }),
        el("dt", { text: "Use it" }), el("dd", { text: t.when }),
        el("dt", { text: "Pulse Fitness example" }), el("dd", { text: t.ex })
      ])
    ]));
    out.textContent = t.name + " (" + levelName(t.lv).toLowerCase() + " level). Test plan source: " + t.src + ". Use: " + t.when.toLowerCase() + ".";
  }
  selLevel.addEventListener("change", refreshQ);
  selQ.addEventListener("change", showFinder);

  /* ---------- practice ---------- */
  var idx = 0, right = 0, tried = 0, answered = false;
  var scn = el("div", { "class": "ttf-scn" });
  var pLevel = el("select", { id: ctx.uid("ttf-pl") });
  var pType = el("select", { id: ctx.uid("ttf-pt") });
  var score = el("p", { "class": "ttf-score" });
  var checkBtn = ctx.button("Check my answer", function () { check(); });
  var nextBtn = ctx.button("Next situation", function () { idx = (idx + 1) % SCENARIOS.length; loadScenario(); });
  var practice = el("div", null, [
    scn,
    el("div", { "class": "ttf-row" }, [
      el("label", null, ["Level", pLevel]),
      el("label", null, ["Type of test", pType])
    ]),
    el("div", { "class": "widget-controls" }, [checkBtn, nextBtn]),
    score
  ]);
  fill(pLevel, LEVELS, "id", "name", "Choose a level");
  fill(pType, [], "id", "name", "Choose a level first");
  pLevel.addEventListener("change", function () {
    if (pLevel.value) fill(pType, typesFor(pLevel.value), "id", "name", "Choose a type");
    else fill(pType, [], "id", "name", "Choose a level first");
  });
  function loadScenario() {
    answered = false;
    scn.textContent = "Situation " + (idx + 1) + " of " + SCENARIOS.length + ". " + SCENARIOS[idx].t;
    pLevel.value = "";
    fill(pType, [], "id", "name", "Choose a level first");
    lightLevel(null, false);
    out.textContent = "Name the level and the type of test.";
    score.textContent = "Score: " + right + " right out of " + tried + " tried.";
  }
  function check() {
    var s = SCENARIOS[idx], want = byId(s.a);
    if (!pLevel.value || !pType.value) { out.textContent = "Choose both a level and a type first."; return; }
    var okLevel = pLevel.value === want.lv, okType = pType.value === want.id;
    if (!answered) { tried++; if (okType) right++; answered = true; }
    lightLevel(want.lv, !okLevel);
    var lead = okType ? "Correct. " : (okLevel ? "Right level, wrong type. " : "Not quite. ");
    out.textContent = lead + s.why + " This is " + levelName(want.lv).toLowerCase() + " testing, " + want.name.toLowerCase() +
      ". Its test plan comes from: " + want.src + ".";
    score.textContent = "Score: " + right + " right out of " + tried + " tried.";
  }

  function setMode(m) {
    mode = m;
    tabF.setAttribute("aria-pressed", String(m === "finder"));
    tabP.setAttribute("aria-pressed", String(m === "practice"));
    finder.style.display = m === "finder" ? "" : "none";
    practice.style.display = m === "practice" ? "" : "none";
    help.textContent = m === "finder"
      ? "Choose what is under test, then the question you are asking. The finder names the test type, where its plan comes from and when to use it."
      : "Read the Pulse Fitness situation, choose the level and the type of test, then check your answer.";
    if (m === "finder") refreshQ(); else loadScenario();
  }

  root.appendChild(el("div", null, [title, help, tabs, pyr, finder, practice, out]));
  refreshQ();
  setMode("finder");
});
