// What it does: a developer test, run by the Python test suite. It loads the grades tracker library (docs/assets/grades-core.js) and checks storage, recording,
// best and latest attempts, points awaiting review, component weights, the quiz drop rule, the course percentage, weekly progress and export/import.
// It prints one line of JSON: { problems: [...] }. An empty problems list means every check passed. No browser or network is needed.
// Usage: node grades_check.js   -> prints a JSON report of grades-core.js checks.
// path builds file paths; G is the tracker library under test.
const path = require("path");
const G = require(path.resolve(__dirname, "..", "..", "docs", "assets", "grades-core.js"));
// problems collects a text description of each failed check.
const problems = [];
// eq(a, b, m): records a problem named m unless a and b are equal (compared as JSON text).
const eq = (a, b, m) => { if (JSON.stringify(a) !== JSON.stringify(b)) problems.push(`${m}: got ${JSON.stringify(a)}, want ${JSON.stringify(b)}`); };
// near(a, b, m): records a problem unless a is a number within 0.000001 of b (for percentages that involve division).
const near = (a, b, m) => { if (typeof a !== "number" || Math.abs(a - b) > 1e-6) problems.push(`${m}: got ${a}, want ${b}`); };
// memStorage(): a fake localStorage kept in memory (the object _d exposes the raw data so tests can corrupt it on purpose).
const memStorage = () => { const d = {}; return { getItem: (k) => (k in d ? d[k] : null), setItem: (k, v) => { d[k] = String(v); }, removeItem: (k) => { delete d[k]; }, _d: d }; };
// blocked: a fake storage whose every method throws, to mimic a browser that blocks storage.
const blocked = { getItem() { throw new Error("blocked"); }, setItem() { throw new Error("blocked"); }, removeItem() { throw new Error("blocked"); } };

// ---- storage: versioned key, try/catch, corrupt data
eq(G.KEY, "ist420-grades-v1", "storage key");
eq(G.load(blocked), G.emptyStore(), "blocked storage loads empty");
eq(G.save(blocked, G.emptyStore()), false, "blocked storage save returns false");
const st = memStorage(); st._d[G.KEY] = "{not json";
eq(G.load(st), G.emptyStore(), "corrupt json loads empty");
st._d[G.KEY] = JSON.stringify({ version: 99, attempts: [] });
eq(G.load(st), G.emptyStore(), "other version loads empty");
// s1 is a store with one 7 out of 10 attempt, used for the save/load round trip.
const s1 = G.emptyStore();
G.recordAttempt(s1, { id: "week-01-quiz", kind: "quiz", week: 1, score: 7, max: 10, at: "2026-01-01T10:00:00Z", seed: "AAAA" });
eq(G.save(st, s1), true, "save ok");
eq(G.load(st).attempts.length, 1, "roundtrip attempts");
eq(G.load(st).attempts[0].attempt, 1, "roundtrip attempt number");

// ---- recording: attempt numbers and invalid input
// s2 gets three attempts at the same quiz with scores 6, 9 and 7 out of 10 on three different days.
const s2 = G.emptyStore();
const a1 = G.recordAttempt(s2, { id: "q1", kind: "quiz", week: 1, score: 6, max: 10, at: "2026-01-01T10:00:00Z" });
const a2 = G.recordAttempt(s2, { id: "q1", kind: "quiz", week: 1, score: 9, max: 10, at: "2026-01-02T10:00:00Z" });
const a3 = G.recordAttempt(s2, { id: "q1", kind: "quiz", week: 1, score: 7, max: 10, at: "2026-01-03T10:00:00Z" });
eq([a1.attempt, a2.attempt, a3.attempt], [1, 2, 3], "attempt numbers");
eq(G.recordAttempt(s2, { id: "q1", score: 11, max: 10 }), null, "score above max rejected");
eq(G.recordAttempt(s2, { id: "q1", score: 1, max: 0 }), null, "max 0 rejected");
eq(G.recordAttempt(s2, { id: "q1", score: NaN, max: 10 }), null, "NaN rejected");
eq(G.recordAttempt(s2, { id: "", score: 1, max: 10 }), null, "empty id rejected");
eq(s2.attempts.length, 3, "invalid attempts not stored");

// ---- best and latest
// summarize picks the best attempt (90%) or the latest (70%) depending on the mode.
let sm = G.summarize(s2, "q1", "best");
near(sm.best.percent, 90, "best percent"); near(sm.latest.percent, 70, "latest percent");
near(sm.counted.percent, 90, "best counts"); eq(sm.attempts, 3, "attempt count");
sm = G.summarize(s2, "q1", "latest"); near(sm.counted.percent, 70, "latest counts");
eq(G.summarize(s2, "nothing", "best"), null, "no record gives null");

