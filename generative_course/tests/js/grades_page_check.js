// What it does: a developer test, run by the Python test suite. It loads the built Grades page and a built quiz page in jsdom (a browser simulated in Node),
// runs their scripts, then clicks and types like a student would. It checks that scores are saved under the tracker's key, that bad input is refused,
// that reset asks for confirmation, that the page still works when browser storage is blocked, and that submitting a quiz records one attempt.
// It needs the jsdom package installed under scripts/dev and prints one line of JSON: { problems: [...] }.
// Usage: node grades_page_check.js   -> prints a JSON report: the built Grades page and quiz recording, under jsdom.
const fs = require("fs");
const path = require("path");
// JSDOM builds the simulated page; VirtualConsole lets the test capture errors the page reports.
const { JSDOM, VirtualConsole } = require(path.resolve(__dirname, "..", "..", "scripts", "dev", "node_modules", "jsdom"));
// DOCS is the built site folder (docs) that the pages are read from.
const DOCS = path.resolve(__dirname, "..", "..", "docs");
// problems collects a text description of each failed check.
const problems = [];
// bad(m) records one problem; eq(a, b, m) records a problem unless a and b are equal (compared as JSON text).
const bad = (m) => problems.push(m);
const eq = (a, b, m) => { if (JSON.stringify(a) !== JSON.stringify(b)) bad(`${m}: got ${JSON.stringify(a)}, want ${JSON.stringify(b)}`); };

// load(rel, options): loads one built page from docs (rel is the path inside docs) into a simulated browser and runs all of its scripts in order.
// blockStorage makes localStorage throw, like a browser with storage blocked; pre is an optional function run before the scripts.
// Returns { w: the simulated window, errors: any script errors }.
function load(rel, { blockStorage = false, pre } = {}) {
  const file = path.join(DOCS, rel);
  const html = fs.readFileSync(file, "utf8");
  const vc = new VirtualConsole();
  const errors = [];
  // Ignore jsdom's complaints about page navigation and blob URLs (it does not support them); record any other error.
  vc.on("jsdomError", (e) => { if (!/navigation|createObjectURL/.test(String(e.message))) errors.push(String(e.message)); });
  // Page address on a local test host; scripts are run only by the explicit calls below.
  const dom = new JSDOM(html, { url: "http://localhost:8420/" + rel, runScripts: "outside-only", pretendToBeVisual: true, virtualConsole: vc });
  const w = dom.window;
  // jsdom has no matchMedia, scrollIntoView or file download support, so these stand ins are provided. The download stand in remembers the file name.
  w.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} });
  w.Element.prototype.scrollIntoView = function () {};
  w.URL.createObjectURL = () => "blob:test"; w.URL.revokeObjectURL = () => {};
  w.HTMLAnchorElement.prototype.click = function () { w._lastDownload = this.download; };
  // Simulate a browser that blocks storage.
  if (blockStorage) Object.defineProperty(w, "localStorage", { get() { throw new Error("storage blocked"); } });
  if (pre) pre(w);
  // run every script in document order: inline ones as written, external ones from docs/
  const scripts = [...w.document.querySelectorAll("script")];
  for (const s of scripts) {
    const src = s.getAttribute("src");
    const code = src ? fs.readFileSync(path.resolve(path.dirname(file), src), "utf8") : s.textContent;
    try { w.eval(code); } catch (e) { errors.push(`${src || "inline"}: ${e.message}`); }
  }
  return { w, errors };
}
// sleep(ms): waits that many milliseconds (lets the page finish its asynchronous work).
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
// click(w, el) and change(w, el): send a bubbling click or change event to an element, as a user action would.
const click = (w, el) => el.dispatchEvent(new w.MouseEvent("click", { bubbles: true }));
const change = (w, el) => el.dispatchEvent(new w.Event("change", { bubbles: true }));

