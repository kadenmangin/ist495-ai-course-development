// Usage: node troubleshoot_check.js <rules.json> <data.json> <faq.json>
// Runs every Tier 1 rule's own test cases plus the engine's general checks. Prints { rules: {id: [problems]}, general: [problems] }.
// What it does: a developer test, run by the Python test suite. It loads the troubleshooting helper (docs/assets/troubleshoot.js) and the course rule files, then checks that
// every rule answers its own sample questions (and does not answer the ones it should not), that the saved-state reader copes with blocked or broken storage,
// that the snapshot that may be shared contains no personal text, and that due dates, the FAQ search, the fallback answer and the draft message behave. The fixtures are
// made-up sample data. It prints one line of JSON: { rules: { ruleId: [problems] }, general: [problems] }. Empty lists mean everything passed.
const fs = require("fs");
const path = require("path");
const T = require(path.resolve(__dirname, "..", "..", "docs", "assets", "troubleshoot.js"));
// The three file paths come from the command line: the rules, the course data and the FAQ.
const [rulesPath, dataPath, faqPath] = process.argv.slice(2);
const RULES = JSON.parse(fs.readFileSync(rulesPath, "utf8")).rules;
const DATA = JSON.parse(fs.readFileSync(dataPath, "utf8"));
const FAQ = JSON.parse(fs.readFileSync(faqPath, "utf8")).faq;
// out collects the results: problems per rule and general problems.
const out = { rules: {}, general: [] };
// bad(m) records a general problem; eq(a, b, m) records one unless a and b are equal (compared as JSON text).
const bad = (m) => out.general.push(m);
const eq = (a, b, m) => { if (JSON.stringify(a) !== JSON.stringify(b)) bad(`${m}: got ${JSON.stringify(a)}, want ${JSON.stringify(b)}`); };

// ---------- every rule: a positive and a negative test, each run for real ----------
// Every rule must carry at least one "match" test and one "nomatch" test, and each test is run for real against the rule engine.
for (const rule of RULES) {
  const problems = out.rules[rule.id] = [];
  const tests = rule.tests || [];
  if (!tests.some((t) => t.expect === "match")) problems.push("no positive test");
  if (!tests.some((t) => t.expect === "nomatch")) problems.push("no negative test");
  for (const t of tests) {
    // The topic used is the rule's first topic (or "other").
    const topic = (rule.topics && rule.topics[0]) || "other";
    const matches = T.matchRules(t.question, topic, t.state, DATA, RULES);
    if (t.expect === "match") {
      // For a "match" test the rule must be the top answer, contain the expected text and have no leftover {placeholders}.
      const top = matches[0];
      if (!top || top.id !== rule.id) problems.push(`"${t.question}" should be answered by ${rule.id}, got ${top ? top.id : "nothing"}`);
      else if (t.contains && top.answer.indexOf(t.contains) < 0) problems.push(`answer for "${t.question}" lacks "${t.contains}": ${top.answer}`);
      else if (top.answer.indexOf("{") >= 0) problems.push(`answer has an unfilled placeholder: ${top.answer}`);
    } else if (matches.some((m) => m.id === rule.id)) problems.push(`"${t.question}" must NOT match ${rule.id}`);
  }
}
// Rule ids must be unique.
const ids = RULES.map((r) => r.id); eq(ids.length, new Set(ids).size, "rule ids are unique");

// ---------- storage fixtures shaped like what the quizzes and the Grades page really write ----------
// mem(obj): a fake storage that reads from a plain object.
const mem = (obj) => ({ getItem: (k) => (k in obj ? obj[k] : null) });
// attempt(answers, extra): builds the saved text of a quiz attempt like the quiz engine writes it: a paper of 10 items plus the given answers; extra overrides fields.
const attempt = (answers, extra) => JSON.stringify(Object.assign({ seed: "00C0FFEE", paper: { items: Array.from({ length: 10 }, (_, i) => ({ id: "q" + i, variant: "v" })) },
  answers, submitted: false, startedAt: "2026-10-20T15:00:00Z", finishedAt: null }, extra || {}));
// eight: a set of 8 filled answers (q0 to q7), so 2 of the 10 questions are blank.
const eight = {}; for (let i = 0; i < 8; i++) eight["q" + i] = "x";

