/* IST 420 quiz core: seeded paper generation and grading. Pure functions, no DOM, no network.
   Loaded by quiz-engine.js in the browser and by the pytest suite under Node (module.exports).

   A bank has items; each item has 2 or 3 variants. buildPaper(bank, seed) picks one variant per
   item, shuffles item order (inside sections, if items carry a "section") and shuffles answer
   options, all from a seeded generator, so the same seed always gives the same paper. */
// How it is used: quiz-engine.js calls buildPaper(bank, seed) to make a quiz paper and gradePaper(bank, paper, answers) to mark it.
// A "bank" is the quiz definition (a list of items); a "paper" is one student's version: which variant of each item, in what order,
// with which answer order. Using a seed means a paper can be recreated exactly and graded again. The "factory" wrapper below lets the
// same file run in the browser (global QuizCore) and under Node for tests.
(function (root, factory) {
  // If a CommonJS module system exists (Node), export the API; otherwise attach it to the global object (window in a browser).
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.QuizCore = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  // hashString(s): turns any text into a 32 bit whole number using the FNV-1a hash (2166136261 and 16777619 are its standard constants).
  // The same text always gives the same number. Used to turn a free-form seed into a number.
  function hashString(s) {
    var h = 2166136261 >>> 0;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    return h >>> 0;
  }
  // mulberry32(a): a small seeded random number generator. Given a starting number it returns a function; each call of that function
  // returns the next number between 0 (inclusive) and 1 (exclusive). The same seed always produces the same sequence, which is what
  // makes papers repeatable. (The constants are those of the published Mulberry32 algorithm. 4294967296 is 2 to the power 32.)
  function mulberry32(a) {
    a = a >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  // shuffle(arr, rng): returns a new shuffled copy of arr (the original is untouched) using the Fisher-Yates method and the supplied
  // random function rng.
  function shuffle(arr, rng) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rng() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  // seedToString(n): shows a seed number as 8 upper case hex digits (padded with zeros), the form students see, for example 00A1B2C3.
  function seedToString(n) { return ("00000000" + (n >>> 0).toString(16)).slice(-8).toUpperCase(); }
  // parseSeed(s): converts a seed given as a number, an 8 digit hex string, or any other text into a 32 bit number.
  // Hex strings of 1 to 8 digits are read as hex; other text is hashed.
  function parseSeed(s) {
    if (typeof s === "number") return s >>> 0;
    var str = String(s).trim();
    if (/^[0-9a-fA-F]{1,8}$/.test(str)) return parseInt(str, 16) >>> 0;
    return hashString(str);
  }
  // newSeed(): makes a fresh random seed (as an 8 digit hex string) by mixing Math.random with the current time.
  function newSeed() {
    var r = Math.floor(Math.random() * 4294967296) >>> 0;
    try { r = (r ^ (Date.now() & 0xffffffff)) >>> 0; } catch (e) {}
    return seedToString(r);
  }

  // buildPaper(bank, seed): creates a paper from the bank. Returns { bank, seed, items: [{ id, variant, order? }] }.
  // Steps: normalize the seed, group item positions by section, shuffle the positions within each section (sections keep their
  // order), choose one variant per item at random, and for multiple choice items shuffle the option order.
  function buildPaper(bank, seed) {
    // Keep the seed if it is already 8 upper case hex digits; otherwise convert it so the stored seed is always in that form.
    var seedStr = typeof seed === "string" && /^[0-9A-F]{8}$/.test(seed) ? seed : seedToString(parseSeed(seed));
    var rng = mulberry32(parseSeed(seedStr));
    var items = bank.items;
    // sections = section names in first-seen order; bySection = item positions grouped by section.
    var sections = [], bySection = {};
    items.forEach(function (it, i) {
      var s = it.section || "";
      if (!(s in bySection)) { bySection[s] = []; sections.push(s); }
      bySection[s].push(i);
    });
    var order = [];
    // Shuffle inside each section and append in section order.
    sections.forEach(function (s) { shuffle(bySection[s], rng).forEach(function (i) { order.push(i); }); });
    var paper = { bank: bank.id, seed: seedStr, items: [] };
    order.forEach(function (i) {
      var it = items[i];
      // Pick one of the item's variants at random.
      var v = it.variants[Math.floor(rng() * it.variants.length)];
      var entry = { id: it.id, variant: v.id };
      // Only multiple choice ("mc") and select-all ("multi") items have options to shuffle.
      if (it.type === "mc" || it.type === "multi") {
        entry.order = shuffle(v.options.map(function (o) { return o.id; }), rng);
      }
      paper.items.push(entry);
    });
    return paper;
  }

  // resolvePaper(bank, paper): turns a paper back into full objects. Returns one row per paper item: { item, variant, options },
  // where options is the list of option objects in the shuffled order (or null if the item has no options).
  function resolvePaper(bank, paper) {
    var byId = {};
    bank.items.forEach(function (it) { byId[it.id] = it; });
    return paper.items.map(function (e) {
      var it = byId[e.id];
      var v = it.variants.filter(function (x) { return x.id === e.variant; })[0];
      var opts = null;
      if (e.order) {
        var map = {};
        v.options.forEach(function (o) { map[o.id] = o; });
        opts = e.order.map(function (id) { return map[id]; });
      }
      return { item: it, variant: v, options: opts };
    });
  }

  // norm(s): standardizes text for keyword matching: lower case, curly apostrophes turned into straight ones, characters other than
  // letters, digits, apostrophe, plus, hyphen and spaces replaced with spaces, and runs of spaces collapsed. Returns the cleaned string.
  function norm(s) { return String(s == null ? "" : s).toLowerCase().replace(/[‘’]/g, "'").replace(/[^a-z0-9'+\-\s]/g, " ").replace(/\s+/g, " ").trim(); }

  // gradeItem(item, variant, answer): marks one answer. Returns { status, score, max } where status is "blank", "correct", "incorrect"
  // or (for short answers) "review" (partial match, needs instructor review). Short answers also return hits and matched.
  function gradeItem(item, variant, answer) {
    var max = item.points;
    // An answer is blank if missing, empty or an empty list.
    var blank = answer == null || answer === "" || (Array.isArray(answer) && answer.length === 0);
    if (blank) return { status: "blank", score: 0, max: max };
    // Multiple choice: the chosen option id must equal the correct one.
    if (item.type === "mc") {
      var ok = answer === variant.answer;
      return { status: ok ? "correct" : "incorrect", score: ok ? max : 0, max: max };
    }
    // Select-all: the chosen ids, sorted, must match the correct ids exactly.
    if (item.type === "multi") {
      var a = answer.slice().sort().join("|"), k = variant.answer.slice().sort().join("|");
      var ok2 = a === k;
      return { status: ok2 ? "correct" : "incorrect", score: ok2 ? max : 0, max: max };
    }
    // Numeric: strip everything except digits, point, minus and e, then require the value within the allowed tolerance (1e-9 allows for rounding error).
    if (item.type === "numeric") {
      var v = parseFloat(String(answer).replace(/[^0-9.\-eE]/g, ""));
      var tol = variant.tolerance != null ? variant.tolerance : 0;
      var ok3 = !isNaN(v) && Math.abs(v - variant.answer) <= tol + 1e-9;
      return { status: ok3 ? "correct" : "incorrect", score: ok3 ? max : 0, max: max };
    }
    // Short answer: keyword matching. Each "group" is a list of acceptable words or phrases for one idea; the answer earns a hit for a group
    // when it contains any of them. The spaces added around the text make whole words match instead of parts of words.
    if (item.type === "short") {
      var g = variant.grading || {}, text = " " + norm(answer) + " ";
      var hits = 0, matched = [];
      (g.groups || []).forEach(function (grp, gi) {
        var hit = grp.some(function (kw) { return text.indexOf(norm(kw)) !== -1; });
        if (hit) { hits++; matched.push(gi); }
      });
      // "full" is the number of groups needed for full credit (default all groups); "review_min" is the number needed to flag it for instructor review (default 1).
      var full = g.full || (g.groups || []).length, rmin = g.review_min || 1;
      // Enough hits means correct; some hits means "review" (no score yet); otherwise incorrect.
      var status = hits >= full ? "correct" : (hits >= rmin ? "review" : "incorrect");
      return { status: status, score: status === "correct" ? max : 0, max: max, hits: hits, matched: matched };
    }
    throw new Error("unknown item type " + item.type);
  }

  // gradePaper(bank, paper, answers): marks the whole paper; answers is an object keyed by item id.
  // Returns { score, max, review, correct, results } where results has each item's outcome and review counts items awaiting instructor review.
  // Scores are rounded to 2 decimals.
  function gradePaper(bank, paper, answers) {
    var rows = resolvePaper(bank, paper);
    var score = 0, max = 0, review = 0, correct = 0, results = {};
    rows.forEach(function (r) {
      var res = gradeItem(r.item, r.variant, answers[r.item.id]);
      results[r.item.id] = res;
      score += res.score; max += res.max;
      if (res.status === "review") review++;
      if (res.status === "correct") correct++;
    });
    return { score: Math.round(score * 100) / 100, max: Math.round(max * 100) / 100, review: review, correct: correct, results: results };
  }

  /* Fold AI-graded written answers into a graded paper. written = { itemId: { points } } with points already scaled to the
     item's points. Only short-answer items are touched; every other item keeps the score gradePaper gave it. An AI-graded item
     is no longer "awaiting review". */
  // applyWritten(bank, paper, result, written): described above. result is the earlier output of gradePaper; returns a new result of the same
  // shape plus ai, the number of items scored by the AI.
  function applyWritten(bank, paper, result, written) {
    var rows = resolvePaper(bank, paper);
    var score = 0, max = 0, review = 0, correct = 0, ai = 0, results = {};
    rows.forEach(function (r) {
      var res = result.results[r.item.id], w = written && written[r.item.id];
      // Only short answer items with a numeric AI score are replaced; the points are clamped to between 0 and the item's points.
      if (w && r.item.type === "short" && typeof w.points === "number" && isFinite(w.points)) {
        res = { status: "ai", score: Math.round(Math.max(0, Math.min(w.points, r.item.points)) * 100) / 100, max: r.item.points, ai: true };
        ai++;
      }
      results[r.item.id] = res;
      score += res.score; max += res.max;
      if (res.status === "review") review++;
      if (res.status === "correct") correct++;
    });
    return { score: Math.round(score * 100) / 100, max: Math.round(max * 100) / 100, review: review, correct: correct, ai: ai, results: results };
  }

  // The public API.
  return { hashString: hashString, mulberry32: mulberry32, shuffle: shuffle, seedToString: seedToString,
           parseSeed: parseSeed, newSeed: newSeed, buildPaper: buildPaper, resolvePaper: resolvePaper,
           gradeItem: gradeItem, gradePaper: gradePaper, applyWritten: applyWritten, norm: norm };
});
