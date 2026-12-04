/* Persistence chooser (IST 420, Week 11 Lecture A).
   Four tabs on one idea: the storage format follows the data and the questions asked of it.
     1. Compare: a filterable table of ten persistence formats. Tick the needs a Pulse Fitness feature has and the
        formats that are weak at any of them drop out.
     2. Scenario: nine Pulse Fitness storage decisions. Pick a format and the deciding factor, then read the reasoning.
     3. SQL vs NoSQL: the same class session stored as relational rows and as one JSON-like document, with four
        questions that favour one shape or the other.
     4. Consistency: a central database and a studio node, a link that can drop, and the difference between refusing
        a booking (strong consistency) and accepting it locally and reconciling later (eventual consistency).
   Ratings in the comparison table describe the typical design of each category, not every product. The two future
   scenarios (equipment sensors, member recommendations) are hypothetical and outside the case packet's scope; the
   volume figures are illustrative assumptions. No schedule facts live in this file. */
// HOW TO USE: the student moves between the four tabs with the buttons at the top.
// Compare: tick the needs a feature has; formats that are weak at any ticked need disappear and the rest are ranked.
// Scenario: choose a scenario, pick a storage format and the deciding factor, press "Check my choice", read the feedback.
// SQL vs NoSQL: pick one of four questions to see the SQL and the document-store version side by side, with a verdict.
// Consistency: cut or restore the link and book seats from the app or from the studio desk in each consistency mode.
// HOW IT REGISTERS: ISTW.register(name, function (root, ctx)) is supplied by the shared widget runtime, which calls
// the function with root (DOM node to fill) and ctx (helpers: el builds elements, css injects a stylesheet once,
// uid makes unique ids, clear empties a node, button builds a button).
ISTW.register("persistence-chooser", function (root, ctx) {
  var el = ctx.el;

  // Inject this widget's stylesheet (pc- prefix keeps the class names unique).
  ctx.css("persistence-chooser",
    ".pc-tabs{display:flex;flex-wrap:wrap;gap:.35rem;margin:.2rem 0 .8rem}" +
    ".pc-note{font-size:.8rem;color:var(--muted);margin:.3rem 0}" +
    ".pc-scroll{overflow-x:auto;max-width:100%}" +
    ".pc-table{width:100%;border-collapse:collapse;margin:.4rem 0;font-size:.8rem;min-width:36rem}" +
    ".pc-table th,.pc-table td{border:1px solid var(--line);padding:.35rem .45rem;text-align:left;vertical-align:top}" +
    ".pc-table th{background:var(--surface-2);font-weight:600}" +
    ".pc-fit{white-space:nowrap}" +
    ".pc-s2{color:var(--correct);font-weight:600}" +
    ".pc-s1{color:var(--partial);font-weight:600}" +
    ".pc-s0{color:var(--incorrect);font-weight:600}" +
    ".pc-filters{display:flex;flex-wrap:wrap;gap:.3rem .9rem;margin:.4rem 0}" +
    ".pc-filters label{font-size:.82rem;display:flex;align-items:center;gap:.35rem;color:var(--ink-soft)}" +
    ".pc-story{border:1px solid var(--line);background:var(--surface-2);border-radius:8px;padding:.6rem .8rem;margin:.5rem 0;font-size:.9rem;color:var(--ink)}" +
    ".pc-h{font-weight:600;font-size:.84rem;color:var(--ink);margin:.7rem 0 .2rem}" +
    ".pc-pre{background:var(--code-bg);color:var(--code-ink);border-radius:8px;padding:.5rem .65rem;font:12px/1.45 'IBM Plex Mono',ui-monospace,monospace;white-space:pre-wrap;word-break:break-word;margin:.3rem 0}" +
    ".pc-cols{display:flex;flex-wrap:wrap;gap:.7rem}" +
    ".pc-col{flex:1 1 16rem;min-width:0}" +
    ".pc-col h4{margin:.2rem 0;font-size:.88rem}" +
    ".pc-node{border:1px solid var(--line-strong);border-radius:8px;padding:.5rem .7rem;background:var(--surface-2);flex:1 1 12rem;min-width:0;font-size:.86rem}" +
    ".pc-node b{color:var(--ink)}" +
    ".pc-up{border-color:var(--correct)}" +
    ".pc-down{border-color:var(--incorrect);background:var(--incorrect-bg)}" +
    ".pc-log{font-size:.8rem;color:var(--ink-soft);margin:.3rem 0;padding-left:1.1rem}" +
    ".pc-box{border:1px solid var(--line);border-radius:8px;padding:.5rem .7rem;margin:.4rem 0;background:var(--surface)}");

  // Data tables follow.
  /* ------------------------------------------------------------- data */
  // The eight needs a storage format can be tested against (the filter checkboxes on the Compare tab).
  var FEATURES = [
    { id: "acid", name: "Multi-record transactions (ACID)" },
    { id: "joins", name: "Ad hoc queries and joins" },
    { id: "flex", name: "Flexible or nested records" },
    { id: "stream", name: "Heavy timestamped writes" },
    { id: "speed", name: "Very fast reads by key" },
    { id: "trav", name: "Following relationships" },
    { id: "edge", name: "Can run locally when the link drops" },
    { id: "skills", name: "Common skills and mature tools" }
  ];
  // Rating labels indexed by rating value: 0 = Weak, 1 = Possible, 2 = Strong.
  var RATE = ["Weak", "Possible", "Strong"];
  // r order: acid, joins, flex, stream, speed, trav, edge, skills
  /* r order: acid, joins, flex, stream, speed, trav, edge, skills */
  // Ten persistence formats. r = rating (0 to 2) for each need in the order of FEATURES; ex = typical products;
  // strong / watch / pulse = the text shown in the comparison table. Ratings describe the typical design of a category.
  var FORMATS = [
    { id: "seq", name: "Sequential file", ex: "log files, CSV exports",
      r: [0, 0, 1, 2, 0, 0, 2, 2],
      strong: "Reading or appending every record in order: batch jobs, logs, hand-offs between systems.",
      watch: "Finding one record means reading everything before it. No locking, no query language, no access control of its own.",
      pulse: "A nightly file of membership changes for the billing system." },
    { id: "rand", name: "Random-access file", ex: "fixed-length record files, indexed files",
      r: [0, 0, 0, 1, 1, 0, 2, 2],
      strong: "Jumping straight to record number n because every record has the same length.",
      watch: "Your own code must handle updates, indexes and safe concurrent writes. Fixed lengths waste space and resist change.",
      pulse: "A small lookup file of class types and their default capacities." },
    { id: "rel", name: "Relational database", ex: "PostgreSQL, MySQL, SQL Server, SQLite",
      r: [2, 2, 1, 1, 1, 1, 2, 2],
      strong: "Many related tables, strict rules (keys, constraints), ad hoc SQL queries, ACID transactions, huge pool of skills.",
      watch: "Changing the schema takes a planned migration. Very high write rates and deep relationship hops strain it. Objects must be mapped to rows.",
      pulse: "Members, memberships, class sessions, bookings, equipment and maintenance records." },
    { id: "orel", name: "Object-relational database", ex: "PostgreSQL with user-defined types, arrays and JSON columns",
      r: [2, 2, 2, 1, 1, 1, 1, 2],
      strong: "Everything relational plus richer column types, so more complex values fit inside a table.",
      watch: "Still tables underneath: the object-to-table mismatch is reduced, not removed. The extra features tie you to one product.",
      pulse: "A bookings table with a JSON column for class-type specific notes." },
    { id: "oodb", name: "Object-oriented database", ex: "ObjectDB, ObjectStore",
      r: [2, 1, 2, 0, 1, 2, 1, 0],
      strong: "Storing a graph of objects, with inheritance and object identifiers, almost as the program holds them.",
      watch: "Usually tied to one programming language, thin reporting tools, scarce skills. MongoDB is not one of these: it is a document store.",
      pulse: "Rarely the right choice at Pulse: reporting and staff skills point to relational." },
    { id: "doc", name: "Document database", ex: "MongoDB, Couchbase",
      r: [1, 1, 2, 1, 1, 0, 1, 1],
      strong: "Self-contained, nested, JSON-like documents whose fields differ from one record to the next.",
      watch: "Copies of the same fact inside many documents drift apart. Joins across collections are limited. Multi-document transactions exist in some products but are not the design centre.",
      pulse: "Class-type content pages where yoga, cycling and HIIT each have different fields." },
    { id: "kv", name: "Key-value store", ex: "Redis, Amazon DynamoDB",
      r: [0, 0, 2, 1, 2, 0, 2, 1],
      strong: "Looking up one value by its key, very fast, spread across many servers.",
      watch: "You can only ask for a key you know. Queries across values are your code. Transaction support varies by product.",
      pulse: "Session tokens or a lookup of member id to a cached profile." },
    { id: "graph", name: "Graph database", ex: "Neo4j, Amazon Neptune",
      r: [2, 1, 2, 0, 1, 2, 1, 1],
      strong: "Data that is mostly relationships, where questions follow links several hops deep.",
      watch: "Weaker for bulk reporting and tabular aggregates. Smaller pool of skills (Cypher, Gremlin).",
      pulse: "Hypothetical: suggesting members who often attend the same classes (outside the case scope)." },
    { id: "ts", name: "Time-series database", ex: "InfluxDB, TimescaleDB",
      r: [1, 1, 1, 2, 1, 0, 1, 1],
      strong: "A steady flood of timestamped readings, queried by time range and aggregated, with old data expired.",
      watch: "Not a place for business records that are edited. Another product to run and learn.",
      pulse: "Hypothetical: treadmill sensor readings every few seconds." },
    { id: "mem", name: "In-memory database or cache", ex: "Redis, Apache Ignite, Memcached",
      r: [0, 0, 1, 1, 2, 0, 2, 1],
      strong: "Microsecond to millisecond reads of data that is read often and rebuilt easily.",
      watch: "Memory is volatile: a restart can lose data unless persistence is configured. Cached copies go stale.",
      pulse: "The class schedule shown on the app home screen, in front of the relational database." }
  ];

  // Choices offered in the scenario drop-down: the ten formats plus two placement options (central cloud only, local store per studio).
  var FORMAT_CHOICES = FORMATS.map(function (f) { return { id: f.id, name: f.name }; }).concat([
    { id: "cloud", name: "Managed cloud relational database, central only" },
    { id: "fog", name: "Local store at each studio, synced to the cloud" }
  ]);

  // The deciding factors a student can name in Scenario mode.
  var FACTORS = [
    { id: "shape", name: "Data shape" },
    { id: "cons", name: "Consistency and durability" },
    { id: "query", name: "Query pattern" },
    { id: "scale", name: "Scale and speed" },
    { id: "where", name: "Where it runs (connectivity)" },
    { id: "skills", name: "Skills and cost" }
  ];

  // Fallback feedback when a poor choice has no specific explanation.
  var GENERIC_BAD = "This format is not designed for what the scenario needs most. Check the Compare tab for where it is weak.";
  // Nine scenarios. story = the situation; factor = the correct deciding factor; best = id of the best format;
  // why = explanation; ok = other defensible choices with a caveat; bad = poor choices with tailored reasons.
  var SCENARIOS = [
    { id: "seat", title: "The last seat",
      story: "Two members tap Book on the last seat of Riverside's 6 a.m. cycling class at the same instant. The booking and the seat count must change together or not at all, and exactly one member gets the seat.",
      factor: "cons", best: "rel",
      why: "This is a consistency problem. A relational database can wrap the capacity check and the new booking in one transaction, and its locking or isolation rules make the second member wait and then see the class full.",
      ok: { orel: "Same guarantees as a relational database. The object features are not needed here, so it adds nothing.",
        cloud: "A managed cloud database is a good place to run it, and it is relational, so the guarantee holds. The question here is the data model, and the answer is relational." },
      bad: { doc: "A booking and a seat count in different documents is exactly the case single-document atomicity does not cover. Multi-document transactions exist in some products, but you would be using the store against its grain.",
        kv: "A key-value store updates one key at a time. Keeping a count and a booking list in step is your code's job.",
        mem: "Memory is lost on a restart, and the booking is the business record. Not the place for the system of record.",
        seq: "A flat file has no way to lock one seat while a second request decides." } },
    { id: "schedule", title: "The home-screen schedule",
      story: "Every morning many members open the app and read the same class schedule. The schedule changes only a few times a day, when a class is added, moved or cancelled.",
      factor: "scale", best: "mem",
      why: "Lots of reads of data that changes rarely is the textbook case for a cache. Keep the relational database as the source of truth and serve the home screen from memory. The seat count that decides a booking is still checked in the database, never in the cache.",
      ok: { kv: "A key-value store is the shape of a cache, and an in-memory one is the same idea. Fine.",
        rel: "At Pulse's size a well-indexed relational database can probably serve this without a cache. Start there, and add a cache only when you can measure the load. That is a defensible answer." },
      bad: { graph: "Nothing here is a relationship question.", seq: "Reading a file for every app open would be slow and unsafe under concurrent writes." } },
    { id: "audit", title: "The cancellation audit trail",
      story: "When a member disputes a cancellation, a manager needs to see who cancelled which booking, when, and from where. Entries are only ever added, never edited or removed.",
      factor: "cons", best: "rel",
      why: "This is an audit file in the textbook sense: append-only and kept for review. At Pulse a relational table that the application can only insert into, with no update or delete rights, does the job, and managers can search it by member and date.",
      ok: { seq: "An append-only log file is the classic audit file and is cheap. The weak point is the manager's question: searching by member and date in a flat file is slow and awkward.",
        ts: "Time-ordered appends suit it, but the volume is small and it adds another product to run for little gain.",
        orel: "Works as well as plain relational, with nothing extra needed." },
      bad: { mem: "An audit trail that vanishes on restart is not an audit trail.", kv: "You would need the key, and the manager has only a member and a date range." } },
    { id: "sensor", title: "Equipment sensor readings (hypothetical)",
      story: "Suppose Pulse added sensors to its machines: each of about 35 machines per studio reports a reading every 10 seconds, which is roughly 1.2 million readings a day across four studios (illustrative). Staff ask for averages over the last six hours, and data older than 90 days is dropped. The case packet does not include this; it tracks condition status and maintenance history.",
      factor: "scale", best: "ts",
      why: "A steady flood of timestamped writes, read back as time ranges and aggregates, with old data expiring, is what time-series databases are built for. They compress, partition by time and drop old data cheaply.",
      ok: { rel: "A relational table partitioned by time works at first, and some time-series products are relational extensions. You may end up rebuilding features a time-series engine ships with.",
        kv: "It can store the readings, but every time-range aggregate becomes your code." },
      bad: { graph: "Readings are not relationships.", seq: "Appends are fine, but nobody can ask for the last six hours of one machine without scanning everything." } },
    { id: "offline", title: "Harbor loses its connection",
      story: "Saturday morning, the link between the Harbor studio and the cloud goes down. Members are lined up at the front desk and still have valid bookings. Check-ins must continue and be recorded.",
      factor: "where", best: "fog",
      why: "The front desk needs data where it is. A local node at the studio keeps a copy of the bookings it needs and queues the check-ins, then sends them to the cloud when the link returns. This is the distributed, fog-style design. A check-in is safe to take offline because the booking already exists.",
      ok: { kv: "A local key-value queue can hold the pending check-ins, but you still need a rule for syncing them and a local copy of the bookings to check against." },
      bad: { cloud: "A central-only database is a fine home for the data, but when the link drops every front desk stops. Placement is the issue here, not the data model.",
        rel: "Right kind of data, but if the only copy is central the studio is stuck. Think about where a copy lives.",
        mem: "A local cache of bookings helps reads, but check-ins must also be stored durably until they sync." } },
    { id: "report", title: "The cross-studio report",
      story: "The corporate ops lead wants fill rate by studio and class type, no-show rate by membership tier, and equipment downtime by machine type. The questions change from month to month.",
      factor: "query", best: "rel",
      why: "Questions that change are ad hoc, and ad hoc queries across related tables are what SQL does best: joins, grouping and filtering, without deciding the questions in advance.",
      ok: { orel: "Same SQL strengths. Nothing extra needed.",
        cloud: "A managed relational database in the cloud is a good home, and it is relational. The data model answer is still relational.",
        doc: "Possible, but each new question may need a new aggregation pipeline, and joins across collections are limited." },
      bad: { kv: "A key-value store needs the key. This question has no key.", mem: "Reports scan lots of history, and memory is a poor place for it.", seq: "Reading every file for every question is slow and each new question is new code." } },
    { id: "graph", title: "Who trains with whom (hypothetical)",
      story: "Marketing dreams up a future feature: suggest classes to a member based on what the people who often attend the same classes as them are booking, and friends of friends. Not in the case packet's scope.",
      factor: "shape", best: "graph",
      why: "When the relationships are the data and questions follow links several hops out, a graph database stores the links directly and traverses them cheaply. In SQL each extra hop is another self-join.",
      ok: { rel: "A self-referencing table and joins work for one or two hops. The query and its cost grow quickly with more hops, but it avoids a second product. Reasonable for a first version." },
      bad: { kv: "A key-value store has no way to follow a link except your own code.", seq: "A flat file cannot follow links at all.", mem: "Fast, but it does not give you graph queries." } },
    { id: "content", title: "Class-type content pages",
      story: "Studio managers edit a description page for each class type. Yoga has a props list, cycling has bike setup notes, HIIT has a list of circuits. Each type has different fields, and each page is read and written as one unit.",
      factor: "shape", best: "doc",
      why: "Self-contained records whose fields differ from record to record, read and written as one unit, are what a document database handles well. There is no join and little to keep consistent across records.",
      ok: { rel: "A table with a JSON column, or an attribute table, works and keeps everything in one product. Often the simplest answer when you already run a relational database.",
        orel: "JSON and array columns let you do this inside the database you already run." },
      bad: { seq: "No structure, no concurrent editing.", ts: "These are not timestamped readings.", kv: "Fine to store the page as an opaque value, but you could not search inside it." } },
    { id: "batch", title: "The nightly billing hand-off",
      story: "Each night PBMS must give the billing system a list of the day's membership changes. The receiving system reads every record once, in order, and then the file is archived. (Assume the billing tool accepts a file import; the case packet does not say.)",
      factor: "query", best: "seq",
      why: "Process every record once, in order, is the job a sequential file is good at. It is a transaction file: it holds changes to apply to a master. It is simple, any tool can read it, and it is easy to archive.",
      ok: { rel: "The changes come from tables, and the file is what crosses the boundary. A file export is still the likely hand-off." },
      bad: { graph: "No relationship questions here.", mem: "The hand-off must survive a restart and be archivable.", doc: "A pile of documents would still have to be written out in order for the other system." } }
  ];

  // state: tab = active tab index, need = ticked needs, scen = current scenario, pick / factor = the student's
  // current choices, solved = scenarios answered with the best fit, q = chosen SQL vs NoSQL question (set later).
  /* ------------------------------------------------------------- state */
  var state = { tab: 0, need: {}, scen: 0, pick: "", factor: "", solved: {} };

  // Page chrome: title, help text, tab buttons and the shared output area.
  /* ------------------------------------------------------------- chrome */
  var title = el("p", { "class": "widget-title", text: "Persistence chooser: let the data and the questions pick the format" });
  var help = el("p", { "class": "widget-help", text: "Four tabs. Compare ten formats against the needs of a feature, decide nine Pulse Fitness scenarios, see the same data as tables and as a document, and watch consistency change when a studio loses its link." });
  var out = el("div", { "class": "widget-out", "aria-live": "polite" });
  var body = el("div");
  var tabNames = ["Compare formats", "Scenario mode", "SQL vs NoSQL", "Consistency"];
  var tabBtns = tabNames.map(function (n, i) {
    return ctx.button(n, function () { state.tab = i; render(); }, { "aria-pressed": String(i === 0) });
  });
  var tabBar = el("div", { "class": "pc-tabs", role: "group", "aria-label": "Chooser sections" }, tabBtns);

  // Replace the output area with the given parts (strings or DOM nodes).
  function put(parts) {
    ctx.clear(out);
    parts.forEach(function (p) { out.appendChild(p && p.nodeType ? p : document.createTextNode(p)); });
  }
  // Move keyboard focus to the first element matching selector inside the body (keeps focus after a redraw).
  function refocus(selector) { var n = body.querySelector(selector); if (n && n.focus) n.focus(); }
  // Find the item with the given id in a list of {id, ...} objects; returns null when absent.
  function find(list, id) { for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i]; return null; }

  // Tab 1: compare formats.
  /* ------------------------------------------------------------- tab 1 */
  // Draw the Compare tab: need checkboxes plus a table of formats that are not weak at any ticked need, best total score first.
  function renderCompare() {
    var needIds = FEATURES.filter(function (f) { return state.need[f.id]; }).map(function (f) { return f.id; });
    var filters = el("div", { "class": "pc-filters", role: "group", "aria-label": "Needs the formats must meet" });
    FEATURES.forEach(function (f) {
      var id = ctx.uid("pcf");
      var box = el("input", { type: "checkbox", id: id, "data-f": f.id });
      box.checked = !!state.need[f.id];
      box.addEventListener("change", function () { state.need[f.id] = box.checked; render(); refocus('input[data-f="' + f.id + '"]'); });
      filters.appendChild(el("label", { "for": id }, [box, f.name]));
    });
    // Position of a need id inside FEATURES (the index into a format's rating list r).
    var idxOf = function (fid) { for (var i = 0; i < FEATURES.length; i++) if (FEATURES[i].id === fid) return i; return 0; };
    // For every format: score = sum of its ratings for the ticked needs; weak = true if any ticked need is rated 0. Weak formats are filtered out.
    var rows = FORMATS.map(function (f, i) {
      var score = 0, weak = false;
      needIds.forEach(function (n) { var v = f.r[idxOf(n)]; score += v; if (v === 0) weak = true; });
      return { f: f, i: i, score: score, weak: weak };
    }).filter(function (x) { return !x.weak; });
    // Highest score first; ties keep the original table order.
    rows.sort(function (a, b) { return b.score - a.score || a.i - b.i; });

    var table = el("table", { "class": "pc-table" });
    table.appendChild(el("thead", null, el("tr", null, [
      el("th", { text: "Format" }), el("th", { text: needIds.length ? "Your needs" : "Typical examples" }),
      el("th", { text: "Strong at" }), el("th", { text: "Watch out for" }), el("th", { text: "A Pulse example" })])));
    var tb = el("tbody");
    rows.forEach(function (x) {
      var fitCell = el("td", { "class": "pc-fit" });
      if (needIds.length) {
        needIds.forEach(function (n) {
          var v = x.f.r[idxOf(n)];
          fitCell.appendChild(el("div", null, [el("span", { "class": "pc-s" + v, text: RATE[v] }), " " + find(FEATURES, n).name.toLowerCase()]));
        });
      } else { fitCell.textContent = x.f.ex; fitCell.style.whiteSpace = "normal"; }
      tb.appendChild(el("tr", null, [
        el("th", { scope: "row", text: x.f.name }), fitCell,
        el("td", { text: x.f.strong }), el("td", { text: x.f.watch }), el("td", { text: x.f.pulse })]));
    });
    if (!rows.length) tb.appendChild(el("tr", null, el("td", { colspan: 5, text: "No single format is strong or possible at every need you ticked. Real systems combine two or more stores, each doing what it is good at." })));
    table.appendChild(tb);

    body.appendChild(el("div", { "class": "pc-h", text: "Tick what the feature needs. Formats weak at any ticked need are hidden." }));
    body.appendChild(filters);
    body.appendChild(el("div", { "class": "pc-scroll" }, table));
    body.appendChild(el("p", { "class": "pc-note", text: "Ratings describe the typical design of each category, not every product in it. Individual products often stretch the category: some key-value stores offer transactions, some document stores offer multi-document transactions, and Redis can persist to disk. Cloud hosting and distribution are about where a store runs, so they are covered in the scenarios, not as rows." }));
    var names = rows.map(function (x) { return x.f.name; });
    if (!needIds.length) put(["All ", el("b", { text: String(FORMATS.length) }), " formats shown. Tick a need, for example multi-record transactions plus ad hoc joins, and watch the list shrink."]);
    else put([el("b", { text: rows.length + " of " + FORMATS.length + " formats remain. " }), names.length ? "Best fit first: " + names.join(", ") + "." : "None. A combination is needed.",
      needIds.indexOf("acid") >= 0 && needIds.indexOf("joins") >= 0 ? " Transactions plus ad hoc queries is the profile of most Pulse business records, which is why relational is the default starting point." : ""]);
  }

  // Tab 2: scenario mode.
  /* ------------------------------------------------------------- tab 2 */
  // Draw the Scenario tab: scenario picker, story, format and factor drop-downs, and the check / next buttons.
  function renderScenario() {
    var sc = SCENARIOS[state.scen];
    var sel = el("select", { "aria-label": "Choose a scenario" });
    SCENARIOS.forEach(function (s, i) { sel.appendChild(el("option", { value: String(i), text: (i + 1) + ". " + s.title + (state.solved[s.id] ? " (done)" : "") })); });
    sel.value = String(state.scen);
    sel.addEventListener("change", function () { state.scen = Number(sel.value) || 0; state.pick = ""; state.factor = ""; render(); refocus("select"); });

    var pickSel = el("select", { "aria-label": "Your storage choice" });
    pickSel.appendChild(el("option", { value: "", text: "Choose a format..." }));
    FORMAT_CHOICES.forEach(function (f) { pickSel.appendChild(el("option", { value: f.id, text: f.name })); });
    pickSel.value = state.pick;
    pickSel.addEventListener("change", function () { state.pick = pickSel.value; });

    var facSel = el("select", { "aria-label": "The deciding factor" });
    facSel.appendChild(el("option", { value: "", text: "Choose the deciding factor..." }));
    FACTORS.forEach(function (f) { facSel.appendChild(el("option", { value: f.id, text: f.name })); });
    facSel.value = state.factor;
    facSel.addEventListener("change", function () { state.factor = facSel.value; });

    // Check the choice: best fit earns credit; a defensible choice gets a caveat; anything else gets a tailored or generic explanation.
    // Also compares the chosen deciding factor with the correct one.
    var checkBtn = ctx.button("Check my choice", function () {
      if (!state.pick || !state.factor) { put(["Choose both a format and the deciding factor first, so that your reasoning is on the table."]); return; }
      var parts = [];
      var fmt = find(FORMAT_CHOICES, state.pick).name;
      if (state.pick === sc.best) {
        state.solved[sc.id] = true;
        parts.push(el("span", { "class": "widget-ok", text: "Best fit: " + fmt + ". " }));
      } else if (sc.ok[state.pick]) {
        parts.push(el("span", { "class": "pc-s1", text: "Defensible: " + fmt + ". " }), sc.ok[state.pick] + " ");
        parts.push(el("b", { text: "Best fit: " + find(FORMAT_CHOICES, sc.best).name + ". " }));
      } else {
        parts.push(el("span", { "class": "widget-bad", text: "Poor fit: " + fmt + ". " }), (sc.bad[state.pick] || GENERIC_BAD) + " ");
        parts.push(el("b", { text: "Best fit: " + find(FORMAT_CHOICES, sc.best).name + ". " }));
      }
      parts.push(sc.why + " ");
      if (state.factor === sc.factor) parts.push(el("span", { "class": "widget-ok", text: "Your deciding factor matches: " + find(FACTORS, sc.factor).name + "." }));
      else parts.push(el("span", { "class": "pc-s1", text: "Your deciding factor was " + find(FACTORS, state.factor).name.toLowerCase() + "; the scenario turns on " + find(FACTORS, sc.factor).name.toLowerCase() + "." }));
      var n = Object.keys(state.solved).length;
      parts.push(" Best fits found so far: " + n + " of " + SCENARIOS.length + ".");
      put(parts);
    });
    var nextBtn = ctx.button("Next scenario", function () { state.scen = (state.scen + 1) % SCENARIOS.length; state.pick = ""; state.factor = ""; render(); });

    body.appendChild(el("div", { "class": "widget-controls" }, [el("label", null, ["Scenario", sel])]));
    body.appendChild(el("div", { "class": "pc-story", text: sc.story }));
    body.appendChild(el("div", { "class": "widget-controls" }, [el("label", null, ["Format", pickSel]), el("label", null, ["Deciding factor", facSel])]));
    body.appendChild(el("div", { "class": "widget-controls" }, [checkBtn, nextBtn]));
    put(["Pick a storage format and the factor that decides it, then check. Defensible answers get credit with a caveat, because real choices have more than one reasonable answer."]);
  }

  // Tab 3: SQL versus document store.
  /* ------------------------------------------------------------- tab 3 */
  // Teaching text: the same class session as relational tables (key columns marked PK and FK) ...
  var SQL_SHAPE =
    "members(member_id PK, name, email)\n" +
    "studios(studio_id PK, name, address)\n" +
    "class_sessions(session_id PK, studio_id FK, topic, starts_at, capacity)\n" +
    "bookings(booking_id PK, member_id FK, session_id FK, status)\n\n" +
    "bookings row: (9001, 1204, 77, 'Confirmed')";
  // ... and as one nested JSON-like document. Both are shown to the student as sample text only.
  var DOC_SHAPE =
    "{ \"_id\": \"cs-77\",\n" +
    "  \"studio\": { \"id\": 1, \"name\": \"Riverside\" },\n" +
    "  \"topic\": \"Cycling\", \"capacity\": 20,\n" +
    "  \"startsAt\": \"06:00\",\n" +
    "  \"bookings\": [\n" +
    "    { \"memberId\": 1204, \"name\": \"Ana Ruiz\", \"status\": \"Confirmed\" },\n" +
    "    { \"memberId\": 1377, \"name\": \"Sam Lee\", \"status\": \"Waitlisted\" }\n" +
    "  ] }";
  // Four questions. For each, sql and doc are the two query sketches and verdict says which shape suits the question.
  var QUESTIONS = [
    { q: "Show the roster for one class",
      sql: "SELECT m.name, b.status\nFROM bookings b\nJOIN members m ON m.member_id = b.member_id\nWHERE b.session_id = 77;",
      doc: "db.sessions.findOne({ _id: \"cs-77\" })\n// one read returns the class and its bookings",
      verdict: "The document wins. The roster is read as one unit, and one read returns everything. SQL needs a join, though a fast one." },
    { q: "Report: bookings per member across all classes",
      sql: "SELECT member_id, COUNT(*)\nFROM bookings\nGROUP BY member_id;",
      doc: "// bookings are nested inside classes, so a member's bookings are scattered:\ndb.sessions.aggregate([\n  { $unwind: \"$bookings\" },\n  { $group: { _id: \"$bookings.memberId\", n: { $sum: 1 } } }\n])",
      verdict: "SQL wins. The question cuts across classes, which is the opposite of how the documents were grouped. A document store can answer it, but with a pipeline that touches every document." },
    { q: "Rename the studio Harbor",
      sql: "UPDATE studios SET name = 'Harbor Point'\nWHERE studio_id = 3;\n-- one fact, stored once",
      doc: "db.sessions.updateMany(\n  { \"studio.id\": 3 },\n  { $set: { \"studio.name\": \"Harbor Point\" } }\n)\n// the name is copied into every session document",
      verdict: "SQL wins. One fact is stored in one place. In the document design the copied name must be updated everywhere, and a missed copy leaves the data disagreeing with itself. Embedding only the studio id would avoid it, at the cost of a second lookup." },
    { q: "Add a new waitlist priority field",
      sql: "ALTER TABLE bookings\n  ADD COLUMN waitlist_priority INTEGER;\n-- every existing row gets NULL; planned and checked",
      doc: "// just start writing it:\n{ memberId: 1204, status: \"Waitlisted\", waitlistPriority: 1 }\n// older bookings lack the field; code must cope with both",
      verdict: "The document is more flexible here: no migration. That flexibility is also a cost, since the application must now handle records with and without the field. A schema is a rule the database enforces for you." }
  ];
  // Draw the SQL vs NoSQL tab: both data shapes, the question buttons, the chosen question's two queries and the verdict.
  function renderSqlNosql() {
    var qi = state.q || 0;
    var q = QUESTIONS[qi];
    var qs = el("div", { "class": "widget-controls", role: "group", "aria-label": "Question to ask of the data" });
    QUESTIONS.forEach(function (x, i) {
      qs.appendChild(ctx.button(x.q, function () { state.q = i; render(); refocus('button[data-q="' + i + '"]'); }, { "aria-pressed": String(i === qi), "class": "chipbtn", "data-q": String(i) }));
    });
    body.appendChild(el("div", { "class": "pc-h", text: "The same class session, stored two ways" }));
    body.appendChild(el("div", { "class": "pc-cols" }, [
      el("div", { "class": "pc-col" }, [el("h4", { text: "Relational (SQL): many small tables" }), el("div", { "class": "pc-pre", text: SQL_SHAPE })]),
      el("div", { "class": "pc-col" }, [el("h4", { text: "Document (NoSQL): one JSON-like document" }), el("div", { "class": "pc-pre", text: DOC_SHAPE })])]));
    body.appendChild(el("div", { "class": "pc-h", text: "Ask a question of both" }));
    body.appendChild(qs);
    body.appendChild(el("div", { "class": "pc-cols" }, [
      el("div", { "class": "pc-col" }, [el("h4", { text: "SQL" }), el("div", { "class": "pc-pre", text: q.sql })]),
      el("div", { "class": "pc-col" }, [el("h4", { text: "Document store (MongoDB-style)" }), el("div", { "class": "pc-pre", text: q.doc })])]));
    body.appendChild(el("p", { "class": "pc-note", text: "The snippets are simplified teaching sketches, not complete programs. NoSQL means not only SQL: the family is defined by what its members trade away or optimise, not by lacking a query language. Several offer SQL-like languages." }));
    put([el("b", { text: "Verdict: " }), q.verdict, " The shape follows the questions. Choose the shape for the questions you will ask most often and cannot afford to make slow."]);
  }

  // Tab 4: consistency.
  /* ------------------------------------------------------------- tab 4 */
  // Fresh simulation state: mode (strong or eventual), link up or down, seats left in the cloud (central) and as believed by
  // the studio node, bookings queued while offline, and a log of the last five events.
  function newSim() { return { mode: "strong", up: true, central: 1, studio: 1, queue: [], log: [] }; }
  var sim = newSim();
  // Draw the Consistency tab: mode buttons, cloud and studio panels, action buttons and recent log lines.
  // The actions edit the simulation state and then redraw.
  function renderConsistency() {
    // Add a message to the top of the log, keeping the five newest.
    function say(m) { sim.log.unshift(m); if (sim.log.length > 5) sim.log.pop(); }
    var modeBtns = [
      ctx.button("Strong consistency (refuse when unsure)", function () { sim.mode = "strong"; sim.log = []; render(); }, { "aria-pressed": String(sim.mode === "strong") }),
      ctx.button("Eventual consistency (accept now, reconcile later)", function () { sim.mode = "eventual"; sim.log = []; render(); }, { "aria-pressed": String(sim.mode === "eventual") })
    ];
    // Cut or restore the link. On restore, queued desk bookings are replayed against the cloud's seat count; any that no
    // longer fit are conflicts (the class is over-booked).
    var linkBtn = ctx.button(sim.up ? "Cut the link to the cloud" : "Restore the link", function () {
      sim.up = !sim.up;
      if (sim.up) {
        if (sim.queue.length) {
          var conflicts = 0;
          sim.queue.forEach(function () { if (sim.central > 0) sim.central -= 1; else conflicts += 1; });
          say(conflicts ? "Link restored. " + sim.queue.length + " queued booking(s) replayed; " + conflicts + " could not get a seat: the class is now over-booked by " + conflicts + ". A business rule must decide, for example waitlist the later booking and tell the member." : "Link restored. The queued booking was replayed and the seat was still free. No conflict.");
          sim.queue = [];
        } else say("Link restored. Nothing queued; the studio copy catches up.");
        sim.studio = Math.max(sim.central, 0);
      } else say("Link cut. The studio node and the cloud can no longer see each other's changes.");
      render();
    });
    // A member books through the app, which always talks to the cloud directly.
    var appBtn = ctx.button("Member books via the app (cloud)", function () {
      if (sim.central <= 0) { say("App booking: class full, member goes to the waitlist."); }
      else { sim.central -= 1; say("App booking: confirmed in the cloud. Seats left in the cloud: " + sim.central + "."); if (sim.up) sim.studio = sim.central; }
      render();
    });
    // A front-desk booking at the studio node: normal when the link is up; refused in strong mode, or accepted locally and queued in eventual mode, when it is down.
    var deskBtn = ctx.button("Front desk books at the studio node", function () {
      if (sim.up) {
        if (sim.central <= 0) { say("Desk booking: class full, offered the waitlist."); }
        else { sim.central -= 1; sim.studio = sim.central; say("Desk booking: confirmed through the cloud. Seats left: " + sim.central + "."); }
      } else if (sim.mode === "strong") {
        say("Desk booking refused: the node cannot confirm the seat count with the cloud, so it will not guess. Consistent, but the desk is unavailable for new bookings.");
      } else if (sim.studio <= 0) {
        say("Desk booking: the local copy shows the class full, so the desk waitlists the member.");
      } else {
        sim.studio -= 1; sim.queue.push("desk");
        say("Desk booking accepted locally, queued for the cloud. The desk stays available, but the cloud does not know yet.");
      }
      render();
    });
    // Reset the simulation but keep the chosen consistency mode.
    var resetBtn = ctx.button("Reset", function () { var m = sim.mode; sim = newSim(); sim.mode = m; render(); });

    body.appendChild(el("div", { "class": "pc-h", text: "Last seat in a Harbor class: central database and studio node" }));
    body.appendChild(el("div", { "class": "widget-controls", role: "group", "aria-label": "Consistency mode" }, modeBtns));
    body.appendChild(el("div", { "class": "pc-cols" }, [
      el("div", { "class": "pc-node " + (sim.up ? "pc-up" : "pc-down") }, [el("b", { text: "Cloud (central)" }), el("div", { text: "Seats left: " + sim.central }), el("div", { text: "Link: " + (sim.up ? "up" : "DOWN") })]),
      el("div", { "class": "pc-node" }, [el("b", { text: "Studio node (Harbor)" }), el("div", { text: "Seats left it believes: " + sim.studio }), el("div", { text: "Queued, unsent bookings: " + sim.queue.length })])]));
    body.appendChild(el("div", { "class": "widget-controls" }, [linkBtn, appBtn, deskBtn, resetBtn]));
    if (sim.log.length) {
      var ul = el("ul", { "class": "pc-log" });
      sim.log.forEach(function (m) { ul.appendChild(el("li", { text: m })); });
      body.appendChild(ul);
    }
    body.appendChild(el("p", { "class": "pc-note", text: "Try it: cut the link, book at the desk, book via the app, then restore the link. Do it once in each mode. ACID (atomic, consistent, isolated, durable) transactions keep one copy of the truth. Eventual consistency lets copies disagree for a while and promises they agree once the updates have spread, if no new changes arrive. Neither is better; they protect different things." }));
    put(["Mode: ", el("b", { text: sim.mode === "strong" ? "strong consistency" : "eventual consistency" }), ". ",
      sim.mode === "strong" ? "The studio refuses a seat it cannot confirm. Nobody is ever over-booked, and the desk loses availability during an outage." : "The studio keeps selling from its local copy. The desk stays available, and the price is a possible conflict when the link returns."]);
  }

  // Main redraw: refresh tab button states, then draw the active tab.
  /* ------------------------------------------------------------- render */
  function render() {
    ctx.clear(body);
    tabBtns.forEach(function (b, i) { b.setAttribute("aria-pressed", String(i === state.tab)); });
    if (state.tab === 0) renderCompare();
    else if (state.tab === 1) renderScenario();
    else if (state.tab === 2) renderSqlNosql();
    else renderConsistency();
  }

  // Assemble the widget on the page and draw the first tab.
  root.appendChild(el("div", null, [title, help, tabBar, body, out]));
  render();
});
