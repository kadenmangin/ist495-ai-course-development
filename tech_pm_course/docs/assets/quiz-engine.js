/* ETI 3XX course site — shared interactive quiz/exam engine.
   A page sets `window.QUIZ = {...}` (see any docs/quizzes/week-XX.html for
   the shape) before loading this script. Renders the header, timer,
   questions, grading, and results; no external libraries. */
// How it works: the page defines window.QUIZ (title, minutes, questions with their correct answers and feedback) and an empty element with id "quizroot".
// This script draws the whole quiz into it, saves the student's answers and the countdown in this browser (localStorage), and on submit marks
// multiple choice, select-all and numeric questions automatically. Short answer and essay questions are shown with a model answer and a rubric,
// and the student scores them by hand (1, 0.5 or 0 points). Nothing is sent over the network. Because the answers are in the page, it is for practice.
// Question fields used below: id, type (mc, multi, numeric, short, essay), prompt, options, answer, points, feedback, tolerance, unit, context.
(function () {
  "use strict";

  // QUIZ is the quiz definition from the page. If it is missing this page has no quiz, so do nothing.
  var QUIZ = window.QUIZ;
  if (!QUIZ) { return; }
  // The list of questions.
  var QUESTIONS = QUIZ.questions;
  // localStorage key for this quiz's saved progress (one per quiz id, or per page address when no id is given). "v1" is the data format version.
  var LS_KEY = "eti3xx-" + (QUIZ.id || location.pathname) + "-v1";
  // Time limit in seconds: minutes (default 15) times 60.
  var TOTAL_SECONDS = (QUIZ.minutes || 15) * 60;

  // The empty element the whole quiz is drawn into.
  var root = document.getElementById("quizroot");

  /* ---------------- shell (header / meta / network / form / actions) ---------------- */
  // root.innerHTML below creates the fixed parts of the page: the top bar (course name, timer, theme button, progress), the heading and info chips,
  // the optional instructions, the empty question form, the bottom action bar (hint, restart, submit) and the confirmation popup.
  root.innerHTML =
    '<header class="bar">' +
      '<div class="bar-inner">' +
        '<div class="id">' +
          '<span class="course">' + esc(QUIZ.courseLabel) + '</span>' +
          '<span class="sub">' + esc(QUIZ.title) + '</span>' +
        '</div>' +
        '<div class="timer" id="timer" role="timer" aria-live="off">--:--</div>' +
        '<button class="themebtn" id="themebtn" title="Toggle light / dark" aria-label="Toggle light or dark theme">◑</button>' +
        '<div class="progress" aria-hidden="true">' +
          '<span id="pcount"></span>' +
          '<span class="track"><i id="pbar"></i></span>' +
        '</div>' +
      '</div>' +
    '</header>' +
    '<main class="qmain">' +
      '<section id="result" aria-live="polite"></section>' +
      '<div class="quizhead">' +
        (QUIZ.backHref ? '<p class="crumbs"><a href="' + esc(QUIZ.backHref) + '">← ' + esc(QUIZ.backLabel || "Back") + '</a></p>' : '') +
        '<p class="eyebrow">' + esc(QUIZ.subtitle || "") + '</p>' +
        '<h1>' + esc(QUIZ.title) + '</h1>' +
        '<div class="meta-row">' +
          '<span class="chip">' + (QUIZ.points || QUESTIONS.length) + ' points · ' + QUESTIONS.length + ' questions</span>' +
          '<span class="chip">' + (QUIZ.minutes || 15) + ' minutes</span>' +
          '<span class="chip">' + (QUIZ.attempts || 1) + ' attempt' + ((QUIZ.attempts || 1) === 1 ? '' : 's') + '</span>' +
          (QUIZ.objective ? '<span class="chip">Objective ' + esc(QUIZ.objective) + '</span>' : '') +
          (QUIZ.resourcesNote ? '<span class="chip">' + esc(QUIZ.resourcesNote) + '</span>' : '') +
        '</div>' +
        (QUIZ.instructions ? (
          '<details class="instructions"><summary>Instructions</summary>' +
          '<div class="body">' + QUIZ.instructions + '</div></details>'
        ) : '') +
      '</div>' +
      (QUIZ.network || '') +
      '<form id="quiz" class="qlist" autocomplete="off"></form>' +
      '<p class="savenote" id="savenote"></p>' +
    '</main>' +
    '<div class="actions">' +
      '<div class="actions-inner">' +
        '<span class="hint" id="acthint">Answer all ' + QUESTIONS.length + ', then submit.</span>' +
        '<button type="button" class="ghost" id="resetbtn">Restart</button>' +
        '<button type="button" class="primary" id="submitbtn">Submit ' + (QUIZ.kind || 'quiz') + '</button>' +
      '</div>' +
    '</div>' +
    '<div class="modal" id="modal" hidden>' +
      '<div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="modal-msg">' +
        '<p id="modal-msg"></p>' +
        '<div class="modal-actions">' +
          '<button type="button" class="ghost" id="modal-cancel">Cancel</button>' +
          '<button type="button" class="primary" id="modal-ok">Confirm</button>' +
        '</div>' +
      '</div>' +
    '</div>';

  // form is the empty element where the questions are drawn.
  var form = document.getElementById("quiz");
  // state holds the attempt: answers by question id, the self-scores, whether it was submitted and the seconds remaining. It starts from the saved copy if there is one.
  var state = load() || { answers: {}, self: {}, submitted: false, remaining: TOTAL_SECONDS };

  /* ---------------- render questions ---------------- */
  // lastContext remembers the previous shared context block (for example a case study) so it is shown once for a group of questions.
  var lastContext = null;
  // Draw every question into the form.
  QUESTIONS.forEach(function (q, i) {
    // If this question has a context block that differs from the previous one, show it above the question.
    if (q.context && q.context !== lastContext) {
      var ctx = document.createElement("div");
      ctx.className = "problem-context";
      ctx.innerHTML =
        (q.contextLabel ? '<div class="pc-label">' + esc(q.contextLabel) + '</div>' : '') +
        '<div class="pc-body">' + q.context + '</div>';
      form.appendChild(ctx);
      lastContext = q.context;
    }
    var el = document.createElement("section");
    el.className = "q";
    el.id = q.id;
    el.setAttribute("aria-label", "Question " + (i + 1));
    el.setAttribute("data-type", q.type);

    // typeLabel is the human readable name of the question type, shown as a tag.
    var typeLabel = q.type === "mc" ? "Multiple choice"
      : q.type === "multi" ? "Select all that apply"
      : q.type === "numeric" ? "Numeric"
      : q.type === "essay" ? "Essay"
      : "Short answer";

    // html is built up as text: the question number and tags (type, difficulty, objective, points), then the prompt.
    var html =
      '<div class="q-top">' +
        '<span class="q-num">Question ' + (i + 1) + '</span>' +
        '<span class="q-tags">' +
          '<span class="tag">' + typeLabel + '</span>' +
          (q.difficulty ? '<span class="tag">' + esc(q.difficulty) + '</span>' : '') +
          (q.obj ? '<span class="tag">' + esc(q.obj) + '</span>' : '') +
          '<span class="tag pts">' + q.points + ' pt' + (q.points === 1 ? '' : 's') + '</span>' +
        '</span>' +
      '</div>' +
      '<p class="q-prompt">' + q.prompt + '</p>';

    // Multiple choice and select-all: one labelled option per choice, as radio buttons (pick one) or checkboxes (pick several).
    if (q.type === "mc" || q.type === "multi") {
      html += '<div class="opts" role="' + (q.type === "multi" ? "group" : "radiogroup") +
        '" aria-label="Answer choices for question ' + (i + 1) + '">';
      q.options.forEach(function (o) {
        var input = q.type === "multi"
          ? '<input type="checkbox" name="' + q.id + '" value="' + o.k + '">'
          : '<input type="radio" name="' + q.id + '" value="' + o.k + '">';
        html += '<label class="opt" data-key="' + o.k + '">' + input +
          '<span><span class="k">' + o.k + '.</span> ' + o.t + '</span></label>';
      });
      html += '</div>';
    } else if (q.type === "numeric") {
      // Numeric: one text box with an optional unit after it.
      html += '<div><input class="num" inputmode="decimal" name="' + q.id + '" ' +
        'aria-label="Numeric answer for question ' + (i + 1) + '">' +
        '<span class="unit">' + esc(q.unit || "") + '</span></div>';
    } else {
      // Short answer or essay: a text area (essay ones get an extra style).
      html += '<textarea class="short' + (q.type === "essay" ? " essay" : "") + '" name="' + q.id + '" ' +
        'aria-label="' + (q.type === "essay" ? "Essay" : "Short") + ' answer for question ' + (i + 1) + '" ' +
        'placeholder="Type your answer…"></textarea>';
    }

    // An empty feedback area is added for each question; it is filled in after submitting.
    html += '<div class="fb" hidden></div>';
    el.innerHTML = html;
    form.appendChild(el);
  });

  /* ---------------- restore saved answers ---------------- */
  // Put back any saved answers (after a reload) into the matching controls.
  QUESTIONS.forEach(function (q) {
    var saved = state.answers[q.id];
    if (saved == null) return;
    if (q.type === "mc") {
      var r = form.querySelector('input[name="' + q.id + '"][value="' + saved + '"]');
      if (r) r.checked = true;
    } else if (q.type === "multi") {
      (saved || []).forEach(function (v) {
        var c = form.querySelector('input[name="' + q.id + '"][value="' + v + '"]');
        if (c) c.checked = true;
      });
    } else {
      var f = form.querySelector('[name="' + q.id + '"]');
      if (f) f.value = saved;
    }
  });

  /* ---------------- input handling ---------------- */
  // Any change in the form (typing, clicking an option) is reported to onChange.
  form.addEventListener("input", onChange);
  form.addEventListener("change", onChange);
  // onChange(e): records the changed answer in state (a single value for choice, text answers and numbers; a list for select-all), saves, and updates the progress display.
  // Ignored once the quiz has been submitted.
  function onChange(e) {
    if (state.submitted) return;
    var name = e.target.name;
    // Find which question the changed control belongs to (controls are named after the question id).
    var q = QUESTIONS.find(function (x) { return x.id === name; });
    if (!q) return;
    if (q.type === "mc") {
      state.answers[q.id] = e.target.value;
    } else if (q.type === "multi") {
      state.answers[q.id] = Array.prototype.slice
        .call(form.querySelectorAll('input[name="' + q.id + '"]:checked'))
        .map(function (n) { return n.value; });
    } else {
      state.answers[q.id] = e.target.value.trim();
    }
    save();
    refreshProgress();
  }

  // isAnswered(q): true when the student has given a non-empty answer to question q.
  function isAnswered(q) {
    var a = state.answers[q.id];
    if (a == null) return false;
    if (q.type === "multi") return a.length > 0;
    return String(a).length > 0;
  }

  // refreshProgress(): updates the "N of M answered" counter, the progress bar, the highlight on answered questions and the hint next to the Submit button.
  function refreshProgress() {
    var n = QUESTIONS.filter(isAnswered).length;
    document.getElementById("pcount").textContent = n + " of " + QUESTIONS.length + " answered";
    document.getElementById("pbar").style.width = (n / QUESTIONS.length * 100) + "%";
    QUESTIONS.forEach(function (q) {
      var el = document.getElementById(q.id);
      if (!state.submitted) el.classList.toggle("answered", isAnswered(q));
    });
    var hint = document.getElementById("acthint");
    if (!state.submitted) {
      hint.textContent = n === QUESTIONS.length
        ? "All questions answered — ready to submit."
        : (QUESTIONS.length - n) + " unanswered. You can still submit.";
    }
  }

  /* ---------------- timer ---------------- */
  var timerEl = document.getElementById("timer");
  var tick;
  // renderTimer(): shows the remaining time as m:ss and sets a warning style at 120 seconds or less and a danger style at 30 seconds or less.
  function renderTimer() {
    var s = Math.max(0, state.remaining);
    var m = Math.floor(s / 60), ss = s % 60;
    timerEl.textContent = m + ":" + (ss < 10 ? "0" : "") + ss;
    timerEl.classList.toggle("warn", s <= 120 && s > 30);
    timerEl.classList.toggle("danger", s <= 30);
  }
  // startTimer(): starts the one second countdown and submits automatically at zero. If the quiz was already submitted it just shows "Submitted".
  function startTimer() {
    if (tick) clearInterval(tick);
    if (state.submitted) { timerEl.textContent = "Submitted"; return; }
    renderTimer();
    tick = setInterval(function () {
      state.remaining--;
      // Save the countdown every 5 seconds so a reload keeps roughly the right time.
      if (state.remaining % 5 === 0) save();
      renderTimer();
      // At zero the quiz is submitted automatically (auto = true).
      if (state.remaining <= 0) { clearInterval(tick); submit(true); }
    }, 1000);
  }

  /* ---------------- modal (replaces window.confirm, which the sandbox blocks) ---------------- */
  // The confirmation popup (modal), used instead of window.confirm because the sandbox blocks that.
  var modal = document.getElementById("modal");
  var modalMsg = document.getElementById("modal-msg");
  var modalOk = document.getElementById("modal-ok");
  var modalCancel = document.getElementById("modal-cancel");
  var pendingYes = null;
  // ask(message, okLabel, onYes): shows the popup with a message and a confirm button label; onYes runs only if the student confirms.
  function ask(message, okLabel, onYes) {
    modalMsg.textContent = message;
    modalOk.textContent = okLabel || "Confirm";
    pendingYes = onYes;
    modal.hidden = false;
    modalOk.focus();
  }
  // closeModal(): hides the popup and forgets the pending action.
  function closeModal() { modal.hidden = true; pendingYes = null; }
  // Cancel button closes the popup.
  modalCancel.addEventListener("click", closeModal);
  // Clicking the dark backdrop (outside the card) also cancels.
  modal.addEventListener("click", function (e) { if (e.target === modal) closeModal(); });
  // The Escape key cancels the popup.
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !modal.hidden) closeModal(); });
  // The confirm button runs the pending action once and closes the popup.
  modalOk.addEventListener("click", function () { var fn = pendingYes; closeModal(); if (fn) fn(); });

  /* ---------------- grading ---------------- */
  // gradeNumeric(q): returns the question's points if the typed number is within the allowed tolerance of the answer, otherwise 0.
  // Everything except digits, point and minus is removed first, so "1,250" or "$40" are read as numbers.
  function gradeNumeric(q) {
    var raw = state.answers[q.id];
    if (raw == null || raw === "") return 0;
    var v = parseFloat(String(raw).replace(/[^0-9.\-]/g, ""));
    // With no tolerance given, only an essentially exact answer is accepted (1e-9 allows for rounding error).
    var tol = q.tolerance != null ? q.tolerance : 1e-9;
    return (!isNaN(v) && Math.abs(v - q.answer) <= tol) ? q.points : 0;
  }
  // gradeMulti(q): select-all questions earn full points only if the chosen options are exactly the correct ones (compared as sorted lists), otherwise 0.
  function gradeMulti(q) {
    var picked = (state.answers[q.id] || []).slice().sort().join(",");
    var correct = q.answer.slice().sort().join(",");
    return picked === correct ? q.points : 0;
  }

  // submit(auto): the Submit button (or the timer, with auto = true). A manual submit asks for confirmation first and mentions any unanswered questions.
  function submit(auto) {
    if (state.submitted) return;
    if (!auto) {
      var unanswered = QUESTIONS.filter(function (q) { return !isAnswered(q); }).length;
      var msg = unanswered
        ? ("You have " + unanswered + " unanswered question(s). Submit anyway? This can't be undone.")
        : ("Submit your " + (QUIZ.kind || "quiz") + "? This can't be undone.");
      ask(msg, "Submit", function () { doSubmit(auto); });
      return;
    }
    doSubmit(auto);
  }
  // doSubmit(auto): locks the attempt as submitted, stops the timer, saves and grades it.
  function doSubmit(auto) {
    if (state.submitted) return;
    state.submitted = true;
    if (tick) clearInterval(tick);
    save();
    grade(auto);
  }

  // scoreRefs keeps the automatic score and the maximum so the grand total can be recalculated when self-scores change.
  var scoreRefs = {};
  // grade(auto): marks every question, writes feedback under each, then shows the score card. Counters: points earned and possible by automatic grading,
  // and how many questions were correct, wrong or left for self-scoring.
  function grade(auto) {
    var autoScore = 0, autoMax = 0, correctCt = 0, wrongCt = 0, reviewCt = 0;

    // For each question: lock its controls and clear the "answered" highlight.
    QUESTIONS.forEach(function (q) {
      var el = document.getElementById(q.id);
      var fb = el.querySelector(".fb");
      el.querySelectorAll("input, textarea").forEach(function (n) {
        n.disabled = true;
        var opt = n.closest(".opt");
        if (opt) opt.classList.add("locked");
      });
      el.classList.remove("answered");

      // Multiple choice: correct if the chosen option equals the answer. Shows the correct and wrong options and the matching feedback text.
      if (q.type === "mc") {
        autoMax += q.points;
        var pick = state.answers[q.id];
        var got = pick === q.answer;
        if (got) { autoScore += q.points; correctCt++; } else { wrongCt++; }
        el.classList.add(got ? "mark-correct" : "mark-incorrect");
        el.querySelectorAll(".opt").forEach(function (opt) {
          var k = opt.getAttribute("data-key");
          if (k === q.answer) opt.classList.add("is-answer");
          if (k === pick && !got) opt.classList.add("is-picked-wrong");
        });
        var lines = '<span class="verdict ' + (got ? "ok" : "no") + '">' +
          (got ? "✓ Correct — " + q.points + " / " + q.points : "✗ Incorrect — 0 / " + q.points) + "</span>";
        lines += "<p>" + q.feedback[q.answer] + "</p>";
        if (!got && pick && q.feedback[pick]) lines += "<p><b>Your answer (" + pick + "):</b> " + q.feedback[pick] + "</p>";
        if (q.ref) lines += '<p class="ref">Reference: ' + q.ref + "</p>";
        fb.innerHTML = lines;

      } else if (q.type === "multi") {
        // Select-all: graded by gradeMulti; the correct options and any wrongly picked ones are highlighted.
        autoMax += q.points;
        var pts = gradeMulti(q);
        var okm = pts === q.points;
        if (okm) { autoScore += pts; correctCt++; } else { wrongCt++; }
        el.classList.add(okm ? "mark-correct" : "mark-incorrect");
        el.querySelectorAll(".opt").forEach(function (opt) {
          var k = opt.getAttribute("data-key");
          var wasPicked = (state.answers[q.id] || []).indexOf(k) !== -1;
          var shouldBe = q.answer.indexOf(k) !== -1;
          if (shouldBe) opt.classList.add("is-answer");
          if (wasPicked && !shouldBe) opt.classList.add("is-picked-wrong");
        });
        fb.innerHTML =
          '<span class="verdict ' + (okm ? "ok" : "no") + '">' +
          (okm ? "✓ Correct — " + q.points + " / " + q.points : "✗ Incorrect — 0 / " + q.points) + "</span>" +
          "<p>" + (q.feedback.general || "") + "</p>" +
          (q.ref ? '<p class="ref">Reference: ' + q.ref + "</p>" : "");

      } else if (q.type === "numeric") {
        // Numeric: graded by gradeNumeric, with a different feedback text for right and wrong.
        autoMax += q.points;
        var npts = gradeNumeric(q);
        var okn = npts === q.points;
        if (okn) { autoScore += npts; correctCt++; } else { wrongCt++; }
        el.classList.add(okn ? "mark-correct" : "mark-incorrect");
        fb.innerHTML =
          '<span class="verdict ' + (okn ? "ok" : "no") + '">' +
          (okn ? "✓ Correct — " + q.points + " / " + q.points : "✗ Incorrect — 0 / " + q.points) + "</span>" +
          "<p>" + (okn ? q.feedback.ok : q.feedback.no) + "</p>" +
          (q.ref ? '<p class="ref">Reference: ' + q.ref + "</p>" : "");

      } else { // short or essay
        // Short answer or essay: not auto graded; show the student's answer, the model answer and rubric, and score buttons.
        reviewCt++;
        el.classList.add("mark-review");
        var yours = state.answers[q.id] ? state.answers[q.id] : "(left blank)";
        var rubricHtml = (q.rubric || []).map(esc).join("<br>");
        fb.innerHTML =
          '<span class="verdict rev">◐ Self-scored — ' + q.points + ' pt' + (q.points === 1 ? '' : 's') + '</span>' +
          "<p><b>Your answer:</b> " + esc(yours) + "</p>" +
          (q.model ? '<div class="model"><b>Model answer.</b> ' + q.model + "</div>" : "") +
          (rubricHtml ? '<div class="ref">Rubric:<br>' + rubricHtml + "</div>" : "") +
          '<div class="selfscore" role="group" aria-label="Score your answer">' +
          (q.selfOptions || ["1", "0.5", "0"]).map(function (v) {
            return '<button type="button" data-v="' + v + '">' + v + "</button>";
          }).join("") +
          "</div>" +
          (q.ref ? '<p class="ref">Reference: ' + q.ref + "</p>" : "");
        wireSelfScore(q, fb);
      }
      // Show the feedback now that it is filled in.
      fb.hidden = false;
    });

    // Show the score card, disable Submit and tell the student what happened (time ran out or a normal submit).
    renderScore(autoScore, autoMax, correctCt, wrongCt, reviewCt);
    document.getElementById("submitbtn").disabled = true;
    document.getElementById("acthint").textContent = auto
      ? "Time expired — your " + (QUIZ.kind || "quiz") + " was submitted automatically."
      : "Submitted. Review the feedback below.";
    // Move keyboard focus to the results and scroll there (no animation for people who prefer reduced motion).
    var r = document.getElementById("result");
    r.classList.add("show");
    r.setAttribute("tabindex", "-1");
    r.focus();
    r.scrollIntoView({ behavior: prefersReduced() ? "auto" : "smooth", block: "start" });
  }

  // wireSelfScore(q, fb): makes the self-score buttons (for example 1, 0.5, 0) of one short answer question work: the chosen button is marked as pressed,
  // the value is stored in state.self and saved, and the grand total is updated.
  function wireSelfScore(q, fb) {
    var btns = fb.querySelectorAll(".selfscore button");
    var cur = state.self[q.id];
    btns.forEach(function (b) {
      if (cur != null && String(cur) === b.getAttribute("data-v")) b.setAttribute("aria-pressed", "true");
      b.addEventListener("click", function () {
        btns.forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
        b.setAttribute("aria-pressed", "true");
        state.self[q.id] = parseFloat(b.getAttribute("data-v"));
        save();
        updateSelfTotal();
      });
    });
  }

  // renderScore(score, max, c, w, r): draws the score card with the auto score, the counts of correct, incorrect and self-scored questions and the total including self-scores.
  // score and max are the automatic points; c, w and r are the counts of correct, wrong and review items.
  function renderScore(score, max, c, w, r) {
    var maxTotal = QUESTIONS.reduce(function (a, q) { return a + q.points; }, 0);
    var out = document.getElementById("result");
    out.innerHTML =
      '<div class="scorecard">' +
      '<div class="bigscore" id="bigscore">' + fmt(score) + ' <small>/ ' + max + ' auto</small></div>' +
      '<div class="scoremeta">' +
      '<div class="eyebrow">Result</div>' +
      '<div class="row"><span class="dot c"></span><span>' + c + ' correct (auto-graded)</span></div>' +
      '<div class="row"><span class="dot i"></span><span>' + w + ' incorrect</span></div>' +
      (r > 0 ? '<div class="row"><span class="dot r"></span><span>' + r + ' short/essay — score below</span></div>' : '') +
      '<div class="row" style="margin-top:.5rem"><span>Total (incl. self-score): <b id="grandtotal">' + fmt(score) + ' / ' + maxTotal + '</b></span></div>' +
      '</div></div>';
    // Remember the numbers so the total can be updated later.
    scoreRefs.auto = score;
    scoreRefs.maxTotal = maxTotal;
    updateSelfTotal();
  }
  // updateSelfTotal(): recalculates the grand total as the automatic score plus the sum of the student's self-scores and shows it.
  function updateSelfTotal() {
    var gt = document.getElementById("grandtotal");
    if (!gt) return;
    var selfSum = Object.keys(state.self).reduce(function (a, k) { return a + (state.self[k] || 0); }, 0);
    gt.textContent = fmt((scoreRefs.auto || 0) + selfSum) + " / " + scoreRefs.maxTotal;
  }

  /* ---------------- reset ---------------- */
  // resetQuiz(): clears the saved progress, starts a fresh state and puts every question back to its unanswered look, then restarts the timer.
  function resetQuiz() {
    try { localStorage.removeItem(LS_KEY); } catch (e) {}
    state = { answers: {}, self: {}, submitted: false, remaining: TOTAL_SECONDS };
    form.querySelectorAll("input, textarea").forEach(function (n) {
      n.disabled = false;
      if (n.type === "radio" || n.type === "checkbox") { n.checked = false; } else { n.value = ""; }
    });
    QUESTIONS.forEach(function (q) {
      var el = document.getElementById(q.id);
      el.classList.remove("mark-correct", "mark-incorrect", "mark-partial", "mark-review", "answered");
      el.querySelectorAll(".opt").forEach(function (o) { o.classList.remove("is-answer", "is-picked-wrong", "locked"); });
      var fb = el.querySelector(".fb");
      fb.hidden = true; fb.innerHTML = "";
    });
    var res = document.getElementById("result");
    res.classList.remove("show"); res.innerHTML = "";
    document.getElementById("submitbtn").disabled = false;
    document.getElementById("savenote").textContent = "";
    scoreRefs = {};
    renderTimer();
    refreshProgress();
    startTimer();
    window.scrollTo({ top: 0, behavior: prefersReduced() ? "auto" : "smooth" });
  }

  /* ---------------- helpers ---------------- */
  // fmt(n): formats a number rounded to one decimal place, as text.
  function fmt(n) { return (Math.round(n * 10) / 10).toString(); }
  // prefersReduced(): true when the device asks for reduced animation.
  function prefersReduced() { return window.matchMedia("(prefers-reduced-motion: reduce)").matches; }
  // esc(s): makes any value safe to put into HTML by escaping & < > " '. Null or undefined become an empty string.
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  // save(): stores the attempt in localStorage and shows a note; if storage is blocked it warns the student not to refresh.
  function save() {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(state));
      document.getElementById("savenote").textContent = "Progress saved in this browser.";
    } catch (e) {
      document.getElementById("savenote").textContent = "Progress can't be saved in this browser — don't refresh.";
    }
  }
  // load(): reads the saved attempt from localStorage, or returns null if there is none or storage is blocked.
  function load() {
    try { var v = localStorage.getItem(LS_KEY); return v ? JSON.parse(v) : null; } catch (e) { return null; }
  }

  /* ---------------- theme toggle ---------------- */
  // Light and dark theme: restore the saved choice, and let the button toggle (and remember) it. With no choice yet it follows the device preference.
  var themebtn = document.getElementById("themebtn");
  try {
    var savedTheme = localStorage.getItem("eti3xx-theme");
    if (savedTheme) document.documentElement.setAttribute("data-theme", savedTheme);
  } catch (e) {}
  themebtn.addEventListener("click", function () {
    var cur = document.documentElement.getAttribute("data-theme");
    var next = cur === "dark" ? "light" : (cur === "light" ? "dark" :
      (window.matchMedia("(prefers-color-scheme: dark)").matches ? "light" : "dark"));
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem("eti3xx-theme", next); } catch (e) {}
  });

  /* ---------------- buttons ---------------- */
  // Submit button: asks for confirmation; Restart button: asks, then clears everything.
  document.getElementById("submitbtn").addEventListener("click", function () { submit(false); });
  document.getElementById("resetbtn").addEventListener("click", function () {
    ask("Clear all answers and restart the " + (QUIZ.kind || "quiz") + "?", "Restart", resetQuiz);
  });

  /* ---------------- boot ---------------- */
  // Start up: if the saved attempt was already submitted, show its results again; then show progress and start the timer.
  if (state.submitted) { grade(false); }
  refreshProgress();
  startTimer();
})();