// The tests run inside an async function so they can wait with sleep.
(async () => {
  // ---------- 1. the Grades page, normal storage ----------
  // Each numbered scenario sits in its own block so its variables stay separate.
  {
    const { w, errors } = load("grades.html");
    const d = w.document;
    eq(errors, [], "grades page loads without errors");
    // The page must carry the practice tracker note and the Grades link in the navigation.
    if (!/Practice tracker\. Your official grades are in Canvas\./.test(d.body.textContent)) bad("the practice-tracker note is missing");
    if (!d.querySelector('nav a[href="grades.html"]')) bad("the Grades link is missing from the nav");
    const data = w.GRADES_DATA;
    // The weights shown must match the course data on the page, with one table row per week.
    eq(Object.keys(data.weights), ["quizzes", "assignments", "labs", "midterm", "final", "participation"], "weights come from the course data");
    if (d.querySelectorAll(".g-weeks tbody tr").length !== data.weeks.length) bad("one table row per week expected");
    if (!d.querySelector("#g-exp-json") || !d.querySelector("#g-exp-csv") || !d.querySelector("#g-imp") || !d.querySelector("#g-reset")) bad("export, import and reset buttons are missing");
    eq(d.querySelector(".g-bignum").textContent, "n/a", "empty tracker shows no percentage");
    // typing a score saves it under the one versioned key
    const input = d.getElementById("g-in-assignment-01");
    input.value = "85"; change(w, input);
    const st = JSON.parse(w.localStorage.getItem("ist420-grades-v1"));
    eq(st.version, 1, "stored version"); eq(st.manual["assignment-01"].score, 85, "typed score is saved"); eq(st.manual["assignment-01"].max, 100, "max comes from the assignment");
    eq(d.querySelector(".g-bignum").textContent, "85%", "course percent after one score");
    // out-of-range scores are refused
    const input2 = d.getElementById("g-in-assignment-02");
    input2.value = "250"; change(w, input2);
    if (JSON.parse(w.localStorage.getItem("ist420-grades-v1")).manual["assignment-02"]) bad("a score above the max must not be saved");
    if (!/between 0 and 100/.test(d.getElementById("g-status").textContent)) bad("out-of-range score needs a message");
    // credit/no-credit lab
    const cb = d.querySelector('[data-credit="lab-00"]'); cb.checked = true; change(w, cb);
    eq(JSON.parse(w.localStorage.getItem("ist420-grades-v1")).manual["lab-00"].score, 1, "lab 00 credit saved as 1 of 1");
    // latest vs best
    click(w, d.querySelector('input[name="gmode"][value="latest"]'));
    eq(JSON.parse(w.localStorage.getItem("ist420-grades-v1")).settings.count, "latest", "count mode persists");
    // export buttons
    click(w, d.getElementById("g-exp-json")); eq(/^ist420-grades-.*\.json$/.test(w._lastDownload || ""), true, "JSON export file name");
    click(w, d.getElementById("g-exp-csv")); eq(/^ist420-grades-.*\.csv$/.test(w._lastDownload || ""), true, "CSV export file name");
    // reset needs confirmation
    click(w, d.getElementById("g-reset"));
    if (!d.querySelector(".g-confirm")) bad("reset must ask for confirmation");
    if (!w.localStorage.getItem("ist420-grades-v1")) bad("grades must still be there until reset is confirmed");
    click(w, d.getElementById("g-reset-no"));
    if (d.querySelector(".g-confirm") || !w.localStorage.getItem("ist420-grades-v1")) bad("cancel must keep the grades");
    click(w, d.getElementById("g-reset")); click(w, d.getElementById("g-reset-yes"));
    eq(w.localStorage.getItem("ist420-grades-v1"), null, "reset erases the stored grades");
    eq(d.querySelector(".g-bignum").textContent, "n/a", "reset empties the page");
  }

  // ---------- 2. the Grades page when storage is blocked ----------
  {
    const { w, errors } = load("grades.html", { blockStorage: true });
    const d = w.document;
    eq(errors, [], "blocked storage: no errors");
    if (!d.querySelector(".g-warn")) bad("blocked storage: a visible warning is expected");
    const input = d.getElementById("g-in-assignment-01"); input.value = "90"; change(w, input);
    eq(d.querySelector(".g-bignum").textContent, "90%", "blocked storage: still works for this visit");
  }

  // ---------- 3. a quiz records its attempt on submit ----------
  // Run the quiz scenario twice: with working storage and with blocked storage.
  for (const blocked of [false, true]) {
    const { w, errors } = load("quizzes/week-03-quiz.html", { blockStorage: blocked });
    const d = w.document;
    await sleep(50);
    eq(errors, [], `quiz page loads (blocked storage: ${blocked})`);
    // Choose one answer for every radio question (one per question name) so the quiz is fully answered.
    const seen = new Set();
    d.querySelectorAll("input[type=radio]").forEach((r) => { if (!seen.has(r.name)) { seen.add(r.name); r.checked = true; change(w, r); click(w, r); } });
    // Find the Submit button, click it, then confirm in the popup.
    const submit = [...d.querySelectorAll("button")].find((b) => /^Submit quiz/.test(b.textContent));
    if (!submit) { bad("quiz: no submit button"); continue; }
    click(w, submit);
    const ok = d.getElementById("modalok") || [...d.querySelectorAll("button")].find((b) => /^Submit$/.test(b.textContent));
    if (ok) click(w, ok);
    await sleep(50);
    eq(errors, [], `submitting does not throw (blocked storage: ${blocked})`);
    if (!d.querySelector("#result.show")) bad("quiz: results should show after submit");
    // With working storage, exactly one attempt must have been recorded in the tracker with the right fields.
    if (!blocked) {
      const st = JSON.parse(w.localStorage.getItem("ist420-grades-v1") || "null");
      if (!st || st.attempts.length !== 1) { bad("quiz: one attempt should be recorded"); continue; }
      const a = st.attempts[0];
      eq([a.id, a.kind, a.week, a.max, a.attempt], ["week-03-quiz", "quiz", 3, 10, 1], "quiz attempt fields");
      if (!(a.score >= 0 && a.score <= 10) || !a.seed || !a.at) bad("quiz attempt needs score, seed and timestamp");
    }
  }
  // Print the result as one line of JSON for the calling test to read. (If the test itself crashes, the catch handler on the last line reports that as a problem.)
  console.log(JSON.stringify({ problems }));
})().catch((e) => { console.log(JSON.stringify({ problems: problems.concat(["crash: " + e.stack]) })); });
