// Usage: node troubleshoot_page_check.js   -> JSON { problems } for the built Troubleshooting page under jsdom. The helper service is a stub.
// What it does: a developer test, run by the Python test suite. It loads the built Troubleshooting page in jsdom (a browser simulated in Node), types questions into it
// and checks the answers, links, the "what gets sent" preview, the draft message and the optional "Ask Claude" button. The helper service is replaced by a stub,
// so no key and no network are used. Fake sample answers are planted in storage to prove they never appear in anything shared. It needs the jsdom package
// installed under scripts/dev. It prints one line of JSON: { problems: [...] }.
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
// sleep(ms) waits for the page's asynchronous work; ev and click send a bubbling event or click to an element.
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const ev = (w, el, t) => el.dispatchEvent(new w.Event(t, { bubbles: true }));
const click = (w, el) => el.dispatchEvent(new w.MouseEvent("click", { bubbles: true }));
// A made up helper address (the .test domain never resolves), used only to switch the Ask Claude button on.
const API = "https://helper.example.test/api/ask";

// load(options): loads the built page and runs all its scripts in order. Options: api (helper address to write into the page config), fetchStub (fake network function),
// storage (values to put in localStorage first) and blocked (make localStorage throw). Returns { w: window, d: document, errors }.
function load({ api, fetchStub, storage, blocked } = {}) {
  const file = path.join(DOCS, "troubleshooting.html");
  const html = fs.readFileSync(file, "utf8");
  const errors = [];
  // Collect script errors that the page reports.
  const vc = new VirtualConsole(); vc.on("jsdomError", (e) => errors.push(String(e.message)));
  const dom = new JSDOM(html, { url: "http://localhost:8420/troubleshooting.html", runScripts: "outside-only", pretendToBeVisual: true, virtualConsole: vc });
  const w = dom.window;
  // jsdom has no matchMedia or scrollIntoView, so harmless stand ins are provided.
  w.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} });
  w.Element.prototype.scrollIntoView = function () {};
  // Replace the page's network function with the stub, if one is given.
  if (fetchStub) w.fetch = fetchStub;
  // Simulate blocked storage, or pre-load the given storage values.
  if (blocked) Object.defineProperty(w, "localStorage", { get() { throw new Error("blocked"); } });
  else if (storage) Object.keys(storage).forEach((k) => w.localStorage.setItem(k, storage[k]));
  for (const s of [...w.document.querySelectorAll("script")]) {
    const src = s.getAttribute("src");
    // Read each script: inline ones as written, external ones from docs/.
    let code = src ? fs.readFileSync(path.resolve(path.dirname(file), src), "utf8") : s.textContent;
    // To switch the helper on, replace the empty address in the page's inline config with the test address.
    if (!src && api) code = code.replace(/"troubleshootApiUrl":\s*""/, `"troubleshootApiUrl":"${api}"`);
    try { w.eval(code); } catch (e) { errors.push(`${src || "inline"}: ${e.message}`); }
  }
  return { w, d: w.document, errors };
}
// stub(responses, log): builds a fake fetch. It records each request in log, then answers with the next prepared response (the last one repeats):
// an Error becomes a failed request, anything else a reply with that status and JSON body.
function stub(responses, log) {
  let i = 0;
  return (url, opts) => {
    log.push({ url, method: opts.method, body: JSON.parse(opts.body), headers: opts.headers });
    const r = responses[Math.min(i++, responses.length - 1)];
    if (r instanceof Error) return Promise.reject(r);
    return Promise.resolve({ ok: r.status < 400, status: r.status, json: () => Promise.resolve(r.body) });
  };
}
// ten: ten answers, 8 of them filled with fake private text and 2 blank, used to prove answers never leak.
const ten = {}; for (let i = 0; i < 10; i++) ten["q" + i] = i < 8 ? "my private answer text jane@example.com" : "";
// unsubmitted: the saved text of a quiz attempt that has 10 questions and is not submitted.
const unsubmitted = JSON.stringify({ seed: "00C0FFEE", paper: { items: Array.from({ length: 10 }, (_, i) => ({ id: "q" + i, variant: "v" })) }, answers: ten, submitted: false, startedAt: "2026-10-20T15:00:00Z", finishedAt: null });
// STORE: the fake saved data that gets loaded into storage.
const STORE = { "ist420-week-03-quiz-attempt-v2": unsubmitted };
// ask(pg, text, topic): types a question (and optionally picks a topic) on a loaded page and submits the form, then waits a moment.
async function ask(pg, text, topic) {
  const { w, d } = pg;
  if (topic) { d.getElementById("ts-topic").value = topic; ev(w, d.getElementById("ts-topic"), "change"); }
  const q = d.getElementById("ts-question"); q.value = text; ev(w, q, "input");
  d.getElementById("ts-form").dispatchEvent(new w.Event("submit", { bubbles: true, cancelable: true }));
  await sleep(20);
}

