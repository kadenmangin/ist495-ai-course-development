/* Troubleshooting helper, Tier 1: offline diagnostics. No DOM, no network, no dependencies.
   Works in the browser (window.IST420Troubleshoot) and under Node (module.exports) so every rule can be tested.

   It reads ONLY this device's saved state (the records the quizzes and the Grades page already write) plus the student's text,
   and answers from rules that are data (course/troubleshooting/rules.json), not scattered ifs. Every storage read is wrapped in
   try/catch, so blocked storage never breaks the page.

   Privacy: buildSnapshot() is a whitelist. It never includes free text, answers, names or emails: only quiz ids, counts, a
   submitted flag, a timestamp, and lab ids with a status. */
// How it is used: troubleshoot-ui.js calls answer(question, topic, state, data, rules, faq) to get a reply, readState() to look at what is saved
// in this browser, buildSnapshot() to make the small summary that may be shared, and draftMessage() to prepare an email to the instructor.
// The "rules" are matched by keywords against the question; each rule can require named conditions (see CONDITIONS) and has an answer text
// with {placeholders}. The "factory" wrapper below lets the same file run in the browser and in Node for tests.
(function (root, factory) {
  // If a CommonJS module system exists (Node), export the API; otherwise attach it to the global object (window in a browser).
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.IST420Troubleshoot = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  // The topics offered in the form's menu, keyed by id.
  var TOPICS = { grades: "Grades and quizzes", labs: "Labs and autograder", assignments: "Assignments and rubrics",
    lectures: "Lectures and videos", site: "Site not working", other: "Other" };
  // ISO_RE matches a timestamp like 2026-03-04T12:30:00.000Z (used to make sure only well formed dates are ever included in a snapshot).
  var ISO_RE = /^\d{4}-\d\d-\d\dT[0-9:.]+Z$/;

  // norm(s): standardizes text for matching: lower case, curly apostrophes made straight, runs of spaces collapsed, ends trimmed.
  function norm(s) {
    return String(s == null ? "" : s).toLowerCase().replace(/[‘’]/g, "'").replace(/\s+/g, " ").trim();
  }
  // esc(s): escapes characters that have a special meaning in a regular expression, so a phrase can be used as literal text in a search pattern.
  function esc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
  // hasPhrase(text, phrase): true if the (already normalized) text contains the phrase as whole words, not as part of a longer word.
  // The pattern requires a non letter/digit (or the start or end) on each side of the phrase.
  function hasPhrase(text, phrase) {
    var p = norm(phrase);
    if (!p) return false;
    return new RegExp("(^|[^a-z0-9])" + esc(p) + "([^a-z0-9]|$)").test(text);
  }

  /* ---------------- what the student's text refers to ---------------- */
  // parseMentions(question): finds which course items the student's text mentions. Returns { quiz, lab, assignment, exam } where the first three are
  // numbers (for example "quiz 3" or "week 3 quiz" gives quiz 3; "hw 2" gives assignment 2) and exam is "midterm" or "final". Missing items are null.
  function parseMentions(question) {
    var t = norm(question), m;
    var out = { quiz: null, lab: null, assignment: null, exam: null };
    // Two ways of writing a quiz: "quiz 3" / "quizzes #3", or "week 3 quiz". (\\b means a word boundary; \\d{1,2} means one or two digits.)
    if ((m = /\bquiz(?:zes)?\s*#?\s*(\d{1,2})\b/.exec(t)) || (m = /\bweek\s*(\d{1,2})\s*quiz\b/.exec(t))) out.quiz = parseInt(m[1], 10);
    if ((m = /\blab\s*#?\s*(\d{1,2})\b/.exec(t))) out.lab = parseInt(m[1], 10);
    if ((m = /\b(?:assignment|homework|hw)\s*#?\s*(\d{1,2})\b/.exec(t))) out.assignment = parseInt(m[1], 10);
    if (/\bmidterm\b/.test(t)) out.exam = "midterm";
    else if (/\bfinal exam\b|\bthe final\b/.test(t)) out.exam = "final";
    return out;
  }

  /* ---------------- reading this device ---------------- */
  // readJSON(storage, key): reads and parses a saved JSON value. Returns null if nothing is saved and undefined if storage failed (blocked or unreadable).
  function readJSON(storage, key) {
    try { var v = storage.getItem(key); return v ? JSON.parse(v) : null; } catch (e) { return undefined; }
  }
  // countAnswered(answers): counts the answers that are not empty (a non empty list for select-all questions, non blank text otherwise).
  function countAnswered(answers) {
    if (!answers || typeof answers !== "object") return 0;
    return Object.keys(answers).filter(function (k) {
      var v = answers[k]; return Array.isArray(v) ? v.length > 0 : String(v == null ? "" : v).trim() !== "";
    }).length;
  }

  // readState(storage, data) looks at what this browser has saved for the quizzes and labs (the quiz engine's attempts and the grades tracker).
  /* state = { storage: "ok"|"blocked", quizzes: [started quizzes and exams], labs: [every lab with a recorded flag] }.
     `data` is the course data the page was built with (quiz ids and labels, labs). */
  function readState(storage, data) {
    var state = { storage: "ok", quizzes: [], labs: [] };
    var blocked = false;
    // Probe the storage once: if reading fails, mark it blocked so the answers can explain it.
    try { if (!storage) blocked = true; else storage.getItem("ist420-probe"); } catch (e) { blocked = true; }
    if (blocked) { state.storage = "blocked"; }
    // Saved grades tracker data (null if storage is blocked; undefined means it failed while reading).
    var grades = blocked ? null : readJSON(storage, "ist420-grades-v1");
    if (grades === undefined) { state.storage = "blocked"; grades = null; }
    var attempts = grades && Array.isArray(grades.attempts) ? grades.attempts : [];
    var manual = grades && grades.manual && typeof grades.manual === "object" ? grades.manual : {};
    // For every quiz and exam in the course data, look for a saved attempt and describe it: how many answers are filled in, whether it was submitted and whether the grades tracker has recorded it.
    (data.quizzes || []).concat(data.exams || []).forEach(function (q) {
      var s = blocked ? null : readJSON(storage, "ist420-" + q.id + "-attempt-v2");
      if (s === undefined) { state.storage = "blocked"; return; }
      if (!s || typeof s !== "object" || !s.paper) return;
      // total = number of questions in the saved paper (or the course data's figure if missing).
      var total = Array.isArray(s.paper.items) ? s.paper.items.length : (q.total || 0);
      var mine = attempts.filter(function (a) { return a && a.id === q.id; });
      // at = finish time if submitted, else the start time, accepted only if it looks like a proper ISO timestamp.
      var at = typeof s.finishedAt === "string" ? s.finishedAt : (typeof s.startedAt === "string" ? s.startedAt : null);
      // recorded = true when the grades tracker has an attempt with the same finish time as the submitted quiz.
      var recorded = s.submitted ? mine.some(function (a) { return s.finishedAt && a.at === s.finishedAt; }) || (!s.finishedAt && mine.length > 0) : false;
      state.quizzes.push({ id: q.id, label: q.label, week: q.week || null, href: q.href, started: true, submitted: !!s.submitted,
        answered: Math.min(countAnswered(s.answers), total), total: total, attempts: mine.length, inGrades: recorded,
        at: at && ISO_RE.test(at) ? at : null });
    });
    // For labs, only whether a score has been entered on the Grades page.
    (data.labs || []).forEach(function (l) {
      state.labs.push({ id: l.id, label: l.label, recorded: !!manual[l.id] });
    });
    return state;
  }

  // buildSnapshot(state): the only data that can leave the device, and only when the student asks Claude and keeps the box ticked.
  // It is a whitelist: ids, counts, a submitted flag, a timestamp and a lab status. The "| 0" turns a value into a whole number (and missing values into 0).
  /* The only thing that ever leaves the device, and only if the student asks Claude and keeps the box ticked. */
  function buildSnapshot(state) {
    return {
      storage: state.storage === "blocked" ? "blocked" : "ok",
      quizzes: state.quizzes.map(function (q) {
        return { id: String(q.id), attempts: q.attempts | 0, answered: q.answered | 0, total: q.total | 0, submitted: !!q.submitted,
          at: typeof q.at === "string" && ISO_RE.test(q.at) ? q.at : null };
      }),
      labs: state.labs.map(function (l) { return { id: String(l.id), status: l.recorded ? "score entered" : "no score entered" }; })
    };
  }
  // snapshotLines(snapshot, data): turns a snapshot into short readable lines for the draft email, using the friendly item labels.
  function snapshotLines(snapshot, data) {
    var label = {};
    (data.quizzes || []).concat(data.exams || []).concat(data.labs || []).forEach(function (x) { label[x.id] = x.label; });
    var lines = [];
    if (snapshot.storage === "blocked") lines.push("Browser storage: blocked");
    snapshot.quizzes.forEach(function (q) {
      lines.push((label[q.id] || q.id) + ": " + q.answered + " of " + q.total + " answered, " + (q.submitted ? "submitted" : "not submitted") +
        ", " + q.attempts + " submitted attempt" + (q.attempts === 1 ? "" : "s") + " recorded");
    });
    var scored = snapshot.labs.filter(function (l) { return l.status === "score entered"; }).map(function (l) { return label[l.id] || l.id; });
    if (scored.length) lines.push("Labs with a score entered: " + scored.join(", "));
    if (!snapshot.quizzes.length) lines.push("No quiz attempts on this device");
    return lines;
  }

  /* ---------------- conditions (named, so rules stay data) ---------------- */
  // pickQuiz(state, mentions, pred): chooses one quiz from the saved ones that pass the test pred. A quiz the student named (by week) wins;
  // otherwise the most recent one (sorted newest first). Returns null if none qualifies.
  function pickQuiz(state, mentions, pred) {
    var list = state.quizzes.filter(pred);
    if (mentions.quiz != null) {
      var named = list.filter(function (q) { return q.week === mentions.quiz; });
      if (named.length) return named[0];
    }
    list.sort(function (a, b) { return (b.at || "") < (a.at || "") ? -1 : 1; });
    return list[0] || null;
  }
  // findItem(data, mentions): finds the course item (assignment, lab, exam or quiz) the student mentioned, checked in that order. Returns { kind, item } or null.
  function findItem(data, mentions) {
    var m;
    if (mentions.assignment != null && (m = (data.assignments || []).filter(function (a) { return a.n === mentions.assignment; })[0])) return { kind: "assignment", item: m };
    if (mentions.lab != null && (m = (data.labs || []).filter(function (l) { return l.n === mentions.lab; })[0])) return { kind: "lab", item: m };
    if (mentions.exam && (m = (data.exams || []).filter(function (e) { return e.id === mentions.exam; })[0])) return { kind: "exam", item: m };
    if (mentions.quiz != null && (m = (data.quizzes || []).filter(function (q) { return q.week === mentions.quiz; })[0])) return { kind: "quiz", item: m };
    return null;
  }
  // itemText(found, data): a sentence about the found item: when it is assigned and due, or the stored exam text. due(d) shows "in <final period>" for "finals", else "Week N".
  function itemText(found, data) {
    var it = found.item, c = data.course || {};
    function due(d) { return d === "finals" ? "in " + c.final_label : "Week " + d; }
    if (found.kind === "assignment") return it.label + " is assigned in Week " + it.assigned + " and due " + due(it.due) + ".";
    if (found.kind === "lab") return it.assigned === it.due ? it.label + " is assigned and due in Week " + it.assigned + "."
      : it.label + " is assigned in Week " + it.assigned + " and due Week " + it.due + ".";
    if (found.kind === "exam") return it.text;
    return it.label + " belongs to Week " + it.week + " and covers both lectures that week. " + ((data.policy || {}).quiz_late || "");
  }

  /* Each condition returns false, or an object of values the answer text can use. */
  // Each condition is a named test the rules can require. It gets a context { state, data, mentions } and returns false, or an object of values for the answer text.
  var CONDITIONS = {
    // The browser is blocking storage.
    storage_blocked: function (ctx) { return ctx.state.storage === "blocked" ? {} : false; },
    // Storage works but no quiz has been started on this device.
    nothing_started: function (ctx) { return ctx.state.storage !== "blocked" && !ctx.state.quizzes.length ? {} : false; },
    // A quiz that is not submitted and still has blank answers.
    unsubmitted_with_blanks: function (ctx) {
      var q = pickQuiz(ctx.state, ctx.mentions, function (x) { return !x.submitted && x.answered < x.total; });
      return q ? { quiz: q.label, quiz_href: q.href, blank: q.total - q.answered, total: q.total } : false;
    },
    // A quiz that is not submitted although every question has an answer.
    unsubmitted_all_answered: function (ctx) {
      var q = pickQuiz(ctx.state, ctx.mentions, function (x) { return !x.submitted && x.total > 0 && x.answered >= x.total; });
      return q ? { quiz: q.label, quiz_href: q.href, blank: 0, total: q.total } : false;
    },
    // A quiz that was submitted but has no entry in the grades tracker.
    submitted_not_in_grades: function (ctx) {
      var q = pickQuiz(ctx.state, ctx.mentions, function (x) { return x.submitted && !x.inGrades; });
      return q ? { quiz: q.label, quiz_href: q.href } : false;
    },
    // The student mentioned a specific assignment, lab, exam or quiz.
    mentions_item: function (ctx) {
      var f = findItem(ctx.data, ctx.mentions);
      return f ? { item_text: itemText(f, ctx.data) } : false;
    },
    // The student mentioned a lab number; supplies the lab's name, link and a note about related work.
    mentions_lab: function (ctx) {
      var lab = ctx.mentions.lab != null ? (ctx.data.labs || []).filter(function (l) { return l.n === ctx.mentions.lab; })[0] : null;
      if (!lab) return false;
      return { lab: lab.label, lab_href: lab.href, tied_to: lab.tied_to || "the lectures for that week",
        uses: lab.uses_assignment ? "The write-up also uses your own Assignment " + lab.uses_assignment + " work." : "" };
    }
  };

  // fill(template, vars): replaces each {name} in the template with the matching value from vars. If any value is missing returns null (so the rule is skipped).
  function fill(template, vars) {
    var missing = false;
    // The regex finds placeholders written like {name}: a brace, one or more word characters, a brace.
    var out = String(template).replace(/\{(\w+)\}/g, function (m, k) {
      if (vars[k] == null) { missing = true; return m; }
      return String(vars[k]);
    });
    return missing ? null : out;
  }

  /* ---------------- matching ---------------- */
  /* Returns every rule that applies, best first: { rule, answer, links, needs_instructor, hits }. */
  // matchRules(question, topic, state, data, rules): goes through every rule and keeps those that apply. A rule applies when at least one of its
  // keywords_any (if it has any) is present, all of its keywords_all are present, and all its required conditions pass.
  function matchRules(question, topic, state, data, rules) {
    var text = norm(question), mentions = parseMentions(question);
    var ctx = { state: state, data: data, mentions: mentions };
    var found = [];
    (rules || []).forEach(function (rule) {
      // hits = how many of the rule's "any" keywords appear in the question.
      var hits = (rule.keywords_any || []).filter(function (k) { return hasPhrase(text, k); }).length;
      if ((rule.keywords_any || []).length && !hits) return;
      if (!(rule.keywords_all || []).every(function (k) { return hasPhrase(text, k); })) return;
      // vars collects the values from the conditions; ok turns false as soon as one condition fails.
      var vars = {}, ok = true;
      (rule.requires || []).forEach(function (name) {
        if (!ok) return;
        var fn = CONDITIONS[name], r = fn ? fn(ctx) : false;
        if (!r) ok = false; else Object.keys(r).forEach(function (k) { vars[k] = r[k]; });
      });
      if (!ok) return;
      // helpful defaults when the student did not name a lab
      // run is the command shown for running a lab's tests; the default tells the student to use their lab number.
      if (vars.run == null) {
        var lab = mentions.lab != null ? (data.labs || []).filter(function (l) { return l.n === mentions.lab; })[0] : null;
        vars.run = lab && lab.run ? lab.run : "pytest labs/lab-NN/tests -v (use your lab's number)";
        if (lab && vars.lab == null) { vars.lab = lab.label; vars.lab_href = lab.href; }
      }
      // Fill the answer text and the link labels and addresses; a rule with a missing value is skipped.
      var answer = fill(rule.answer, vars);
      if (answer == null) return;
      var links = [];
      (rule.links || []).forEach(function (l) {
        var label = fill(l.label, vars), href = fill(l.href, vars);
        if (label != null && href != null) links.push({ label: label, href: href });
      });
      // A rule gets a small bonus when it belongs to the topic the student chose.
      var topicBonus = (rule.topics || []).indexOf(topic) >= 0 ? 1 : 0;
      found.push({ rule: rule, id: rule.id, answer: answer, links: links, needs_instructor: !!rule.needs_instructor,
        // Score = rule priority times 10, plus keyword hits, plus the topic bonus; the highest score is the best match.
        hits: hits, score: (rule.priority || 0) * 10 + hits + topicBonus });
    });
    found.sort(function (a, b) { return b.score - a.score; });
    return found;
  }

  // STOP: very common words ignored when comparing a question with the FAQ.
  var STOP = "the a an and or but is are was were to of in on for it my me i do does did not no can how what why when where with this that have has be at as if so by from".split(" ");
  // tokens(s): splits text into lower case words longer than 2 letters, without the stop words.
  function tokens(s) { return norm(s).split(/[^a-z0-9']+/).filter(function (w) { return w.length > 2 && STOP.indexOf(w) < 0; }); }

  // searchFaq(question, topic, faq, limit): scores each FAQ entry against the question and returns the best ones (default 3).
  // A keyword phrase found in the question is worth 3 points, each shared word 1 point, and a matching topic 1 point.
  // Only entries scoring 3 or more are returned.
  function searchFaq(question, topic, faq, limit) {
    var text = norm(question), toks = tokens(question);
    var scored = (faq || []).map(function (f) {
      var s = 0;
      (f.keywords || []).forEach(function (k) { if (hasPhrase(text, k)) s += 3; });
      var pool = tokens(f.q).concat(tokens((f.keywords || []).join(" ")));
      toks.forEach(function (t) { if (pool.indexOf(t) >= 0) s += 1; });
      if (f.topic === topic) s += 1;
      return { faq: f, score: s };
    // Keep only reasonably good matches (score of at least 3).
    }).filter(function (x) { return x.score >= 3; });
    scored.sort(function (a, b) { return b.score - a.score; });
    return scored.slice(0, limit || 3).map(function (x) { return x.faq; });
  }

  // FALLBACK: what is shown when nothing matches.
  var FALLBACK = "I don't have a specific answer to that from the course rules and what is saved on this device. You can look through the common problems below, " +
    "ask Claude for more detail if that is switched on, or use the Draft a message button to write to your instructor.";

  /* The Tier 1 answer: the best rule if one applies, else the closest FAQ entries, else an honest "I don't know". */
  // answer(...): the Tier 1 reply. Returns { source: "rule" | "faq" | "none", id, answer, links, needs_instructor, related }.
  function answer(question, topic, state, data, rules, faq) {
    var matches = matchRules(question, topic, state, data, rules);
    var related = searchFaq(question, topic, faq, 3);
    if (matches.length) {
      var best = matches[0];
      related = related.filter(function (f) { return f.id !== best.id; });
      return { source: "rule", id: best.id, answer: best.answer, links: best.links, needs_instructor: best.needs_instructor, related: related };
    }
    if (related.length) {
      var f = related[0];
      return { source: "faq", id: f.id, answer: f.a, links: f.links || [], needs_instructor: false, related: related.slice(1) };
    }
    return { source: "none", id: null, answer: FALLBACK, links: [], needs_instructor: true, related: [] };
  }

  /* ---------------- the draft message to the instructor (never sent by this site) ---------------- */
  // draftMessage(question, topic, snapshot, data): builds an email subject and body for the student to send to the instructor. Returns { subject, body }.
  // The snapshot lines are included only if a snapshot is given. Nothing is sent from here.
  function draftMessage(question, topic, snapshot, data) {
    var lines = snapshot ? snapshotLines(snapshot, data) : [];
    var subject = ((data.course || {}).code || "Course") + ": question about " + (TOPICS[topic] || TOPICS.other).toLowerCase();
    var body = "Hello,\n\nI have a question about " + (TOPICS[topic] || TOPICS.other).toLowerCase() + ".\n\nMy question:\n" + String(question).trim() + "\n\n" +
      (lines.length ? "What I see on my device (no answers or personal details included):\n- " + lines.join("\n- ") + "\n\n" : "") +
      "Thank you,\n[your name]";
    return { subject: subject, body: body };
  }

  // The public API.
  return { TOPICS: TOPICS, norm: norm, parseMentions: parseMentions, readState: readState, buildSnapshot: buildSnapshot, snapshotLines: snapshotLines,
    matchRules: matchRules, searchFaq: searchFaq, answer: answer, draftMessage: draftMessage, fill: fill, FALLBACK: FALLBACK };
});
