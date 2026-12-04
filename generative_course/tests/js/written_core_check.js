// What it does: a developer test, run by the Python test suite. It checks the AI written answer rules (docs/assets/written-core.js): the 1,500 character limit,
// scaling of the AI result to quiz points, the check on a malformed server reply, how the quiz core folds AI scores into a paper (applyWritten), and how the
// grades tracker stores and updates the written records. It uses a real quiz bank file (week 05). It prints one line of JSON: { problems: [...] }.
// An empty problems list means everything passed.
// Usage: node written_core_check.js   -> JSON report for written-core.js, quiz-core applyWritten and the grades-core written records.
// fs reads the bank file; path builds file paths.
const fs = require("fs");
const path = require("path");
// DOCS is the folder with the browser scripts under test.
const DOCS = path.resolve(__dirname, "..", "..", "docs", "assets");
// W = written answer rules, Core = quiz core, G = grades tracker.
const W = require(path.join(DOCS, "written-core.js"));
const Core = require(path.join(DOCS, "quiz-core.js"));
const G = require(path.join(DOCS, "grades-core.js"));
// bank = the week 5 quiz definition.
const bank = JSON.parse(fs.readFileSync(path.resolve(__dirname, "..", "..", "course", "quizbank", "week-05.json"), "utf8"));
// problems collects a text description of each failed check.
const problems = [];
// eq(a, b, m): records a problem named m unless a and b are equal (compared as JSON text).
const eq = (a, b, m) => { if (JSON.stringify(a) !== JSON.stringify(b)) problems.push(`${m}: got ${JSON.stringify(a)}, want ${JSON.stringify(b)}`); };

// result(total, cf, conf): builds a fake, well formed AI grading reply with one criterion worth up to 10 points. cf is the credit fraction and conf the confidence.
const result = (total, cf, conf = "high") => ({ criteria: [{ name: "A", points_awarded: total, max_points: 10, evidence_quote: "q", comment: "" }], total, max_total: 10,
  credit_fraction: cf, feedback: "f", confidence: conf, label: W.LABEL, flags: [], model: "m" });

// ---- the answer limit
// The limit is 1500 characters: exactly 1500 is allowed and 1501 is refused with a message.
eq(W.MAX_CHARS, 1500, "limit");
eq(W.answerProblem("   ") !== "", true, "blank answer has nothing to grade");
eq(W.answerProblem("a".repeat(1500)), "", "1,500 characters is allowed");
eq(/1500 characters/.test(W.answerProblem("a".repeat(1501))), true, "1,501 characters is refused");

// ---- one stored entry per graded answer, scaled to quiz points, recorded for the grades store
// makeEntry trims the answer; quizPoints scales by the credit fraction (clamped to the range 0 to 1) and rounds to 2 decimals.
const entry = W.makeEntry("week-05-quiz/v1", "  my answer ", result(9, 0.93), "2026-02-01T10:00:00Z");
eq([entry.qid, entry.answer, entry.at], ["week-05-quiz/v1", "my answer", "2026-02-01T10:00:00Z"], "entry fields");
eq(W.quizPoints(1, result(9, 0.93)), 0.93, "1-point item scaled");
eq(W.quizPoints(3, result(5, 0.5)), 1.5, "3-point item scaled");
eq(W.quizPoints(1, result(0, 0)), 0, "zero");
eq(W.quizPoints(1, { credit_fraction: 7 }), 1, "credit above 1 is capped");
// gradesEntry: the record the grades tracker keeps (type, points, max, confidence and so on).
const ge = W.gradesEntry({ itemId: "w05-q03", questionId: "week-05-quiz/w05-q03-v1", itemPoints: 1, entry });
eq([ge.type, ge.points, ge.max, ge.confidence, ge.attempts, ge.at, ge.rubricTotal, ge.rubricMax], ["written", 0.93, 1, "high", 1, "2026-02-01T10:00:00Z", 9, 10], "grades entry fields");
eq(typeof W.check, "undefined", "there is no check-as-you-go function");
eq(typeof W.record, "undefined", "attempts and caching are gone");

// ---- the client does not trust a malformed response
const good = result(7, 0.7);
eq(W.validateResponse(good) === good, true, "a good response passes");
// Each pair is a description and a function that damages a good reply (wrong total, points too high, bad confidence, credit above 1, no criteria, no feedback, not an object). Every damaged reply must be rejected with an error.
for (const [m, mutate] of [["total not the sum", (r) => { r.total = 9; }], ["points above max", (r) => { r.criteria[0].points_awarded = 11; }],
  ["bad confidence", (r) => { r.confidence = "sure"; }], ["credit above 1", (r) => { r.credit_fraction = 2; }], ["no criteria", (r) => { r.criteria = []; }],
  ["no feedback", (r) => { delete r.feedback; }], ["not an object", () => null]]) {
  const r = JSON.parse(JSON.stringify(good)); const bad = mutate(r) === null ? null : r;
  let threw = false; try { W.validateResponse(bad); } catch (x) { threw = true; }
  eq(threw, true, "rejects: " + m);
}

