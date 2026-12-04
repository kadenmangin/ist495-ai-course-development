/* Requirement sorter: sort Pulse Fitness requirement statements into Functional, Non-functional or
   Too vague to test. The point is the test behind the sort. A functional requirement names something the
   system does or holds. A non-functional requirement states how well, how fast or how safely it does
   it, with a measure. A statement with no measure ("fast", "easy") cannot be sorted into either bin
   until it is rewritten, so it goes to the third bin and the checker offers a testable rewrite.
   Drag a card onto a bin, or use the three buttons on each card (keyboard friendly). No network. */
ISTW.register("requirement-sorter", function (root, ctx) {
  var el = ctx.el;
  ctx.css("requirement-sorter",
    ".rs-wrap{display:flex;flex-wrap:wrap;gap:.7rem;margin:.4rem 0}" +
    ".rs-col{flex:1 1 13rem;min-width:0;border:1px dashed var(--line-strong);border-radius:8px;padding:.5rem .55rem;background:var(--surface-2)}" +
    ".rs-col h4{margin:0 0 .35rem;font-size:.86rem;color:var(--ink)}" +
    ".rs-col h4 span{color:var(--muted);font-weight:400;font-size:.78rem}" +
    ".rs-col.rs-over{border-color:var(--accent);background:color-mix(in srgb,var(--accent) 10%,var(--surface))}" +
    ".rs-list{list-style:none;margin:0;padding:0;min-height:2.2rem}" +
    ".rs-card{margin:.35rem 0;padding:.4rem .5rem;border:1px solid var(--line-strong);border-radius:8px;background:var(--surface);cursor:grab;font-size:.84rem;color:var(--ink)}" +
    ".rs-card.rs-ok{border-color:var(--correct);background:var(--correct-bg)}" +
    ".rs-card.rs-bad{border-color:var(--incorrect);background:var(--incorrect-bg)}" +
    ".rs-card.rs-drag{opacity:.55}" +
    ".rs-n{color:var(--muted);font-size:.74rem;margin-right:.3rem}" +
    ".rs-btns{display:flex;flex-wrap:wrap;gap:.25rem;margin-top:.3rem}" +
    ".widget .rs-btns button{font-size:.74rem;padding:.2rem .5rem;border-radius:99px}" +
    ".rs-fb{margin:.35rem 0 0;font-size:.78rem;color:var(--ink-soft)}" +
    ".rs-fb b{color:var(--ink)}" +
    ".rs-empty{color:var(--muted);font-size:.78rem;font-style:italic;margin:.3rem 0}");

  // kind: F functional, N non-functional, V too vague to test.
  var ITEMS = [
    { id: 1, t: "A member can cancel a booking before the class starts.", k: "F",
      why: "Cancelling is something the system does for a member, so it is a function. It also matches the guard on the Confirmed to Cancelled transition of the Booking." },
    { id: 2, t: "Check-in completes in 5 seconds or less for 95 percent of members at peak (illustrative target).", k: "N", cat: "performance",
      why: "A speed target with a measure: the check-in function already exists, and this says how well it must perform." },
    { id: 3, t: "When a class is full, the system places the member on a waitlist.", k: "F",
      why: "A behavior with a trigger (class full) and a result (Waitlisted)." },
    { id: 4, t: "The booking screen must be easy to use.", k: "V",
      why: "\"Easy\" has no measure, so two reviewers could disagree forever about whether it was met.",
      fix: "A first-time member completes a booking in under 2 minutes with no help (illustrative target)." },
    { id: 5, t: "Member contact details are encrypted wherever they are stored.", k: "N", cat: "security",
      why: "Security describes how stored data is protected. No user triggers it as a feature, so it is a quality of the system." },
    { id: 6, t: "The system sends a booking reminder to the member before class.", k: "F",
      why: "The system performs an action (send a reminder). Note the pair with statement 7: same feature, two different requirements." },
    { id: 7, t: "Reminders arrive within 1 minute of their scheduled send time (illustrative target).", k: "N", cat: "performance",
      why: "It does not add a feature. It sets a measurable standard for the reminder function in statement 6." },
    { id: 8, t: "The system should be fast.", k: "V",
      why: "Fast for whom, doing what, under what load? Nothing here can be tested.",
      fix: "Search results appear within 2 seconds for 95 percent of searches at peak (illustrative target)." },
    { id: 9, t: "An equipment coordinator can log an equipment issue with a condition status.", k: "F",
      why: "A user goal the system must support. It is a function and it holds information (the condition status)." },
    { id: 10, t: "A fifth studio can be added without redesigning the data model.", k: "N", cat: "scalability and maintainability",
      why: "It states how the system must cope with growth. It belongs to no single screen or action." },
    { id: 11, t: "The system shows a member whether a booking is Confirmed or Waitlisted.", k: "F",
      why: "Displaying the booking status is information the system must hold and show." },
    { id: 12, t: "The system is available whenever a studio is open.", k: "V",
      why: "It names a real quality (availability) but gives no measure. How often may it fail, and for how long?",
      fix: "Available at least 99.5 percent of each studio's opening hours in any month (illustrative target)." },
    { id: 13, t: "A front-desk associate can find a booking by typing the first letters of a member's name.", k: "F",
      why: "A search function the associate uses at check-in." }
  ];
  var LABEL = { F: "Functional", N: "Non-functional", V: "Too vague to test" };
  var ORDER = ["F", "N", "V"];

  var place = {};      // id -> "pool" | "F" | "N" | "V"
  var order = [];      // display order of ids
  var checked = false;
  var focusKey = "";
  var dragId = 0;
  var node = {};
  var best = ctx.store.get("requirement-sorter-best", 0);

  function byId(id) { for (var i = 0; i < ITEMS.length; i++) if (ITEMS[i].id === id) return ITEMS[i]; return null; }

  function shuffle() {
    order = ITEMS.map(function (x) { return x.id; });
    for (var i = order.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = order[i]; order[i] = order[j]; order[j] = t;
    }
  }
  function reset() {
    place = {};
    ITEMS.forEach(function (x) { place[x.id] = "pool"; });
    checked = false; focusKey = "";
    shuffle();
    render("New round: thirteen statements are waiting in the pool. Sort them, then press Check my sorting.");
  }
  function move(id, bin) {
    place[id] = bin;
    checked = false;
    render(announce());
  }
  function announce() {
    var n = placedCount();
    return n + " of " + ITEMS.length + " statements sorted." + (n === ITEMS.length ? " Press Check my sorting." : "");
  }
  function placedCount() { return ITEMS.filter(function (x) { return place[x.id] !== "pool"; }).length; }

  function makeCard(item) {
    var li = el("li", { "class": "rs-card", draggable: "true", "data-id": item.id });
    var cur = place[item.id];
    if (checked && cur !== "pool") li.className += cur === item.k ? " rs-ok" : " rs-bad";
    li.appendChild(el("span", { "class": "rs-n", text: item.id + "." }));
    li.appendChild(document.createTextNode(item.t));
    var btns = el("div", { "class": "rs-btns", role: "group", "aria-label": "Sort statement " + item.id });
    ORDER.forEach(function (k) {
      var key = item.id + k;
      var b = ctx.button(LABEL[k], function () {
        focusKey = key;
        move(item.id, place[item.id] === k ? "pool" : k);
      }, { "aria-pressed": String(cur === k), "aria-label": "Statement " + item.id + ": " + LABEL[k], "data-key": key });
      btns.appendChild(b);
    });
    li.appendChild(btns);
    if (checked && cur !== "pool") li.appendChild(feedback(item, cur));
    li.addEventListener("dragstart", function (e) {
      dragId = item.id; li.className += " rs-drag";
      try { e.dataTransfer.setData("text/plain", String(item.id)); e.dataTransfer.effectAllowed = "move"; } catch (x) {}
    });
    li.addEventListener("dragend", function () { dragId = 0; li.className = li.className.replace(" rs-drag", ""); });
    return li;
  }

  function feedback(item, cur) {
    var p = el("p", { "class": "rs-fb" });
    var right = cur === item.k;
    p.appendChild(el("b", { text: right ? "Correct. " : "Not quite. " }));
    var tail = right ? "" : "This one is " + LABEL[item.k].toLowerCase() + ". ";
    p.appendChild(document.createTextNode(tail + item.why));
    if (item.k === "V") p.appendChild(document.createTextNode(" A testable rewrite: " + item.fix));
    else if (item.cat) p.appendChild(document.createTextNode(" Category: " + item.cat + "."));
    return p;
  }

  function makeBin(k) {
    var col = el("div", { "class": "rs-col", "data-bin": k });
    var head = el("h4", { text: LABEL[k] + " " });
    var list = el("ul", { "class": "rs-list", "aria-label": LABEL[k] + " statements" });
    var count = 0;
    order.forEach(function (id) {
      if (place[id] === k) { list.appendChild(makeCard(byId(id))); count++; }
    });
    head.appendChild(el("span", { text: "(" + count + ")" }));
    col.appendChild(head);
    if (!count) list.appendChild(el("li", { "class": "rs-empty", text: "Drop a statement here, or use its buttons." }));
    col.appendChild(list);
    col.addEventListener("dragover", function (e) { e.preventDefault(); col.className = "rs-col rs-over"; });
    col.addEventListener("dragleave", function () { col.className = "rs-col"; });
    col.addEventListener("drop", function (e) {
      e.preventDefault(); col.className = "rs-col";
      var id = dragId;
      try { var v = parseInt(e.dataTransfer.getData("text/plain"), 10); if (v) id = v; } catch (x) {}
      if (id) { focusKey = ""; move(id, k); }
    });
    return col;
  }

  function checkNow() {
    var n = placedCount();
    if (n < ITEMS.length) { node.out.textContent = "Sort all " + ITEMS.length + " statements first. " + (ITEMS.length - n) + " still in the pool."; return; }
    checked = true;
    render(null);
    var ok = ITEMS.filter(function (x) { return place[x.id] === x.k; }).length;
    if (ok > best) { best = ok; ctx.store.set("requirement-sorter-best", best); }
    var msg = ok + " of " + ITEMS.length + " correct. ";
    if (ok === ITEMS.length) msg += "Every statement is sorted. Look again at statements 6 and 7: one feature, two requirements, one functional and one non-functional.";
    else {
      var vagueMissed = ITEMS.some(function (x) { return x.k === "V" && place[x.id] !== "V"; });
      msg += vagueMissed
        ? "Test each statement with one question: could a tester say pass or fail without arguing? If not, it is too vague to sort. "
        : "Ask of each statement: does it name something the system does, or how well it does it? ";
      msg += "Read the notes on the red cards.";
    }
    msg += " Best so far: " + best + ".";
    node.out.textContent = msg;
  }

  function render(message) {
    ctx.clear(root);
    if (!node.title) {
      node.title = el("p", { "class": "widget-title", text: "Requirement sorter: what does the statement say?" });
      node.help = el("p", { "class": "widget-help", text: "Sort each Pulse Fitness statement. Functional: something the system does or holds. Non-functional: how well it does it, with a measure. Too vague to test: no measure, so it cannot be sorted yet. Drag a card to a bin, or press the buttons on the card." });
      node.out = el("div", { "class": "widget-out", "aria-live": "polite" });
    }
    var pool = el("div", { "class": "rs-col", "data-bin": "pool" });
    var plist = el("ul", { "class": "rs-list", "aria-label": "Unsorted statements" });
    var pc = 0;
    order.forEach(function (id) { if (place[id] === "pool") { plist.appendChild(makeCard(byId(id))); pc++; } });
    pool.appendChild(el("h4", { text: "Unsorted " }, el("span", { text: "(" + pc + ")" })));
    if (!pc) plist.appendChild(el("li", { "class": "rs-empty", text: "All statements are sorted." }));
    pool.appendChild(plist);
    pool.addEventListener("dragover", function (e) { e.preventDefault(); });
    pool.addEventListener("drop", function (e) {
      e.preventDefault();
      var id = dragId;
      try { var v = parseInt(e.dataTransfer.getData("text/plain"), 10); if (v) id = v; } catch (x) {}
      if (id) { focusKey = ""; move(id, "pool"); }
    });

    var bins = el("div", { "class": "rs-wrap" }, ORDER.map(makeBin));
    var controls = el("div", { "class": "widget-controls" }, [
      ctx.button("Check my sorting", checkNow),
      ctx.button("Shuffle and start over", reset)
    ]);
    root.appendChild(el("div", null, [node.title, node.help, pool, bins, controls, node.out]));
    if (message != null) node.out.textContent = message;
    if (focusKey) {
      var f = root.querySelector('[data-key="' + focusKey + '"]');
      if (f && f.focus) f.focus();
    }
  }

  reset();
});
