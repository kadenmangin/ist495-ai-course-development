// Usage: node written_page_check.js   -> JSON report: a weekly quiz page whose written answers are AI-graded once, at submit, under jsdom.
// The grading endpoint is a stub: no key, no network.
// What it does: a developer test, run by the Python test suite. It loads the built week 5 quiz page in jsdom (a browser simulated in Node), answers the quiz and submits it,
// with the AI grading service replaced by a stub (no key, no network). It checks that nothing is graded while typing, that exactly one request is sent at submit
// with only the question id and the answer, that the AI score shows with a breakdown and is recorded once in the grades tracker, that low confidence shows a notice,
// that blank or over long answers are never sent, that failures fall back to instructor review with a working retry, and that an interrupted grade finishes once on reopening.
// It needs the jsdom package installed under scripts/dev. It prints one line of JSON: { problems: [...] }.
const fs = require("fs");
const path = require("path");
// JSDOM builds the simulated page; VirtualConsole lets the test capture page errors.
const { JSDOM, VirtualConsole } = require(path.resolve(__dirname, "..", "..", "scripts", "dev", "node_modules", "jsdom"));
// DOCS is the built site folder that pages are read from.
const DOCS = path.resolve(__dirname, "..", "..", "docs");
// problems collects a text description of each failed check.
const problems = [];
// bad(m) records one problem; eq(a, b, m) records one unless a and b are equal (compared as JSON text).
const bad = (m) => problems.push(m);
const eq = (a, b, m) => { if (JSON.stringify(a) !== JSON.stringify(b)) bad(`${m}: got ${JSON.stringify(a)}, want ${JSON.stringify(b)}`); };
// sleep(ms) waits for asynchronous work; ev and click send a bubbling event or click to an element.
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const ev = (w, el, type) => el.dispatchEvent(new w.Event(type, { bubbles: true }));
const click = (w, el) => el.dispatchEvent(new w.MouseEvent("click", { bubbles: true }));
// The page under test, as a path inside docs.
const REL = "quizzes/week-05-quiz.html";

// load(rel, options): loads a built page and runs its scripts in order. Options: fetchStub (fake network function), skipInline (skip inline scripts whose text matches this pattern)
// and storage (values to put in localStorage first). Returns { w: window, errors, d: document }.
function load(rel, { fetchStub, skipInline, storage } = {}) {
  const file = path.join(DOCS, rel), html = fs.readFileSync(file, "utf8");
  const errors = [];
  const vc = new VirtualConsole(); vc.on("jsdomError", (e) => errors.push(String(e.message)));
  const dom = new JSDOM(html, { url: "http://localhost:8420/" + rel, runScripts: "outside-only", pretendToBeVisual: true, virtualConsole: vc });
  const w = dom.window;
  w.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} });
  w.Element.prototype.scrollIntoView = function () {};
  // fetchStub replaces the page's network function; storage pre-loads saved values.
  if (fetchStub) w.fetch = fetchStub;
  if (storage) Object.keys(storage).forEach((k) => w.localStorage.setItem(k, storage[k]));
  for (const s of [...w.document.querySelectorAll("script")]) {
    const src = s.getAttribute("src");
    // Optionally skip an inline script (used to test a page without the AI config).
    if (!src && skipInline && skipInline.test(s.textContent)) continue;
    const code = src ? fs.readFileSync(path.resolve(path.dirname(file), src), "utf8") : s.textContent;
    try { w.eval(code); } catch (e) { errors.push(`${src || "inline"}: ${e.message}`); }
  }
  return { w, errors, d: w.document };
}
// grade(total, cf, conf): builds a fake grading reply in the shape the server returns: two criteria, a total out of 10, a credit fraction and a confidence.
function grade(total, cf, conf = "high") {  // a response in the shape the server returns
  return { criteria: [
    { name: "Names the pattern", points_awarded: Math.min(total, 3), max_points: 3, evidence_quote: "an orphan", comment: "Right." },
    { name: "Resolution", points_awarded: total - Math.min(total, 3), max_points: 7, evidence_quote: total > 3 ? "drop it" : "", comment: "" }],
    total, max_total: 10, feedback: "You named the pattern. Say what to do. Next, state the resolution.", confidence: conf,
    credit_fraction: cf, label: "AI-graded practice score", flags: [], model: "claude-sonnet-5-5" };
}
// stubFrom(responses, log): builds a fake fetch. Each request is recorded in log; replies are used in order and the last one repeats.
// A reply can be a status and body, an Error (network failure) or the text "hang" (never answers).
function stubFrom(responses, log) {  // consumed in order; the last repeats. {status, body} | Error | "hang"
  let i = 0;
  return (url, opts) => {
    log.push({ url, body: JSON.parse(opts.body), method: opts.method });
    const r = responses[Math.min(i++, responses.length - 1)];
    if (r === "hang") return new Promise(() => {});
    if (r instanceof Error) return Promise.reject(r);
    return Promise.resolve({ ok: r.status < 400, status: r.status, json: () => Promise.resolve(r.body) });
  };
}
// d_has_selector(pg, sel): true if the loaded page contains an element matching the CSS selector.
const d_has_selector = (pg, sel) => !!pg.d.querySelector(sel);
// OK(total, cf, conf): a successful (status 200) fake reply.
const OK = (total, cf, conf) => ({ status: 200, body: grade(total, cf, conf) });
// dump(w): copies everything in the page's localStorage into a plain object, so a second page load can start from the same saved state.
const dump = (w) => { const o = {}; for (let i = 0; i < w.localStorage.length; i++) { const k = w.localStorage.key(i); o[k] = w.localStorage.getItem(k); } return o; };
// grades(w): the grades tracker data saved in the page (an empty list of attempts if none).
const grades = (w) => JSON.parse(w.localStorage.getItem("ist420-grades-v1") || '{"attempts":[]}');
// qstate(w): the saved quiz attempt state of this quiz.
const qstate = (w) => JSON.parse(w.localStorage.getItem("ist420-week-05-quiz-attempt-v2"));