// ---- quiz-core applyWritten: only the short item changes
// Build a paper from a fixed seed and answer every item correctly, except short answers that get typed text.
const seed = "00C0FFEE", paper = Core.buildPaper(bank, seed), rows = Core.resolvePaper(bank, paper);
const answers = {};
rows.forEach((r) => { answers[r.item.id] = r.item.type === "mc" ? r.variant.answer : r.item.type === "multi" ? r.variant.answer : r.item.type === "numeric" ? String(r.variant.answer) : "some typed answer"; });
const base = Core.gradePaper(bank, paper, answers);
const shortRow = rows.find((r) => r.item.type === "short");
// Give the first short answer item 0.75 points from the AI and check only that item changes.
const applied = Core.applyWritten(bank, paper, base, { [shortRow.item.id]: { points: 0.75 } });
rows.forEach((r) => { if (r.item.id !== shortRow.item.id) eq(applied.results[r.item.id], base.results[r.item.id], "non-short item untouched: " + r.item.id); });
eq(applied.results[shortRow.item.id], { status: "ai", score: 0.75, max: 1, ai: true }, "short item replaced by the AI score");
eq(applied.score, Math.round((base.score - base.results[shortRow.item.id].score + 0.75) * 100) / 100, "total moves only by the short item");
eq([applied.max, applied.ai], [base.max, 1], "max unchanged, one AI item");
eq(applied.review, base.review - (base.results[shortRow.item.id].status === "review" ? 1 : 0), "an AI-graded item is no longer awaiting review");
eq(Core.applyWritten(bank, paper, base, {}).score, base.score, "no written results leaves the paper alone");
// A multiple choice item can never be overridden by an AI score, and an AI score is capped at the item's own points.
const mcRow = rows.find((r) => r.item.type === "mc");
eq(Core.applyWritten(bank, paper, base, { [mcRow.item.id]: { points: 0 } }).results[mcRow.item.id], base.results[mcRow.item.id], "a multiple-choice item can never be overridden");
eq(Core.applyWritten(bank, paper, base, { [shortRow.item.id]: { points: 99 } }).results[shortRow.item.id].score, 1, "points are capped at the item's points");

// ---- grades store: same record format, written details kept, bad ones dropped, a later grade updates the same attempt
// The grades tracker stores the written records: valid ones kept, invalid ones dropped, and they survive export and import.
const store = G.emptyStore();
// One valid written record and one invalid one are passed in; only the valid one should remain.
const rec = G.recordAttempt(store, { id: "week-05-quiz", kind: "quiz", week: 5, score: 7.93, max: 10, pending: 0, seed, at: "2026-02-01T10:00:00Z", written: [ge, { type: "written", id: "bad" }] });
eq(Object.keys(rec).sort(), ["at", "attempt", "id", "kind", "max", "pending", "score", "seed", "week", "written"].sort(), "attempt keeps the existing fields plus written");
eq(rec.written.length, 1, "an invalid written record is dropped");
const mc = G.recordAttempt(store, { id: "week-01-quiz", kind: "quiz", week: 1, score: 7, max: 10, at: "2026-02-02T10:00:00Z" });
eq(mc.written, [], "an attempt without written answers is unchanged");
const round = G.normalize(JSON.parse(G.exportJSON(store))).store;
eq(round.attempts.find((a) => a.id === "week-05-quiz").written[0].confidence, "high", "written details survive export and import");
const sm = G.summarize(store, "week-05-quiz", "best");
eq(sm.counted.written.length, 1, "the summary exposes written answers for the Grades tab marker");

// a written answer that failed at submit and is graded later updates the recorded attempt, never adds a second one
const s2 = G.emptyStore();
G.recordAttempt(s2, { id: "week-05-quiz", kind: "quiz", week: 5, score: 6, max: 10, pending: 1, seed, at: "2026-03-01T10:00:00Z", written: [] });
// Updating finds the attempt by quiz id, time and seed, changes it in place and keeps its attempt number.
eq(G.updateAttempt(s2, "week-05-quiz", "2026-03-01T10:00:00Z", seed, { score: 6.93, max: 10, pending: 0, written: [ge] }), true, "update finds the attempt");
eq([s2.attempts.length, s2.attempts[0].score, s2.attempts[0].pending, s2.attempts[0].written.length, s2.attempts[0].attempt], [1, 6.93, 0, 1, 1], "updated in place, same attempt number");
eq(G.updateAttempt(s2, "week-05-quiz", "2099-01-01T00:00:00Z", seed, { score: 1, max: 10 }), false, "unknown attempt is not updated");
eq(G.updateAttempt(s2, "week-05-quiz", "2026-03-01T10:00:00Z", seed, { score: 99, max: 10 }), false, "an invalid update is refused");
eq(s2.attempts[0].score, 6.93, "a refused update changes nothing");

// Print the result as one line of JSON for the calling test to read.
console.log(JSON.stringify({ problems }));
