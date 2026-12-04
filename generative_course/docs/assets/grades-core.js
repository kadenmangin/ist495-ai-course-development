/* Grades tracker: storage and calculation logic. No DOM, no network, no dependencies.
   Works in the browser (window.IST420Grades) and under Node (module.exports) so it can be tested.

   This is a practice tracker kept in this browser only. Official grades live in Canvas.

   Storage: one versioned localStorage key, "ist420-grades-v1":
     { version: 1,
       attempts: [ { id, kind, week, score, max, pending, seed, at, attempt, written? } ],   // quizzes and exams
                   //   written (optional): [ { type: "written", id, points, max, confidence, attempts, at } ] for AI-graded answers
       manual:   { "<item id>": { score, max, source, at } },                      // assignments, labs, participation
       settings: { count: "best" | "latest" } }
   Every read and write is wrapped in try/catch, so a browser that blocks storage still works for the session.

   Course data (what the weeks, items and weights are) is passed in from the page (window.GRADES_DATA),
   which is generated from course/plan.json. Nothing here hard-codes a weight.
*/
// How to use it: the grades page (grades.js) and the quiz engine call these functions to save a quiz result, enter a manual score,
// and work out per-item results and the overall course percentage. The "factory" wrapper below is a standard pattern that makes
// the same file usable both as a browser script (global IST420Grades) and as a Node module for the tests.
// "Pending" points are points on written answers that still await instructor review and are not counted yet.
(function (root, factory) {
  // If a CommonJS module system exists (Node), export the API; otherwise attach it to the global object (window in a browser).
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.IST420Grades = factory();
// Pass the global object (self in a browser, this otherwise) and the function that builds the public API.
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  // The one localStorage key everything is saved under. The "v1" is the data format version.
  var KEY = "ist420-grades-v1";
  // Data format version. Saved data with a different version is ignored (see load).
  var VERSION = 1;

  // emptyStore(): returns a fresh, empty tracker with default settings (count the best attempt).
  function emptyStore() { return { version: VERSION, attempts: [], manual: {}, settings: { count: "best" } }; }
  // isNum(x): true only for real, finite numbers (rejects NaN, Infinity, strings and null).
  function isNum(x) { return typeof x === "number" && isFinite(x); }
  // round1(x): rounds to one decimal place (for example 83.349 becomes 83.3).
  function round1(x) { return Math.round(x * 10) / 10; }

  /* ---------------- validation ---------------- */
  // validAttempt(a): true when a quiz/exam attempt record is well formed: it has an id, a score between 0 and max, a positive max,
  // a timestamp, and an optional pending value that is also between 0 and max. The 1e-9 allows for tiny floating point error.
  function validAttempt(a) {
    return !!a && typeof a.id === "string" && a.id !== "" && isNum(a.score) && isNum(a.max) && a.max > 0 &&
      a.score >= 0 && a.score <= a.max + 1e-9 && typeof a.at === "string" && a.at !== "" &&
      (a.pending == null || (isNum(a.pending) && a.pending >= 0 && a.pending <= a.max + 1e-9));
  }
  // validManual(m): true when a manually entered score is well formed (score between 0 and a positive max).
  function validManual(m) {
    return !!m && isNum(m.score) && isNum(m.max) && m.max > 0 && m.score >= 0 && m.score <= m.max + 1e-9;
  }

  /* AI-graded written answers recorded with a quiz attempt. Their points are already inside the attempt's score. */
  // validWritten(list): keeps only well formed written-answer records from a list (anything else is dropped) and returns clean copies.
  // A valid record has points within 0..max, a confidence of high/medium/low, and at least one attempt.
  function validWritten(list) {
    if (!Array.isArray(list)) return [];
    return list.filter(function (w) {
      return w && w.type === "written" && typeof w.id === "string" && isNum(w.points) && isNum(w.max) && w.max > 0 &&
        w.points >= 0 && w.points <= w.max + 1e-9 && ["high", "medium", "low"].indexOf(w.confidence) >= 0 &&
        isNum(w.attempts) && w.attempts >= 1 && typeof w.at === "string";
    }).map(function (w) {
      return { type: "written", id: w.id, questionId: typeof w.questionId === "string" ? w.questionId : "", points: w.points, max: w.max,
        rubricTotal: isNum(w.rubricTotal) ? w.rubricTotal : null, rubricMax: isNum(w.rubricMax) ? w.rubricMax : null,
        confidence: w.confidence, attempts: w.attempts, at: w.at };
    });
  }

  // renumber(attempts): sorts attempts oldest to newest (ISO timestamps sort correctly as text) and numbers each one 1, 2, 3...
  // per quiz id, so "attempt" always reflects order in time. Changes the array in place and returns it.
  function renumber(attempts) {
    var seen = {};
    attempts.sort(function (a, b) { return a.at < b.at ? -1 : a.at > b.at ? 1 : 0; });
    attempts.forEach(function (a) { seen[a.id] = (seen[a.id] || 0) + 1; a.attempt = seen[a.id]; });
    return attempts;
  }

  // normalize(raw): accepts anything (for example parsed saved JSON) and builds a clean store from it, silently dropping invalid records.
  // Returns { store, skipped } where skipped counts the records that were rejected.
  /* Accept anything, keep only what is valid. Returns { store, skipped }. */
  function normalize(raw) {
    var store = emptyStore(), skipped = 0;
    if (!raw || typeof raw !== "object") return { store: store, skipped: 0 };
    (Array.isArray(raw.attempts) ? raw.attempts : []).forEach(function (a) {
      if (validAttempt(a)) {
        store.attempts.push({ id: a.id, kind: String(a.kind || "quiz"), week: isNum(a.week) ? a.week : null,
          score: a.score, max: a.max, pending: a.pending || 0, seed: a.seed == null ? "" : String(a.seed), at: a.at, attempt: 0,
          written: validWritten(a.written) });
      } else skipped++;
    });
    // Manual scores are stored as an object keyed by item id; ignore it if it is not an object.
    var man = raw.manual && typeof raw.manual === "object" ? raw.manual : {};
    Object.keys(man).forEach(function (id) {
      if (validManual(man[id])) {
        store.manual[id] = { score: man[id].score, max: man[id].max, source: String(man[id].source || "manual"),
          at: typeof man[id].at === "string" ? man[id].at : "" };
      } else skipped++;
    });
    // The "count" setting must be exactly "best" or "latest"; otherwise keep the default.
    if (raw.settings && (raw.settings.count === "best" || raw.settings.count === "latest")) store.settings.count = raw.settings.count;
    renumber(store.attempts);
    return { store: store, skipped: skipped };
  }

  /* ---------------- storage ---------------- */
  // load(storage): reads the tracker from a localStorage-like object. Returns an empty store if nothing is saved, the version does not
  // match, or anything goes wrong.
  function load(storage) {
    try {
      var raw = storage && storage.getItem(KEY);
      if (!raw) return emptyStore();
      var parsed = JSON.parse(raw);
      if (!parsed || parsed.version !== VERSION) return emptyStore();
      return normalize(parsed).store;
    } catch (e) { return emptyStore(); }
  }
  // save(storage, store): writes the tracker to storage. Returns true on success, false if storage is blocked or full.
  function save(storage, store) {
    try { storage.setItem(KEY, JSON.stringify(store)); return true; } catch (e) { return false; }
  }
  // clear(storage): deletes the saved tracker. Returns true on success, false on failure.
  function clear(storage) {
    try { storage.removeItem(KEY); return true; } catch (e) { return false; }
  }

  /* ---------------- recording ---------------- */
  /* rec: { id, kind, week, score, max, pending, seed, at }. Returns the stored attempt, or null if invalid. */
  // recordAttempt(store, rec): adds a new quiz/exam attempt to the store (in memory; call save afterwards). Missing fields get defaults
  // (kind "quiz", pending 0, empty seed, time now). The attempt number is how many earlier attempts of the same id exist, plus one.
  function recordAttempt(store, rec) {
    var a = { id: rec && rec.id, kind: (rec && rec.kind) || "quiz", week: rec && isNum(rec.week) ? rec.week : null,
      score: rec && rec.score, max: rec && rec.max, pending: (rec && rec.pending) || 0,
      seed: rec && rec.seed != null ? String(rec.seed) : "", at: (rec && rec.at) || new Date().toISOString(), attempt: 0,
      written: validWritten(rec && rec.written) };
    if (!validAttempt(a)) return null;
    a.attempt = store.attempts.filter(function (x) { return x.id === a.id; }).length + 1;
    store.attempts.push(a);
    return a;
  }
  // updateAttempt(store, id, at, seed, patch): finds an existing attempt by quiz id, time and seed and replaces its score, max, pending
  // and written answers from patch. Returns true if it was found and the new values are valid.
  /* Replace the score of an attempt already recorded (found by quiz id, time and seed). Used when a written answer is graded
     after the quiz was recorded. Returns true if an attempt was updated. */
  function updateAttempt(store, id, at, seed, patch) {
    for (var i = 0; i < store.attempts.length; i++) {
      var a = store.attempts[i];
      if (a.id === id && a.at === at && a.seed === String(seed == null ? "" : seed)) {
        var next = { id: a.id, kind: a.kind, week: a.week, score: patch.score, max: patch.max, pending: patch.pending || 0,
          seed: a.seed, at: a.at, attempt: a.attempt, written: validWritten(patch.written) };
        if (!validAttempt(next)) return false;
        store.attempts[i] = next;
        return true;
      }
    }
    return false;
  }
  // setManual(store, id, rec): records a score typed in by the student (assignment, lab, participation). Returns false if the id or score is invalid.
  function setManual(store, id, rec) {
    if (typeof id !== "string" || !id || !validManual(rec)) return false;
    store.manual[id] = { score: rec.score, max: rec.max, source: rec.source || "manual", at: rec.at || new Date().toISOString() };
    return true;
  }
  // clearManual(store, id): removes a manually entered score.
  function clearManual(store, id) { delete store.manual[id]; }
  // setCountMode(store, mode): chooses whether the "best" or the "latest" attempt of each quiz counts. Other values are ignored.
  function setCountMode(store, mode) { if (mode === "best" || mode === "latest") store.settings.count = mode; }

  /* ---------------- per-item results ---------------- */
  /* Percent is over the points that have been graded: points awaiting instructor review are left out. */
  // percentOf(r): percent score of one result, as score divided by graded points times 100. Returns null when nothing has been graded yet.
  function percentOf(r) {
    var graded = r.max - (r.pending || 0);
    return graded > 0 ? (r.score / graded) * 100 : null;
  }
  // describe(r, source): turns a stored result into the common shape the page uses (score, max, pending, percent, time, attempt number,
  // where it came from and any written answers).
  function describe(r, source) {
    return { score: r.score, max: r.max, pending: r.pending || 0, percent: percentOf(r), at: r.at || "",
      attempt: r.attempt || 1, source: source, written: r.written || [] };
  }

  /* summarize(store, id, mode) -> null (nothing recorded) or
     { id, source, attempts, best, latest, counted, provisional } */
  // summarize(store, id, mode) looks up everything recorded for one item and picks the result that counts:
  // the best attempt (highest percent) or the latest, depending on mode (default: the saved setting).
  // Quiz attempts take priority over a manual score for the same id.
  function summarize(store, id, mode) {
    var list = store.attempts.filter(function (a) { return a.id === id; });
    var results, source;
    if (list.length) {
      // Order attempts by time, using the attempt number to break ties.
      results = list.slice().sort(function (a, b) { return a.at < b.at ? -1 : a.at > b.at ? 1 : a.attempt - b.attempt; })
        .map(function (a) { return describe(a, "quiz"); });
      source = "attempts";
    } else if (store.manual[id]) {
      results = [describe(store.manual[id], store.manual[id].source)];
      source = "manual";
    } else return null;
    var best = null;
    // Track the best result; a result with no percent yet never beats one that has a percent.
    results.forEach(function (r) {
      if (best === null || (r.percent !== null && (best.percent === null || r.percent > best.percent))) best = r;
    });
    var latest = results[results.length - 1];
    var counted = (mode || store.settings.count) === "latest" ? latest : best;
    return { id: id, source: source, attempts: results.length, best: best, latest: latest, counted: counted,
      provisional: counted.pending > 0 };
  }

  /* ---------------- components and the course percentage ----------------
     data = { weights: {component: percent of course}, quizDrop: n,
              items: [ { id, kind: quiz|assignment|lab|midterm|final|participation, week, weight } ] }          */
  // Maps an item kind (as used in the course plan) to the grading component it belongs to in the syllabus weights.
  var COMPONENT_OF = { quiz: "quizzes", assignment: "assignments", lab: "labs", midterm: "midterm", final: "final", participation: "participation" };

  // componentPercent(data, store, comp, mode): average percent for one component (for example "quizzes"). Only items that have a score
  // are averaged; each is weighted by its own weight (default 1). For quizzes, the lowest quizDrop scores are dropped.
  // Returns { percent (or null if nothing is scored), counted, total, dropped }.
  function componentPercent(data, store, comp, mode) {
    var items = data.items.filter(function (it) { return COMPONENT_OF[it.kind] === comp; });
    var done = [];
    items.forEach(function (it) {
      var s = summarize(store, it.id, mode);
      if (s && s.counted.percent !== null) done.push({ item: it, percent: s.counted.percent });
    });
    if (!done.length) return { percent: null, counted: 0, total: items.length, dropped: 0 };
    var dropped = 0;
    if (comp === "quizzes" && data.quizDrop > 0) {
      // The syllabus counts the best (total - quizDrop) quizzes, so a drop only starts once more than that many are taken.
      // The syllabus counts the best (total - quizDrop) quizzes, so a drop only starts once more than that many are taken.
      // Number to drop = how many scored quizzes exceed (total quizzes minus quizDrop), limited to between 0 and quizDrop.
      dropped = Math.max(0, Math.min(data.quizDrop, done.length - (items.length - data.quizDrop)));
      if (dropped > 0) {
        // Sort lowest first so slice() removes the lowest scores.
        done.sort(function (a, b) { return a.percent - b.percent; });
        done = done.slice(dropped);
      }
    }
    // Weighted average: sum of (weight times percent) divided by sum of weights.
    var wsum = 0, acc = 0;
    done.forEach(function (d) { var w = d.item.weight == null ? 1 : d.item.weight; wsum += w; acc += w * d.percent; });
    return { percent: wsum ? acc / wsum : null, counted: done.length, total: items.length, dropped: dropped };
  }

  /* The course percentage over graded work, using the syllabus weights.
     current  = weighted average over the components that have at least one score
     earned   = course points earned so far (out of 100, unscored components count as nothing)
     gradedWeight = how much of the course (in percent) those components represent */
  // course(data, store, mode): computes every component and then the overall course percentage. Returns the per component detail,
  // the points earned, the weight of graded work and the current percentage (or null if nothing is graded).
  function course(data, store, mode) {
    var comps = {}, earned = 0, gradedWeight = 0;
    Object.keys(data.weights).forEach(function (c) {
      var r = componentPercent(data, store, c, mode);
      var w = data.weights[c];
      comps[c] = { weight: w, percent: r.percent, counted: r.counted, total: r.total, dropped: r.dropped,
        contribution: r.percent === null ? null : (w * r.percent) / 100 };
      // Each component adds weight times percent divided by 100 course points; only components with a score count towards graded weight.
      if (r.percent !== null) { earned += (w * r.percent) / 100; gradedWeight += w; }
    });
    return { components: comps, earned: earned, gradedWeight: gradedWeight,
      current: gradedWeight > 0 ? (earned / gradedWeight) * 100 : null };
  }

  /* A week is complete when every trackable item in it (quiz or exam, assignment, lab) has a result. */
  // progress(data, store, mode): counts, for each week, how many trackable items exist and how many have a result.
  // Returns { weeks: [{ n, done, total, complete }], completed, total } where completed is the number of full weeks.
  function progress(data, store, mode) {
    var weeks = {};
    data.items.forEach(function (it) {
      // Participation and items without a week do not count towards weekly progress.
      if (it.kind === "participation" || it.week == null) return;
      var w = weeks[it.week] || (weeks[it.week] = { n: it.week, done: 0, total: 0 });
      w.total++;
      var s = summarize(store, it.id, mode);
      if (s) w.done++;
    });
    var list = Object.keys(weeks).map(function (k) { return weeks[k]; }).sort(function (a, b) { return a.n - b.n; });
    list.forEach(function (w) { w.complete = w.total > 0 && w.done === w.total; });
    return { weeks: list, completed: list.filter(function (w) { return w.complete; }).length, total: list.length };
  }

  /* ---------------- export and import ---------------- */
  // exportJSON(store, now): serializes the tracker to indented JSON text for the Export button. "now" is optional (used by tests).
  function exportJSON(store, now) {
    // The 2 in JSON.stringify's last argument is the indent width.
    return JSON.stringify({ version: VERSION, exportedAt: now || new Date().toISOString(),
      note: "IST 420 practice tracker export. Official grades are in Canvas.",
      attempts: store.attempts, manual: store.manual, settings: store.settings }, null, 2);
  }
  // csvCell(v): escapes one value for CSV. Cells containing a quote, comma or newline are wrapped in quotes and inner quotes are doubled.
  // exportCSV(data, store, mode), defined just below: builds a CSV spreadsheet (as text) with one row per quiz attempt or manual score, in course order.
  // Its counted column says yes for the attempt that counts toward the grade; the first row of the CSV is the header row.
  // Inside it, a manual score gives one row (always counted, attempt 1); each quiz attempt gives its own row, marked counted when it is the attempt that summarize picked.
  function csvCell(v) {
    var s = v == null ? "" : String(v);
    return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }
  function exportCSV(data, store, mode) {
    var byId = {};
    data.items.forEach(function (it) { byId[it.id] = it; });
    var rows = [["week", "item", "id", "kind", "attempt", "score", "max", "pending_review", "percent", "counted", "source", "recorded_at"]];
    var ids = data.items.map(function (it) { return it.id; });
    ids.forEach(function (id) {
      var it = byId[id], s = summarize(store, id, mode);
      if (!s) return;
      var list = store.attempts.filter(function (a) { return a.id === id; });
      if (!list.length) {
        var m = store.manual[id];
        rows.push([it.week == null ? "" : it.week, it.label, id, it.kind, 1, m.score, m.max, 0,
          round1(percentOf(m)), "yes", m.source, m.at]);
      } else {
        list.forEach(function (a) {
          var p = percentOf(a);
          rows.push([it.week == null ? "" : it.week, it.label, id, it.kind, a.attempt, a.score, a.max, a.pending || 0,
            p === null ? "" : round1(p), s.counted.at === a.at && s.counted.attempt === a.attempt ? "yes" : "", "quiz", a.at]);
        });
      }
    });
    return rows.map(function (r) { return r.map(csvCell).join(","); }).join("\n") + "\n";
  }

  /* Merge an exported JSON file into the store. Attempts are de-duplicated; for manual scores the newer one wins.
     Returns { ok, message, added, skipped }. The store is only changed when ok is true. */
  function importJSON(store, text) {
    var parsed;
    try { parsed = JSON.parse(text); } catch (e) { return { ok: false, message: "That file is not valid JSON.", added: 0, skipped: 0 }; }
    // Reject anything that does not look like a version 1 export.
    if (!parsed || typeof parsed !== "object" || parsed.version !== VERSION ||
        !Array.isArray(parsed.attempts) || typeof parsed.manual !== "object") {
      return { ok: false, message: "That file is not an IST 420 grades export (version " + VERSION + ").", added: 0, skipped: 0 };
    }
    // inc = the valid contents of the imported file (invalid records are counted as skipped).
    var inc = normalize(parsed), added = 0;
    var seen = {};
    // An attempt counts as a duplicate when its id, time, seed and score all match one already stored.
    store.attempts.forEach(function (a) { seen[a.id + "|" + a.at + "|" + a.seed + "|" + a.score] = true; });
    inc.store.attempts.forEach(function (a) {
      var k = a.id + "|" + a.at + "|" + a.seed + "|" + a.score;
      if (!seen[k]) { seen[k] = true; store.attempts.push(a); added++; }
    });
    renumber(store.attempts);
    Object.keys(inc.store.manual).forEach(function (id) {
      var cur = store.manual[id], inn = inc.store.manual[id];
      if (!cur || (inn.at || "") > (cur.at || "")) { store.manual[id] = inn; added++; }
    });
    return { ok: true, message: "Imported " + added + " entr" + (added === 1 ? "y" : "ies") +
      (inc.skipped ? " and skipped " + inc.skipped + " invalid" : "") + ".", added: added, skipped: inc.skipped };
  }

  // The public API: constants and every function other code is allowed to call.
  return { KEY: KEY, VERSION: VERSION, emptyStore: emptyStore, normalize: normalize, load: load, save: save, clear: clear,
    recordAttempt: recordAttempt, updateAttempt: updateAttempt, setManual: setManual, clearManual: clearManual, setCountMode: setCountMode,
    percentOf: percentOf, summarize: summarize, componentPercent: componentPercent, course: course, progress: progress,
    exportJSON: exportJSON, exportCSV: exportCSV, importJSON: importJSON };
});
