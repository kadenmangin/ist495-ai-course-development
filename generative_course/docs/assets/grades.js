/* Grades page: draws the tracker from window.GRADES_DATA and the results saved in this browser.
   Logic lives in grades-core.js (tested under Node). Offline: no network requests, no dependencies.
   Practice tracker only. Official grades are in Canvas. */
// How it works: the page supplies window.GRADES_DATA (the weeks, items and syllabus weights) and an empty element with id "grades-root".
// This script loads the saved results, draws the whole page as HTML into that element, and redraws it every time something changes
// (a score is typed, the counting mode changes, data is imported or reset). Everything is saved in this browser only.
(function () {
  "use strict";
  // G = the calculation library (grades-core.js), DATA = course data from the page, root = the element to draw into. Stop quietly if any is missing.
  var G = window.IST420Grades, DATA = window.GRADES_DATA, root = document.getElementById("grades-root");
  if (!G || !DATA || !root) return;

  // storage that survives a browser blocking localStorage: fall back to memory for this visit
  /* storage that survives a browser blocking localStorage: fall back to memory for this visit */
  // memory is the in-page fallback store; storageOk turns false if the browser blocks saving.
  var memory = {}, storage, storageOk = true;
  // Try the real localStorage; if the browser blocks it, remember that so a warning can be shown.
  try { storage = window.localStorage; storage.getItem(G.KEY); } catch (e) { storage = null; storageOk = false; }
  // A tiny object with the same getItem/setItem/removeItem methods as localStorage, backed by the memory object.
  if (!storage) storage = { getItem: function (k) { return memory[k] == null ? null : memory[k]; }, setItem: function (k, v) { memory[k] = String(v); }, removeItem: function (k) { delete memory[k]; } };

  // store = the loaded tracker data (attempts, manual scores, settings). Everything below reads and updates this one object.
  var store = G.load(storage);
  // message = the status line under the buttons; confirming = whether the "Erase everything?" box is showing.
  var message = "", confirming = false;
  // byId = lookup table from item id to its description in DATA.items.
  var byId = {};
  DATA.items.forEach(function (it) { byId[it.id] = it; });

  // persist(): saves the store; if saving fails, remember that storage is not working so the page can warn the student.
  function persist() { if (!G.save(storage, store) && storageOk) { storageOk = false; } }
  // esc(s): makes any value safe to put into HTML (escapes & < > " ' ). Null or undefined become an empty string.
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  // num(n): formats a number rounded to one decimal place, as text.
  function num(n) { return String(Math.round(n * 10) / 10); }
  // pct(p): formats a percent like "83.3%", or "n/a" when there is no value.
  function pct(p) { return p === null || p === undefined ? "n/a" : num(p) + "%"; }
  // when(iso): formats an ISO date string as a short date such as "Mar 4"; returns an empty string if it is not a valid date.
  function when(iso) { var d = new Date(iso); return isNaN(d) ? "" : d.toLocaleDateString(undefined, { month: "short", day: "numeric" }); }

  /* ---------------- pieces ---------------- */
  // cellFor(it): builds the HTML for one item (quiz, exam, assignment or lab) in the weekly table: its link, its counted score,
  // an AI-graded or provisional note, and best and latest percentages. Assignments and labs get an input box instead (manualBox).
  function cellFor(it) {
    var s = G.summarize(store, it.id, store.settings.count);
    // The item's name as a link to its page.
    var link = '<a href="' + esc(it.href) + '">' + esc(it.label) + "</a>";
    // The item heading row; the longer title is shown only for assignments and labs, not for quizzes and exams.
    var head = '<div class="g-item">' + link + (it.title && it.kind !== "quiz" && it.kind !== "midterm" && it.kind !== "final" ? '<span class="g-title">' + esc(it.title) + "</span>" : "") + "</div>";
    if (it.kind === "assignment" || it.kind === "lab") return head + manualBox(it, s);
    if (!s) return head + '<div class="g-none">Not taken yet</div>';
    // c = the result that currently counts (best or latest attempt, per the student's setting).
    var c = s.counted;
    var out = '<div class="g-score"><b>' + num(c.score) + " / " + num(c.max) + "</b> <span>" + pct(c.percent) + "</span>" +
      (s.provisional ? ' <em class="g-prov" title="' + num(c.pending) + ' point(s) are short answers waiting for instructor review and are not counted yet">provisional</em>' : "") + "</div>";
    var w = c.written || [];
    // If any written answers were graded by AI, say so; the student is told it is practice and low confidence answers make the score provisional.
    if (w.length) {
      var low = w.some(function (x) { return x.confidence === "low"; });
      out += '<div class="g-sub"><span class="g-ai" title="Scored by an AI model against a rubric. Official grades are in Canvas.">AI-graded practice score</span> ' +
        "(" + w.length + " written answer" + (w.length === 1 ? "" : "s") + (low ? ", at least one low confidence: provisional" : "") + ")</div>";
    }
    // Show best and latest percentages and the number of attempts when there is more than one attempt or the score came from quiz attempts.
    if (s.attempts > 1 || s.source === "attempts") {
      out += '<div class="g-sub">Best ' + pct(s.best.percent) + " &middot; Latest " + pct(s.latest.percent) +
        " (" + s.attempts + " attempt" + (s.attempts === 1 ? "" : "s") + (s.latest.at ? ", last " + esc(when(s.latest.at)) : "") + ")</div>";
    }
    return head + out;
  }

  // manualBox(it, s): builds the entry control for items scored by hand. Credit items get a checkbox; the rest get a number box
  // with a maximum, plus a note when the score came from the rubric self-estimate. s is the item's current summary or null.
  function manualBox(it, s) {
    var m = store.manual[it.id];
    // id = the HTML id of the number box, so its label can point at it.
    var id = "g-in-" + it.id;
    // Items with "credit" are all-or-nothing (full max or 0).
    if (it.credit) {
      return '<div class="g-manual"><label><input type="checkbox" data-credit="' + esc(it.id) + '"' + (m && m.score >= m.max ? " checked" : "") + "> Credit earned</label>" +
        (m ? "" : ' <span class="g-none">Not recorded</span>') + "</div>";
    }
    // val = the number currently saved, or blank.
    var val = m ? num(m.score) : "";
    // extra = the percent shown next to the box once a score exists.
    var extra = s && s.counted.percent !== null ? ' <span class="g-pctnow">' + pct(s.counted.percent) + "</span>" : "";
    var src = m && m.source === "rubric-estimate" ? '<div class="g-sub">From your rubric self-score estimate</div>' : "";
    return '<div class="g-manual"><label class="sr-only" for="' + id + '">Score for ' + esc(it.label) + '</label>' +
      '<input type="number" id="' + id + '" data-manual="' + esc(it.id) + '" min="0" max="' + it.max + '" step="0.5" inputmode="decimal" value="' + val + '" placeholder="score">' +
      ' <span class="g-of">/ ' + it.max + "</span>" + extra + "</div>" + src;
  }

  // weekRows(): builds the table rows for the "By week" table: one row per week with columns for quiz or exam, assignment and lab.
  function weekRows() {
    return DATA.weeks.map(function (w) {
      // One list of cells per column.
      var cols = { quiz: [], assignment: [], lab: [] };
      w.items.forEach(function (id) {
        var it = byId[id];
        // Anything that is not an assignment or lab goes in the quiz or exam column (quizzes, midterm, final).
        var col = it.kind === "assignment" ? "assignment" : it.kind === "lab" ? "lab" : "quiz";
        cols[col].push(cellFor(it));
      });
      // td(label, list): one table cell; data-label supports the mobile layout; an en dash shows when the column is empty.
      function td(label, list) { return '<td data-label="' + label + '">' + (list.length ? list.join("") : '<span class="g-dash">&ndash;</span>') + "</td>"; }
      return "<tr><th scope=\"row\"><span class=\"g-wk\">Week " + w.n + "</span></th>" + td("Quiz or exam", cols.quiz) + td("Assignment", cols.assignment) + td("Lab", cols.lab) + "</tr>";
    }).join("");
  }

  // componentRows(c): builds the rows of the "By course component" table (quizzes, assignments, labs and so on). c is the result of G.course.
  function componentRows(c) {
    // Show components in the same order as the syllabus weights.
    var order = Object.keys(DATA.weights);
    return order.map(function (k) {
      var r = c.components[k];
      var label = DATA.labels[k] || k;
      // Add a note when the lowest quiz scores were dropped.
      var note = k === "quizzes" && r.dropped ? " (lowest " + r.dropped + " dropped)" : "";
      // Participation is special: it is typed in as a percent instead of being computed from items.
      if (k === "participation") {
        var s = G.summarize(store, "participation", store.settings.count);
        var m = store.manual.participation;
        var input = '<label class="sr-only" for="g-in-participation">Participation percent</label><input type="number" id="g-in-participation" data-manual="participation" min="0" max="100" step="0.5" inputmode="decimal" value="' + (m ? num(m.score) : "") + '" placeholder="%"> <span class="g-of">/ 100</span>';
        return "<tr><td>" + esc(label) + '</td><td class="num">' + r.weight + '%</td><td>' + input + '</td><td class="num">' + (r.contribution === null ? "&ndash;" : num(r.contribution)) + "</td></tr>";
      }
      var have = r.counted + " of " + r.total + " in";
      return "<tr><td>" + esc(label) + '<div class="g-sub">' + have + esc(note) + '</div></td><td class="num">' + r.weight + '%</td><td class="num">' + pct(r.percent) + '</td><td class="num">' + (r.contribution === null ? "&ndash;" : num(r.contribution)) + "</td></tr>";
    }).join("");
  }

  /* ---------------- render ---------------- */
  // render(): redraws the entire page from the current store. Called at start and after every change.
  function render() {
    // c = course totals by component; p = weekly progress.
    var c = G.course(DATA, store, store.settings.count);
    var p = G.progress(DATA, store, store.settings.count);
    // Percent of weeks that are fully complete, rounded to a whole number (used by the progress bar).
    var pctDone = p.total ? Math.round((p.completed / p.total) * 100) : 0;
    var mode = store.settings.count;
    var html = "";
    // Warn the student when the browser blocks saving.
    if (!storageOk) html += '<p class="g-warn" role="status">This browser is blocking storage, so scores are kept only until you leave or reload this page. Use Export to keep a copy.</p>';

    // Summary block: big current percentage, progress bar for completed weeks and the best/latest attempt chooser.
    html += '<section class="g-summary" aria-label="Summary">' +
      '<div class="g-big"><span class="g-bignum">' + (c.current === null ? "n/a" : num(c.current) + "%") + '</span><span class="g-biglabel">Current course percentage</span>' +
      '<span class="g-bigsub">' + (c.gradedWeight > 0 ? num(c.earned) + " of " + num(c.gradedWeight) + " course points earned so far (graded work is " + num(c.gradedWeight) + "% of the course)" : "Nothing recorded yet. Take a quiz or enter a score to get started.") + "</span></div>" +
      '<div class="g-prog"><div class="g-proglabel"><b>' + p.completed + " of " + p.total + '</b> weeks complete</div>' +
      '<div class="g-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pctDone + '" aria-label="Weeks completed"><span style="width:' + pctDone + '%"></span></div>' +
      '<div class="g-sub">A week is complete when its quiz or exam, assignment and lab each have a score.</div></div>' +
      '<fieldset class="g-mode"><legend>Which quiz attempt counts</legend>' +
      '<label><input type="radio" name="gmode" value="best"' + (mode === "best" ? " checked" : "") + "> Best attempt</label>" +
      '<label><input type="radio" name="gmode" value="latest"' + (mode === "latest" ? " checked" : "") + "> Latest attempt</label></fieldset></section>";

    // Component table.
    html += '<section aria-labelledby="g-h-comp"><h2 id="g-h-comp">By course component</h2>' +
      '<div class="tablewrap"><table class="g-table"><thead><tr><th>Component</th><th class="num">Weight</th><th class="num">Score</th><th class="num">Points toward 100</th></tr></thead><tbody>' + componentRows(c) + "</tbody></table></div>" +
      '<p class="g-sub">Weights come from the syllabus grading table. The course percentage uses only graded work, so it will move as you add scores.</p></section>';

    // Weekly table.
    html += '<section aria-labelledby="g-h-week"><h2 id="g-h-week">By week</h2>' +
      '<div class="tablewrap"><table class="g-table g-weeks"><thead><tr><th>Week</th><th>Quiz or exam</th><th>Assignment</th><th>Lab</th></tr></thead><tbody>' + weekRows() + "</tbody></table></div></section>";

    // Export, import and reset buttons, plus the confirmation box when a reset has been requested.
    html += '<section class="g-actions" aria-label="Export, import and reset"><h2>Your data</h2><div class="g-buttons">' +
      '<button type="button" id="g-exp-json">Export grades (JSON)</button>' +
      '<button type="button" id="g-exp-csv">Export grades (CSV)</button>' +
      '<button type="button" id="g-imp">Import grades (JSON)</button>' +
      '<input type="file" id="g-file" accept="application/json,.json" hidden>' +
      '<button type="button" class="danger" id="g-reset">Reset</button></div>' +
      (confirming ? '<div class="g-confirm" role="alertdialog" aria-label="Confirm reset"><p>Erase every score saved in this browser? This cannot be undone. Export first if you want a copy.</p>' +
        '<button type="button" class="danger" id="g-reset-yes">Yes, erase everything</button> <button type="button" id="g-reset-no">Cancel</button></div>' : "") +
      '<p class="g-status" id="g-status" role="status" aria-live="polite">' + esc(message) + "</p></section>";

    // Put the new HTML on the page, then attach event handlers to the freshly created controls.
    root.innerHTML = html;
    wire();
  }

  // download(name, mime, text): saves text as a file by creating a temporary link to an in-memory blob and clicking it.
  // The temporary address is released after one second (1000 ms).
  function download(name, mime, text) {
    var blob = new Blob([text], { type: mime });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  }
  // stamp(): today's date as YYYY-MM-DD (month and day padded to two digits), used in export file names.
  function stamp() { var d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  // say(m): shows a status message and updates the visible status line right away without a full redraw.
  function say(m) { message = m; var el = document.getElementById("g-status"); if (el) el.textContent = m; }

  // wire(): attaches all click and change handlers to the controls that render() just created.
  function wire() {
    // "Best attempt" / "Latest attempt" radio buttons: save the choice and redraw.
    Array.prototype.forEach.call(root.querySelectorAll('input[name="gmode"]'), function (r) {
      r.addEventListener("change", function () { G.setCountMode(store, r.value); persist(); render(); });
    });
    // Number boxes for assignments, labs and participation: a blank box clears the score; a valid number is saved; an invalid one shows an error.
    Array.prototype.forEach.call(root.querySelectorAll("[data-manual]"), function (inp) {
      inp.addEventListener("change", function () {
        var id = inp.getAttribute("data-manual"), it = byId[id];
        message = "";
        if (inp.value.trim() === "") { G.clearManual(store, id); persist(); render(); return; }
        var v = parseFloat(inp.value);
        if (!G.setManual(store, id, { score: v, max: it.max, source: "manual", at: new Date().toISOString() })) {
          message = "Enter a score between 0 and " + it.max + " for " + it.label + ".";
          render(); return;
        }
        persist(); render();
      });
    });
    // Credit checkboxes: checked means full marks, unchecked means zero.
    Array.prototype.forEach.call(root.querySelectorAll("[data-credit]"), function (cb) {
      cb.addEventListener("change", function () {
        var id = cb.getAttribute("data-credit"), it = byId[id];
        G.setManual(store, id, { score: cb.checked ? it.max : 0, max: it.max, source: "manual", at: new Date().toISOString() });
        persist(); render();
      });
    });
    // Export buttons: download the grades as JSON or CSV with a dated file name.
    root.querySelector("#g-exp-json").addEventListener("click", function () {
      download("ist420-grades-" + stamp() + ".json", "application/json", G.exportJSON(store));
      say("Exported your grades as JSON.");
    });
    root.querySelector("#g-exp-csv").addEventListener("click", function () {
      download("ist420-grades-" + stamp() + ".csv", "text/csv", G.exportCSV(DATA, store, store.settings.count));
      say("Exported your grades as CSV.");
    });
    // The Import button opens the hidden file picker; when a file is chosen it is read as text and merged into the store.
    var file = root.querySelector("#g-file");
    root.querySelector("#g-imp").addEventListener("click", function () { file.click(); });
    file.addEventListener("change", function () {
      var f = file.files && file.files[0];
      if (!f) return;
      var reader = new FileReader();
      reader.onload = function () {
        var res = G.importJSON(store, String(reader.result));
        if (res.ok) persist();
        message = res.message; render();
      };
      reader.onerror = function () { message = "Could not read that file."; render(); };
      reader.readAsText(f);
    });
    // Reset: first ask for confirmation, and move keyboard focus to the "Yes" button.
    root.querySelector("#g-reset").addEventListener("click", function () { confirming = true; message = ""; render(); var y = document.getElementById("g-reset-yes"); if (y) y.focus(); });
    var no = root.querySelector("#g-reset-no"), yes = root.querySelector("#g-reset-yes");
    if (no) no.addEventListener("click", function () { confirming = false; render(); });
    // Confirmed reset: erase saved data, start from an empty store and say so.
    if (yes) yes.addEventListener("click", function () {
      G.clear(storage); store = G.emptyStore(); confirming = false; message = "All saved grades were erased from this browser."; render();
    });
  }

  // Draw the page for the first time.
  render();
})();