// The tests run inside an async function so they can wait with sleep.
(async () => {
  // ================= 1. Tier 1 only (no helper URL configured) =================
  // Scenario 1 runs in its own block so its variables stay separate.
  {
    // log records network requests made by the page; none are expected here.
    const log = [], pg = load({ fetchStub: stub([{ status: 200, body: {} }], log), storage: STORE });
    const { w, d, errors } = pg;
    eq(errors, [], "page loads without errors");
    eq(d.querySelectorAll("#ts-topic option").length, 6, "six topics");
    eq([...d.querySelectorAll("#ts-topic option")].map((o) => o.textContent), ["Grades and quizzes", "Labs and autograder", "Assignments and rubrics", "Lectures and videos", "Site not working", "Other"], "topic labels");
    eq([d.getElementById("ts-question").maxLength, d.getElementById("ts-include").checked, d.getElementById("ts-count").textContent], [1000, true, "0 / 1000"], "textarea limit, checkbox on by default, counter");
    eq(/Answers come from this course's rules\. For grade changes, extensions or accommodations, your instructor decides\./.test(d.body.textContent), true, "the visible reminder");
    const q = d.getElementById("ts-question"); q.value = "hello"; ev(w, q, "input"); eq(d.getElementById("ts-count").textContent, "5 / 1000", "counter updates");

    // empty question
    await ask(pg, "   "); eq([d.querySelector(".ts-card"), /Type a question first/.test(d.getElementById("ts-status").textContent)], [null, true], "an empty question asks for text and shows no answer");

    // the headline example
    await ask(pg, "why isnt my grade showing up", "grades");
    const card = d.querySelector(".ts-local");
    eq(!!card, true, "an answer card appears immediately");
    eq(card.querySelector(".ts-answer").textContent, "Your Week 3 quiz attempt is saved but not submitted: 2 of 10 questions are blank. Answer them, press Submit, and your score will appear on the Grades page. If it still doesn't show, tell me what the results screen says.", "answer from this device's state");
    eq([...card.querySelectorAll(".ts-links a")].map((a) => a.getAttribute("href")), ["grades.html", "quizzes/week-03-quiz.html"], "links to relevant pages");
    eq(d.getElementById("ts-claude"), null, "no Ask Claude button when no helper is configured");
    eq(log.length, 0, "Tier 1 makes no network request at all");
    // feedback is stored locally and holds no text
    click(w, card.querySelector('.ts-feedback button[data-v="yes"]'));
    const fb = JSON.parse(w.localStorage.getItem("ist420-troubleshoot-helpful-v1"));
    eq([fb.length, fb[0].helpful, Object.keys(fb[0]).sort()], [1, true, ["at", "helpful", "id"]], "'Did this help?' is stored locally, id and yes/no only");
    eq(card.querySelector(".ts-feedback button").disabled, true, "feedback buttons lock after a choice");

    // the draft
    click(w, d.getElementById("ts-draft"));
    const draft = d.getElementById("ts-draft-text").value;
    eq([/why isnt my grade showing up/.test(draft), /Week 3 quiz: 8 of 10 answered, not submitted/.test(draft), /\[your name\]/.test(draft), /private answer|jane@example/.test(draft)], [true, true, true, false], "draft has the question and a progress summary, never answers");
    eq(/^mailto:\?subject=/.test(d.getElementById("ts-mail").getAttribute("href")), true, "a mailto draft link (no recipient: the student chooses)");
    eq(/Nothing is sent from this site/.test(d.querySelector(".ts-draftcard").textContent), true, "the draft says nothing is sent");
    eq(log.length, 0, "drafting makes no request");

    // What gets sent
    const sent = JSON.parse(d.getElementById("ts-sent-body").textContent);
    eq(Object.keys(sent).sort(), ["question", "snapshot", "topic"], "panel shows exactly question, topic and snapshot");
    eq([sent.topic, sent.snapshot.quizzes[0].id, sent.snapshot.quizzes[0].answered, sent.snapshot.quizzes[0].total], ["grades", "week-03-quiz", 8, 10], "snapshot content");
    eq(/private answer|jane@example|answers/.test(d.getElementById("ts-sent-body").textContent), false, "the panel never shows answers or personal text");
    d.getElementById("ts-include").checked = false; ev(w, d.getElementById("ts-include"), "change");
    eq(JSON.parse(d.getElementById("ts-sent-body").textContent).snapshot, null, "unticking the box removes the snapshot from what would be sent");
  }

  // ================= 2. a helper is configured: it is offered, never automatic =================
  {
    // reply: a fake helper answer that includes two links that must be filtered out (an outside web address and a javascript: link).
    const log = [];
    const reply = { answer: "Your Week 3 quiz is saved but not submitted. Finish it and press Submit. If it still doesn't show, tell me what the results screen says.",
      links: [{ label: "Grades", href: "grades.html" }, { label: "Evil", href: "https://evil.example/x" }, { label: "Evil2", href: "javascript:alert(1)" }], needs_instructor: true };
    const pg = load({ api: API, storage: STORE, fetchStub: stub([{ status: 200, body: reply }], log) });
    const { w, d, errors } = pg;
    eq(errors, [], "page with a helper configured loads");
    await ask(pg, "why isnt my grade showing up", "grades");
    eq(log.length, 0, "pressing Ask sends nothing");
    const btn = d.getElementById("ts-claude");
    eq([!!btn, btn && btn.textContent], [true, "Ask Claude for more detail"], "Claude is offered");
    const shown = d.getElementById("ts-sent-body").textContent;
    click(w, btn); await sleep(30);
    eq(log.length, 1, "exactly one request when the student asks Claude");
    eq([log[0].url, log[0].method], [API, "POST"], "the one runtime call goes to the configured helper URL");
    eq(JSON.stringify(log[0].body, null, 2), shown, "what was sent is exactly what the 'What gets sent' panel showed");
    eq(Object.keys(log[0].body).sort(), ["question", "snapshot", "topic"], "request body keys");
    eq(/private answer|jane@example/.test(JSON.stringify(log[0])), false, "no answers or personal text in the request");
    const cc = d.querySelector(".ts-claude-card");
    eq([!!cc, cc && cc.querySelector("h2").textContent, cc && cc.querySelector(".ts-answer").textContent.startsWith("Your Week 3 quiz is saved")], [true, "Claude", true], "a card labelled Claude");
    eq([...cc.querySelectorAll(".ts-links a")].map((a) => a.getAttribute("href")), ["grades.html"], "only same-site links are shown");
    eq(/instructor/.test(cc.textContent), true, "needs_instructor is shown");
    eq(!!d.querySelector(".ts-local"), true, "the Tier 1 answer stays on the page");
    // snapshot off: the request carries snapshot null
    d.getElementById("ts-include").checked = false; ev(w, d.getElementById("ts-include"), "change");
    click(w, d.getElementById("ts-claude")); await sleep(30);
    eq(log[1].body.snapshot, null, "no snapshot is sent when the box is unticked");
  }
  // Three failure cases for the helper (error message from the server, network failure, unexpected reply body). In each, the course answer must stay and a friendly note appear.
  for (const [label, resp, expect] of [
    ["a server message", { status: 429, body: { error: "rate_limited", message: "The helper is busy right now. Please try again later, or email your instructor." } }, /busy right now/],
    ["a network failure", new Error("network down"), /could not reach Claude/],
    ["an unexpected body", { status: 200, body: { nope: true } }, /unexpected/]]) {
    const log = [], pg = load({ api: API, storage: STORE, fetchStub: stub([resp], log) });
    await ask(pg, "why isnt my grade showing up", "grades");
    click(pg.w, pg.d.getElementById("ts-claude")); await sleep(30);
    eq([!!pg.d.querySelector(".ts-local"), /I could not reach Claude/.test(pg.d.getElementById("ts-claude-slot").textContent), expect.test(pg.d.getElementById("ts-claude-slot").textContent) || /could not reach claude/i.test(pg.d.getElementById("ts-claude-slot").textContent)],
       [true, true, true], label + ": Tier 1 stays and a friendly note appears");
    eq(pg.d.getElementById("ts-claude").disabled, false, label + ": the student can try again");
    eq(pg.d.querySelector(".ts-claude-card"), null, label + ": no Claude card");
  }

  // ================= 3. blocked storage, other topics, the FAQ =================
  {
    const log = [], pg = load({ blocked: true, fetchStub: stub([{ status: 200, body: {} }], log) });
    eq(pg.errors, [], "blocked storage does not break the page");
    await ask(pg, "my progress is not saving", "site");
    eq(/blocking site storage/.test(pg.d.querySelector(".ts-answer").textContent), true, "blocked storage is diagnosed");
    eq(JSON.parse(pg.d.getElementById("ts-sent-body").textContent).snapshot.storage, "blocked", "the snapshot says so");
    await ask(pg, "the lecture video won't play", "lectures");
    eq(/Part buttons/.test(pg.d.querySelector(".ts-answer").textContent), true, "video answer");
    await ask(pg, "zzzz qqqq xxxx", "other");
    eq([/I don't have a specific answer/.test(pg.d.querySelector(".ts-answer").textContent), /Draft a message/.test(pg.d.querySelector(".ts-answer").textContent), /for your instructor to decide/.test(pg.d.querySelector(".ts-note").textContent)], [true, true, true], "an honest 'I don't know' that points to the instructor");
    const faqs = pg.d.querySelectorAll("details.ts-faq");
    eq(faqs.length >= 20, true, "the Common problems accordion is built from the FAQ");
    await ask(pg, "can I retake a quiz", "grades");
    const rel = pg.d.querySelector(".ts-related a[data-faq]");
    if (rel) { click(pg.w, rel); eq(pg.d.getElementById(rel.getAttribute("data-faq")).open, true, "a related link opens its FAQ entry"); }
    eq(log.length, 0, "still no network request");
  }
  // Print the result as one line of JSON and exit (the page's timers would otherwise keep the process alive). The catch on the last line reports a crash as a problem.
  console.log(JSON.stringify({ problems }));
  process.exit(0);
})().catch((e) => { console.log(JSON.stringify({ problems: problems.concat(["crash: " + e.stack]) })); process.exit(0); });