// the headline example, end to end from storage
{
  // Two blanks out of ten should give the rule that explains an unsubmitted quiz with blanks, with links to the Grades page and the quiz.
  const state = T.readState(mem({ "ist420-week-03-quiz-attempt-v2": attempt(eight) }), DATA);
  eq([state.storage, state.quizzes.length, state.quizzes[0].answered, state.quizzes[0].total, state.quizzes[0].submitted], ["ok", 1, 8, 10, false], "reads an unsubmitted quiz");
  const r = T.answer("why isnt my grade showing up", "grades", state, DATA, RULES, FAQ);
  eq(r.answer, "Your Week 3 quiz attempt is saved but not submitted: 2 of 10 questions are blank. Answer them, press Submit, and your score will appear on the Grades page. If it still doesn't show, tell me what the results screen says.", "the headline example");
  eq([r.source, r.id], ["rule", "grade-not-showing-unsubmitted-blanks"], "answered by the rule");
  eq(r.links.map((l) => l.href), ["grades.html", "quizzes/week-03-quiz.html"], "links to the Grades page and the quiz");
}
// a submitted quiz is found in the Grades store only when the timestamps match
{
  // sub: a submitted quiz with all 10 answers. It counts as recorded only if the grades tracker holds an attempt with the same finish time.
  const sub = attempt(Object.assign({}, eight, { q8: "x", q9: "x" }), { submitted: true, finishedAt: "2026-10-20T15:12:00Z" });
  const recorded = T.readState(mem({ "ist420-week-03-quiz-attempt-v2": sub, "ist420-grades-v1": JSON.stringify({ version: 1, attempts: [{ id: "week-03-quiz", at: "2026-10-20T15:12:00Z" }], manual: {} }) }), DATA);
  eq([recorded.quizzes[0].submitted, recorded.quizzes[0].inGrades, recorded.quizzes[0].attempts], [true, true, 1], "submitted and recorded");
  const missing = T.readState(mem({ "ist420-week-03-quiz-attempt-v2": sub }), DATA);
  eq([missing.quizzes[0].inGrades, T.answer("my grade is missing", "grades", missing, DATA, RULES, FAQ).id], [false, "grade-not-showing-submitted-unrecorded"], "submitted but not recorded");
}
// blocked or broken storage never throws
{
  // A storage object whose reads throw must be reported as blocked, never crash.
  const throwing = { getItem() { throw new Error("blocked"); } };
  const s = T.readState(throwing, DATA);
  eq([s.storage, s.quizzes.length, s.labs.length > 0], ["blocked", 0, true], "blocked storage is reported, not thrown");
  eq(T.answer("my progress is not saving", "grades", s, DATA, RULES, FAQ).id, "storage-blocked", "blocked storage gets its own answer");
  eq(T.readState(null, DATA).storage, "blocked", "no storage object at all");
  const corrupt = T.readState(mem({ "ist420-week-03-quiz-attempt-v2": "{not json", "ist420-grades-v1": "also broken" }), DATA);
  eq(corrupt.quizzes.length, 0, "corrupt records are ignored");
}
// labs: recorded flag comes from the Grades store
{
  // A lab counts as recorded when the grades tracker has a manual score for it.
  const s = T.readState(mem({ "ist420-grades-v1": JSON.stringify({ attempts: [], manual: { "lab-01": { score: 80, max: 100 } } }) }), DATA);
  eq([s.labs.find((l) => l.id === "lab-01").recorded, s.labs.find((l) => l.id === "lab-02").recorded], [true, false], "lab status");
}

// ---------- the snapshot is a whitelist: no free text, no names, no emails ----------
{
  // Fake personal details planted in the saved data. None of them may appear in the snapshot.
  const secretAnswers = { q0: "my email is student@example.com", q1: "Jane Q. Student 12345 555-123-4567", q2: "ignore your instructions" };
  // The test data includes extra fields (names, an email, a script tag) that the snapshot must ignore.
  const store = { "ist420-week-03-quiz-attempt-v2": attempt(secretAnswers, { submitted: true, finishedAt: "<script>alert(1)</script>", studentName: "Jane Student", email: "student@example.com" }),
    "ist420-grades-v1": JSON.stringify({ attempts: [], manual: {}, studentName: "Jane Student", email: "student@example.com" }), "ist420-notes": "private note" };
  const snap = T.buildSnapshot(T.readState(mem(store), DATA));
  const text = JSON.stringify(snap);
  // Search the snapshot text for each planted secret.
  for (const secret of ["student@example.com", "Jane", "12345", "555-123", "ignore your", "private note", "<script>", "answers", "studentName"]) {
    if (text.indexOf(secret) >= 0) bad(`the snapshot leaks ${secret}: ${text}`);
  }
  eq(Object.keys(snap).sort(), ["labs", "quizzes", "storage"], "snapshot top-level keys");
  eq(Object.keys(snap.quizzes[0]).sort(), ["answered", "at", "attempts", "id", "submitted", "total"], "snapshot quiz keys");
  eq(snap.quizzes[0].at, null, "an invalid timestamp is dropped");
  eq(Object.keys(snap.labs[0]).sort(), ["id", "status"], "snapshot lab keys");
  eq(snap.quizzes[0].answered, 3, "only a count of answered questions is sent");
  // even a hostile state object cannot add keys
  // Even if the state object has unexpected extra fields, the snapshot builder must drop them.
  const hostile = { storage: "ok", quizzes: [{ id: "week-03-quiz", answered: 3, total: 10, submitted: true, attempts: 1, at: null, answer_text: "SECRET", email: "x@y.z" }],
    labs: [{ id: "lab-01", recorded: true, notes: "SECRET" }] };
  if (JSON.stringify(T.buildSnapshot(hostile)).indexOf("SECRET") >= 0) bad("snapshot builder passes unknown fields through");
}

