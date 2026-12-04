/* UI audit (IST 420, Week 12 Lecture A).
   Two tabs on one idea: an interface can be judged against named criteria, and each defect belongs to one of them.
     1. Audit a screen: a draft Pulse Fitness "Book a Class" screen with eleven defects. Pick a defect, choose the
        principle or area it breaks (six principles plus navigation, input and output design), read the reasoning,
        then switch to the revised screen and watch the audit sheet scores move.
     2. Validation checks: type a value into a Pulse Fitness form field and see which of the five checks
        (completeness, format, range, consistency, database) pass, fail or are skipped, with the message the
        member should see and the weak message to avoid.
   Scores on the audit sheet are a teaching device (a fixed deduction per defect), not a measurement. The dates,
   registered emails and the class capacity limit in the validation tab are illustrative assumptions for the
   exercise, not facts from the case packet. No schedule facts live in this file. */
// HOW TO USE: on the "Audit a screen" tab the student clicks one of eleven numbered zones of a draft Pulse Fitness
// "Book a Class" screen, picks the principle or area that the defect breaks from a menu, and reads feedback
// (best fit, defensible, or not the best fit) with the reasoning. A table of audit scores per area updates, and the
// "Revised screen" button shows the fixed screen with better scores. On the "Validation checks" tab the student
// chooses a form field, types a value and presses Check: five checks run in order, stopping at the first failure,
// and the widget shows the message the member should see and a weak message to avoid. Example buttons load a value
// that fails each check.
// HOW IT REGISTERS: ISTW.register(name, function (root, ctx)) is supplied by the shared widget runtime, which calls
// the function with root (DOM node to fill) and ctx (helpers: el builds elements, css injects a stylesheet once,
// uid makes unique ids, clear empties a node, button builds a button).
ISTW.register("ui-audit", function (root, ctx) {
  var el = ctx.el;

  // Inject this widget's stylesheet (ua- prefix keeps the class names unique).
  ctx.css("ui-audit",
    ".ua-tabs{display:flex;flex-wrap:wrap;gap:.35rem;margin:.2rem 0 .8rem}" +
    ".ua-tabs button[aria-pressed=true],.ua-ver button[aria-pressed=true]{background:var(--accent);color:var(--accent-ink);border-color:var(--accent)}" +
    ".ua-ver{display:flex;flex-wrap:wrap;gap:.35rem;align-items:center;margin:.3rem 0 .6rem}" +
    ".ua-cols{display:flex;flex-wrap:wrap;gap:.8rem;align-items:flex-start}" +
    ".ua-screen{flex:1 1 17rem;min-width:0;border:2px solid var(--line-strong);border-radius:12px;background:var(--surface);padding:.5rem;display:flex;flex-direction:column;gap:.35rem}" +
    ".ua-zone{display:flex;gap:.5rem;align-items:flex-start;text-align:left;width:100%;border:1px solid var(--line);border-radius:8px;background:var(--surface-2);color:var(--ink);padding:.4rem .55rem;font-size:.82rem;line-height:1.35;cursor:pointer}" +
    ".ua-zone .ua-n{flex:0 0 auto;min-width:1.5rem;height:1.5rem;border-radius:50%;background:var(--ink-soft);color:var(--surface);font-weight:700;font-size:.78rem;display:inline-flex;align-items:center;justify-content:center}" +
    ".ua-zone[aria-pressed=true]{border-color:var(--accent);outline:2px solid var(--accent)}" +
    ".ua-zone.ua-right .ua-n{background:var(--correct)}" +
    ".ua-zone.ua-part .ua-n{background:var(--partial)}" +
    ".ua-zone.ua-wrong .ua-n{background:var(--incorrect)}" +
    ".ua-zone.ua-fixed{background:var(--correct-bg);border-color:var(--correct)}" +
    ".ua-side{flex:1 1 15rem;min-width:0}" +
    ".ua-panel{border:1px solid var(--line);border-radius:8px;background:var(--surface-2);padding:.55rem .7rem;font-size:.86rem;margin:0 0 .6rem}" +
    ".ua-panel label{display:block;font-size:.8rem;color:var(--ink-soft);margin:.5rem 0 .2rem}" +
    ".ua-panel select,.ua-form select,.ua-form input[type=text]{max-width:100%;font-size:.86rem}" +
    ".ua-fb{margin:.45rem 0 0;font-size:.84rem}" +
    ".ua-good{color:var(--correct);font-weight:600}" +
    ".ua-meh{color:var(--partial);font-weight:600}" +
    ".ua-bad{color:var(--incorrect);font-weight:600}" +
    ".ua-sheet{width:100%;border-collapse:collapse;font-size:.8rem}" +
    ".ua-sheet th,.ua-sheet td{border:1px solid var(--line);padding:.25rem .4rem;text-align:left;vertical-align:middle}" +
    ".ua-sheet th{background:var(--surface-2);font-weight:600}" +
    ".ua-bar{display:block;height:.55rem;border-radius:3px;background:var(--accent);min-width:2px}" +
    ".ua-barbg{display:block;background:var(--line);border-radius:3px;width:100%}" +
    ".ua-note{font-size:.78rem;color:var(--muted);margin:.35rem 0}" +
    ".ua-form{display:flex;flex-wrap:wrap;gap:.5rem .8rem;align-items:flex-end;margin:.4rem 0}" +
    ".ua-form label{display:flex;flex-direction:column;gap:.2rem;font-size:.8rem;color:var(--ink-soft)}" +
    ".ua-ctx{border:1px dashed var(--line-strong);border-radius:8px;padding:.45rem .65rem;font-size:.8rem;color:var(--ink-soft);margin:.4rem 0}" +
    ".ua-chk{width:100%;border-collapse:collapse;font-size:.82rem;margin:.4rem 0}" +
    ".ua-chk th,.ua-chk td{border:1px solid var(--line);padding:.3rem .45rem;text-align:left;vertical-align:top}" +
    ".ua-chk th{background:var(--surface-2);font-weight:600}" +
    ".ua-pill{display:inline-block;border-radius:99px;padding:0 .5rem;font-size:.74rem;font-weight:700;border:1px solid var(--line-strong)}" +
    ".ua-pill.pass{color:var(--correct);border-color:var(--correct);background:var(--correct-bg)}" +
    ".ua-pill.fail{color:var(--incorrect);border-color:var(--incorrect);background:var(--incorrect-bg)}" +
    ".ua-pill.skip{color:var(--muted)}" +
    ".ua-quote{border-left:3px solid var(--accent);padding:.2rem .6rem;margin:.4rem 0;font-size:.86rem}" +
    ".ua-quote.weak{border-left-color:var(--incorrect)}");

  // Data for the audit tab.
  /* ================================================================ data */
  // The nine areas a defect can be assigned to (six interface-design principles plus navigation, input and output design).
  var AREAS = [
    { id: "layout", name: "Layout" },
    { id: "aware", name: "Content awareness" },
    { id: "aesth", name: "Aesthetics" },
    { id: "ux", name: "User experience" },
    { id: "cons", name: "Consistency" },
    { id: "effort", name: "Minimal user effort" },
    { id: "nav", name: "Navigation design" },
    { id: "input", name: "Input design" },
    { id: "output", name: "Output design" }
  ];
  // Display name of an area id (the id itself if unknown).
  function areaName(id) { for (var i = 0; i < AREAS.length; i++) if (AREAS[i].id === id) return AREAS[i].name; return id; }

  // area: the best answer; also: other defensible answers (partial credit).
  // draft/revised: what the screen zone shows in each version.
  /* area: the best answer; also: other defensible answers (partial credit).
     draft/revised: what the screen zone shows in each version. */
  var ZONES = [
    { id: 1, area: "layout", also: ["cons"],
      draft: "Top of the screen: a promotional banner and the member's name. The menu links (Schedule, My Stuff, Acct) sit in a footer under the list.",
      revised: "Top: the menu (Classes, My bookings, Membership, Profile). Middle: the class list. Bottom: a status line. The promotion moved to the home screen.",
      why: "The three-area layout puts navigation at the top, status at the bottom and the work in the middle, in the same places on every screen. Here the menu has wandered into the footer and a banner has taken its place, so users have to hunt." },
    { id: 2, area: "aware", also: ["layout"],
      draft: "The title reads just \"Schedule\". Nothing says which studio, which week or which filters are active.",
      revised: "The title reads \"Classes > Riverside > This week\" and each active filter shows as a removable chip.",
      why: "Content awareness means users always know where they are and what is being shown. A member who cannot tell whether the list covers all four studios may book the wrong location." },
    { id: 3, area: "aesth", also: ["aware"],
      draft: "Class rows use light grey 10-pixel text on a grey background, five different type sizes, and rows touching each other. A full class is shown only by turning its row red.",
      revised: "Rows have space between them, body text is a comfortable size with strong contrast, and a full class says \"Full\" in words as well as colour.",
      why: "Aesthetics is about a functional, inviting look: white space, restrained colour and legible type. Colour alone also fails members who cannot tell red from green, so the state must be written as well as coloured." },
    { id: 4, area: "ux", also: ["effort"],
      draft: "A regular who books Tuesday 6 a.m. cycling every week must find it again each time. A first-time member sees \"Seats 0/20\" with no explanation.",
      revised: "My bookings offers \"Book again\" for regulars. The list says \"0 seats left\" and a one-line help note explains the waitlist for newcomers.",
      why: "User experience covers two audiences: novices care about ease of learning and experts about ease of use. The draft serves neither: no shortcut for the expert and no explanation for the novice." },
    { id: 5, area: "cons", also: [],
      draft: "The list button says \"Reserve\", the detail page says \"Book\", and cancelling is called \"Release\". A confirmed booking shows as \"Held\".",
      revised: "One vocabulary everywhere: Book, Cancel booking, Confirmed, Waitlisted, Checked in. The words match the Booking states in the analysis model.",
      why: "Consistency lets users predict what will happen. Three words for one action make members wonder whether they are different actions, and a status word that does not match the booking states splits the team's own language in two." },
    { id: 6, area: "effort", also: ["nav"],
      draft: "To book, the member opens Schedule, opens Studios, picks a studio, types a class code, presses Search, then presses Book: six steps, although the app already knows the member's home studio.",
      revised: "The screen opens on the member's home studio, and one tap on a row's Book button does the job: three clicks from Home.",
      why: "Minimal user effort means the fewest clicks and keystrokes to finish the task. Six steps, one of them retyping what the system could fill in, is far over a three-click rule of thumb." },
    { id: 7, area: "input", also: ["effort"],
      draft: "A \"Class code\" box expects the member to type something like CYC-0600-RS exactly. There is no list to pick from.",
      revised: "Members choose the class from the list. No code is typed, so there is nothing to mistype.",
      why: "Input design favours selecting over typing and recognising over recalling. A selection control cannot hold a malformed value, which removes a whole class of errors before any validation runs." },
    { id: 8, area: "nav", also: ["input"],
      draft: "Book stays enabled on a full HIIT class. Tapping it opens a dialog titled \"Error 409\" with a single OK button.",
      revised: "On a full class, \"Join Waitlist\" replaces Book. The member cannot start an action that is bound to fail.",
      why: "The first navigation principle is to prevent mistakes. Leaving a doomed button live and then explaining the failure is the weaker design; replacing it with the action that works is the stronger one." },
    { id: 9, area: "nav", also: ["output"],
      draft: "\"Release\" cancels the booking at once. There is no confirmation and no way back, and the seat goes to the next person on the waitlist.",
      revised: "\"Cancel booking\" asks: \"Cancel Tue 6:00 am Cycling? Your seat passes to the waitlist.\" with Keep and Cancel booking buttons.",
      why: "The second navigation principle is to simplify recovery from mistakes. An action that cannot be undone needs a confirmation that names its consequence before it happens." },
    { id: 10, area: "input", also: ["output", "nav"],
      draft: "A \"Bring a friend\" email box says only \"Invalid\" after Submit and clears what the member typed.",
      revised: "The box shows the rule up front, checks as the member leaves the field, and says: \"Enter an email like name@example.com.\" The typed text stays.",
      why: "An input control must validate what it accepts, and its message must say what is wrong and how to fix it. Discarding the member's typing makes the correction cost more than the original entry." },
    { id: 11, area: "output", also: ["aware"],
      draft: "After booking, the screen says: \"Booking 48213 processed, status 2.\"",
      revised: "\"You're booked: Cycling, Tue 6:00 am, Riverside. You can cancel until class starts.\"",
      why: "Output design starts from how the output will be used. The member needs to know what is booked, when and where, and what they can do next. An internal id and a status code serve the database, not the reader." }
  ];

  // Teaching scoring: each area starts at 10. In the draft, each defect costs 4 points if the area has one defect and 3 points
  // if it has two (or any other number); in the revised screen each defect costs only 1 point.
  var PENALTY_DRAFT = { 1: 4, 2: 3 };   /* deduction per defect when an area has 1 or 2 defects */
  var PENALTY_REVISED = 1;

  // Score out of 10 for an area in the draft or revised version, never below 0.
  function areaScore(areaId, version) {
    var n = 0;
    ZONES.forEach(function (z) { if (z.area === areaId) n++; });
    if (version === "revised") return Math.max(0, 10 - n * PENALTY_REVISED);
    return Math.max(0, 10 - n * (PENALTY_DRAFT[n] || 3));
  }

  // Data and rules for the validation tab.
  /* ----------------------------------------------------------- validation */
  var TODAY = "2026-03-10";           /* illustrative "today" for the exercise */
  var FREEZE_START = "2026-04-01";    /* illustrative freeze start */
  var REGISTERED = ["amira.khan@example.com", "jon.reyes@example.com"];
  var CAP_MIN = 1, CAP_MAX = 40;      /* illustrative assumption */
  // The five checks in the order they run, and where each one can run (browser, server or both).
  var CHECKS = [
    { id: "complete", name: "Completeness", where: "Browser, then server" },
    { id: "format", name: "Format", where: "Browser, then server" },
    { id: "range", name: "Range", where: "Browser, then server" },
    { id: "consist", name: "Consistency", where: "Server (needs other fields)" },
    { id: "db", name: "Database", where: "Server (needs stored data)" }
  ];

  // True when s looks like YYYY-MM-DD and is a real calendar date (rejects 2026-02-30, for example). The regular expression
  // only checks the shape; the Date round trip catches impossible days and months.
  function validDate(s) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
    if (!m) return false;
    var d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
    return d.getUTCFullYear() === +m[1] && d.getUTCMonth() === +m[2] - 1 && d.getUTCDate() === +m[3];
  }

  // each rule returns { result: "pass"|"fail"|"na", msg: "..." }
  /* each rule returns { result: "pass"|"fail"|"na", msg: "..." } */
  // The six form fields. required = whether blank is allowed, sample = value loaded by default, weak = the unhelpful message
  // to avoid, rules = one function per check that returns ok(), bad(message) or na() (check does not apply to this field).
  var FIELDS = [
    { id: "email", label: "Email (sign-up form)", required: true, sample: "kai.lee@example.com",
      weak: "Invalid input",
      rules: {
        complete: function (v) { return v ? ok() : bad("Enter your email address so we can send your confirmation."); },
        // Format check for email: something, an at sign, something, a dot, then something, with no spaces.
        format: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? ok() : bad("Enter an email like name@example.com. Yours is missing the @ sign or the domain."); },
        range: na, consist: na,
        db: function (v) { return REGISTERED.indexOf(v.toLowerCase()) < 0 ? ok() : bad("That email already has a Pulse account. Sign in, or use Forgot password."); }
      } },
    { id: "start", label: "Start date (sign-up form)", required: true, sample: "2026-03-15",
      weak: "Bad date",
      rules: {
        complete: function (v) { return v ? ok() : bad("Choose the date your membership should start."); },
        format: function (v) { return validDate(v) ? ok() : bad("Enter the date as YYYY-MM-DD, for example 2026-03-15."); },
        range: function (v) { return v >= TODAY ? ok() : bad("Start date can't be in the past. Choose " + TODAY + " or later."); },
        consist: na, db: na
      } },
    { id: "tier", label: "Membership tier (sign-up form)", required: true, sample: "Premium",
      weak: "Error",
      rules: {
        complete: function (v) { return v ? ok() : bad("Select a membership tier: Basic, Premium or Elite."); },
        format: na,
        range: function (v) { return ["Basic", "Premium", "Elite"].indexOf(v) >= 0 ? ok() : bad("Select one of Basic, Premium or Elite. A choice list would not let you type anything else."); },
        consist: na, db: na
      } },
    { id: "phone", label: "Emergency contact phone (optional)", required: false, sample: "(555) 010-7788",
      weak: "Invalid",
      rules: {
        complete: function () { return ok(); },
        format: function (v) {
          var digits = v.replace(/\D/g, "");
          // Phone format: only digits, plus, minus, brackets and spaces are allowed, with 7 to 15 digits in total (a common range for phone numbers).
          if (!/^[0-9+\-() ]+$/.test(v) || digits.length < 7 || digits.length > 15) return bad("Enter a valid phone number, or leave this blank.");
          return ok();
        },
        range: na, consist: na, db: na
      } },
    { id: "cap", label: "Class capacity (manager schedule form)", required: true, sample: "20",
      weak: "Invalid input",
      rules: {
        complete: function (v) { return v ? ok() : bad("Enter how many members the class can hold."); },
        format: function (v) { return /^\d+$/.test(v) ? ok() : bad("Enter a whole number such as 20, with digits only."); },
        range: function (v) { var n = +v; return n >= CAP_MIN && n <= CAP_MAX ? ok() : bad("Capacity must be between " + CAP_MIN + " and " + CAP_MAX + ". Enter a number in that range."); },
        consist: na, db: na
      } },
    { id: "freeze", label: "Freeze end date (freeze request)", required: true, sample: "2026-05-01",
      weak: "Invalid date",
      rules: {
        complete: function (v) { return v ? ok() : bad("Choose the date the freeze should end."); },
        format: function (v) { return validDate(v) ? ok() : bad("Enter the date as YYYY-MM-DD, for example 2026-05-01."); },
        range: function (v) { return v >= TODAY ? ok() : bad("The end date can't be in the past. Choose " + TODAY + " or later."); },
        consist: function (v) { return v > FREEZE_START ? ok() : bad("The freeze starts " + FREEZE_START + ", so the end date must be after it. Choose a later date."); },
        db: na
      } }
  ];
  // Rule result helpers: ok = pass, bad = fail with a message, na = not applicable.
  function ok() { return { result: "pass", msg: "" }; }
  function bad(m) { return { result: "fail", msg: m }; }
  function na() { return { result: "na", msg: "" }; }

  // examples that fail one specific check, per check type
  /* examples that fail one specific check, per check type */
  var EXAMPLES = [
    { check: "complete", field: "email", value: "" },
    { check: "format", field: "email", value: "kai.lee@example" },
    { check: "range", field: "start", value: "2026-02-01" },
    { check: "consist", field: "freeze", value: "2026-03-20" },
    { check: "db", field: "email", value: "Amira.Khan@example.com" }
  ];

  // Build.
  /* =============================================================== build */
  // state: tab = active tab, version = draft or revised screen, sel = selected zone id, answers = the student's choices per zone.
  var state = { tab: "audit", version: "draft", sel: null, answers: {} };

  var title = el("p", { "class": "widget-title", text: "UI audit: judge a Pulse Fitness screen, then check its input rules" });
  var help = el("p", { "class": "widget-help" });
  var out = el("div", { "class": "widget-out", "aria-live": "polite" });
  var tabs = el("div", { "class": "ua-tabs", role: "group", "aria-label": "Choose an exercise" });
  var body = el("div", {});
  var tabBtns = {};
  [["audit", "Audit a screen"], ["valid", "Validation checks"]].forEach(function (t) {
    tabBtns[t[0]] = ctx.button(t[1], function () { state.tab = t[0]; render(); }, { "aria-pressed": "false" });
    tabs.appendChild(tabBtns[t[0]]);
  });
  root.appendChild(el("div", null, [title, help, tabs, body, out]));

  // Audit tab.
  /* ------------------------------------------------------------- audit tab */
  // Build the button for one screen zone, showing the draft or the revised text; colour shows how the student's answer was graded.
  function zoneEl(z) {
    var a = state.answers[z.id];
    var cls = "ua-zone";
    if (state.version === "revised") cls += " ua-fixed";
    else if (a) cls += a.grade === "best" ? " ua-right" : a.grade === "also" ? " ua-part" : " ua-wrong";
    var btn = el("button", {
      type: "button", "class": cls, "aria-pressed": String(state.sel === z.id),
      "aria-label": "Defect " + z.id + ": " + (state.version === "draft" ? z.draft : z.revised)
    }, [el("span", { "class": "ua-n", text: String(z.id) }), el("span", { text: state.version === "draft" ? z.draft : z.revised })]);
    btn.addEventListener("click", function () { state.sel = z.id; out.textContent = ""; render(); });
    return btn;
  }

  // Grade a choice for zone z: best (the intended area), also (another defensible area) or wrong.
  function gradeChoice(z, choice) {
    if (choice === z.area) return "best";
    if (z.also.indexOf(choice) >= 0) return "also";
    return "wrong";
  }

  // Build the panel beside the screen: the area menu and feedback for the selected zone (or the fix explanation on the revised screen).
  function auditPanel() {
    var z = null;
    ZONES.forEach(function (q) { if (q.id === state.sel) z = q; });
    var panel = el("div", { "class": "ua-panel" });
    if (!z) {
      panel.appendChild(el("p", { text: "Select a numbered zone on the screen to inspect it." }));
      return panel;
    }
    if (state.version === "revised") {
      panel.appendChild(el("p", null, [el("strong", { text: "Zone " + z.id + ", revised. " }), "The fix lives in the area called " + areaName(z.area) + "."]));
      panel.appendChild(el("p", { text: z.why }));
      return panel;
    }
    panel.appendChild(el("p", null, [el("strong", { text: "Zone " + z.id + ". " }), "Which principle or area does this defect break most?"]));
    var selId = ctx.uid("ua-sel");
    var sel = el("select", { id: selId });
    sel.appendChild(el("option", { value: "", text: "Choose an area" }));
    AREAS.forEach(function (a) { sel.appendChild(el("option", { value: a.id, text: a.name })); });
    var cur = state.answers[z.id];
    if (cur) sel.value = cur.choice;
    var fb = el("p", { "class": "ua-fb", "aria-live": "polite" });
    function show(choice) {
      if (!choice) { fb.textContent = ""; return; }
      var g = gradeChoice(z, choice);
      state.answers[z.id] = { choice: choice, grade: g };
      var head, cls;
      if (g === "best") { head = "Best fit. "; cls = "ua-good"; }
      else if (g === "also") { head = "Defensible, but another area fits better: " + areaName(z.area) + ". "; cls = "ua-meh"; }
      else { head = "Not the best fit. The strongest match is " + areaName(z.area) + ". "; cls = "ua-bad"; }
      fb.textContent = "";
      fb.appendChild(el("span", { "class": cls, text: head }));
      fb.appendChild(document.createTextNode(z.why));
      refreshStatus();
    }
    sel.addEventListener("change", function () { show(sel.value); refreshZones(); });
    panel.appendChild(el("label", { "for": selId, text: "Area" }));
    panel.appendChild(sel);
    panel.appendChild(fb);
    if (cur) show(cur.choice);
    return panel;
  }

  // statusEl = progress line; zonesBox = the screen zones; sheetBox is declared for the audit sheet but is not used.
  var statusEl, zonesBox, sheetBox;
  // Update the progress line (how many defects classified and how many were best fits).
  function refreshStatus() {
    var best = 0, total = 0, tried = 0;
    ZONES.forEach(function (z) {
      total++;
      var a = state.answers[z.id];
      if (a) { tried++; if (a.grade === "best") best++; }
    });
    if (statusEl) statusEl.textContent = state.version === "draft"
      ? "Classified " + tried + " of " + total + " defects; " + best + " matched the best-fit area."
      : "Revised screen shown: every defect is fixed, and each area keeps one point of trade-off.";
  }
  // Redraw the screen zones so their colours follow the latest answers.
  function refreshZones() {
    if (!zonesBox) return;
    ctx.clear(zonesBox);
    ZONES.forEach(function (z) { zonesBox.appendChild(zoneEl(z)); });
  }

  // Build the audit sheet: a table of areas, the defects in each, the score and a bar, with the total at the bottom.
  function sheet() {
    var t = el("table", { "class": "ua-sheet" });
    t.appendChild(el("tr", null, [el("th", { text: "Area" }), el("th", { text: "Defects" }), el("th", { text: "Score out of 10" })]));
    var sum = 0;
    AREAS.forEach(function (a) {
      var ids = ZONES.filter(function (z) { return z.area === a.id; }).map(function (z) { return z.id; });
      var sc = areaScore(a.id, state.version);
      sum += sc;
      var bar = el("span", { "class": "ua-barbg" }, el("span", { "class": "ua-bar", style: { width: (sc * 10) + "%" } }));
      t.appendChild(el("tr", null, [
        el("td", { text: a.name }),
        el("td", { text: ids.length ? ids.join(", ") : "none" }),
        el("td", null, [el("span", { text: sc + "  " }), bar])
      ]));
    });
    var wrap = el("div", null, [t, el("p", { "class": "ua-note", text: "Total " + sum + " of " + (AREAS.length * 10) + ". Each defect costs a fixed number of points in its area; the sheet is a teaching device, not a measurement." })]);
    return wrap;
  }

  // Draw the whole audit tab: version buttons, the screen zones, the side panel with the sheet and the progress line.
  function renderAudit() {
    help.textContent = "Select a numbered zone, decide which area it breaks, then flip to the revised screen to see the audit sheet improve.";
    var ver = el("div", { "class": "ua-ver", role: "group", "aria-label": "Screen version" });
    [["draft", "Draft screen"], ["revised", "Revised screen"]].forEach(function (v) {
      ver.appendChild(ctx.button(v[1], function () {
        state.version = v[0];
        out.textContent = v[0] === "draft" ? "Showing the draft screen." : "Showing the revised screen.";
        render();
      }, { "aria-pressed": String(state.version === v[0]) }));
    });
    ver.appendChild(ctx.button("Reset answers", function () { state.answers = {}; state.sel = null; out.textContent = "Answers cleared."; render(); }));
    zonesBox = el("div", { "class": "ua-screen", role: "group", "aria-label": "Pulse Fitness Book a Class screen, " + state.version + " version" });
    refreshZones();
    statusEl = el("p", { "class": "ua-note", "aria-live": "polite" });
    var side = el("div", { "class": "ua-side" }, [auditPanel(), el("h4", { text: "Audit sheet: " + (state.version === "draft" ? "draft" : "revised") + " screen" }), sheet()]);
    body.appendChild(ver);
    body.appendChild(el("div", { "class": "ua-cols" }, [zonesBox, side]));
    body.appendChild(statusEl);
    refreshStatus();
  }

  // Validation tab.
  /* -------------------------------------------------------- validation tab */
  // Find a field definition by id (falls back to the first field).
  function fieldById(id) { for (var i = 0; i < FIELDS.length; i++) if (FIELDS[i].id === id) return FIELDS[i]; return FIELDS[0]; }

  // Run the five checks in order on the trimmed value and return {value, rows}. After a failure, or after a blank optional
  // field, the remaining checks are marked skipped.
  function runChecks(field, raw) {
    var v = (raw || "").replace(/^\s+|\s+$/g, "");
    var rows = [], stop = null;
    CHECKS.forEach(function (c) {
      var rule = field.rules[c.id];
      if (c.id === "complete" && !field.required && !v) {
        rows.push({ c: c, state: "pass", note: "Optional field: blank is acceptable, so the remaining checks are skipped." });
        stop = "optional";
        return;
      }
      if (stop) { rows.push({ c: c, state: "skip", note: stop === "optional" ? "Skipped: nothing was entered." : "Skipped: an earlier check failed." }); return; }
      var r = rule(v);
      if (r.result === "na") { rows.push({ c: c, state: "skip", note: "Does not apply to this field." }); return; }
      if (r.result === "pass") { rows.push({ c: c, state: "pass", note: "Passed." }); return; }
      rows.push({ c: c, state: "fail", note: r.msg });
      stop = "failed";
    });
    return { value: v, rows: rows };
  }

  // Draw the validation tab: field menu, value box, Check button, example buttons, exercise settings and the results table.
  function renderValid() {
    help.textContent = "Pick a field, type a value, and press Check. The checks run in order and stop at the first failure.";
    var fid = ctx.uid("ua-f"), vid = ctx.uid("ua-v");
    var fsel = el("select", { id: fid });
    FIELDS.forEach(function (f) { fsel.appendChild(el("option", { value: f.id, text: f.label })); });
    var vin = el("input", { type: "text", id: vid, value: "", autocomplete: "off", size: 24 });
    var result = el("div", { "aria-live": "polite" });

    function setSample() { vin.value = fieldById(fsel.value).sample; }
    function check() {
      var f = fieldById(fsel.value);
      var res = runChecks(f, vin.value);
      ctx.clear(result);
      var t = el("table", { "class": "ua-chk" });
      t.appendChild(el("tr", null, [el("th", { text: "Check" }), el("th", { text: "Result" }), el("th", { text: "Where it can run" }), el("th", { text: "Detail" })]));
      var firstFail = null;
      res.rows.forEach(function (r) {
        var label = r.state === "pass" ? "Pass" : r.state === "fail" ? "Fail" : "Skipped";
        if (r.state === "fail" && !firstFail) firstFail = r;
        t.appendChild(el("tr", null, [
          el("td", { text: r.c.name }),
          el("td", null, el("span", { "class": "ua-pill " + r.state, text: label })),
          el("td", { text: r.c.where }),
          el("td", { text: r.note })
        ]));
      });
      result.appendChild(t);
      if (firstFail) {
        result.appendChild(el("div", { "class": "ua-quote", text: "Message to show: " + firstFail.note }));
        result.appendChild(el("div", { "class": "ua-quote weak", text: "Weak message to avoid: \"" + f.weak + "\"" }));
        out.textContent = firstFail.c.name + " check failed for " + f.label + ".";
      } else {
        result.appendChild(el("div", { "class": "ua-quote", text: "Every applicable check passed, so the value goes on to the domain layer, which validates it again." }));
        out.textContent = "All applicable checks passed for " + f.label + ".";
      }
    }
    fsel.addEventListener("change", function () { setSample(); check(); });
    var go = ctx.button("Check", check);
    var form = el("div", { "class": "ua-form" }, [
      el("label", { "for": fid }, ["Field", fsel]),
      el("label", { "for": vid }, ["Value", vin]),
      go
    ]);
    var ex = el("div", { "class": "ua-ver", role: "group", "aria-label": "Load an example that fails one check" });
    ex.appendChild(el("span", { "class": "ua-note", text: "Load a failing example:" }));
    EXAMPLES.forEach(function (e) {
      var name = CHECKS.filter(function (c) { return c.id === e.check; })[0].name;
      ex.appendChild(ctx.button(name, function () { fsel.value = e.field; vin.value = e.value; check(); }));
    });
    var context = el("div", { "class": "ua-ctx", text: "Exercise settings (illustrative): pretend today is " + TODAY + ". The freeze request starts " + FREEZE_START + ". Registered emails: " + REGISTERED.join(", ") + ". Class capacity limit: " + CAP_MIN + " to " + CAP_MAX + " members." });
    body.appendChild(form);
    body.appendChild(ex);
    body.appendChild(context);
    body.appendChild(result);
    body.appendChild(el("p", { "class": "ua-note", text: "Browser checks give instant feedback, but the server must repeat every check, because a request can reach it without ever touching the browser form." }));
    setSample();
    check();
  }

  // Render.
  /* ---------------------------------------------------------------- render */
  function render() {
    ctx.clear(body);
    Object.keys(tabBtns).forEach(function (k) { tabBtns[k].setAttribute("aria-pressed", String(state.tab === k)); });
    if (state.tab === "audit") renderAudit(); else renderValid();
  }
  render();
});
