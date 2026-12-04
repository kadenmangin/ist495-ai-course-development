/* IST 420 quiz and exam engine (v2): randomized, seeded, auto-graded, fully client-side.
   A page sets window.QUIZ_BANK (an item bank, see course/AUTHORING.md) and loads quiz-core.js
   first. Every attempt gets a seed; the seed fixes which variant of each item you see and the
   order of items and answer choices, so the attempt can be re-graded and reproduced
   (add ?seed=XXXXXXXX to the address to see the same paper again). */
// How it works, in order: (1) read the quiz definition (the "bank") and decide whether AI grading of written answers is on; (2) restore a
// saved attempt or start a new one (state); (3) draw the page shell, the timer and the questions; (4) save answers as the student types;
// (5) on submit, grade everything (calling the AI grading service for written answers if enabled), show results and feedback, and record the
// score in the grades tracker. Everything about an attempt lives in the single "state" object, which is saved in this browser.
// The page must load quiz-core.js (grading and paper building) before this file.
(function () {
  "use strict";
  // BANK = the quiz definition from the page; Core = the quiz-core.js library. If either is missing, this is not a quiz page, so do nothing.
  var BANK = window.QUIZ_BANK, Core = window.QuizCore;
  if (!BANK || !Core) { return; }
  // The empty element the whole quiz is drawn into.
  var root = document.getElementById("quizroot");
  // KIND is "quiz" or "exam"; it changes some wording and whether AI grading is allowed.
  var KIND = BANK.kind || "quiz";
  /* AI grading of written answers, run once when the quiz is submitted (weekly quizzes only): needs written-core.js and the page's
     IST420_WRITTEN = { api, ids }. There is no check-as-you-go: students see the AI score on the results page. */
  // Written = the AI answer helper library (written-core.js); WCFG = the page's AI settings (server address and which questions are AI graded).
  var Written = window.IST420Written, WCFG = window.IST420_WRITTEN;
  // AI grading is on only for weekly quizzes where the helper and the settings both exist. The double exclamation mark turns the result into true or false.
  var AI_ON = !!(KIND === "quiz" && Written && WCFG && WCFG.ids);
  // qidFor(v): the question id sent to the AI grading service, built from the quiz id and the variant id.
  function qidFor(v) { return BANK.id + "/" + v.id; }
  // aiFor(r): true when a row (an item with its chosen variant) is a short answer that is set up for AI grading.
  function aiFor(r) { return AI_ON && r.item.type === "short" && WCFG.ids.indexOf(qidFor(r.variant)) !== -1; }
  // KEY is the localStorage key for the current unfinished or finished attempt; "v2" is the data format version.
  var KEY = "ist420-" + BANK.id + "-attempt-v2";
  // HKEY is the localStorage key for the list of past attempts of this quiz (used for the "earlier attempts" line).
  var HKEY = "ist420-" + BANK.id + "-history-v2";
  // Time limit in seconds: minutes from the bank (default 15) times 60.
  var TOTAL_SECONDS = (BANK.minutes || 15) * 60;
  // memory is the fallback store used when the browser blocks localStorage; storageOk records whether real storage works.
  var memory = {}, storageOk = true;

  // sget(k): reads a saved text value; if storage is blocked, falls back to memory and marks storage as not working.
  function sget(k) { try { return localStorage.getItem(k); } catch (e) { storageOk = false; return memory[k] == null ? null : memory[k]; } }
  // sset(k, v): saves a text value (to memory if storage is blocked).
  function sset(k, v) { try { localStorage.setItem(k, v); } catch (e) { storageOk = false; memory[k] = v; } }
  // sdel(k): deletes a saved value.
  function sdel(k) { try { localStorage.removeItem(k); } catch (e) { storageOk = false; delete memory[k]; } }
  // jget(k, d): reads a saved value and parses it as JSON; returns the default d if missing or unreadable.
  function jget(k, d) { try { var v = sget(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }

  // esc(s): makes any value safe to put into HTML by escaping & < > " '. Null or undefined become an empty string.
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  // fmt(n): formats a number rounded to at most 2 decimals, as text.
  function fmt(n) { return (Math.round(n * 100) / 100).toString(); }
  // refLink(ref): turns a reference such as "week-03-a#some-heading" into a link to that lecture section, labeled "Week 3 Lecture A (some heading)".
  // Returns an empty string when the reference does not match that pattern.
  function refLink(ref) {
    // Pattern: "week-" two digits, "-" a or b, "#" then the section name. m[1] = week number, m[2] = a or b, m[3] = section.
    var m = /^week-(\d\d)-([ab])#(.+)$/.exec(ref || "");
    if (!m) return "";
    var label = "Week " + parseInt(m[1], 10) + " Lecture " + m[2].toUpperCase();
    return '<a href="../lectures/week-' + m[1] + "-" + m[2] + ".html#" + esc(m[3]) + '">' + label + " (" + esc(m[3].replace(/-/g, " ")) + ")</a>";
  }

  /* ---------------- attempt state ---------------- */
  // freshAttempt(seed): builds a brand new attempt: a paper made from the seed (a new random seed if none is given), empty answers,
  // a full timer and the start time. aiFailed records written answers the AI could not grade.
  function freshAttempt(seed) {
    var s = seed || Core.newSeed();
    return { seed: s, paper: Core.buildPaper(BANK, s), answers: {}, self: {}, written: {}, aiFailed: {}, aiPending: false, submitted: false, remaining: TOTAL_SECONDS,
             startedAt: new Date().toISOString(), finishedAt: null, result: null };
  }
  // The attempt state for this page visit.
  var state;
  // boot: decides which attempt to use when the page loads. It runs once, immediately.
  (function boot() {
    // urlSeed: the seed in the address (?seed=XXXXXXXX), if any, so a specific paper can be reopened.
    var urlSeed = null;
    try { urlSeed = new URLSearchParams(location.search).get("seed"); } catch (e) {}
    var saved = jget(KEY, null);
    // With a seed in the address: reuse the saved attempt if it is the same paper, otherwise start that paper fresh.
    if (urlSeed) {
      var want = Core.seedToString(Core.parseSeed(urlSeed));
      state = (saved && saved.seed === want) ? saved : freshAttempt(want);
    } else if (saved && saved.paper && saved.paper.bank === BANK.id) {
      // Without one: continue the saved attempt for this quiz if there is one, else start a new attempt.
      state = saved;
    } else {
      state = freshAttempt();
    }
    // A bank edited after the attempt began no longer matches the stored paper: start over.
    // Make sure older saved attempts that lack the AI fields still work.
    try { Core.resolvePaper(BANK, state.paper); } catch (e) { state = freshAttempt(); }
    if (!state.written) state.written = {};
    if (!state.aiFailed) state.aiFailed = {};
  })();
  // save(): writes the attempt to storage and updates the small note under the quiz ("Progress saved..." or a warning if storage is blocked).
  function save() {
    sset(KEY, JSON.stringify(state));
    var n = document.getElementById("savenote");
    if (n) n.textContent = storageOk ? "Progress saved in this browser." : "This browser blocks storage, so progress is kept only until you leave this page.";
  }

  // Build the page: rows are the questions of this paper (with their chosen variants), maxTotal is the total points.
  /* ---------------- shell ---------------- */
  var rows = Core.resolvePaper(BANK, state.paper);
  var maxTotal = rows.reduce(function (a, r) { return a + r.item.points; }, 0);
  // root.innerHTML below creates the fixed parts of the page: the top bar (course name, timer, theme button, progress), the heading and
  // info chips (points, minutes, seed), the instructions, the empty question form, the bottom action bar and the confirmation popup.
  root.innerHTML =
    '<header class="bar"><div class="bar-inner">' +
      '<div class="id"><span class="course">' + esc(BANK.courseLabel || "IST 420") + '</span><span class="sub">' + esc(BANK.title) + '</span></div>' +
      '<div class="timer" id="timer" role="timer" aria-live="off">--:--</div>' +
      '<button class="themebtn" id="themebtn" title="Toggle light / dark" aria-label="Toggle light or dark theme">◑</button>' +
      '<div class="progress" aria-hidden="true"><span id="pcount"></span><span class="track"><i id="pbar"></i></span></div>' +
    '</div></header>' +
    '<main class="qmain">' +
      '<section id="result" aria-live="polite"></section>' +
      '<div class="quizhead">' +
        '<p class="crumbs"><a href="../index.html">← Course Home</a></p>' +
        '<p class="eyebrow">' + esc(BANK.subtitle || (KIND === "exam" ? "Exam" : "Weekly quiz")) + '</p>' +
        '<h1>' + esc(BANK.title) + '</h1>' +
        '<div class="meta-row">' +
          '<span class="chip">' + fmt(maxTotal) + ' points · ' + rows.length + ' questions</span>' +
          '<span class="chip">' + (BANK.minutes || 15) + ' minutes</span>' +
          '<span class="chip">Randomized: order, choices and variants change each attempt</span>' +
          '<span class="chip mono" id="seedchip" title="Paper seed">Seed ' + esc(state.seed) + '</span>' +
        '</div>' +
        '<details class="instructions"><summary>Instructions</summary><div class="body">' +
          '<p>Each attempt draws one variant of every question and shuffles question order and answer choices from a stored seed, so a paper can be re-graded and reproduced. ' +
          'Open the same paper again with <code>?seed=' + esc(state.seed) + '</code> on the address. Short answers are graded by keyword rules; when the rules cannot decide, the answer is marked <b>needs instructor review</b>.</p>' +
          '<p>Answers are saved in this browser as you go and the timer submits automatically at 0:00. Grading happens in your browser, so correct answers are visible in the page source: use this for practice and review, and use the course LMS for any graded attempt.</p>' +
          (BANK.instructions || "") +
        '</div></details>' +
      '</div>' +
      '<form id="quiz" class="qlist" autocomplete="off"></form>' +
      '<p class="savenote" id="savenote"></p>' +
    '</main>' +
    '<div class="actions"><div class="actions-inner">' +
      '<span class="hint" id="acthint"></span>' +
      '<button type="button" class="ghost" id="resetbtn">New attempt</button>' +
      '<button type="button" class="primary" id="submitbtn">Submit ' + KIND + '</button>' +
    '</div></div>' +
    '<div class="modal" id="modal" hidden><div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="modal-msg">' +
      '<p id="modal-msg"></p><div class="modal-actions"><button type="button" class="ghost" id="modal-cancel">Cancel</button>' +
      '<button type="button" class="primary" id="modal-ok">Confirm</button></div></div></div>';

  // form is the empty element where the questions are drawn.
  var form = document.getElementById("quiz");

  /* ---------------- render questions ---------------- */
  // typeLabel(t): the human readable name of a question type.
  function typeLabel(t) { return t === "mc" ? "Multiple choice" : t === "multi" ? "Select all that apply" : t === "numeric" ? "Numeric" : "Short answer"; }
  // renderQuestions(): draws every question of the current paper into the form (section headings, shared context blocks, the question text and the answer controls),
  // then puts back any saved answers.
  function renderQuestions() {
    // Re-resolve the paper so changes to the state are picked up.
    rows = Core.resolvePaper(BANK, state.paper);
    form.innerHTML = "";
    // lastCtx and lastSection remember the previous question's context and section so each is only shown when it changes.
    var lastCtx = null, lastSection = null;
    rows.forEach(function (r, i) {
      var it = r.item, v = r.variant;
      // Show a section heading when a new section starts.
      if (it.section && it.section !== lastSection) {
        var h = document.createElement("h2"); h.className = "qsection"; h.textContent = it.section; form.appendChild(h);
        lastSection = it.section;
      }
      // Some questions share a context block (for example a case study); show it once for the group.
      var ctx = v.context || null;
      if (ctx && ctx !== lastCtx) {
        var c = document.createElement("div"); c.className = "problem-context";
        c.innerHTML = (v.contextLabel ? '<div class="pc-label">' + esc(v.contextLabel) + '</div>' : "") + '<div class="pc-body">' + ctx + '</div>';
        form.appendChild(c);
      }
      lastCtx = ctx;
      var el = document.createElement("section");
      el.className = "q"; el.id = "q-" + it.id;
      el.setAttribute("aria-label", "Question " + (i + 1)); el.setAttribute("data-type", it.type);
      // Build the question card: number, tags (type, difficulty, objective, points) and the prompt.
      var html = '<div class="q-top"><span class="q-num">Question ' + (i + 1) + '</span><span class="q-tags">' +
        '<span class="tag">' + typeLabel(it.type) + '</span><span class="tag">' + esc(it.difficulty) + '</span>' +
        '<span class="tag">' + esc(it.objective) + '</span><span class="tag pts">' + fmt(it.points) + ' pt' + (it.points === 1 ? "" : "s") + '</span></span></div>' +
        '<p class="q-prompt">' + v.prompt + '</p>';
      // Multiple choice and select-all questions: one option per label, as radio buttons (pick one) or checkboxes (pick several).
      if (it.type === "mc" || it.type === "multi") {
        html += '<div class="opts" role="' + (it.type === "multi" ? "group" : "radiogroup") + '" aria-label="Answer choices for question ' + (i + 1) + '">';
        r.options.forEach(function (o) {
          var inp = it.type === "multi" ? '<input type="checkbox" name="' + it.id + '" value="' + esc(o.id) + '">' : '<input type="radio" name="' + it.id + '" value="' + esc(o.id) + '">';
          html += '<label class="opt" data-key="' + esc(o.id) + '">' + inp + '<span>' + o.t + '</span></label>';
        });
        html += '</div>';
      } else if (it.type === "numeric") {
        // Numeric questions: a single text box with an optional unit after it.
        html += '<div><input class="num" inputmode="decimal" name="' + it.id + '" aria-label="Numeric answer for question ' + (i + 1) + '"><span class="unit">' + esc(v.unit || "") + '</span></div>';
      } else {
        // Short answer questions: a text area; AI graded ones get a character limit and a note explaining the AI scoring.
        html += '<textarea class="short" name="' + it.id + '" aria-label="Answer for question ' + (i + 1) + '" placeholder="Type your answer…"' + (aiFor(r) ? ' maxlength="' + Written.MAX_CHARS + '"' : "") + '></textarea>';
        if (aiFor(r)) {
          html += '<p class="ai-help">After you submit, an AI model grades written answers against a rubric and shows the score and feedback. It is a practice score; your Canvas grade is the official one. Answers are limited to ' + Written.MAX_CHARS + ' characters.</p>';
        }
      }
      // Empty feedback area, filled in after submitting.
      html += '<div class="fb" hidden></div>';
      el.innerHTML = html;
      form.appendChild(el);
    });
    // Put back any answers the student already gave (after a reload or a re-draw).
    restoreAnswers();
  }

  /* ---------------- AI grading of written answers (once, at submit) ---------------- */
  // aiHtml(result, note): builds the results table shown for an AI graded answer: one row per rubric criterion with points and a quote from the
  // student's answer, then the written feedback and any notices (low confidence, flags). note is an optional extra line.
  function aiHtml(result, note) {
    var rows = result.criteria.map(function (c) {
      return "<tr><td>" + esc(c.name) + '</td><td class="num">' + fmt(c.points_awarded) + " / " + fmt(c.max_points) + "</td><td>" +
        (c.evidence_quote ? "&ldquo;" + esc(c.evidence_quote) + "&rdquo;" : '<span class="ai-none">(not found in your answer)</span>') +
        (c.comment ? '<div class="ai-comment">' + esc(c.comment) + "</div>" : "") + "</td></tr>";
    }).join("");
    return '<div class="ai-result"><div class="ai-head"><span class="ai-label">' + esc(Written.LABEL) + '</span> <b class="ai-score">' +
      fmt(result.total) + "/" + fmt(result.max_total) + "</b></div>" +
      '<div class="tablewrap"><table class="ai-crit"><thead><tr><th>Criterion</th><th>Points</th><th>Evidence from your answer</th></tr></thead><tbody>' + rows + "</tbody></table></div>" +
      '<p class="ai-feedback">' + esc(result.feedback) + "</p>" +
      (result.confidence === "low" ? '<p class="ai-notice" role="note">' + esc(Written.PROVISIONAL_NOTICE) + "</p>" : "") +
      ((result.flags || []).length ? '<p class="ai-notice" role="note">' + esc(result.flags.join(" ")) + "</p>" : "") +
      (note ? '<p class="ai-note">' + esc(note) + "</p>" : "") + "</div>";
  }
  // userError(msg): makes an Error object that carries a message that is safe to show to the student.
  function userError(msg) { var e = new Error(msg); e.userMessage = msg; return e; }
  /* Grade one written answer. Never rejects: success stores state.written[id]; any failure stores a reason in state.aiFailed[id]
     and the answer is marked for instructor review as before. */
  // gradeOne(r): asks the AI grading service to grade one written answer. It never throws: on success the result is stored in state.written;
  // on any failure a reason is stored in state.aiFailed and the answer stays marked for instructor review. Returns a Promise.
  function gradeOne(r) {
    var id = r.item.id, qid = qidFor(r.variant), answer = String(state.answers[id] || "").trim();
    // Check the answer first (for example too short or too long); if it is not acceptable, skip the AI.
    var problem = Written.answerProblem(answer);
    if (problem) { state.aiFailed[id] = problem; return Promise.resolve(); }
    // Cancel the request after 45000 ms (45 seconds) if the server does not answer. AbortController may be missing in very old browsers.
    var ctl = window.AbortController ? new AbortController() : null, timer = setTimeout(function () { if (ctl) ctl.abort(); }, 45000);
    return fetch(WCFG.api || "/api/grade", { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ questionId: qid, studentAnswer: answer }), signal: ctl ? ctl.signal : undefined })
      // Read the reply as JSON (null if it is not valid JSON) together with whether the request succeeded.
      .then(function (resp) { return resp.json().catch(function () { return null; }).then(function (data) { return { ok: resp.ok, data: data }; }); })
      .then(function (res) {
        // A failed request becomes a friendly message.
        if (!res.ok) throw userError((res.data && res.data.message) || "AI grading is not available right now.");
        var result;
        // Check the reply has the expected shape before trusting it.
        try { result = Written.validateResponse(res.data); } catch (e) { throw userError("The grader returned something unexpected, so nothing was saved."); }
        state.written[id] = Written.makeEntry(qid, answer, result);
        delete state.aiFailed[id];
      })
      // Any error ends up here and is stored as the reason; the student still gets a normal result.
      .catch(function (e) {
        state.aiFailed[id] = e && e.userMessage ? e.userMessage : "The grading server could not be reached.";
      })
      // Always stop the timeout and save, whether it worked or not.
      .then(function () { clearTimeout(timer); save(); });
  }
  // pendingAi(): the written answers that still need AI grading (answered, AI enabled for that question, no result yet).
  function pendingAi() { return rows.filter(function (r) { return aiFor(r) && isAnswered(r) && !state.written[r.item.id]; }); }
  // gradeWrittenAnswers(): grades the pending written answers one after another (not at the same time). Returns a Promise that finishes when all are done.
  function gradeWrittenAnswers() {  // one request per written answer, one after another
    var chain = Promise.resolve();
    pendingAi().forEach(function (r) { chain = chain.then(function () { return gradeOne(r); }); });
    return chain;
  }
  /* AI results become quiz points the same way auto-graded items do (see quiz-core applyWritten). */
  // writtenMap(): collects the AI points for each AI graded short answer, scaled to that question's points. Returns an object keyed by item id.
  function writtenMap() {
    var map = {};
    rows.forEach(function (r) {
      var e = state.written[r.item.id];
      if (e && e.result && r.item.type === "short") map[r.item.id] = { points: Written.quizPoints(r.item.points, e.result) };
    });
    return map;
  }
  // writtenEntries(): builds the records of AI graded answers in the form the grades tracker stores. Returns an array.
  function writtenEntries() {
    var out = [];
    rows.forEach(function (r) {
      var e = state.written[r.item.id];
      if (e && e.result && r.item.type === "short") out.push(Written.gradesEntry({ itemId: r.item.id, questionId: qidFor(r.variant), itemPoints: r.item.points, entry: e }));
    });
    return out;
  }
  // scoreNow(): grades the whole paper with the automatic rules, then folds in the AI scores if there are any. Returns the result object.
  function scoreNow() {
    var res = Core.gradePaper(BANK, state.paper, state.answers);
    var wm = AI_ON ? writtenMap() : {};
    return Object.keys(wm).length ? Core.applyWritten(BANK, state.paper, res, wm) : res;
  }
  // pendingPoints(res): total points of answers still waiting for instructor review (status "review"); these are kept out of the percentage.
  function pendingPoints(res) {
    var pending = 0, rs = res.results;
    Object.keys(rs).forEach(function (id) { if (rs[id].status === "review") pending += rs[id].max; });
    return pending;
  }

  // restoreAnswers(): puts saved answers back into the controls after the questions were drawn.
  function restoreAnswers() {
    rows.forEach(function (r) {
      var it = r.item, saved = state.answers[it.id];
      if (saved == null) return;
      if (it.type === "mc") { var x = form.querySelector('input[name="' + it.id + '"][value="' + saved + '"]'); if (x) x.checked = true; }
      else if (it.type === "multi") { (saved || []).forEach(function (val) { var c = form.querySelector('input[name="' + it.id + '"][value="' + val + '"]'); if (c) c.checked = true; }); }
      else { var f = form.querySelector('[name="' + it.id + '"]'); if (f) f.value = saved; }
    });
  }

  // Any change in the form (typing, clicking an option) is reported to onChange.
  form.addEventListener("input", onChange);
  form.addEventListener("change", onChange);
  // onChange(e): records the changed answer in state (a single value for choice and short answers, a list for select-all), saves, and updates progress.
  // Ignored once the quiz has been submitted.
  function onChange(e) {
    if (state.submitted) return;
    var name = e.target.name;
    // Find which question the changed control belongs to (controls are named after the item id).
    var r = rows.filter(function (x) { return x.item.id === name; })[0];
    if (!r) return;
    if (r.item.type === "mc") state.answers[name] = e.target.value;
    else if (r.item.type === "multi") state.answers[name] = Array.prototype.slice.call(form.querySelectorAll('input[name="' + name + '"]:checked')).map(function (n) { return n.value; });
    else state.answers[name] = e.target.value.trim();
    save(); refreshProgress();
  }
  // isAnswered(r): true when the student has given a non-empty answer to the question row r.
  function isAnswered(r) { var a = state.answers[r.item.id]; if (a == null) return false; return Array.isArray(a) ? a.length > 0 : String(a).length > 0; }
  // refreshProgress(): updates the "N of M answered" counter, the progress bar, the highlight on answered questions and the hint next to the Submit button.
  function refreshProgress() {
    var n = rows.filter(isAnswered).length;
    document.getElementById("pcount").textContent = n + " of " + rows.length + " answered";
    document.getElementById("pbar").style.width = (n / rows.length * 100) + "%";
    rows.forEach(function (r) { var el = document.getElementById("q-" + r.item.id); if (el && !state.submitted) el.classList.toggle("answered", isAnswered(r)); });
    var hint = document.getElementById("acthint");
    if (!state.submitted) hint.textContent = n === rows.length ? "All questions answered. Ready to submit." : (rows.length - n) + " unanswered. You can still submit.";
  }

  /* ---------------- timer ---------------- */
  // renderTimer(): shows the remaining time as m:ss and sets a warning style at 120 seconds or less and a danger style at 30 seconds or less.
  var timerEl = document.getElementById("timer"), tick;
  function renderTimer() {
    var s = Math.max(0, state.remaining), m = Math.floor(s / 60), ss = s % 60;
    timerEl.textContent = m + ":" + (ss < 10 ? "0" : "") + ss;
    timerEl.classList.toggle("warn", s <= 120 && s > 30); timerEl.classList.toggle("danger", s <= 30);
  }
  // startTimer(): starts the one second countdown (and auto submits at zero). If the quiz was already submitted it just shows "Submitted".
  function startTimer() {
    if (tick) clearInterval(tick);
    if (state.submitted) { timerEl.textContent = "Submitted"; return; }
    renderTimer();
    tick = setInterval(function () {
      state.remaining--;
      // Save the countdown every 5 seconds so a reload keeps roughly the right time.
      if (state.remaining % 5 === 0) save();
      renderTimer();
      // At zero, submit automatically (auto = true).
      if (state.remaining <= 0) { clearInterval(tick); doSubmit(true); }
    }, 1000);
  }

  /* ---------------- modal ---------------- */
  // The confirmation popup (modal) and the action it will run if the student confirms.
  var modal = document.getElementById("modal"), modalMsg = document.getElementById("modal-msg"), modalOk = document.getElementById("modal-ok"), pendingYes = null;
  // ask(msg, label, onYes): shows the popup with a message and a confirm button label; onYes runs only if the student confirms.
  function ask(msg, label, onYes) { modalMsg.textContent = msg; modalOk.textContent = label || "Confirm"; pendingYes = onYes; modal.hidden = false; modalOk.focus(); }
  // closeModal(): hides the popup and forgets the pending action.
  function closeModal() { modal.hidden = true; pendingYes = null; }
  document.getElementById("modal-cancel").addEventListener("click", closeModal);
  // Clicking the dark backdrop (outside the card) also cancels.
  modal.addEventListener("click", function (e) { if (e.target === modal) closeModal(); });
  // The Escape key cancels the popup.
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !modal.hidden) closeModal(); });
  // The confirm button runs the pending action once and closes the popup.
  modalOk.addEventListener("click", function () { var fn = pendingYes; closeModal(); if (fn) fn(); });

  /* ---------------- grading + feedback ---------------- */
  // submit(): the Submit button. Asks for confirmation (and mentions how many questions are unanswered) before doing anything.
  function submit() {
    if (state.submitted) return;
    var un = rows.filter(function (r) { return !isAnswered(r); }).length;
    ask(un ? "You have " + un + " unanswered question(s). Submit anyway? This can't be undone." : "Submit your " + KIND + "? This can't be undone.", "Submit", function () { doSubmit(false); });
  }
  // doSubmit(auto): finalizes the attempt: marks it submitted with the finish time (auto is true when the timer ran out), stops the timer, and starts finishing.
  function doSubmit(auto) {
    if (state.submitted) return;
    state.submitted = true; state.finishedAt = new Date().toISOString(); state.auto = !!auto;
    if (tick) clearInterval(tick);
    state.result = null;
    // aiPending is true while there are written answers waiting for the AI service.
    state.aiPending = AI_ON && pendingAi().length > 0;
    save();
    finishSubmit();
  }
  /* Lock the quiz, grade the written answers if there are any (the only time the AI is called), then score and show results. */
  function finishSubmit() {
    form.querySelectorAll("input, textarea").forEach(function (n) { n.disabled = true; });
    document.getElementById("submitbtn").disabled = true;
    document.getElementById("acthint").textContent = state.aiPending ? "Grading your written answers… this takes a few seconds." : "Submitting…";
    var busy = document.getElementById("result");
    if (state.aiPending) { busy.innerHTML = '<p class="ai-loading" role="status">Submitted. Grading your written answers with AI… please keep this page open.</p>'; busy.classList.add("show"); }
    (state.aiPending ? gradeWrittenAnswers() : Promise.resolve()).then(completeSubmit);
  }
  // completeSubmit(): runs after any AI grading is done. Scores the paper, stores it in the history (newest first, at most 20 entries), records it in the
  // grades tracker and shows the results page.
  function completeSubmit() {
    state.result = scoreNow(); state.aiPending = false;
    var hist = jget(HKEY, []);
    hist.unshift({ seed: state.seed, score: state.result.score, max: state.result.max, review: state.result.review, at: state.finishedAt });
    sset(HKEY, JSON.stringify(hist.slice(0, 20)));
    recordGrade();
    save(); showResults();
  }
  /* A written answer that could not be AI-graded at submit time can be tried again from the results page. */
  // retryAi(id): tries the AI grading again for one answer from the results page, then re-scores, updates the history and the tracker entry, and redraws the results.
  function retryAi(id) {
    var r = rows.filter(function (x) { return x.item.id === id; })[0];
    if (!r) return;
    gradeOne(r).then(function () {
      state.result = scoreNow();
      var hist = jget(HKEY, []);
      hist.forEach(function (h) { if (h.at === state.finishedAt) { h.score = state.result.score; h.review = state.result.review; } });
      sset(HKEY, JSON.stringify(hist));
      updateGrade();
      save(); showResults(true);
    });
  }

  /* Practice grade tracker (grades.html): one record per submitted attempt. Points waiting for instructor review are
     recorded as pending and left out of the percentage. Never allowed to break the quiz if storage is blocked. */
  // recordGrade(): adds this attempt to the grades tracker.
  function recordGrade() {
    try {
      var GR = window.IST420Grades;
      if (!GR) return;
      var store = GR.load(localStorage);
      GR.recordAttempt(store, { id: BANK.id, kind: KIND, week: BANK.week, score: state.result.score, max: state.result.max,
        pending: pendingPoints(state.result), seed: state.seed, at: state.finishedAt, written: AI_ON ? writtenEntries() : [] });
      GR.save(localStorage, store);
    } catch (e) {}
  }
  /* After a retry succeeds: update the attempt already recorded instead of adding a second one. */
  // updateGrade(): after a successful AI retry, updates the tracker's existing entry for this attempt instead of adding a new one.
  function updateGrade() {
    try {
      var GR = window.IST420Grades;
      if (!GR) return;
      var store = GR.load(localStorage);
      GR.updateAttempt(store, BANK.id, state.finishedAt, state.seed, { score: state.result.score, max: state.result.max,
        pending: pendingPoints(state.result), written: AI_ON ? writtenEntries() : [] });
      GR.save(localStorage, store);
    } catch (e) {}
  }

  // showResults(noScroll): marks every question correct, incorrect or needs review, shows the correct answer, explanation and feedback for each, adds the self-score buttons
  // for answers awaiting review, then shows the score card. noScroll stops the page jumping to the results (used after an AI retry).
  function showResults(noScroll) {
    var res = state.result || Core.gradePaper(BANK, state.paper, state.answers);
    state.result = res;
    // For each question: g is its grading result; fb is its feedback area; its controls are locked.
    rows.forEach(function (r) {
      var it = r.item, v = r.variant, g = res.results[it.id];
      var el = document.getElementById("q-" + it.id), fb = el.querySelector(".fb");
      el.querySelectorAll("input, textarea").forEach(function (n) { n.disabled = true; var o = n.closest(".opt"); if (o) o.classList.add("locked"); });
      el.classList.remove("answered", "mark-correct", "mark-review", "mark-incorrect");
      // Choose the colour class: green for correct or full AI marks, amber for review or partial AI marks, red otherwise.
      var cls = g.status === "correct" || (g.status === "ai" && g.score >= g.max - 1e-9) ? "mark-correct" : g.status === "review" || g.status === "ai" ? "mark-review" : "mark-incorrect";
      el.classList.add(cls);
      // verdict is the one line summary (correct, needs review, AI score, not answered or incorrect).
      var verdict = g.status === "correct" ? '<span class="verdict ok">✓ Correct — ' + fmt(g.score) + ' / ' + fmt(g.max) + '</span>'
        : g.status === "review" ? '<span class="verdict rev">◐ Needs instructor review — ' + fmt(g.max) + ' pt' + (g.max === 1 ? "" : "s") + ' possible</span>'
        : g.status === "ai" ? '<span class="verdict rev">◑ AI-graded practice score — ' + fmt(g.score) + ' / ' + fmt(g.max) + '</span>'
        : g.status === "blank" ? '<span class="verdict no">✗ Not answered — 0 / ' + fmt(g.max) + '</span>'
        : '<span class="verdict no">✗ Incorrect — 0 / ' + fmt(g.max) + '</span>';
      var h = verdict;
      // pick is what the student answered.
      var pick = state.answers[it.id];
      // Multiple choice and select-all: mark the correct option(s) and any wrong option the student picked; for a wrong answer also list the correct ones and a reason for each wrong pick.
      if (it.type === "mc" || it.type === "multi") {
        var keys = it.type === "mc" ? [v.answer] : v.answer;
        el.querySelectorAll(".opt").forEach(function (o) {
          var k = o.getAttribute("data-key"), picked = it.type === "mc" ? pick === k : (pick || []).indexOf(k) !== -1;
          if (keys.indexOf(k) !== -1) o.classList.add("is-answer");
          if (picked && keys.indexOf(k) === -1) o.classList.add("is-picked-wrong");
        });
        if (g.status !== "correct") {
          var labels = keys.map(function (k) { var o = v.options.filter(function (x) { return x.id === k; })[0]; return o ? o.t : k; });
          h += '<p><b>Correct answer' + (keys.length > 1 ? "s" : "") + ':</b> ' + labels.join("; ") + '</p>';
        }
        h += '<p>' + v.explain + '</p>';
        if (v.feedback) {
          var wrong = it.type === "mc" ? (pick && pick !== v.answer ? [pick] : []) : (pick || []).filter(function (k) { return keys.indexOf(k) === -1; });
          wrong.forEach(function (k) { if (v.feedback[k]) { var o = v.options.filter(function (x) { return x.id === k; })[0]; h += '<p><b>Why not "' + (o ? o.t : k) + '":</b> ' + v.feedback[k] + '</p>'; } });
        }
      } else if (it.type === "numeric") {
        // Numeric: show the correct answer (with unit) if the student was wrong, then the explanation.
        if (g.status !== "correct") h += '<p><b>Correct answer:</b> ' + fmt(v.answer) + ' ' + esc(v.unit || "") + '</p>';
        h += '<p>' + v.explain + '</p>';
      } else {
        // Short answer: show the student's answer, the AI result or an AI error with a retry button, the keyword matches, the model answer and the explanation.
        h += '<p><b>Your answer:</b> ' + esc(pick || "(left blank)") + '</p>';
        var wEntry = state.written && state.written[it.id];
        if (g.status === "ai" && wEntry && wEntry.result) h += aiHtml(wEntry.result, "Counts as " + fmt(g.score) + " of " + fmt(g.max) + " point" + (g.max === 1 ? "" : "s") + " in this quiz.");
        else if (aiFor(r) && state.aiFailed && state.aiFailed[it.id]) {
          h += '<div class="ai-failed"><p class="ai-error" role="alert">AI grading was not available for this answer: ' + esc(state.aiFailed[it.id]) + ' It is marked for instructor review instead.</p>' +
            (Written.answerProblem(pick) ? "" : '<button type="button" class="ai-retry" data-id="' + esc(it.id) + '">Try AI grading again</button>') + "</div>";
        }
        if (g.hits != null) h += '<p class="ref">Key ideas matched: ' + g.hits + ' of ' + (v.grading.groups.length) + ' (full credit needs ' + v.grading.full + ').</p>';
        h += '<div class="model"><b>Model answer.</b> ' + v.model + '</div><p>' + v.explain + '</p>';
        // If the keyword rules could not decide, offer self-score buttons at 0, half or full points (a provisional estimate until the instructor reviews it).
        if (g.status === "review") {
          h += '<div class="selfscore" role="group" aria-label="Provisional self-score">' +
            [0, 0.5, 1].map(function (f) { var val = Math.round(it.points * f * 100) / 100; return '<button type="button" data-id="' + it.id + '" data-v="' + val + '">' + (f === 0 ? "0" : f === 1 ? "full" : "half") + ' (' + fmt(val) + ')</button>'; }).join("") + '</div>' +
            '<p class="ref">Self-scoring is provisional until your instructor reviews the answer.</p>';
        }
      }
      // A link back to the lecture section that covers this question, if one is given.
      var link = refLink(it.ref);
      if (link) h += '<p class="ref">Review: ' + link + '</p>';
      fb.innerHTML = h; fb.hidden = false;
    });
    // Self-score buttons: remember the chosen value in the attempt and refresh the score card (the chosen button is marked as pressed).
    form.querySelectorAll(".selfscore button").forEach(function (b) {
      var id = b.getAttribute("data-id");
      if (state.self[id] != null && String(state.self[id]) === b.getAttribute("data-v")) b.setAttribute("aria-pressed", "true");
      b.addEventListener("click", function () {
        form.querySelectorAll('.selfscore button[data-id="' + id + '"]').forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
        b.setAttribute("aria-pressed", "true"); state.self[id] = parseFloat(b.getAttribute("data-v")); save(); renderScore();
      });
    });
    // Retry buttons for AI grading.
    form.querySelectorAll(".ai-retry").forEach(function (b) {
      b.addEventListener("click", function () { b.disabled = true; b.textContent = "Grading…"; retryAi(b.getAttribute("data-id")); });
    });
    // Finally: lock Submit, show a status line, draw the score card and move the keyboard focus to the results (the smooth scroll is skipped for people who prefer reduced motion).
    document.getElementById("submitbtn").disabled = true;
    document.getElementById("acthint").textContent = state.auto ? "Time expired: your " + KIND + " was submitted automatically." : "Submitted. Review the feedback below.";
    renderScore();
    var r = document.getElementById("result"); r.classList.add("show"); r.setAttribute("tabindex", "-1"); if (!noScroll) r.focus();
    if (!noScroll) r.scrollIntoView({ behavior: window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  }

  // resultJSON(): builds the data in the "Download my result" file: the paper, answers, scores and per question status.
  function resultJSON() {
    var res = state.result;
    return {
      bank: BANK.id, title: BANK.title, seed: state.seed, startedAt: state.startedAt, finishedAt: state.finishedAt,
      score: res.score, max: res.max, awaitingReview: res.review, provisionalSelfScores: state.self, written: AI_ON ? writtenEntries() : [],
      paper: state.paper.items, answers: state.answers,
      items: Object.keys(res.results).map(function (id) { var g = res.results[id]; return { id: id, variant: state.paper.items.filter(function (x) { return x.id === id; })[0].variant, status: g.status, score: g.score, max: g.max }; })
    };
  }
  // renderScore(): draws the score card: score, percent, counts of correct, incorrect and needing review, the total with provisional self-scores,
  // the seed with a link to reopen the same paper, a download button and the last few earlier attempts.
  function renderScore() {
    var res = state.result;
    var selfSum = Object.keys(state.self).reduce(function (a, k) { return a + (state.self[k] || 0); }, 0);
    // Percent to one decimal place (multiply by 1000, round, divide by 10).
    var pct = res.max ? Math.round(res.score / res.max * 1000) / 10 : 0;
    // The up to five attempts before this one (index 0 is the current one).
    var hist = jget(HKEY, []).slice(1, 6);
    var histHtml = hist.length ? '<div class="row" style="margin-top:.5rem"><span>Earlier attempts: ' + hist.map(function (h) { return fmt(h.score) + "/" + fmt(h.max) + " (seed " + esc(h.seed) + ")"; }).join(", ") + '</span></div>' : "";
    document.getElementById("result").innerHTML =
      '<div class="scorecard"><div class="bigscore">' + fmt(res.score) + ' <small>/ ' + fmt(res.max) + ' auto</small></div><div class="scoremeta">' +
      '<div class="eyebrow">Result · ' + pct + '%</div>' +
      '<div class="row"><span class="dot c"></span><span>' + res.correct + ' correct (auto-graded)</span></div>' +
      '<div class="row"><span class="dot i"></span><span>' + (rows.length - res.correct - res.review) + ' incorrect or blank</span></div>' +
      (res.review ? '<div class="row"><span class="dot r"></span><span>' + res.review + ' needs instructor review</span></div>' : "") +
      (res.review ? '<div class="row" style="margin-top:.4rem"><span>With provisional self-scores: <b>' + fmt(res.score + selfSum) + ' / ' + fmt(res.max) + '</b></span></div>' : "") +
      '<div class="row" style="margin-top:.5rem"><span>Paper seed: <b class="mono">' + esc(state.seed) + '</b> · <a href="?seed=' + esc(state.seed) + '">open this exact paper again</a></span></div>' +
      '<div class="row" style="margin-top:.5rem"><button type="button" class="ghost" id="dlbtn">Download my result (JSON)</button></div>' + histHtml +
      '</div></div>';
    // Download button: saves the result as a JSON file, or shows it on the page if the browser refuses.
    var dl = document.getElementById("dlbtn");
    if (dl) dl.addEventListener("click", function () {
      try {
        var blob = new Blob([JSON.stringify(resultJSON(), null, 2)], { type: "application/json" });
        var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = BANK.id + "-" + state.seed + "-result.json";
        document.body.appendChild(a); a.click(); document.body.removeChild(a);
      } catch (e) { var pre = document.createElement("pre"); pre.textContent = JSON.stringify(resultJSON(), null, 2); document.getElementById("result").appendChild(pre); }
    });
  }

  /* ---------------- new attempt ---------------- */
  // newAttempt(): discards the saved attempt, removes ?seed from the address, builds a new random paper and restarts the timer.
  function newAttempt() {
    sdel(KEY);
    try { var u = new URL(location.href); u.searchParams.delete("seed"); history.replaceState(null, "", u.pathname + u.search + u.hash); } catch (e) {}
    state = freshAttempt();
    document.getElementById("seedchip").textContent = "Seed " + state.seed;
    renderQuestions();
    var res = document.getElementById("result"); res.classList.remove("show"); res.innerHTML = "";
    document.getElementById("submitbtn").disabled = false;
    save(); renderTimer(); refreshProgress(); startTimer();
    window.scrollTo({ top: 0 });
  }

  // Light and dark theme: restore the saved choice, and let the button toggle (and remember) it. With no choice yet it follows the device preference.
  /* ---------------- theme + buttons + boot ---------------- */
  var themebtn = document.getElementById("themebtn");
  try { var t = localStorage.getItem("ist420-theme"); if (t) document.documentElement.setAttribute("data-theme", t); } catch (e) {}
  themebtn.addEventListener("click", function () {
    var cur = document.documentElement.getAttribute("data-theme");
    var next = cur === "dark" ? "light" : (cur === "light" ? "dark" : (window.matchMedia("(prefers-color-scheme: dark)").matches ? "light" : "dark"));
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem("ist420-theme", next); } catch (e) {}
  });
  // Wire the Submit and New attempt buttons.
  document.getElementById("submitbtn").addEventListener("click", submit);
  document.getElementById("resetbtn").addEventListener("click", function () {
    ask("Start a new attempt? Your current answers are discarded and you get a new randomized paper.", "New attempt", newAttempt);
  });

  // Start up: draw the questions; if this attempt was already submitted show the results (or finish grading), then show progress and start the timer.
  renderQuestions();
  if (state.submitted) { if (state.result) showResults(); else finishSubmit(); }
  refreshProgress(); save(); startTimer();
})();