// answer every multiple-choice question, optionally type the written answer, and submit
// fillAndSubmit(pg, text, options): fills the quiz (typing text into the written answer if given), chooses one option for each multiple choice question,
// presses Submit, confirms in the popup and waits (80 ms unless set).
async function fillAndSubmit(pg, text, { wait = 80 } = {}) {
  const { w, d } = pg;
  const ta = d.querySelector("textarea.short");
  if (text != null) { ta.value = text; ev(w, ta, "input"); }
  const seen = new Set();
  d.querySelectorAll("input[type=radio]").forEach((r) => { if (!seen.has(r.name)) { seen.add(r.name); r.checked = true; ev(w, r, "change"); } });
  click(w, [...d.querySelectorAll("button")].find((b) => /^Submit quiz/.test(b.textContent)));
  click(w, d.getElementById("modal-ok"));
  await sleep(wait);
}
// expectedScore(pg, aiPoints): the score the quiz should have: the automatic score with the written item's own score swapped for the AI points.
function expectedScore(pg, aiPoints) {  // what the quiz score must be: auto-graded items + the AI points for the written item
  const { w } = pg, st = qstate(w), gp = w.QuizCore.gradePaper(w.QUIZ_BANK, st.paper, st.answers);
  const row = w.QuizCore.resolvePaper(w.QUIZ_BANK, st.paper).find((r) => r.item.type === "short");
  return Math.round((gp.score - gp.results[row.item.id].score + aiPoints) * 100) / 100;
}

