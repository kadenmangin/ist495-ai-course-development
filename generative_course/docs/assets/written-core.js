/* AI-graded written quiz answers: the client-side rules. No DOM, no network, no dependencies.
   Works in the browser (window.IST420Written) and under Node (module.exports) so it can be tested.

   Written answers are graded ONCE, when the quiz is submitted: the engine sends each written answer to /api/grade as
   {questionId, studentAnswer} and shows what comes back. The rubric and the reference answer never reach the browser.
   Rules kept here:
     - an answer is at most 1,500 characters
     - the quiz score for the question is itemPoints x credit_fraction, so it is counted exactly like an auto-graded item
     - what the server returns is checked again before it is trusted or stored
   // How it is used: quiz-engine.js calls answerProblem() before sending an answer, validateResponse() on what comes back, and quizPoints()/gradesEntry()
   // to turn the AI result into quiz points and a record for the grades tracker. The "factory" wrapper below lets the same file run in the browser
   // and in Node for tests.
   It does not change how multiple-choice, multi-select or numeric questions are scored. */
// If a CommonJS module system exists (Node), export the API; otherwise attach it to the global object (window in a browser).
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.IST420Written = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  // MAX_CHARS is the longest written answer accepted; LABEL is the name shown next to AI scores.
  var MAX_CHARS = 1500, LABEL = "AI-graded practice score";
  // The only confidence levels the grader may report.
  var CONFIDENCES = ["high", "medium", "low"];
  // Text shown to the student whenever an AI score is low confidence.
  var PROVISIONAL_NOTICE = "This grade is provisional. Your Canvas grade from the instructor is the official one.";

  // isNum(x): true only for real, finite numbers.
  function isNum(x) { return typeof x === "number" && isFinite(x); }
  // round2(x): rounds to two decimal places.
  function round2(x) { return Math.round(x * 100) / 100; }

  // answerProblem(answer): checks an answer before it is sent. Returns an explanation if there is a problem (empty or too long), or an empty string if it is fine.
  function answerProblem(answer) {
    var a = String(answer == null ? "" : answer).trim();
    if (!a) return "There is no answer to grade.";
    if (a.length > MAX_CHARS) return "Answers are limited to " + MAX_CHARS + " characters. Yours is " + a.length + ".";
    return "";
  }

  // makeEntry(questionId, answer, result, at): builds the record saved for one graded written answer (question id, trimmed answer, the AI result, time). at defaults to now.
  /* The stored record of one graded written answer. */
  function makeEntry(questionId, answer, result, at) {
    return { qid: questionId, answer: String(answer).trim(), result: result, at: at || new Date().toISOString() };
  }

  // quizPoints(itemPoints, result): points this answer adds to the quiz: the question's points times the credit fraction, which is forced into the range 0 to 1 first.
  /* Points this question adds to the quiz: the item's points scaled by the result's credit fraction. */
  function quizPoints(itemPoints, result) {
    return round2(itemPoints * Math.max(0, Math.min(1, result.credit_fraction)));
  }

  /* The record kept with a quiz attempt in the grades store (same store and format as every other score). */
  // gradesEntry(info): builds the record that goes into the grades tracker alongside a quiz attempt. info holds the item id, question id, the item's points and the saved entry.
  // attempts is always 1 here.
  function gradesEntry(info) {  // { itemId, questionId, itemPoints, entry }
    var r = info.entry.result;
    return { type: "written", id: info.itemId, questionId: info.questionId, points: quizPoints(info.itemPoints, r),
      max: info.itemPoints, rubricTotal: r.total, rubricMax: r.max_total, confidence: r.confidence,
      attempts: 1, at: info.entry.at };
  }

  /* Defensive check of what the server returned. Throws Error with a reason if it is not a well-formed grade. */
  // validateResponse(r): defensive check of the server's reply. Returns r if well formed, otherwise throws an Error that says why. Checks: an object with at least one criterion;
  // each criterion has a name, a quote and points between 0 and its maximum; the total equals the sum of the criteria (within 1e-6) and does not exceed max_total;
  // credit_fraction is between 0 and 1; feedback is text and confidence is high, medium or low.
  function validateResponse(r) {
    // bad(m): helper that stops with an error message.
    function bad(m) { throw new Error("unexpected grading response: " + m); }
    if (!r || typeof r !== "object") bad("not an object");
    if (!Array.isArray(r.criteria) || r.criteria.length < 1) bad("no criteria");
    var sum = 0;
    r.criteria.forEach(function (c) {
      if (!c || typeof c.name !== "string" || !isNum(c.points_awarded) || !isNum(c.max_points) || typeof c.evidence_quote !== "string") bad("bad criterion");
      if (c.points_awarded < 0 || c.points_awarded > c.max_points + 1e-9) bad("points out of range");
      sum += c.points_awarded;
    });
    if (!isNum(r.total) || Math.abs(r.total - sum) > 1e-6) bad("total is not the sum");
    if (!isNum(r.max_total) || r.total > r.max_total + 1e-9) bad("bad max_total");
    if (!isNum(r.credit_fraction) || r.credit_fraction < 0 || r.credit_fraction > 1) bad("bad credit_fraction");
    if (typeof r.feedback !== "string" || CONFIDENCES.indexOf(r.confidence) < 0) bad("bad feedback or confidence");
    return r;
  }

  // The public API.
  return { MAX_CHARS: MAX_CHARS, LABEL: LABEL, PROVISIONAL_NOTICE: PROVISIONAL_NOTICE, answerProblem: answerProblem,
    makeEntry: makeEntry, quizPoints: quizPoints, gradesEntry: gradesEntry, validateResponse: validateResponse };
});