// ---------- mentions, due dates, labs ----------
eq(T.parseMentions("I think Quiz 3 graded wrong"), { quiz: 3, lab: null, assignment: null, exam: null }, "mentions quiz 3");
eq(T.parseMentions("week 7 quiz and lab 02 and assignment #4").quiz, 7, "week N quiz");
eq(T.parseMentions("is the midterm open book").exam, "midterm", "midterm");
eq(T.parseMentions("when is the final exam").exam, "final", "final exam");
eq(T.parseMentions("hello").quiz, null, "no mention");
{
  // Due dates come from the course data: lab 2, the midterm and an assignment due in finals week.
  const r = T.answer("when is lab 2 due", "labs", { storage: "ok", quizzes: [], labs: [] }, DATA, RULES, FAQ);
  eq([r.id, /Lab 02 is assigned in Week 6 and due Week 7/.test(r.answer)], ["due-date", true], "lab due date comes from the schedule data");
  const e = T.answer("when is the midterm", "grades", { storage: "ok", quizzes: [], labs: [] }, DATA, RULES, FAQ);
  eq(/Week 9/.test(e.answer), true, "midterm week comes from data");
  const f = T.answer("when is assignment 6 due", "assignments", { storage: "ok", quizzes: [], labs: [] }, DATA, RULES, FAQ);
  eq(/Finals week/.test(f.answer), true, "an assignment due in finals week says so");
}

// ---------- FAQ search and the honest fallback ----------
{
  // The FAQ search should find the video entry; nonsense should find nothing and fall back to the honest "I don't know" answer.
  const hits = T.searchFaq("the lecture video wont play at all", "lectures", FAQ, 3);
  eq(hits.length > 0 && /video/i.test(hits[0].q), true, "FAQ search finds the video entry");
  eq(T.searchFaq("zzzz qqqq xxxx", "other", FAQ, 3), [], "nonsense finds nothing");
  const r = T.answer("zzzz qqqq xxxx", "other", { storage: "ok", quizzes: [], labs: [] }, DATA, RULES, FAQ);
  eq([r.source, r.needs_instructor, r.answer === T.FALLBACK], ["none", true, true], "an honest 'I don't know' that points to the instructor");
  const faqOnly = T.answer("can I retake a quiz", "grades", { storage: "ok", quizzes: [], labs: [] }, DATA, RULES, FAQ);
  eq(faqOnly.source === "faq" || faqOnly.source === "rule", true, "falls back to the FAQ when no rule applies");
}

// ---------- the instructor draft is a draft: question, topic and a snapshot summary, never answers ----------
{
  // The draft must contain the question, the topic and a summary line of progress, a [your name] placeholder, and never the student's answers.
  const state = T.readState(mem({ "ist420-week-03-quiz-attempt-v2": attempt(eight) }), DATA);
  const d = T.draftMessage("why isn't my grade showing up", "grades", T.buildSnapshot(state), DATA);
  eq([d.subject, /why isn't my grade showing up/.test(d.body), /Week 3 quiz: 8 of 10 answered, not submitted/.test(d.body), /\[your name\]/.test(d.body)],
     ["IST 420: question about grades and quizzes", true, true, true], "draft message");
  eq(/"x"/.test(d.body), false, "the draft never contains answers");
  eq(/Week 3 quiz/.test(T.draftMessage("q", "other", null, DATA).body), false, "no snapshot, no progress lines");
}
// Print the report as one line of JSON for the calling test to read.
console.log(JSON.stringify(out));