// ---- points awaiting review are left out of the percent
// s3: a quiz scoring 6 of 10 where 2 points await review, so the percent is over the 8 graded points (6/8 = 75%).
const s3 = G.emptyStore();
G.recordAttempt(s3, { id: "q2", kind: "quiz", week: 2, score: 6, max: 10, pending: 2, at: "2026-01-01T10:00:00Z" });
sm = G.summarize(s3, "q2", "best");
near(sm.counted.percent, 75, "pending excluded from percent"); eq(sm.provisional, true, "provisional flag");
G.recordAttempt(s3, { id: "q3", kind: "quiz", week: 3, score: 0, max: 10, pending: 10, at: "2026-01-01T10:00:00Z" });
eq(G.summarize(s3, "q3", "best").counted.percent, null, "all pending gives null percent");

// ---- components, weights, quiz drop, course percentage
// items: a sample course with 13 weekly quizzes, two assignments, two labs, a midterm and participation.
const items = [];
for (let i = 1; i <= 13; i++) items.push({ id: "qz" + i, kind: "quiz", week: i, label: "Quiz " + i });
items.push({ id: "assignment-01", kind: "assignment", week: 3, label: "Assignment 1", weight: 1 });
items.push({ id: "assignment-02", kind: "assignment", week: 4, label: "Assignment 2, \"final\"", weight: 1 });
items.push({ id: "lab-00", kind: "lab", week: 1, label: "Lab 00", weight: 1 });
items.push({ id: "lab-01", kind: "lab", week: 5, label: "Lab 01", weight: 4 });
items.push({ id: "midterm", kind: "midterm", week: 9, label: "Midterm exam" });
items.push({ id: "participation", kind: "participation", week: null, label: "Participation" });
// data: the weights add up to 100; quizDrop 2 means the lowest two quiz scores may be dropped.
const data = { weights: { quizzes: 10, assignments: 25, labs: 25, midterm: 15, final: 20, participation: 5 }, quizDrop: 2, items };
// s4 gets five quiz scores (100, 90, 80, 50, 40), then more, to test how the drop rule starts.
const s4 = G.emptyStore();
const pcts = [100, 90, 80, 50, 40];
pcts.forEach((p, i) => G.recordAttempt(s4, { id: "qz" + (i + 1), kind: "quiz", week: i + 1, score: p / 10, max: 10, at: "2026-02-0" + (i + 1) + "T10:00:00Z" }));
let c = G.componentPercent(data, s4, "quizzes", "best");
// With 5 of 13 quizzes taken the average is (100+90+80+50+40)/5 = 72 and nothing is dropped yet.
near(c.percent, 72, "no drop until more than 11 of 13 are taken (mean of 5)"); eq(c.dropped, 0, "dropped none early");
// Add quizzes 6 to 13, all 100%. Now all 13 are in, so the lowest two (50 and 40) are dropped.
for (let i = 6; i <= 13; i++) G.recordAttempt(s4, { id: "qz" + i, kind: "quiz", week: i, score: 10, max: 10, at: "2026-03-" + String(i).padStart(2, "0") + "T10:00:00Z" });
c = G.componentPercent(data, s4, "quizzes", "best");
eq(c.dropped, 2, "drops the lowest two once all 13 are in");
near(c.percent, (100 + 90 + 80 + 8 * 100) / 11, "mean of best 11");
// boundary: 11 taken -> nothing dropped, 12 taken -> one dropped
for (const n of [11, 12]) {
  const sb = G.emptyStore();
  for (let i = 1; i <= n; i++) G.recordAttempt(sb, { id: "qz" + i, kind: "quiz", week: i, score: i === 1 ? 2 : 10, max: 10, at: "2026-04-" + String(i).padStart(2, "0") + "T10:00:00Z" });
  const cb = G.componentPercent(data, sb, "quizzes", "best");
  eq(cb.dropped, n === 11 ? 0 : 1, n + " quizzes taken: number dropped");
}
G.setManual(s4, "assignment-01", { score: 80, max: 100, source: "manual", at: "2026-02-01T00:00:00Z" });
G.setManual(s4, "assignment-02", { score: 90, max: 100, source: "manual", at: "2026-02-02T00:00:00Z" });
// Two assignments of equal weight: (80 + 90) / 2 = 85. Labs are weighted 1 and 4: (100*1 + 50*4) / 5 = 60.
near(G.componentPercent(data, s4, "assignments", "best").percent, 85, "assignments equal weights");
G.setManual(s4, "lab-00", { score: 1, max: 1, source: "manual", at: "2026-02-01T00:00:00Z" });
G.setManual(s4, "lab-01", { score: 50, max: 100, source: "manual", at: "2026-02-01T00:00:00Z" });
near(G.componentPercent(data, s4, "labs", "best").percent, 60, "labs weighted 1 and 4");
const cr = G.course(data, s4, "best");
near(cr.components.quizzes.percent, (100 + 90 + 80 + 800) / 11, "course quizzes percent");
eq(cr.components.midterm.percent, null, "no midterm score yet");
// Expected points earned: quizzes are 10% of the course, assignments 25%, labs 25%. Only those three have scores, so graded weight is 60.
const wantEarned = 10 * ((100 + 90 + 80 + 800) / 11) / 100 + 25 * 85 / 100 + 25 * 60 / 100;
near(cr.earned, wantEarned, "points earned so far"); near(cr.gradedWeight, 60, "graded weight");
near(cr.current, wantEarned / 60 * 100, "current percent over graded work");
const empty = G.course(data, G.emptyStore(), "best");
eq(empty.current, null, "empty store has no course percent"); eq(empty.earned, 0, "empty store earned 0");