// The tests run inside an async function so they can wait with sleep.
(async () => {
  // ================= 1. nothing is graded while answering; one request per written answer at submit =================
  // Scenario 1 runs in its own block so its variables stay separate.
  {
    // log records network requests made by the page.
    const log = [], pg = load(REL, { fetchStub: stubFrom([OK(6, 0.8)], log) });
    const { w, d, errors } = pg; await sleep(30);
    eq(errors, [], "quiz page loads");
    const ta = d.querySelector("textarea.short");
    if (!ta) { bad("no short-answer textarea"); console.log(JSON.stringify({ problems })); process.exit(0); }
    // There must be a written answer box; the first scenario ends early if it is missing.
    eq([d.querySelector(".ai-box"), d.querySelector(".ai-check"), [...d.querySelectorAll("button")].some((b) => /check my answer/i.test(b.textContent))], [null, null, false], "there is no Check my answer button");
    eq(ta.getAttribute("maxlength"), "1500", "textarea is limited to 1,500 characters");
    eq(/After you submit, an AI model grades written answers/.test(d.querySelector(".ai-help").textContent), true, "students are told grading happens at submit");
    ta.value = "This is an orphan, so drop it and log it."; ev(w, ta, "input"); await sleep(30);
    eq(log.length, 0, "typing an answer sends nothing");
    // qid is the id the grading service would receive: the quiz id plus the chosen variant id; the page must list it as an AI graded question.
    const qid = "week-05-quiz/" + qstate(w).paper.items.find((x) => x.id === ta.name).variant;
    if (!w.IST420_WRITTEN.ids.includes(qid)) bad("the question id must be one the page lists: " + qid);

    await fillAndSubmit(pg, null);
    eq(errors, [], "submitting does not throw");
    eq(log.length, 1, "exactly one request, made at submit");
    eq([log[0].url, log[0].method], ["/api/grade", "POST"], "the front end calls POST /api/grade");
    eq(Object.keys(log[0].body).sort(), ["questionId", "studentAnswer"], "only questionId and studentAnswer are sent");
    eq([log[0].body.questionId, log[0].body.studentAnswer], [qid, "This is an orphan, so drop it and log it."], "request content");
    eq(JSON.stringify(log[0]).includes("rubric"), false, "no rubric in the request");
    const page = d.getElementById("quiz").textContent;
    eq(/AI-graded practice score/.test(page), true, "results page labels the AI score");
    eq(/6\/10/.test(page), true, "score 6/10 shown"); eq(/an orphan/.test(page), true, "quote shown"); eq(/Names the pattern/.test(page), true, "per-criterion breakdown");
    eq(/Counts as 0\.8 of 1 point/.test(page), true, "says how many quiz points it counts as");
    eq(d.querySelector("#quiz .ai-notice"), null, "no provisional notice at high confidence");
    eq(d.getElementById("result").classList.contains("show"), true, "results shown");

    // Check what was recorded in the grades tracker for the attempt.
    const st = grades(w);
    eq(st.attempts.length, 1, "one attempt recorded, in the same grades store as every quiz");
    const a = st.attempts[0];
    eq(Object.keys(a).sort(), ["at", "attempt", "id", "kind", "max", "pending", "score", "seed", "week", "written"], "the same fields as a multiple-choice-only attempt, plus written");
    eq([a.id, a.kind, a.week, a.max, a.attempt, a.pending], ["week-05-quiz", "quiz", 5, 10, 1, 0], "attempt fields");
    eq(a.written.length, 1, "one written answer recorded");
    const wr = a.written[0];
    eq([wr.type, wr.attempts, wr.confidence, wr.id, wr.max, wr.points], ["written", 1, "high", ta.name, 1, 0.8], "written fields: type, attempts, confidence, id, max, points");
    if (!wr.at) bad("written entry needs a timestamp");
    eq(a.score, expectedScore(pg, 0.8), "score = auto-graded items + the AI points for the written item");
    eq(JSON.parse(w.localStorage.getItem("ist420-week-05-quiz-history-v2"))[0].score, a.score, "history shows the same score");

    // reloading the finished quiz shows it again and never calls the API again
    // log2 and again: a second page load that starts from the saved state of the first.
    const log2 = [], again = load(REL, { fetchStub: stubFrom([OK(2, 0.1)], log2), storage: dump(w) }); await sleep(60);
    eq(log2.length, 0, "a reload does not grade again");
    eq(/6\/10/.test(again.d.getElementById("quiz").textContent), true, "a reload shows the saved AI result");
    eq(grades(again.w).attempts.length, 1, "a reload records nothing new");
  }

  // ================= 2. low confidence shows the provisional notice =================
  {
    const log = [], pg = load(REL, { fetchStub: stubFrom([OK(5, 0.5, "low")], log) }); await sleep(30);
    await fillAndSubmit(pg, "It is probably an orphan use case.");
    eq(/This grade is provisional\. Your Canvas grade from the instructor is the official one\./.test(pg.d.getElementById("quiz").textContent), true, "low confidence notice");
    eq(grades(pg.w).attempts[0].written[0].confidence, "low", "confidence recorded");
  }

  // ================= 3. a blank written answer is never sent =================
  {
    const log = [], pg = load(REL, { fetchStub: stubFrom([OK(6, 0.8)], log) }); await sleep(30);
    await fillAndSubmit(pg, null);
    eq(log.length, 0, "a blank written answer sends nothing");
    eq(grades(pg.w).attempts[0].written, [], "no AI record for a blank answer");
    eq(/AI grading was not available/.test(pg.d.getElementById("quiz").textContent), false, "a blank answer is not reported as an AI failure");
    eq(JSON.stringify(qstate(pg.w).aiFailed), "{}", "no failure is recorded for a blank answer");
    eq(d_has_selector(pg, ".ai-retry"), false, "no retry button for a blank answer");
  }

  // ================= 4. the API is down at submit: the quiz still submits, then the student can retry =================
  // Three failure cases (server error message, network failure, malformed reply); for each, the second reply succeeds so the retry can work.
  for (const [label, first, expect] of [
    ["server error message", { status: 429, body: { error: "rate_limited", message: "Too many requests. Please wait 30 seconds and try again." } }, /Too many requests/],
    ["network failure", new Error("network down"), /could not be reached/],
    ["malformed grade", { status: 200, body: Object.assign(grade(6, 0.8), { total: 9 }) }, /unexpected/]]) {
    const log = [], pg = load(REL, { fetchStub: stubFrom([first, OK(9, 1.0)], log) }); await sleep(30);
    await fillAndSubmit(pg, "An orphan use case should be dropped and logged.");
    const page = pg.d.getElementById("quiz").textContent;
    eq(expect.test(page), true, label + ": reason shown");
    // When grading fails the quiz still submits and the answer is marked for instructor review.
    eq(/marked for instructor review/.test(page), true, label + ": falls back to instructor review");
    const retry = pg.d.querySelector(".ai-retry");
    if (!retry) { bad(label + ": retry button missing"); continue; }
    let a = grades(pg.w).attempts;
    eq([a.length, a[0].written, a[0].pending], [1, [], 1], label + ": quiz recorded with the written answer pending review");
    const before = a[0].score;
    // Press the retry button: it must send one more request and update the recorded attempt in place.
    click(pg.w, retry); await sleep(80);
    eq(log.length, 2, label + ": retry makes one more request");
    a = grades(pg.w).attempts;
    eq(a.length, 1, label + ": a retry updates the attempt, it does not add one");
    eq([a[0].written.length, a[0].pending, a[0].attempt, a[0].score > before - 1e-9], [1, 0, 1, true], label + ": updated in place");
    eq(a[0].score, expectedScore(pg, 1), label + ": score now includes the AI points");
    eq(/AI-graded practice score/.test(pg.d.getElementById("quiz").textContent) && !pg.d.querySelector(".ai-retry"), true, label + ": result shown, retry button gone");
    eq(JSON.parse(pg.w.localStorage.getItem("ist420-week-05-quiz-history-v2")).length, 1, label + ": history not duplicated");
  }

  // ================= 5. an over-length answer is not sent =================
  {
    const log = [], pg = load(REL, { fetchStub: stubFrom([OK(6, 0.8)], log) }); await sleep(30);
    await fillAndSubmit(pg, "a".repeat(1501));
    eq(log.length, 0, "an over-length answer is never sent");
    const page = pg.d.getElementById("quiz").textContent;
    eq(/limited to 1500 characters/.test(page), true, "over-length message");
    eq(pg.d.querySelector(".ai-retry"), null, "no retry offered for an answer that cannot be sent");
    eq(grades(pg.w).attempts[0].written, [], "nothing AI-graded recorded");
  }

  // ================= 6. interrupted while grading: reopening finishes it once =================
  {
    // "hang" never answers, which simulates closing the page while the AI is still grading.
    const log = [], pg = load(REL, { fetchStub: stubFrom(["hang"], log) }); await sleep(30);
    await fillAndSubmit(pg, "An orphan use case should be dropped and logged.", { wait: 40 });
    eq(log.length, 1, "the request was started");
    eq([qstate(pg.w).submitted, qstate(pg.w).aiPending, qstate(pg.w).result], [true, true, null], "state says: submitted, still grading");
    eq(grades(pg.w).attempts.length, 0, "nothing is recorded until grading finishes");
    eq(/Grading your written answers/.test(pg.d.getElementById("acthint").textContent + pg.d.getElementById("result").textContent), true, "a grading message is shown");
    const log2 = [], resumed = load(REL, { fetchStub: stubFrom([OK(7, 0.9)], log2), storage: dump(pg.w) }); await sleep(80);
    eq(log2.length, 1, "reopening grades the written answer");
    const a = grades(resumed.w).attempts;
    eq([a.length, a[0].written.length, a[0].pending], [1, 1, 0], "recorded exactly once");
  }

  // ================= 7. exams and pages without the config behave as before =================
  // Exams never offer AI grading.
  eq(load("exams/midterm.html").d.querySelector(".ai-help"), null, "exams have no AI grading");
  {
    // A page whose inline AI config script is skipped must show no AI note and call nothing.
    const log = [], pg = load(REL, { fetchStub: stubFrom([OK(6, 0.8)], log), skipInline: /IST420_WRITTEN/ }); await sleep(30);
    eq(pg.d.querySelector(".ai-help"), null, "a page without the config shows no AI note");
    await fillAndSubmit(pg, "An orphan use case.");
    eq([log.length, grades(pg.w).attempts[0].written], [0, []], "and calls nothing");
  }
  // Print the result as one line of JSON and exit (the quiz timers would otherwise keep the process alive). The catch on the last line reports a crash as a problem.
  console.log(JSON.stringify({ problems }));
  process.exit(0);  // the quiz timers would otherwise keep the process alive
})().catch((e) => { console.log(JSON.stringify({ problems: problems.concat(["crash: " + e.stack]) })); process.exit(0); });
