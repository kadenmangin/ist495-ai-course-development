/* IST 420 course site — client-side rubric-to-score mapping tool.
   A page sets `window.RUBRIC = {...}` (built by scripts/site/build_pages.py
   directly from that assignment's own "## Grading rubric" markdown table —
   this widget never hand-duplicates rubric text) before loading this script.
   Renders one level-picker per criterion and a live estimated total. */
// How it works: the page supplies the rubric data in window.RUBRIC and an empty element with id "rubricroot". Each criterion gets a row of buttons
// (one per performance level). The student's choices are saved in this browser, the estimated total is recalculated on every click, and
// the estimate can optionally be copied into the grades tracker. Nothing is sent over the network.
(function () {
  "use strict";

  // The rubric data supplied by the page; if it is absent the page has no rubric tool, so do nothing.
  var RUBRIC = window.RUBRIC;
  if (!RUBRIC) { return; }
  // The container the tool is drawn into.
  var root = document.getElementById("rubricroot");
  if (!root) { return; }

  // The localStorage key for this assignment's choices (each assignment has its own).
  var LS_KEY = "ist420-rubric-" + RUBRIC.id + "-v1";
  // SCALE: the performance levels for normal criteria, and how much of the criterion's points each earns.
  var SCALE = RUBRIC.scale; // [{key,label,fraction}, ...] highest fraction first
  // PENALTY_SCALE: the same idea for penalty criteria such as Professionalism, where the fraction is the share of the maximum penalty taken off.
  var PENALTY_SCALE = RUBRIC.penaltyScale; // [{key,label,fraction}, ...] fraction of max penalty deducted

  // esc(s): makes any value safe to put into HTML by escaping & < > " '. Null or undefined become an empty string.
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  // load(): reads the saved choices from localStorage, or an empty object if there are none or storage is blocked.
  function load() {
    try { var v = localStorage.getItem(LS_KEY); return v ? JSON.parse(v) : {}; } catch (e) { return {}; }
  }
  // save(state): stores the choices in localStorage; failures (blocked storage) are ignored.
  function save(state) {
    try { localStorage.setItem(LS_KEY, JSON.stringify(state)); } catch (e) {}
  }

  // state: the student's current choices, keyed by criterion id.
  var state = load(); // {criterionId: levelKey}

  // pointsFor(criterion, levelKey): the points a chosen level is worth, rounded to one decimal (the factor 10 does this). Penalty criteria return a negative number.
  // Returns 0 when nothing (or an unknown level) is chosen.
  function pointsFor(criterion, levelKey) {
    if (!levelKey) return 0;
    if (criterion.penalty) {
      var pl = PENALTY_SCALE.filter(function (s) { return s.key === levelKey; })[0];
      if (!pl) return 0;
      return -Math.round(criterion.points * pl.fraction * 10) / 10;
    }
    var sl = SCALE.filter(function (s) { return s.key === levelKey; })[0];
    if (!sl) return 0;
    return Math.round(criterion.points * sl.fraction * 10) / 10;
  }

  // fmt(n): formats a number rounded to one decimal place, as text.
  function fmt(n) { return (Math.round(n * 10) / 10).toString(); }

  // render(): redraws the whole tool from the current state, then reconnects the button handlers. Called at start and after each change.
  function render() {
    // Penalty criteria use their own scale; all others use the normal one.
    var scaleForCriterion = function (c) { return c.penalty ? PENALTY_SCALE : SCALE; };
    // html is built up as text: first the explanatory note, then one block per criterion, then the total and the buttons.
    var html =
      '<div class="rubricbox">' +
      '<div class="rubric-note">This tool estimates a score by mapping each performance ' +
      'level to a fixed share of that criterion’s points (' +
      SCALE.map(function (s) { return esc(s.label) + " = " + Math.round(s.fraction * 100) + "%"; }).join(", ") +
      ' of the criterion; a flagged issue on the Professionalism row instead subtracts a share of its ' +
      'max penalty). Your instructor’s actual grade may reflect judgment this fixed mapping can’t ' +
      'capture — use it to self-assess before submitting, not as a guaranteed grade.</div>';

    // One block per criterion, with a button for each performance level; the chosen one is highlighted.
    RUBRIC.criteria.forEach(function (c) {
      var chosen = state[c.id];
      html += '<div class="rcrit" id="rc-' + c.id + '">' +
        '<div class="rcrit-top"><span class="rcrit-name">' + esc(c.name) + '</span>' +
        '<span class="rcrit-pts">' + (c.penalty ? "−" : "") + c.points + ' pt' + (c.points === 1 ? "" : "s") +
        (c.penalty ? " max penalty" : "") + '</span></div>' +
        '<div class="rlevels" role="group" aria-label="Performance level for ' + esc(c.name) + '">';
      scaleForCriterion(c).forEach(function (lvl) {
        var text = c.levels[lvl.key] || "";
        var isChosen = chosen === lvl.key;
        html += '<button type="button" class="rlevel' + (isChosen ? " chosen" : "") + '" ' +
          'data-crit="' + c.id + '" data-level="' + lvl.key + '">' +
          '<span class="rlevel-label">' + esc(lvl.label) + '</span>' +
          '<span class="rlevel-text">' + esc(text) + '</span></button>';
      });
      html += '</div></div>';
    });

    // The total area, the "Clear" button and (only when the grades tracker is loaded) the "Save estimate" button.
    html +=
      '<div class="rtotal" id="rtotal"></div>' +
      '<div class="ractions"><button type="button" class="ghost" id="rresetbtn">Clear my scoring</button>' +
      (window.IST420Grades ? ' <button type="button" class="ghost" id="rsavebtn">Save estimate to Grades tracker</button> <span class="rsaved" id="rsaved" role="status" aria-live="polite"></span>' : "") +
      '</div>' +
      '</div>';
    // Put the HTML on the page, then attach click handlers.
    root.innerHTML = html;

    // Clicking a level selects it; clicking the same level again deselects it. The choice is saved and the page redrawn.
    root.querySelectorAll(".rlevel").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var cid = btn.getAttribute("data-crit");
        var lvl = btn.getAttribute("data-level");
        state[cid] = (state[cid] === lvl) ? null : lvl; // click again to deselect
        save(state);
        render();
      });
    });
    // Clear button: forget every choice.
    var resetBtn = document.getElementById("rresetbtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        state = {};
        save(state);
        render();
      });
    }
    // Save button: add the estimate to the grades tracker as a manual score marked "rubric-estimate".
    var saveBtn = document.getElementById("rsavebtn");
    if (saveBtn) {
      saveBtn.addEventListener("click", function () {
        // Add up the points of scored criteria; require at least one before saving.
        var total = 0, scored = 0;
        RUBRIC.criteria.forEach(function (c) { if (state[c.id]) { scored++; total += pointsFor(c, state[c.id]); } });
        // Keep the total within 0 and the rubric's total points (penalties could otherwise push it below zero).
        total = Math.max(0, Math.min(RUBRIC.totalPoints, total));
        var out = document.getElementById("rsaved");
        if (!scored) { if (out) out.textContent = "Score at least one criterion first."; return; }
        // The grades tracker may be missing or storage may be blocked, so failures are reported to the student instead of thrown.
        try {
          var GR = window.IST420Grades, st = GR.load(localStorage);
          GR.setManual(st, RUBRIC.id, { score: total, max: RUBRIC.totalPoints, source: "rubric-estimate", at: new Date().toISOString() });
          var ok = GR.save(localStorage, st);
          if (out) out.textContent = ok ? "Saved " + fmt(total) + " / " + RUBRIC.totalPoints + " to the Grades tracker (an estimate, not your grade)." : "This browser blocks storage, so it could not be saved.";
        } catch (e) { if (out) out.textContent = "This browser blocks storage, so it could not be saved."; }
      });
    }
    renderTotal();
  }

  // renderTotal(): recalculates and shows the estimated total and how many criteria have been scored.
  function renderTotal() {
    var total = 0, scored = 0;
    RUBRIC.criteria.forEach(function (c) {
      if (state[c.id]) { scored++; total += pointsFor(c, state[c.id]); }
    });
    total = Math.max(0, Math.min(RUBRIC.totalPoints, total));
    var el = document.getElementById("rtotal");
    if (!el) return;
    el.innerHTML =
      '<span class="rtotal-score">' + fmt(total) + ' <small>/ ' + RUBRIC.totalPoints + ' estimated</small></span>' +
      '<span class="rtotal-meta">' + scored + ' of ' + RUBRIC.criteria.length + ' criteria scored</span>';
  }

  render();
})();
