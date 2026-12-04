/* CRUD to SQL (IST 420, Week 11 Lecture B).
   One idea in three tabs: a data access layer turns a business request into a small, parameterized SQL statement,
   and keeps SQL, connections and row mapping out of every other layer.
     1. Request path: step one Pulse Fitness request (book, cancel or roster) down through the screen, the service, the
        data access layer and the database, and back. Shows what travels at each hop (DTO, entity, SQL plus parameters,
        rows) and what happens to the SQL if the data access layer is skipped.
     2. SQL translator: pick a table, a CRUD operation, columns and a WHERE choice. Reads the statement, its
        parameters, the data access method and the mistakes the choice would invite. Includes an injection check
        that contrasts pasting a typed value into SQL text with passing it as a parameter. Nothing is executed.
     3. Practice: eight Pulse Fitness requests; choose Create, Read, Update or Delete.
   Pulse numbers (capacity 20, seats taken 19 of 20) are illustrative values for the demo, not course facts.
   Nothing here depends on the course schedule. */
ISTW.register("crud-sql", function (root, ctx) {
  var el = ctx.el;

  ctx.css("crud-sql",
    ".cs-tabs{display:flex;flex-wrap:wrap;gap:.35rem;margin:.2rem 0 .8rem}" +
    ".cs-tabs button[aria-pressed=true]{background:var(--accent);color:var(--surface);border-color:var(--accent)}" +
    ".cs-row{display:flex;flex-wrap:wrap;gap:.35rem;margin:.3rem 0;align-items:center}" +
    ".cs-row button[aria-pressed=true]{background:var(--accent);color:var(--surface);border-color:var(--accent)}" +
    ".cs-lab{font-size:.8rem;color:var(--muted);margin:.5rem 0 .1rem}" +
    ".cs-stack{display:flex;flex-direction:column;gap:0;margin:.6rem 0}" +
    ".cs-card{border:1.5px solid var(--ink-soft);border-radius:8px;background:var(--surface-2);padding:.45rem .65rem;color:var(--ink)}" +
    ".cs-card h4{margin:0;font-size:.86rem;color:var(--ink)}" +
    ".cs-card p{margin:.1rem 0 0;font-size:.76rem;color:var(--muted)}" +
    ".cs-card.cs-dal{border-color:var(--accent)}" +
    ".cs-card.cs-on{outline:3px solid var(--accent);outline-offset:1px;background:color-mix(in srgb,var(--accent) 12%,var(--surface))}" +
    ".cs-card.cs-skip{border-style:dashed;opacity:.55}" +
    ".cs-link{min-height:2.1rem;display:flex;align-items:center;gap:.5rem;padding:.15rem .4rem;font-size:.78rem;color:var(--muted)}" +
    ".cs-link code{white-space:pre-wrap;word-break:break-word}" +
    ".cs-arrow{font-weight:700;color:var(--accent);min-width:1rem}" +
    ".cs-kind{font-size:.68rem;text-transform:uppercase;letter-spacing:.08em;border:1px solid var(--line-strong);border-radius:99px;padding:0 .4rem;color:var(--ink-soft)}" +
    ".cs-code{margin:.4rem 0;padding:.6rem .75rem;border:1px solid var(--line);border-radius:8px;background:var(--surface-2);color:var(--ink);font:.8rem/1.45 'IBM Plex Mono',ui-monospace,monospace;white-space:pre-wrap;word-break:break-word}" +
    ".cs-card2{border:1px solid var(--line);background:var(--surface-2);border-radius:8px;padding:.55rem .75rem;margin:.5rem 0;font-size:.86rem;color:var(--ink)}" +
    ".cs-note{margin:.2rem 0;font-size:.82rem;color:var(--ink-soft)}" +
    ".cs-note.cs-bad{color:var(--incorrect);font-weight:600}" +
    ".cs-note.cs-good{color:var(--correct)}" +
    ".cs-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(9rem,1fr));gap:.1rem .8rem}" +
    ".cs-grid label{display:flex;gap:.35rem;align-items:center;font-size:.82rem;color:var(--ink)}" +
    ".cs-trace{margin:.4rem 0 0 1.1rem;padding:0;font-size:.78rem;color:var(--ink-soft)}" +
    ".cs-trace li{margin:.1rem 0}" +
    ".cs-unsafe{border-left:4px solid var(--incorrect);padding-left:.6rem}" +
    ".cs-safe{border-left:4px solid var(--correct);padding-left:.6rem}" +
    ".cs-q{font-size:.95rem;color:var(--ink);margin:.4rem 0}");

  /* ------------------------------------------------------------------ data */
  var LAYERS = [
    { name: "Member app screen", sub: "human-computer interaction layer" },
    { name: "BookingService", sub: "problem domain layer" },
    { name: "BookingRepository", sub: "data access layer" },
    { name: "Database", sub: "storage" }
  ];
  var KIND = { dto: "DTO", call: "call", entity: "entity", sql: "SQL", rows: "rows", value: "value" };

  function buildSteps(op, full) {
    var taken = full ? 20 : 19;
    var outcome = full ? "Waitlisted" : "Confirmed";
    if (op === "book") {
      return [
        { at: 0, to: 1, kind: "dto", p: "book(BookingRequest {memberId: 2041, sessionId: 812})",
          t: "Priya taps Book. The screen packs two values into a BookingRequest, a data transfer object (DTO), and hands it to the service. It never mentions a table." },
        { at: 1, to: 2, kind: "call", p: "seatsTaken(812)",
          t: "The service needs one fact before it can apply the capacity rule, so it asks the repository for the number of seats taken. It does not say how to count." },
        { at: 2, to: 3, kind: "sql", sql: true,
          p: "SELECT COUNT(*) FROM bookings WHERE session_id = ? AND status IN ('Confirmed', 'CheckedIn')   parameters: [812]",
          t: "The data access layer turns the request into SQL. The value 812 travels beside the statement as a parameter, never pasted into the text." },
        { at: 3, to: 2, kind: "rows", p: "one row: " + taken,
          t: "The database counts and answers with a single row." },
        { at: 2, to: 1, kind: "value", p: "the number " + taken,
          t: "The repository hands back a plain number, not a row object. The service never sees column names." },
        { at: 1, to: null, kind: "entity", p: "Booking: Requested to " + outcome,
          t: full
            ? "Capacity is 20 and 20 are taken. The rule capacityChecked [class full] moves the new Booking from Requested to Waitlisted. This rule lives in the service and the Booking class, not in SQL."
            : "Capacity is 20 and 19 are taken. The rule capacityChecked [seats available] moves the new Booking from Requested to Confirmed. This rule lives in the service and the Booking class, not in SQL." },
        { at: 1, to: 2, kind: "entity", p: "add(Booking)",
          t: "The service hands the finished Booking entity to the repository to be saved." },
        { at: 2, to: 3, kind: "sql", sql: true,
          p: "INSERT INTO bookings (member_id, session_id, status) VALUES (?, ?, ?)   parameters: [2041, 812, '" + outcome + "']",
          t: "The repository maps the entity's fields onto columns. The count and this insert belong in one transaction, so two members cannot both take the last seat. The service owns that boundary." },
        { at: 3, to: 2, kind: "rows", p: "new key: 5531",
          t: "The database generates booking_id and returns it." },
        { at: 2, to: 1, kind: "entity", p: "Booking (id 5531, " + outcome + ")",
          t: "The repository sets the new id on the entity and returns it." },
        { at: 1, to: 0, kind: "dto", p: "BookingResult {status: " + outcome + "}",
          t: "The service answers the screen with a DTO: a status and a message. The screen sees neither the entity nor any SQL, and shows " + (full ? "that Priya is on the waitlist." : "that Priya is booked.") }
      ];
    }
    if (op === "cancel") {
      return [
        { at: 0, to: 1, kind: "dto", p: "cancel(CancelRequest {bookingId: 5531})",
          t: "Priya taps Cancel on her booking." },
        { at: 1, to: 2, kind: "call", p: "get(5531)",
          t: "The service needs the current Booking to apply the rules." },
        { at: 2, to: 3, kind: "sql", sql: true,
          p: "SELECT booking_id, member_id, session_id, status, created_at FROM bookings WHERE booking_id = ?   parameters: [5531]",
          t: "A read by primary key: one parameter, at most one row." },
        { at: 3, to: 2, kind: "rows", p: "one row",
          t: "The database returns the row." },
        { at: 2, to: 1, kind: "entity", p: "Booking (id 5531, Confirmed)",
          t: "The repository maps the row onto a Booking entity: columns become attributes, and the text 'Confirmed' becomes a status value the program understands." },
        { at: 1, to: null, kind: "entity", p: "memberCancels [before class start]",
          t: "The Booking state machine allows Confirmed to Cancelled on memberCancels only while the class has not started. The service checks that guard and calls cancel() on the entity. The database cannot know this rule." },
        { at: 1, to: 2, kind: "call", p: "updateStatus(5531, Cancelled)",
          t: "The service asks the repository to store the new status." },
        { at: 2, to: 3, kind: "sql", sql: true,
          p: "UPDATE bookings SET status = ? WHERE booking_id = ?   parameters: ['Cancelled', 5531]",
          t: "Cancelling is an UPDATE, not a DELETE: the row stays as history. Promoting the next waitlisted member is a second UPDATE, and both belong in one transaction owned by the service." },
        { at: 3, to: 2, kind: "rows", p: "1 row changed",
          t: "The database reports how many rows changed. Zero would mean there was no such booking." },
        { at: 2, to: 1, kind: "value", p: "done, or a clear error",
          t: "The repository returns normally, or raises a clear error if no row changed." },
        { at: 1, to: 0, kind: "dto", p: "CancelResult {status: Cancelled}",
          t: "The service answers the screen with a small DTO and the screen shows the confirmation." }
      ];
    }
    return [
      { at: 0, to: 1, kind: "call", p: "roster(sessionId: 812)",
        t: "A front-desk associate opens the roster for the 6:00 cycling class." },
      { at: 1, to: 2, kind: "call", p: "rosterFor(812)",
        t: "The service asks for a roster. It does not say how to build one." },
      { at: 2, to: 3, kind: "sql", sql: true,
        p: "SELECT m.name, b.status FROM bookings b JOIN members m ON m.member_id = b.member_id WHERE b.session_id = ? ORDER BY m.name   parameters: [812]",
        t: "One statement joins the two tables. Fetching each member separately would cost one query for the bookings plus one per booking, the N+1 problem." },
      { at: 3, to: 2, kind: "rows", p: "20 rows",
        t: "The database returns one row per booking, 20 in this example." },
      { at: 2, to: 1, kind: "dto", p: "RosterRow x 20",
        t: "The repository maps each row onto a RosterRow, a DTO holding just a name and a status. No Member or Booking entity is built." },
      { at: 1, to: 0, kind: "dto", p: "list of RosterRow",
        t: "The service passes the list on. No business rule applies here." },
      { at: 0, to: null, kind: "dto", p: "screen draws the list",
        t: "The screen shows a name and a status and nothing else, so it cannot come to depend on other fields." }
    ];
  }

  var TABLES = {
    members: { s: "member", pk: "member_id", cols: [
      { n: "member_id", pk: true }, { n: "name", text: true, nn: true }, { n: "email", text: true, nn: true, uniq: true },
      { n: "joined_on", nn: true }] },
    bookings: { s: "booking", pk: "booking_id", cols: [
      { n: "booking_id", pk: true }, { n: "member_id", fk: "members", nn: true }, { n: "session_id", fk: "class_sessions", nn: true },
      { n: "status", text: true, nn: true }, { n: "created_at", nn: true, def: true }] },
    class_sessions: { s: "class_session", pk: "session_id", cols: [
      { n: "session_id", pk: true }, { n: "studio_id", fk: "studios", nn: true }, { n: "topic", text: true, nn: true },
      { n: "starts_at", nn: true }, { n: "capacity", nn: true }] },
    equipment: { s: "equipment", pk: "equipment_id", cols: [
      { n: "equipment_id", pk: true }, { n: "studio_id", fk: "studios", nn: true }, { n: "name", text: true, nn: true },
      { n: "status", text: true, nn: true }, { n: "purchase_date" }] }
  };
  var TABLE_ORDER = ["members", "bookings", "class_sessions", "equipment"];

  var SCEN = [
    { q: "Priya taps Book and the system saves a new booking.", a: "C", sql: "INSERT",
      why: "A new row is being added, so this is Create. The database generates the booking_id and the method returns it." },
    { q: "A front-desk associate opens the roster for the 6:00 cycling class.", a: "R", sql: "SELECT",
      why: "Nothing is changed, only fetched. A join to members can return the whole roster in one statement." },
    { q: "A member corrects the email address on her profile.", a: "U", sql: "UPDATE",
      why: "An existing row changes one column. The WHERE clause must name the member, or every row would change. Because email is unique, a duplicate must be turned into a clear error." },
    { q: "A booking moves from Confirmed to Cancelled because the member cancels.", a: "U", sql: "UPDATE",
      why: "This trap is common. Cancelled is a state in the Booking state machine, so the row stays and its status changes. Nothing is deleted." },
    { q: "The next member on the waitlist is promoted from Waitlisted to Confirmed.", a: "U", sql: "UPDATE",
      why: "A status change again. It runs in the same transaction as the cancellation that freed the seat." },
    { q: "A coordinator logs a new maintenance record for a treadmill.", a: "C", sql: "INSERT",
      why: "A new row for a new event. The maintenance history only grows, so there is no update and no delete in the normal flow." },
    { q: "An administrator removes a duplicate member record that was created by mistake and has no bookings.", a: "D", sql: "DELETE",
      why: "The row is removed for good. The data access layer first checks that no bookings point at it, as Lab 05 does, and refuses otherwise." },
    { q: "A manager's report counts last week's bookings for each status.", a: "R", sql: "SELECT",
      why: "A read that groups and counts. The SELECT statement can do the counting, so the program does not need to fetch every row." }
  ];

  /* ----------------------------------------------------------------- state */
  var st = {
    tab: "path",
    op: "book", full: false, step: 0, skip: false, timer: null,
    tbl: "bookings", crud: "read", cols: {}, where: "pk", join: false, typed: "x' OR '1'='1",
    si: 0, score: 0, answered: false
  };

  var title = el("p", { "class": "widget-title", text: "From a request to SQL: the data access layer" });
  var help = el("p", { "class": "widget-help" });
  var tabs = el("div", { "class": "cs-tabs", role: "group", "aria-label": "Views" });
  var body = el("div");
  var out = el("div", { "class": "widget-out", "aria-live": "polite" });
  var tabBtns = {};

  function stopPlay() {
    if (st.timer) { clearTimeout(st.timer); st.timer = null; }
  }

  [["path", "Request path"], ["sql", "SQL translator"], ["practice", "Practice"]].forEach(function (t) {
    var b = ctx.button(t[1], function () { stopPlay(); st.tab = t[0]; render(); }, { "aria-pressed": "false" });
    tabBtns[t[0]] = b;
    tabs.appendChild(b);
  });

  function setPressed(group, key) {
    Object.keys(group).forEach(function (k) { group[k].setAttribute("aria-pressed", String(k === key)); });
  }

  function render() {
    setPressed(tabBtns, st.tab);
    ctx.clear(body);
    if (st.tab === "path") renderPath();
    else if (st.tab === "sql") renderSql();
    else renderPractice();
  }

  /* ----------------------------------------------------------- tab 1: path */
  function remap(i) { return st.skip && i === 2 ? 1 : i; }

  function renderPath() {
    help.textContent = "Pick a request and press Step. Watch what travels between layers, and which layer is allowed to know about SQL.";
    var steps = buildSteps(st.op, st.full);
    if (st.step >= steps.length) st.step = steps.length - 1;
    if (st.step < 0) st.step = 0;
    var cur = steps[st.step];

    var opRow = el("div", { "class": "cs-row", role: "group", "aria-label": "Request" });
    var opBtns = {};
    [["book", "Book a class"], ["cancel", "Cancel a booking"], ["roster", "Class roster"]].forEach(function (o) {
      var b = ctx.button(o[1], function () { stopPlay(); st.op = o[0]; st.step = 0; render(); }, { "aria-pressed": String(st.op === o[0]) });
      opBtns[o[0]] = b;
      opRow.appendChild(b);
    });

    var opts = el("div", { "class": "cs-row" });
    var skipBox = el("input", { type: "checkbox", id: ctx.uid("cs-skip") });
    skipBox.checked = st.skip;
    skipBox.addEventListener("change", function () { st.skip = skipBox.checked; render(); });
    opts.appendChild(el("label", { "for": skipBox.id }, [skipBox, " Skip the data access layer (SQL written in the service)"]));
    if (st.op === "book") {
      var fullBox = el("input", { type: "checkbox", id: ctx.uid("cs-full") });
      fullBox.checked = st.full;
      fullBox.addEventListener("change", function () { st.full = fullBox.checked; render(); });
      opts.appendChild(el("label", { "for": fullBox.id }, [fullBox, " Class is full (20 of 20)"]));
    }

    var stack = el("div", { "class": "cs-stack" });
    var activeFrom = remap(cur.at);
    var activeTo = cur.to == null ? null : remap(cur.to);
    LAYERS.forEach(function (L, i) {
      var cls = "cs-card" + (i === 2 ? " cs-dal" : "");
      if (st.skip && i === 2) cls += " cs-skip";
      if (i === activeFrom || (activeTo != null && i === activeTo && activeTo !== activeFrom)) cls += " cs-on";
      stack.appendChild(el("div", { "class": cls }, [
        el("h4", { text: L.name + (st.skip && i === 2 ? " (skipped)" : "") }), el("p", { text: L.sub })]));
      if (i < LAYERS.length - 1) {
        var link = el("div", { "class": "cs-link" });
        var lo = Math.min(cur.at, cur.to == null ? cur.at : cur.to);
        var hi = Math.max(cur.at, cur.to == null ? cur.at : cur.to);
        var hop = cur.to != null && lo === i && hi === i + 1;
        if (hop && !(st.skip && (i === 1 || i === 2))) {
          link.appendChild(el("span", { "class": "cs-arrow", text: cur.to > cur.at ? "↓" : "↑" }));
          link.appendChild(el("span", { "class": "cs-kind", text: KIND[cur.kind] }));
          link.appendChild(el("code", { text: cur.p }));
        } else if (hop && st.skip && cur.sql && i === 2) {
          link.appendChild(el("span", { "class": "cs-kind", text: "SQL" }));
          link.appendChild(el("code", { text: "written inside BookingService: " + cur.p }));
        } else {
          link.appendChild(el("span", { text: "·" }));
        }
        stack.appendChild(link);
      }
    });

    var controls = el("div", { "class": "widget-controls" });
    controls.appendChild(ctx.button("Back", function () { stopPlay(); st.step = Math.max(0, st.step - 1); render(); }));
    controls.appendChild(ctx.button("Step", function () { stopPlay(); st.step = Math.min(steps.length - 1, st.step + 1); render(); }));
    controls.appendChild(ctx.button("Restart", function () { stopPlay(); st.step = 0; render(); }));
    if (!ctx.reduced) {
      controls.appendChild(ctx.button(st.timer ? "Pause" : "Play", function () {
        if (st.timer) { stopPlay(); render(); return; }
        if (st.step >= steps.length - 1) st.step = 0;
        var tick = function () {
          if (!body.isConnected) { st.timer = null; return; }
          if (st.step < steps.length - 1) {
            st.step += 1;
            render();
            st.timer = setTimeout(tick, 1800);
          } else { st.timer = null; render(); }
        };
        st.timer = setTimeout(tick, 600);
        render();
      }, { "aria-pressed": String(!!st.timer) }));
    } else {
      controls.appendChild(el("span", { "class": "cs-note", text: "Reduced motion is on, so use Step." }));
    }

    var trace = el("ol", { "class": "cs-trace", "aria-label": "Steps so far" });
    for (var k = 0; k <= st.step; k++) {
      var s = steps[k];
      var line = LAYERS[remap(s.at)].name + (s.to == null ? ": " : (s.to > s.at ? " asks " : " answers ") + LAYERS[remap(s.to)].name + ": ") + (s.sql ? "SQL statement" : s.p);
      trace.appendChild(el("li", { text: line }));
    }

    var sqlCount = steps.filter(function (s) { return s.sql; }).length;
    var text = "Step " + (st.step + 1) + " of " + steps.length + ". " + cur.t;
    if (st.skip) {
      text += " Without a data access layer, the " + sqlCount + " SQL statement" + (sqlCount === 1 ? "" : "s") +
        " in this flow would be written inside the service or screen code. A database change, or even a renamed column, means finding and editing every place that touches the table.";
    } else if (cur.sql) {
      text += " All " + sqlCount + " SQL statement" + (sqlCount === 1 ? "" : "s") + " in this flow live in the repository class, so a database change is made in one place.";
    }
    out.textContent = text;

    body.appendChild(el("div", null, [opRow, opts, stack, controls, trace]));
  }

  /* ------------------------------------------------------- tab 2: translator */
  function tdef() { return TABLES[st.tbl]; }

  function whereOptions() {
    var t = tdef();
    var o = [{ v: "pk", l: "Primary key (" + t.pk + ")" }];
    t.cols.forEach(function (c) { if (c.fk) o.push({ v: "fk:" + c.n, l: "Foreign key (" + c.n + ")" }); });
    t.cols.forEach(function (c) { if (c.text && !c.pk) o.push({ v: "text:" + c.n, l: "Text column (" + c.n + ")" }); });
    o.push({ v: "none", l: "No WHERE (every row)" });
    return o;
  }

  function resetCols() {
    var t = tdef();
    st.cols = {};
    t.cols.forEach(function (c) {
      var on;
      if (st.crud === "create") on = !c.pk;
      else if (st.crud === "read") on = true;
      else if (st.crud === "update") on = false;
      else on = false;
      st.cols[c.n] = on;
    });
    if (st.crud === "update") {
      var pick = t.cols.filter(function (c) { return !c.pk && !c.fk; })[0];
      if (pick) st.cols[pick.n] = true;
      var stat = t.cols.filter(function (c) { return c.n === "status"; })[0];
      if (stat) { st.cols = {}; t.cols.forEach(function (c) { st.cols[c.n] = c.n === "status"; }); }
    }
    var wo = whereOptions().map(function (x) { return x.v; });
    if (st.crud === "create") st.where = "pk";
    else if (wo.indexOf(st.where) < 0) st.where = "pk";
    if (!(st.crud === "read" && st.tbl === "bookings")) st.join = false;
  }

  function selected() {
    return tdef().cols.filter(function (c) { return st.cols[c.n]; });
  }

  function whereInfo() {
    var t = tdef();
    var p = st.where.split(":");
    if (p[0] === "pk") return { col: t.pk, kind: "pk", text: false };
    if (p[0] === "fk") return { col: p[1], kind: "fk", text: false };
    if (p[0] === "text") return { col: p[1], kind: "text", text: true };
    return { col: null, kind: "none", text: false };
  }

  function plural(s) { return s.slice(-1) === "t" && s === "equipment" ? "equipment" : s + "s"; }

  function translate() {
    var t = tdef();
    var sel = selected();
    var w = whereInfo();
    var names = sel.map(function (c) { return c.n; });
    var alias = st.join ? "b." : "";
    var res = { sql: "", params: [], method: "", notes: [], ok: true };
    var wclause = w.col ? ("WHERE " + alias + w.col + " = ?") : "";
    var wparam = w.col ? [w.col] : [];
    var s = t.s;

    if (st.crud === "create") {
      if (!names.length) { res.ok = false; res.sql = "-- tick at least one column"; return res; }
      res.sql = "INSERT INTO " + st.tbl + " (" + names.join(", ") + ")\nVALUES (" + names.map(function () { return "?"; }).join(", ") + ")";
      res.params = names;
      res.method = "def create_" + s + "(conn, " + names.join(", ") + ") -> int:\n    # returns the new " + t.pk;
      res.notes.push({ t: t.pk + " is generated by the database. The method returns it (cursor.lastrowid in SQLite, as in Lab 05).", c: "good" });
      t.cols.forEach(function (c) {
        if (c.pk) return;
        if (!st.cols[c.n] && c.nn && !c.def) res.notes.push({ t: c.n + " is NOT NULL and has no default, so the database will reject this INSERT.", c: "bad" });
        if (!st.cols[c.n] && c.def) res.notes.push({ t: c.n + " is filled by a column default, so leaving it out is fine.", c: "good" });
        if (st.cols[c.n] && c.fk) res.notes.push({ t: c.n + " must match an existing " + c.fk + " row. A data access layer checks this and raises a clear error. SQLite enforces foreign keys only when each connection switches that on.", c: "" });
        if (st.cols[c.n] && c.uniq) res.notes.push({ t: c.n + " is UNIQUE: a duplicate raises an IntegrityError, which the data access layer translates into an error the service understands (Lab 05 raises ValueError).", c: "" });
      });
      if (st.tbl === "bookings" && st.cols.status) res.notes.push({ t: "The DAL stores whatever status it is given from the seven allowed values. Which status a new booking gets, Confirmed or Waitlisted, is decided by the service from the capacity rule.", c: "" });
    } else if (st.crud === "read") {
      var colList = st.join ? names.map(function (n) { return "b." + n; }).concat(["m.name"]) : (names.length ? names : ["*"]);
      if (st.join && !names.length) colList = ["m.name"];
      res.sql = "SELECT " + colList.join(", ") + "\nFROM " + st.tbl + (st.join ? " b\nJOIN members m ON m.member_id = b.member_id" : "") +
        (wclause ? "\n" + wclause : "");
      if (w.kind === "pk") res.sql += "";
      else if (w.kind !== "pk" && w.kind !== "none") res.sql += "\nORDER BY " + (st.join ? "m.name" : t.pk);
      res.params = wparam;
      if (w.kind === "pk") res.method = "def get_" + s + "(conn, " + t.pk + ") -> dict | None:";
      else if (w.kind === "fk") res.method = "def list_" + plural(s) + "_for_" + w.col.replace(/_id$/, "") + "(conn, " + w.col + ") -> list:";
      else if (w.kind === "text") res.method = "def find_" + plural(s) + "_by_" + w.col + "(conn, " + w.col + ") -> list:";
      else res.method = "def list_all_" + plural(s) + "(conn) -> list:";
      if (st.join) res.method = res.method.replace("def ", "def roster_").replace("roster_list_", "roster_").replace("roster_get_", "roster_").replace("roster_find_", "roster_");
      res.notes.push({ t: "The method returns dictionaries or DTOs, not raw database rows, so callers never depend on the database driver.", c: "good" });
      if (w.kind === "none") res.notes.push({ t: "No WHERE reads every row. That is fine for a short lookup table and risky for bookings, which grow all the time. Add a filter or a limit.", c: "bad" });
      if (st.join) res.notes.push({ t: "One statement returns the roster with member names. Fetching each member in a separate query would cost 1 + N queries, the N+1 problem.", c: "good" });
      if (!names.length && !st.join) res.notes.push({ t: "No columns ticked, so the statement reads SELECT * . Naming the columns you need keeps the mapping stable when a table gains a column.", c: "" });
    } else if (st.crud === "update") {
      var upd = sel.filter(function (c) { return !c.pk; }).map(function (c) { return c.n; });
      if (!upd.length) { res.ok = false; res.sql = "-- tick at least one column to change"; return res; }
      res.sql = "UPDATE " + st.tbl + "\nSET " + upd.map(function (n) { return n + " = ?"; }).join(", ") + (wclause ? "\n" + wclause : "");
      res.params = upd.concat(wparam);
      var key = w.col || "key";
      res.method = "def update_" + s + "(conn, " + key + ", " + upd.join(", ") + ") -> None:\n    # raise ValueError if no row changed";
      if (w.kind === "none") res.notes.push({ t: "No WHERE: this statement rewrites " + upd.join(", ") + " in every row of " + st.tbl + ". It is valid SQL and a disaster. Always check that an UPDATE names the rows it means.", c: "bad" });
      else if (w.kind === "pk") res.notes.push({ t: "The statement reports how many rows it changed. Zero means there was no such " + s + ", and the method should say so.", c: "good" });
      else res.notes.push({ t: "This WHERE can match many rows, so many rows change at once. That is sometimes intended, but say so in the method name.", c: "" });
      if (st.tbl === "bookings" && upd.indexOf("status") >= 0) res.notes.push({ t: "The DAL only stores the new status. Whether Confirmed to Cancelled is a legal move is decided by the service and the Booking state machine, before this method is called.", c: "" });
      if (upd.indexOf("email") >= 0) res.notes.push({ t: "email is UNIQUE. If another member already has it, translate the IntegrityError into a clear error, as Lab 05 does.", c: "" });
      sel.forEach(function (c) { if (c.pk) res.notes.push({ t: c.n + " is the primary key and should not be updated. It is left out of the SET list.", c: "" }); });
    } else {
      res.sql = "DELETE FROM " + st.tbl + (wclause ? "\n" + wclause : "");
      res.params = wparam;
      res.method = "def delete_" + s + "(conn, " + (w.col || "key") + ") -> None:\n    # refuse, or raise, when other rows depend on it";
      if (w.kind === "none") res.notes.push({ t: "No WHERE: this statement removes every row in " + st.tbl + ". Check the WHERE clause before anything else.", c: "bad" });
      if (st.tbl === "bookings") res.notes.push({ t: "Cancelling a booking is an UPDATE of its status, not a DELETE. Delete a booking row only to remove a mistake, because bookings are history that reports and disputes depend on.", c: "bad" });
      if (st.tbl === "members") res.notes.push({ t: "Refuse to delete a member who still has bookings, as Lab 05 does. A cascading delete would silently erase booking history.", c: "" });
      if (st.tbl === "class_sessions") res.notes.push({ t: "A session with bookings should be cancelled, not deleted. Refuse the delete while bookings point at it.", c: "" });
      if (st.tbl === "equipment") res.notes.push({ t: "Maintenance records point at equipment. Prefer a status such as out of service over a delete, so the history stays.", c: "" });
    }
    return res;
  }

  function renderSql() {
    help.textContent = "Choose a table and an operation. The tool writes the SQL with placeholders, the parameters and the data access method, and flags what that choice invites. Nothing is executed.";
    var t = tdef();
    var tblRow = el("div", { "class": "cs-row", role: "group", "aria-label": "Table" });
    var tblBtns = {};
    TABLE_ORDER.forEach(function (k) {
      var b = ctx.button(k, function () { st.tbl = k; resetCols(); render(); }, { "aria-pressed": String(st.tbl === k) });
      tblBtns[k] = b;
      tblRow.appendChild(b);
    });
    var opRow = el("div", { "class": "cs-row", role: "group", "aria-label": "Operation" });
    [["create", "Create"], ["read", "Read"], ["update", "Update"], ["delete", "Delete"]].forEach(function (o) {
      opRow.appendChild(ctx.button(o[1], function () { st.crud = o[0]; resetCols(); render(); }, { "aria-pressed": String(st.crud === o[0]) }));
    });

    var parts = [el("div", { "class": "cs-lab", text: "Table" }), tblRow, el("div", { "class": "cs-lab", text: "Operation" }), opRow];

    if (st.crud !== "delete") {
      var grid = el("div", { "class": "cs-grid", role: "group", "aria-label": st.crud === "read" ? "Columns to read" : "Columns to set" });
      t.cols.forEach(function (c) {
        var cb = el("input", { type: "checkbox", id: ctx.uid("cs-col") });
        cb.checked = !!st.cols[c.n];
        cb.addEventListener("change", function () { st.cols[c.n] = cb.checked; render(); });
        grid.appendChild(el("label", { "for": cb.id }, [cb, " " + c.n + (c.pk ? " (PK)" : c.fk ? " (FK)" : "")]));
      });
      parts.push(el("div", { "class": "cs-lab", text: st.crud === "read" ? "Columns to read" : "Columns to set" }));
      parts.push(grid);
    }
    if (st.crud !== "create") {
      var sel = el("select", { id: ctx.uid("cs-where"), "aria-label": "Match rows by" });
      whereOptions().forEach(function (o) {
        var op = el("option", { value: o.v, text: o.l });
        if (o.v === st.where) op.selected = true;
        sel.appendChild(op);
      });
      sel.addEventListener("change", function () { st.where = sel.value; render(); });
      parts.push(el("div", { "class": "cs-lab", text: "Match rows by" }));
      parts.push(el("div", { "class": "cs-row" }, sel));
    }
    if (st.crud === "read" && st.tbl === "bookings") {
      var jb = el("input", { type: "checkbox", id: ctx.uid("cs-join") });
      jb.checked = st.join;
      jb.addEventListener("change", function () { st.join = jb.checked; render(); });
      parts.push(el("div", { "class": "cs-row" }, el("label", { "for": jb.id }, [jb, " Also return the member name (JOIN members)"])));
    }

    var r = translate();
    parts.push(el("div", { "class": "cs-lab", text: "SQL (placeholders, not values)" }));
    parts.push(el("pre", { "class": "cs-code", text: r.sql }));
    parts.push(el("div", { "class": "cs-lab", text: "Parameters, in order" }));
    parts.push(el("div", { "class": "cs-note", text: r.params.length ? r.params.join(", ") : "none" }));
    if (r.method) {
      parts.push(el("div", { "class": "cs-lab", text: "Data access method" }));
      parts.push(el("pre", { "class": "cs-code", text: r.method }));
    }
    var notes = el("div", { "class": "cs-card2" });
    r.notes.forEach(function (n) {
      notes.appendChild(el("div", { "class": "cs-note" + (n.c === "bad" ? " cs-bad" : n.c === "good" ? " cs-good" : ""), text: n.t }));
    });
    if (r.notes.length) parts.push(notes);

    /* injection check */
    var w = whereInfo();
    var inj = el("div", { "class": "cs-card2" });
    inj.appendChild(el("div", { "class": "cs-lab", text: "Injection check: a value a user typed" }));
    var ti = el("input", { type: "text", id: ctx.uid("cs-typed"), "aria-label": "Value a user typed", value: st.typed });
    ti.addEventListener("input", function () { st.typed = ti.value; renderInject(); });
    inj.appendChild(el("div", { "class": "cs-row" }, ti));
    var injOut = el("div");
    inj.appendChild(injOut);
    function renderInject() {
      ctx.clear(injOut);
      if (!(w.kind === "text" && st.crud !== "create")) {
        injOut.appendChild(el("div", { "class": "cs-note", text: "To try it, choose Read, Update or Delete and set Match rows by to a text column, such as email or status." }));
        return;
      }
      var v = String(st.typed);
      var unsafe = r.sql.replace(/(\S+) = \?\s*$/, "$1 = '" + v.replace(/\$/g, "$$$$") + "'");
      var breaks = v.indexOf("'") >= 0;
      injOut.appendChild(el("div", { "class": "cs-unsafe" }, [
        el("div", { "class": "cs-note cs-bad", text: "Pasted into the SQL text (never do this):" }),
        el("pre", { "class": "cs-code", text: unsafe }),
        el("div", { "class": "cs-note", text: breaks
          ? "The typed quote ends the string early, and everything after it is read as SQL. The WHERE clause no longer means what the developer wrote. This is SQL injection."
          : "Harmless with this value, but only because nobody typed anything tricky. The pasted style is wrong whatever the input. Try typing a single quote." })]));
      injOut.appendChild(el("div", { "class": "cs-safe" }, [
        el("div", { "class": "cs-note cs-good", text: "Passed as a parameter (always do this):" }),
        el("pre", { "class": "cs-code", text: r.sql.replace(/\n/g, "\n") + "\n-- parameter " + w.col + " = " + JSON.stringify(v) }),
        el("div", { "class": "cs-note", text: "The database receives the statement and the value separately, so the typed text is only ever a value. It finds no matching row and does nothing else." })]));
    }
    renderInject();
    parts.push(inj);

    var firstWord = r.sql.split(/\s/)[0].replace("--", "");
    out.textContent = r.ok
      ? (st.crud.charAt(0).toUpperCase() + st.crud.slice(1)) + " on " + st.tbl + " becomes " + firstWord + ", with " + r.params.length + " parameter" + (r.params.length === 1 ? "" : "s") + ". " + (r.notes.length ? r.notes[0].t : "")
      : "Choose at least one column.";
    body.appendChild(el("div", null, parts));
  }

  /* ---------------------------------------------------------- tab 3: practice */
  function renderPractice() {
    help.textContent = "Eight requests from Pulse Fitness. Decide whether each is a Create, Read, Update or Delete, then read why.";
    var sc = SCEN[st.si];
    var done = st.si >= SCEN.length;
    var parts = [];
    if (done) {
      parts.push(el("div", { "class": "cs-card2" }, [el("b", { text: "Finished. " }),
        "You matched " + st.score + " of " + SCEN.length + ". The Update trap, treating a cancellation as a delete, is the one to remember."]));
      parts.push(el("div", { "class": "widget-controls" }, ctx.button("Start again", function () { st.si = 0; st.score = 0; st.answered = false; render(); })));
      out.textContent = "Finished: " + st.score + " of " + SCEN.length + " correct.";
      body.appendChild(el("div", null, parts));
      return;
    }
    parts.push(el("div", { "class": "cs-lab", text: "Request " + (st.si + 1) + " of " + SCEN.length }));
    parts.push(el("div", { "class": "cs-q", text: sc.q }));
    var row = el("div", { "class": "cs-row", role: "group", "aria-label": "Choose an operation" });
    [["C", "Create"], ["R", "Read"], ["U", "Update"], ["D", "Delete"]].forEach(function (o) {
      row.appendChild(ctx.button(o[1], function () {
        if (st.answered) return;
        st.answered = true;
        var right = o[0] === sc.a;
        if (right) st.score += 1;
        out.textContent = (right ? "Correct. " : "Not quite. The answer is " + sc.a + ", SQL " + sc.sql + ". ") + sc.why;
        render2();
      }));
    });
    parts.push(row);
    var nextRow = el("div", { "class": "widget-controls" });
    if (st.answered) {
      nextRow.appendChild(ctx.button(st.si === SCEN.length - 1 ? "See result" : "Next request", function () { st.si += 1; st.answered = false; render(); }));
    }
    parts.push(nextRow);
    if (!st.answered) out.textContent = "Score so far: " + st.score + ".";
    body.appendChild(el("div", null, parts));
    function render2() { var keep = out.textContent; render(); out.textContent = keep; }
  }

  root.appendChild(el("div", null, [title, help, tabs, body, out]));
  render();
});
