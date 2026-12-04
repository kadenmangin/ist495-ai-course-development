// What it does: a developer test, run by the Python test suite. It loads the quiz engine core (docs/assets/quiz-core.js) and one quiz bank JSON file,
// builds 40 papers from different seeds, and checks that: the same seed always gives the same paper; no item is lost or duplicated; every variant belongs to its
// item; shuffled answer options are a permutation of the originals; sections stay in order; the answer key is graded correct, a wrong answer is not, and a blank
// answer is blank; different seeds give enough different papers; and a perfect answer sheet scores full marks. It prints one line of JSON: { problems: [...], papers: N }.
// An empty problems list means everything passed.
// Usage: node core_check.js <bank.json>   -> prints a JSON report of paper-generation and grading checks.
const fs = require("fs");
const path = require("path");
const Core = require(path.resolve(__dirname, "..", "..", "docs", "assets", "quiz-core.js"));
// Node built-ins and the module under test.
const bank = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
// bank = the quiz definition read from the file named on the command line.
const report = { problems: [], papers: 0 };
// report collects the results; bad(m) records one problem; sig(p) is a compact text form of a paper's items, used to compare papers.
const bad = (m) => report.problems.push(m);
const sig = (p) => JSON.stringify(p.items);

// determinism and difference
// Build 40 different seeds by multiplying the index by a large odd number (2654435761) and keeping the low 32 bits (">>> 0").
const seeds = [];
for (let i = 0; i < 40; i++) seeds.push(Core.seedToString((i * 2654435761) >>> 0));
// sigs collects each distinct paper so the number of different papers can be counted later.
const sigs = new Set();
for (const s of seeds) {
  // Build the paper twice from the same seed; the two must be identical.
  const a = Core.buildPaper(bank, s), b = Core.buildPaper(bank, s);
  report.papers++;
  if (sig(a) !== sig(b)) bad("same seed gave different papers: " + s);
  sigs.add(sig(a));
  // The paper must contain exactly the bank's items, each once.
  if (a.items.length !== bank.items.length) bad("paper lost or gained items for seed " + s);
  const ids = a.items.map((x) => x.id);
  if (new Set(ids).size !== ids.length) bad("duplicate item in paper " + s);
  for (const it of bank.items) if (!ids.includes(it.id)) bad("missing item " + it.id + " in paper " + s);
  // shuffling never loses or duplicates a choice, and variants belong to the item
  for (const e of a.items) {
    const it = bank.items.find((x) => x.id === e.id);
    const v = it.variants.find((x) => x.id === e.variant);
    if (!v) { bad("variant " + e.variant + " not in item " + e.id); continue; }
    // Multiple choice and select-all: the shuffled option order must contain exactly the same option ids (compared as sorted lists).
    if (it.type === "mc" || it.type === "multi") {
      const want = v.options.map((o) => o.id).sort().join("|");
      const got = (e.order || []).slice().sort().join("|");
      if (want !== got) bad("option order is not a permutation for " + e.id + "/" + e.variant);
    } else if (e.order) bad("non-choice item has an option order: " + e.id);
  }
  // sections stay in first-appearance order
  // secs = section names in the order they first appear in the bank.
  const secs = [];
  for (const it of bank.items) if (it.section && !secs.includes(it.section)) secs.push(it.section);
  // If the bank has sections, the paper's sections must appear in the same order and not be interleaved.
  if (secs.length) {
    const seen = [];
    for (const e of a.items) { const sec = bank.items.find((x) => x.id === e.id).section; if (!seen.length || seen[seen.length - 1] !== sec) seen.push(sec); }
    if (seen.join("|") !== secs.join("|")) bad("sections out of order or interleaved for seed " + s);
  }
  // resolve + grade every item with its key and with a wrong answer
  const rows = Core.resolvePaper(bank, a);
  for (const r of rows) {
    const it = r.item, v = r.variant;
    // right = an answer that should be graded correct; wrong = one that should not. Built per question type below.
    let right, wrong;
    // Multiple choice: the right option, and any other option as wrong.
    if (it.type === "mc") { right = v.answer; wrong = v.options.map((o) => o.id).find((id) => id !== v.answer); }
    else if (it.type === "multi") { right = v.answer.slice(); wrong = [v.options.map((o) => o.id).find((id) => !v.answer.includes(id))]; }
    else if (it.type === "numeric") { right = String(v.answer); wrong = String(v.answer + 1000 + Math.abs(v.answer)); }
    else { right = v.grading.groups.slice(0, v.grading.full).map((g) => g[0]).join(" and "); wrong = "zzzz qqqq"; }
    // Grade the right answer, the wrong answer and a blank answer.
    const g1 = Core.gradeItem(it, v, right), g2 = Core.gradeItem(it, v, wrong), g3 = Core.gradeItem(it, v, "");
    if (g1.status !== "correct" || g1.score !== it.points) bad(`key not graded correct: ${it.id}/${v.id} -> ${g1.status}`);
    if (g2.status === "correct") bad(`wrong answer graded correct: ${it.id}/${v.id}`);
    if (g3.status !== "blank" || g3.score !== 0) bad(`blank answer not blank: ${it.id}/${v.id}`);
  }
}
// With 5 or more items, 40 seeds should give at least 35 distinct papers.
if (bank.items.length >= 5 && sigs.size < 35) bad("different seeds gave too few distinct papers: " + sigs.size + " of " + seeds.length);
// whole-paper grading
// Use a fixed seed and answer every item correctly.
const p = Core.buildPaper(bank, "00C0FFEE");
const answers = {};
for (const r of Core.resolvePaper(bank, p)) {
  const it = r.item, v = r.variant;
  answers[it.id] = it.type === "mc" ? v.answer : it.type === "multi" ? v.answer.slice() : it.type === "numeric" ? String(v.answer) : v.grading.groups.map((g) => g[0]).join(" ");
}
const gp = Core.gradePaper(bank, p, answers);
// total = the sum of all item points; a perfect sheet must score that (within 0.01).
const total = bank.items.reduce((a, i) => a + i.points, 0);
if (Math.abs(gp.score - total) > 0.01) bad(`perfect paper scored ${gp.score}, expected ${total}`);
// An empty answer sheet must score zero.
if (Core.gradePaper(bank, p, {}).score !== 0) bad("empty paper did not score 0");
// Print the report as one line of JSON for the calling test to read.
console.log(JSON.stringify(report));