// ---- progress by week
// 13 weeks have trackable items (participation does not count). 12 of them are complete: all but the week with the midterm.
const pr = G.progress(data, s4, "best");
eq(pr.total, 13, "13 weeks have trackable items");
eq(pr.weeks.find((w) => w.n === 3).complete, true, "week 3 has quiz and assignment done");
eq(pr.weeks.find((w) => w.n === 5).complete, true, "week 5 has quiz and lab done");
eq(pr.weeks.find((w) => w.n === 9).complete, false, "week 9 midterm not taken");
eq(pr.completed, 12, "12 of 13 weeks complete");

// ---- export and import
// CSV: the first row is the header and a label containing quotes and commas must be escaped.
const csv = G.exportCSV(data, s4, "best").trim().split("\n");
eq(csv[0], "week,item,id,kind,attempt,score,max,pending_review,percent,counted,source,recorded_at", "csv header");
eq(csv.some((r) => r.indexOf('"Assignment 2, ""final"""') >= 0), true, "csv escapes commas and quotes");
// Export to JSON text, import it into a fresh store and check nothing is lost or duplicated.
const text = G.exportJSON(s4, "2026-04-01T00:00:00Z");
const fresh = G.emptyStore();
const imp = G.importJSON(fresh, text);
eq(imp.ok, true, "import ok");
eq(fresh.attempts.length, s4.attempts.length, "import attempts");
eq(Object.keys(fresh.manual).sort(), Object.keys(s4.manual).sort(), "import manual");
const again = G.importJSON(fresh, text);
eq(fresh.attempts.length, s4.attempts.length, "importing twice does not duplicate attempts");
eq(again.added, 0, "second import adds nothing");
eq(G.importJSON(G.emptyStore(), "{oops").ok, false, "bad json rejected");
eq(G.importJSON(G.emptyStore(), JSON.stringify({ version: 2, attempts: [], manual: {} })).ok, false, "wrong version rejected");
eq(G.importJSON(G.emptyStore(), JSON.stringify([1, 2, 3])).ok, false, "non-object rejected");
// messy: a file with one over-max attempt, one valid attempt and one bad manual score, so two entries should be skipped.
const messy = JSON.stringify({ version: 1, attempts: [{ id: "x", score: 99, max: 10, at: "t" }, { id: "y", score: 5, max: 10, at: "2026-01-01T00:00:00Z" }], manual: { z: { score: -1, max: 10 } } });
const ms = G.emptyStore(); const mr = G.importJSON(ms, messy);
eq([ms.attempts.length, mr.skipped], [1, 2], "invalid entries are skipped and counted");
// manual: the newer entry wins
const mn = G.emptyStore(); G.setManual(mn, "lab-01", { score: 40, max: 100, at: "2026-05-01T00:00:00Z" });
G.importJSON(mn, JSON.stringify({ version: 1, attempts: [], manual: { "lab-01": { score: 90, max: 100, at: "2026-03-01T00:00:00Z" } } }));
eq(mn.manual["lab-01"].score, 40, "older import does not overwrite newer manual score");
G.importJSON(mn, JSON.stringify({ version: 1, attempts: [], manual: { "lab-01": { score: 95, max: 100, at: "2026-06-01T00:00:00Z" } } }));
eq(mn.manual["lab-01"].score, 95, "newer import overwrites");
// reset
const rs = memStorage(); G.save(rs, s4); eq(G.clear(rs), true, "clear ok"); eq(G.load(rs), G.emptyStore(), "reset leaves an empty store");
eq(G.clear(blocked), false, "clear on blocked storage returns false");

// Print the result as one line of JSON for the calling test to read.
console.log(JSON.stringify({ problems }));
