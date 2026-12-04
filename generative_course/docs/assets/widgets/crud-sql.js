/*
 * crud-sql.js: follow one request from the screen to the database and see why SQL injection matters (CRUD = Create, Read, Update, Delete).
 *
 * What it teaches: a request passes through four layers (screen, domain layer, data access layer, database). If the data access layer builds
 * SQL by joining strings, typed text can change the statement (injection); if it uses placeholders with bound values, the text stays plain data.
 *
 * How a student uses it: choose an operation, type a value or pick an example (normal, one with an apostrophe, or an attack), switch between
 * safe and unsafe mode, then press Run (animated) or Step (one station at a time). The result pane shows the SQL and the table afterwards.
 * The database is a small in-memory simulation that imitates what a real database does; it does not execute real SQL.
 *
 * Registration: ISTW.register("crud-sql", function (root, ctx) {...}) runs when the page loads this file.
 */
/* crud-sql: a request flows from the screen to the domain layer, the data access layer and the database.
   The learner picks a CRUD operation, types a value, and chooses whether the data access layer builds SQL
   with placeholders (safe) or by joining strings (unsafe). The database is a tiny simulation in memory:
   it does not run SQL, it applies a few rules that match what a real database does with the text it is given. */
ISTW.register("crud-sql", function (root, ctx) {
  // Shortcut to the host helper that builds HTML elements.
  var el = ctx.el;
  // Widget styles (prefix crudw-): the four station cards (idle, current, visited, stopped), the SQL display with highlighting for typed text,
  // the dead (commented out) part and bound values, and the small result table.
  ctx.css("crud-sql",
    ".crudw-ops,.crudw-modes,.crudw-chips{display:flex;flex-wrap:wrap;gap:.4rem;margin:.4rem 0}" +
    ".crudw-flow{display:grid;grid-template-columns:repeat(auto-fit,minmax(9.6rem,1fr));gap:.5rem;margin:.7rem 0}" +
    ".crudw-card{border:1px solid var(--line-strong);border-radius:8px;padding:.5rem .6rem;background:var(--surface-2);font-size:.8rem;line-height:1.4;min-height:6.2rem;color:var(--ink-soft)}" +
    ".crudw-card h4{margin:0 0 .25rem;font-size:.85rem;color:var(--ink)}" +
    ".crudw-card.on{border-color:var(--accent);box-shadow:0 0 0 2px color-mix(in srgb,var(--accent) 35%,transparent);background:color-mix(in srgb,var(--accent) 10%,var(--surface))}" +
    ".crudw-card.done{border-color:var(--ink-soft)}" +
    ".crudw-card.stop{border-color:var(--incorrect);background:var(--incorrect-bg)}" +
    ".crudw-pkt{display:inline-block;font-size:.7rem;padding:.05rem .45rem;border-radius:99px;border:1px solid var(--accent);color:var(--accent);margin-bottom:.25rem}" +
    ".crudw-sql{margin:.3rem 0;padding:.45rem .55rem;border-radius:6px;border:1px solid var(--line);background:var(--surface);font-family:'IBM Plex Mono',ui-monospace,monospace;font-size:.76rem;white-space:pre-wrap;word-break:break-word;color:var(--ink)}" +
    ".crudw-taint{background:var(--partial-bg);border-bottom:2px solid var(--partial);color:var(--ink)}" +
    ".crudw-dead{text-decoration:line-through;color:var(--muted)}" +
    ".crudw-bound{background:var(--correct-bg);border-bottom:2px solid var(--correct)}" +
    ".crudw-tbl{border-collapse:collapse;margin:.4rem 0;font-size:.8rem}" +
    ".crudw-tbl th,.crudw-tbl td{border:1px solid var(--line);padding:.2rem .5rem;text-align:left}" +
    ".crudw-tbl th{background:var(--surface-2);color:var(--ink)}" +
    ".crudw-tbl tr.chg td{background:var(--partial-bg)}" +
    ".crudw-tbl tr.gone td{text-decoration:line-through;background:var(--incorrect-bg)}" +
    ".crudw-lab{font-size:.84rem;color:var(--ink-soft);display:flex;flex-direction:column;gap:.2rem;flex:1 1 14rem}" +
    ".widget-controls label.crudw-lab{align-items:stretch}" +
    ".crudw-lab input{width:100%;box-sizing:border-box;font-family:'IBM Plex Mono',ui-monospace,monospace}");

  // The starting contents of the simulated database: two tables (members and bookings) with made-up sample rows.
  var SEED = {
    members: [
      { id: 1, name: "Alex Rivera", email: "alex@example.com" },
      { id: 2, name: "Priya Nair", email: "priya@example.com" },
      { id: 3, name: "Sam Okoye", email: "sam@example.com" }
    ],
    bookings: [
      { id: 1, member_id: 1, class_session: "Spin 6pm", status: "Confirmed" },
      { id: 2, member_id: 2, class_session: "Yoga 7am", status: "Waitlisted" }
    ]
  };

  // The four CRUD operations. Each has: label and verb (SQL keyword) for the button; field = label of the text box; table = table shown after running;
  // presets = example inputs as [name, value] (normal, awkward, attack); tpl = safe SQL with ? placeholders;
  // pre and suf = the text before and after the typed value when the unsafe version joins strings;
  // params = function that builds the list of bound values for the safe version; dom and domU = what the domain layer does
  // in the safe and in the unsafe version.
  var OPS = {
    create: {
      label: "Create", verb: "INSERT", field: "Class session name for member 2", table: "bookings",
      presets: [["Normal", "Spin 6pm"], ["Apostrophe", "Coach's HIIT"], ["Attack", "Spin 6pm', 'Confirmed') --"]],
      tpl: "INSERT INTO bookings (member_id, class_session, status)\nVALUES (?, ?, ?)",
      pre: "INSERT INTO bookings (member_id, class_session, status)\nVALUES (2, '", suf: "', 'Requested')",
      params: function (t) { return [2, t, "Requested"]; },
      dom: "Checks that the name is not empty, finds member 2, and builds a Booking entity in the Requested state.",
      domU: "Checks only that the name is not empty, then hands the raw text to the data access layer."
    },
    read: {
      label: "Read", verb: "SELECT", field: "Email to look up", table: "members",
      presets: [["Normal", "priya@example.com"], ["Apostrophe", "o'neil@example.com"], ["Attack", "x' OR '1'='1"]],
      tpl: "SELECT id, name, email\nFROM members WHERE email = ?",
      pre: "SELECT id, name, email\nFROM members WHERE email = '", suf: "'",
      params: function (t) { return [t]; },
      dom: "Checks that the email is not empty and trims spaces. No business rule is needed to read a member.",
      domU: "Checks only that the email is not empty, then hands the raw text on."
    },
    update: {
      label: "Update", verb: "UPDATE", field: "New name for member 2", table: "members",
      presets: [["Normal", "Priya N. Nair"], ["Apostrophe", "Dara O'Neil"], ["Attack", "Pat' WHERE 1=1 --"]],
      tpl: "UPDATE members SET name = ?\nWHERE id = ?",
      pre: "UPDATE members SET name = '", suf: "'\nWHERE id = 2",
      params: function (t) { return [t, 2]; },
      dom: "Checks that the name is not empty and that member 2 exists, then changes the entity's name.",
      domU: "Checks only that the name is not empty, then hands the raw text on."
    },
    del: {
      label: "Delete", verb: "DELETE", field: "Member id to delete", table: "members",
      presets: [["Normal", "3"], ["Has bookings", "2"], ["Attack", "3 OR 1=1"]],
      tpl: "DELETE FROM members WHERE id = ?",
      pre: "DELETE FROM members WHERE id = ", suf: "",
      params: function (t) { return [Number(t)]; },
      dom: "Parses the id as a whole number, then applies the Lab 05 rule: refuse to delete a member who has bookings.",
      domU: "Checks only that the field is not empty, and applies the has-bookings rule when the text is a clean id. It does not parse the text."
    }
  };
  // Display order of the operations (the delete key is named del because delete is a reserved word).
  var ORDER = ["create", "read", "update", "del"];
  // The four stations a request passes through, in order.
  var STATIONS = ["Screen", "Domain layer", "Data access layer", "Database"];

  // Widget state: op = chosen operation, safe = placeholders (true) or joined strings (false), text = the typed value,
  // step = index of the step currently shown (-1 for none), timer = pending animation timer.
  var state = { op: "read", safe: false, text: OPS.read.presets[2][1], step: -1, timer: null };
  // plan = the prepared sequence of steps for the current settings (built by build()), or null before a run.
  var plan = null;

  /**
   * Return a fresh deep copy of the starting database so one run never changes the next.
   */
  function copySeed() { return JSON.parse(JSON.stringify(SEED)); }
  /**
   * Does the text look like an injected "always true" test such as OR 1=1 (or OR 'a'='a')? The regex looks for the word or,
   * then a value, an equals sign and the same value again (\1 repeats the first captured word). Returns true or false.
   */
  function isTaut(t) { return /\bor\b\s*'?\s*(\w+)\s*'?\s*=\s*'?\s*\1/i.test(t); }
  /**
   * Is the whole text a simple equality of a value with itself, such as 1=1? Returns true or false.
   */
  function isEq(t) { return /^\s*'?(\w+)'?\s*=\s*'?\1'?\s*$/.test(t); }
  /**
   * Is the text only digits (optionally with spaces), that is, a clean whole number? Returns true or false.
   */
  function cleanInt(t) { return /^\s*\d+\s*$/.test(t); }

  // runDb is the heart of the simulation. It does not really run SQL: it applies a few rules that imitate what a real database
  // does with the text it receives.
  /* ---- what the simulated database does with the text it receives ---- */
  /**
   * Simulate running one operation.
   * Inputs: op = operation key, text = what was typed, safe = true if placeholders were used.
   * Returns: r with rows (unused), flag = map of row id to "chg" (changed or matched) or "gone" (deleted), msg = explanation,
   * kind = "ok", "bad" (attack worked) or "err" (database error), table = which table to show, db = the table contents afterwards.
   */
  function runDb(op, text, safe) {
    var db = copySeed(), r = { rows: [], flag: {}, msg: "", kind: "ok", table: OPS[op].table, db: db };
    var m;
    // Safe mode: the text is only ever data, so each operation does exactly what it was meant to do, whatever characters were typed.
    if (safe) {
      if (op === "read") {
        db.members.forEach(function (x) { if (x.email.toLowerCase() === text.toLowerCase()) r.flag[x.id] = "chg"; });
            r.msg = Object.keys(r.flag).length ? "1 row matched." : "0 rows matched. The quote and any SQL words in the text were treated as plain characters, so nothing equals that email.";
        r.kind = "ok";
      } else if (op === "create") {
        db.bookings.push({ id: 3, member_id: 2, class_session: text, status: "Requested" }); r.flag[3] = "chg";
        r.msg = "1 row inserted. The text went in as data, status is Requested, and the domain still owns the next transition.";
      } else if (op === "update") {
        db.members.forEach(function (x) { if (x.id === 2) { x.name = text; r.flag[2] = "chg"; } });
        r.msg = "1 row updated: only member 2 changed, to exactly the text typed.";
      } else {
        var n = Number(text);
        db.members.forEach(function (x) { if (x.id === n) r.flag[x.id] = "gone"; });
        r.msg = Object.keys(r.flag).length ? "1 row deleted: member " + n + "." : "0 rows deleted: no such member.";
      }
      return r;
    }
    // Unsafe mode from here on. quote = the text contains an apostrophe, which ends the SQL string early.
    var quote = text.indexOf("'") >= 0;
    if (op === "read") {
      if (isTaut(text)) {
        db.members.forEach(function (x) { r.flag[x.id] = "chg"; });
        r.msg = "The WHERE clause became true for every row, so every member came back: names and emails of all of them. At Pulse that is about 9,000 active members.";
        r.kind = "bad";
      } else if (quote && text.indexOf("--") < 0) {
        r.msg = "Syntax error: the apostrophe ended the string early. A legitimate email address broke the query.";
        r.kind = "err";
      } else {
        var base = text.split("'")[0];
        db.members.forEach(function (x) { if (x.email.toLowerCase() === base.toLowerCase()) r.flag[x.id] = "chg"; });
        r.msg = quote ? "The comment marker cut off the rest of the statement; the query still ran, with text the author never intended." : (Object.keys(r.flag).length ? "1 row matched." : "0 rows matched.");
        r.kind = quote ? "bad" : "ok";
      }
    } else if (op === "create") {
      // Regex: detects the attack pattern  anything', 'Word') --  that closes the value, supplies its own status and comments out the rest.
      // m[1] is the injected class name and m[2] the status the attacker chose.
      m = /^(.*)'\s*,\s*'(\w+)'\s*\)\s*--/.exec(text);
      if (m) {
        db.bookings.push({ id: 3, member_id: 2, class_session: m[1], status: m[2] }); r.flag[3] = "chg";
        r.msg = "A row was inserted with status " + m[2] + ", chosen by the person who typed the text. The capacity check and the Booking state machine were skipped.";
        r.kind = "bad";
      } else if (quote) {
        r.msg = "Syntax error: the apostrophe in the class name ended the string early. A legitimate class name broke the insert.";
        r.kind = "err";
      } else {
        db.bookings.push({ id: 3, member_id: 2, class_session: text, status: "Requested" }); r.flag[3] = "chg";
        r.msg = "1 row inserted. With ordinary text the unsafe version works, which is why the flaw survives testing.";
      }
    } else if (op === "update") {
      // Regex: detects an injected WHERE clause after a closing apostrophe. m[1] is the new name and m[2] the attacker's own condition
      // (ending at a comment marker or the end of the text).
      m = /^(.*?)'\s*where\s+(.+?)\s*(--|$)/i.exec(text);
      if (m && (isEq(m[2]) || isTaut(m[2]))) {
        db.members.forEach(function (x) { x.name = m[1]; r.flag[x.id] = "chg"; });
        r.msg = "The typed WHERE clause replaced the real one. Every member was renamed to the same text.";
        r.kind = "bad";
      } else if (quote) {
        r.msg = "Syntax error: the apostrophe in the name ended the string early. Names like O'Neil are ordinary data.";
        r.kind = "err";
      } else {
        db.members.forEach(function (x) { if (x.id === 2) { x.name = text; r.flag[2] = "chg"; } });
        r.msg = "1 row updated: member 2.";
      }
    } else {
      if (/\bor\b/i.test(text) && isTaut(text)) {
        db.members.forEach(function (x) { r.flag[x.id] = "gone"; });
        r.msg = "id = 3 OR 1=1 is true for every row, so the statement targets every member. Foreign keys might refuse some of them, but the author's rule was bypassed.";
        r.kind = "bad";
      } else if (cleanInt(text)) {
        db.members.forEach(function (x) { if (x.id === Number(text)) r.flag[x.id] = "gone"; });
        r.msg = Object.keys(r.flag).length ? "1 row deleted." : "0 rows deleted: no such member.";
      } else {
        r.msg = "Error: the database reads the text as a column or expression, not as an id.";
        r.kind = "err";
      }
    }
    // A semicolon could start a second statement; add a warning for any text that contains one.
    if (/;/.test(text)) r.msg += " The semicolon would begin a second statement. Many drivers refuse that, but you should not rely on it.";
    return r;
  }

  // A step is {st: station index 0 to 3, pkt: label of the data packet, body: elements to show, stop: the flow ends here, back: this is the answer
  // coming back, extra: elements for the result pane}.
  /* ---- build the sequence of steps for the current settings ---- */
  /**
   * Build the list of steps for the current operation, mode and typed text and store it in plan.
   * Stations: 0 screen, 1 domain layer (may reject), 2 data access layer (shows the SQL), 3 database (shows the result table),
   * then the answer returns to the screen. Returns nothing.
   */
  function build() {
    var cfg = OPS[state.op], t = state.text, safe = state.safe, steps = [], res;
    steps.push({ st: 0, pkt: "form text", body: [el("div", null, ["Form field: ", el("code", { text: JSON.stringify(t) })])] });

    // Empty means no characters other than whitespace. Rejections happen in the domain layer: an empty field, a non-numeric id in safe mode,
    // or the rule that a member with bookings (member 2) cannot be deleted.
    var empty = !t.replace(/\s+/g, "");
    var reject = null;
    if (empty) reject = "Rejected: the field is empty. Nothing reaches the database.";
    else if (state.op === "del" && safe && !cleanInt(t)) reject = "Rejected: a member id must be a whole number. The text never reaches the data access layer.";
    else if (state.op === "del" && cleanInt(t) && Number(t) === 2) reject = "Rejected by the domain rule: member 2 has bookings. Delete or cancel them first (the Lab 05 rule).";
    var domText = safe ? cfg.dom : cfg.domU;
    steps.push({ st: 1, pkt: reject ? "rejected" : "command", stop: !!reject, body: [el("div", { text: reject || domText })] });
    if (reject) {
      plan = { steps: steps, out: reject, kind: "err", res: null };
      return;
    }

    var sqlNode;
    if (safe) {
      var ps = cfg.params(t);
      sqlNode = el("div", null, [
        el("pre", { "class": "crudw-sql", text: cfg.tpl }),
        el("div", null, ["Bound values: ", el("span", { "class": "crudw-sql crudw-bound", text: JSON.stringify(ps) })]),
        el("div", { text: "The statement is parsed first. The values travel separately and can never change its shape." })
      ]);
    } else {
      // Unsafe SQL display: split the text at the SQL comment marker (two dashes). keep = the live part, dead = the part the database ignores.
      var idx = t.indexOf("--"), keep = idx < 0 ? t : t.slice(0, idx), dead = idx < 0 ? "" : t.slice(idx);
      var tail = cfg.suf;
      var kids = [cfg.pre, el("span", { "class": "crudw-taint", text: keep })];
      if (idx >= 0) kids.push(el("span", { "class": "crudw-dead", text: dead + tail }));
      else kids.push(tail);
      sqlNode = el("div", null, [
        el("pre", { "class": "crudw-sql" }, kids),
        el("div", { text: "The typed text (highlighted) was joined into the statement, so the database parses it as SQL." })
      ]);
    }
    steps.push({ st: 2, pkt: safe ? "SQL + values" : "SQL string", body: [sqlNode] });

    // Run the simulated database and draw the resulting table, with changed or matched rows highlighted and deleted rows struck through.
    res = runDb(state.op, t, safe);
    var tbl = el("table", { "class": "crudw-tbl" }), hdr = el("tr"), cols = Object.keys(SEED[res.table][0]);
    cols.forEach(function (c) { hdr.appendChild(el("th", { text: c })); });
    tbl.appendChild(hdr);
    var rowsToShow = res.db[res.table].slice();
    rowsToShow.forEach(function (row) {
      var tr = el("tr", { "class": res.flag[row.id] || "" });
      cols.forEach(function (c) { tr.appendChild(el("td", { text: String(row[c]) })); });
      tbl.appendChild(tr);
    });
    var label = state.op === "read" ? "Rows matched (highlighted) in " + res.table + ":" : "Table " + res.table + " after the statement:";
    steps.push({ st: 3, pkt: res.kind === "err" ? "error" : "rows", stop: res.kind === "err", body: [el("div", { text: res.msg })], extra: [el("div", { "class": "widget-help", text: label }), tbl] });

    var summary = (safe ? "Safe: " : "Unsafe: ") + res.msg;
    steps.push({ st: 0, pkt: res.kind === "err" ? "error to user" : "summary DTO", back: true, body: [el("div", { text: res.kind === "err" ? "The raw database error may reach the screen, or the request fails." : "The answer travels back as rows, then an entity, then a summary object for the screen." })] });
    plan = { steps: steps, out: summary, kind: res.kind, res: res };
  }

  // Create the page parts: title, help, operation buttons, mode buttons, example chips, the typed-value box, the four station cards and the result area.
  /* ---- DOM ---- */
  var title = el("p", { "class": "widget-title", text: "From a click to a row: CRUD, SQL and injection" });
  var help = el("p", { "class": "widget-help", text: "Choose an operation, pick a value or type your own, then switch between safe (placeholders) and unsafe (joined strings) and press Run. Step moves one station at a time. The database is a small simulation." });
  var opRow = el("div", { "class": "crudw-ops", role: "group", "aria-label": "CRUD operation" });
  var modeRow = el("div", { "class": "crudw-modes", role: "group", "aria-label": "How the data access layer builds SQL" });
  var chipRow = el("div", { "class": "crudw-chips", role: "group", "aria-label": "Example values" });
  var input = el("input", { type: "text", id: ctx.uid("crudw-in"), value: state.text, autocomplete: "off", spellcheck: "false" });
  var inLab = el("label", { "class": "crudw-lab", "for": input.id }, [el("span", { text: "Typed value" }), input]);
  var flow = el("div", { "class": "crudw-flow" });
  var out = el("div", { "class": "widget-out", "aria-live": "polite" });
  var resPane = el("div", { "class": "crudw-res" });
  var runBtn, stepBtn, resetBtn;
  var opBtns = {}, safeBtn, unsafeBtn;
  var cards = [], cardBodies = [];

  // One card per station, filled with a short description while idle.
  STATIONS.forEach(function (name, i) {
    var h = el("h4", { text: (i + 1) + ". " + name });
    var body = el("div");
    var c = el("div", { "class": "crudw-card" }, [h, body]);
    cards.push(c); cardBodies.push(body); flow.appendChild(c);
  });
  // Text shown on each station card before a run.
  var IDLE = ["The member's tap or typing becomes form data.", "Business rules: validate, check state, build entities.", "Builds the SQL, runs it, maps rows to objects.", "Stores rows and enforces keys and constraints."];

  /**
   * Cancel the pending animation timer, if any.
   */
  function stopTimer() { if (state.timer) { clearTimeout(state.timer); state.timer = null; } }
  /**
   * Put every card back to its idle look and text.
   */
  function renderIdle() {
    cards.forEach(function (c, i) { c.className = "crudw-card"; ctx.clear(cardBodies[i]); cardBodies[i].appendChild(el("div", { text: IDLE[i] })); });
  }
  /**
   * Show step k: earlier stations are marked visited, the current station is highlighted (red if the flow stopped there)
   * and shows the packet label and content. Result tables appear in the result pane.
   */
  function showStep(k) {
    var s = plan.steps[k];
    cards.forEach(function (c, i) { if (i !== s.st) c.className = "crudw-card" + (hasVisited(i, k) ? " done" : ""); });
    var c = cards[s.st];
    c.className = "crudw-card " + (s.stop ? "stop" : "on");
    ctx.clear(cardBodies[s.st]);
    cardBodies[s.st].appendChild(el("span", { "class": "crudw-pkt", text: (s.back ? "answer: " : "request: ") + s.pkt }));
    s.body.forEach(function (n) { cardBodies[s.st].appendChild(n); });
    if (s.extra) { ctx.clear(resPane); s.extra.forEach(function (n) { resPane.appendChild(n); }); }
  }
  /**
   * True if station i appeared in any step before step k.
   */
  function hasVisited(i, k) { for (var j = 0; j < k; j++) if (plan.steps[j].st === i) return true; return false; }
  /**
   * Show the final verdict (works as intended, stopped, or compromised) and the explanation.
   */
  function finish() {
    var k = plan.kind;
    ctx.clear(out);
    out.appendChild(el("span", { "class": k === "ok" ? "widget-ok" : "widget-bad", text: k === "ok" ? "Works as intended. " : (k === "err" ? "Stopped. " : "Compromised. ") }));
    out.appendChild(document.createTextNode(plan.out));
  }
  /**
   * Move to the next step, building the plan first if needed. Returns true if a step was shown, false if there are no more steps.
   */
  function advance() {
    if (!plan) build();
    if (state.step + 1 >= plan.steps.length) return false;
    state.step++;
    showStep(state.step);
    if (state.step === plan.steps.length - 1) finish();
    else { ctx.clear(out); out.appendChild(document.createTextNode("Station " + (plan.steps[state.step].st + 1) + " of 4: " + STATIONS[plan.steps[state.step].st] + ".")); }
    return true;
  }
  /**
   * Stop any animation, forget the plan, return the cards to idle and show the ready message.
   */
  function reset() {
    stopTimer(); plan = null; state.step = -1; renderIdle(); ctx.clear(resPane);
    ctx.clear(out); out.appendChild(document.createTextNode("Ready. The operation is " + OPS[state.op].label + " (" + OPS[state.op].verb + ") and the mode is " + (state.safe ? "safe" : "unsafe") + "."));
  }
  /**
   * Run the whole flow. With the reduced-motion preference it jumps straight to the end; otherwise one step is shown every 1100 milliseconds.
   */
  function run() {
    reset(); build();
    if (ctx.reduced) { while (advance()) { /* show the end state at once */ } return; }
    (function tick() { if (advance()) state.timer = setTimeout(tick, 1100); else state.timer = null; })();
  }

  /**
   * Switch to operation op: update the button states, example chips, field label and the default (attack) example text, then reset.
   */
  function setOp(op) {
    state.op = op;
    ORDER.forEach(function (k) { opBtns[k].setAttribute("aria-pressed", String(k === op)); });
    renderChips();
    inLab.firstChild.textContent = OPS[op].field;
    var p = OPS[op].presets[2][1];
    state.text = p; input.value = p;
    reset();
  }
  /**
   * Switch between safe (placeholders) and unsafe (joined strings) mode, then reset.
   */
  function setMode(safe) {
    state.safe = safe;
    safeBtn.setAttribute("aria-pressed", String(safe));
    unsafeBtn.setAttribute("aria-pressed", String(!safe));
    reset();
  }
  /**
   * Rebuild the example buttons for the current operation. Choosing one fills the text box.
   */
  function renderChips() {
    ctx.clear(chipRow);
    chipRow.appendChild(el("span", { "class": "widget-help", text: "Examples:" }));
    OPS[state.op].presets.forEach(function (p) {
      chipRow.appendChild(ctx.button(p[0] + ": " + p[1], function () { state.text = p[1]; input.value = p[1]; reset(); }, { "class": "chipbtn" }));
    });
  }

  ORDER.forEach(function (k) {
    // Create the operation buttons (the arrow is character code 8594), mode buttons, text box listener and the Run, Step and Reset buttons.
    opBtns[k] = ctx.button(OPS[k].label + " " + String.fromCharCode(8594) + " " + OPS[k].verb, function () { setOp(k); }, { "aria-pressed": String(k === state.op) });
    opRow.appendChild(opBtns[k]);
  });
  safeBtn = ctx.button("Safe: placeholders", function () { setMode(true); }, { "aria-pressed": "false" });
  unsafeBtn = ctx.button("Unsafe: joined string", function () { setMode(false); }, { "aria-pressed": "true" });
  modeRow.appendChild(safeBtn); modeRow.appendChild(unsafeBtn);
  input.addEventListener("input", function () { state.text = input.value; reset(); });
  runBtn = ctx.button("Run", run);
  // Step shows the next station only (it cancels any running animation); stepping past the end resets.
  stepBtn = ctx.button("Step", function () { if (!plan || state.step < 0) { reset(); build(); } stopTimer(); if (!advance()) { reset(); } });
  resetBtn = ctx.button("Reset", reset);

  // Show the first view (Read, unsafe, ready message) and attach everything to the container the host gave us.
  renderChips();
  renderIdle();
  out.textContent = "Ready. The operation is Read (SELECT) and the mode is unsafe.";
  root.appendChild(el("div", null, [title, help, opRow, modeRow, el("div", { "class": "widget-controls" }, [inLab]), chipRow,
    el("div", { "class": "widget-controls" }, [runBtn, stepBtn, resetBtn]), flow, resPane, out]));
});
