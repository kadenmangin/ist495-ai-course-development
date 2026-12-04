/* Troubleshooting page: the form, the Tier 1 answer, the optional Claude card, feedback and the instructor draft.
   Logic lives in troubleshoot.js (tested under Node). Offline by default: nothing is sent anywhere unless the student presses
   // How it works: the page supplies window.IST420_TS (the troubleshooting data, rules, FAQ and optional config) and a form with the element ids used below.
   // This script shows a live preview of exactly what would be sent, answers the student's question locally using troubleshoot.js,
   // and only if a helper URL is configured offers an extra "Ask Claude" button. It can also prepare an email draft for the instructor (never sends it).
   "Ask Claude for more detail" AND docs/config.json names a helper URL. */
(function () {
  "use strict";
  // T = the logic library (troubleshoot.js); TS = the page's data. If either is missing there is nothing to do.
  var T = window.IST420Troubleshoot, TS = window.IST420_TS;
  if (!T || !TS) return;
  // DATA, RULES and FAQ come from the page's data object.
  var DATA = TS.data, RULES = TS.rules, FAQ = TS.faq;
  // Optional address of the Claude helper service from the site config. Empty means the Claude button is not offered.
  var API = String((TS.config || {}).troubleshootApiUrl || "").trim();
  // Longest question allowed, in characters (shown as the counter).
  var MAXQ = 1000;

  // $(id): short helper that returns the page element with that id.
  var $ = function (id) { return document.getElementById(id); };
  // The form, topic menu, question box, character counter and the "include my progress" checkbox.
  var form = $("ts-form"), topicSel = $("ts-topic"), qEl = $("ts-question"), countEl = $("ts-count"), inc = $("ts-include");
  // The box that previews the data to be sent, the status line, the results area and the "Ask Claude" button.
  var sentEl = $("ts-sent-body"), statusEl = $("ts-status"), results = $("ts-results"), askBtn = $("ts-ask");
  // storage is the browser's localStorage if it is available; otherwise it stays null and the page still works with the course rules alone.
  var storage = null;
  try { storage = window.localStorage; storage.getItem("ist420-probe"); } catch (e) { /* blocked: Tier 1 still works */ }

  // esc(s): makes any value safe to put into HTML by escaping & < > " '. Null or undefined become an empty string.
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  // safeHref(h): true only for simple relative links (letters, digits, / . _ - and an optional #anchor). It rejects addresses starting with // or a scheme such as javascript:.
  function safeHref(h) { return typeof h === "string" && /^(?!\/\/)[a-z0-9][a-z0-9\/._-]*(#[\w-]+)?$/i.test(h); }

  /* ---------------- what would be sent ---------------- */
  // snapshot(): a small summary of the student's progress read from this browser (no personal details), used for the preview, the answer and the draft.
  function snapshot() { return T.buildSnapshot(T.readState(storage, DATA)); }
  // payload(): exactly what would be sent to the helper: the question, the topic and, if the box is ticked, the progress snapshot.
  function payload() {
    return { question: qEl.value.trim(), topic: topicSel.value, snapshot: inc.checked ? snapshot() : null };
  }
  // refreshSent(): updates the character counter and the preview of what would be sent. Runs whenever the form changes.
  function refreshSent() {
    countEl.textContent = qEl.value.length + " / " + MAXQ;
    sentEl.textContent = JSON.stringify(payload(), null, 2);
  }

  /* ---------------- rendering ---------------- */
  // linksHtml(links): builds a list of links, keeping only entries that have a text label and a safe relative address. Returns an empty string if none.
  function linksHtml(links) {
    var ok = (links || []).filter(function (l) { return l && typeof l.label === "string" && safeHref(l.href); });
    return ok.length ? '<ul class="ts-links">' + ok.map(function (l) { return '<li><a href="' + esc(l.href) + '">' + esc(l.label) + "</a></li>"; }).join("") + "</ul>" : "";
  }
  // card(cls, title, answer, links, extra): builds one answer card (a section with a heading, the answer text, its links and any extra HTML).
  function card(cls, title, answer, links, extra) {
    return '<section class="ts-card ' + cls + '" aria-label="' + esc(title) + '"><h2>' + esc(title) + '</h2><p class="ts-answer">' + esc(answer) + "</p>" + linksHtml(links) + (extra || "") + "</section>";
  }
  // feedbackHtml(id): the "Did this help? Yes / No" buttons for the answer with this id.
  function feedbackHtml(id) {
    return '<div class="ts-feedback" data-id="' + esc(id) + '"><span>Did this help?</span> <button type="button" data-v="yes">Yes</button> <button type="button" data-v="no">No</button>' +
      '<span class="ts-thanks" role="status" aria-live="polite"></span></div>';
  }
  // saveFeedback(id, helpful): stores the student's Yes/No answer in this browser only (keeping the newest 200). Returns true if saved, false if storage is blocked.
  function saveFeedback(id, helpful) {
    try {
      var list = JSON.parse((storage && storage.getItem("ist420-troubleshoot-helpful-v1")) || "[]");
      list.push({ id: id, helpful: helpful, at: new Date().toISOString() });
      storage.setItem("ist420-troubleshoot-helpful-v1", JSON.stringify(list.slice(-200)));
      return true;
    } catch (e) { return false; }
  }

  // The last question asked, kept so the Claude request and the draft message can use it.
  var last = null;  // the last question asked, for the Claude call and the draft
  // showAnswer(): the main action. Reads the question, finds an answer from the course rules, and draws the answer card with related questions, feedback buttons and action buttons.
  function showAnswer() {
    var q = qEl.value.trim();
    // Do nothing but ask for text if the question is empty.
    if (!q) { statusEl.textContent = "Type a question first."; qEl.focus(); return; }
    statusEl.textContent = "";
    var state = T.readState(storage, DATA);
    // res is the answer found by the rules: its text, links, related FAQ entries and whether it needs the instructor.
    var res = T.answer(q, topicSel.value, state, DATA, RULES, FAQ);
    last = { question: q, topic: topicSel.value, res: res };
    // Related FAQ entries become links to the matching questions further down the page.
    var related = res.related.length ? '<div class="ts-related"><h3>Related</h3><ul>' + res.related.map(function (f) {
      return '<li><a href="#' + esc(f.id) + '" data-faq="' + esc(f.id) + '">' + esc(f.q) + "</a></li>"; }).join("") + "</ul></div>" : "";
    // The action buttons: "Ask Claude" appears only when a helper address is configured; the draft button is always there.
    var actions = '<div class="ts-actions2">' + (API ? '<button type="button" id="ts-claude" class="ghost">Ask Claude for more detail</button>' : "") +
      '<button type="button" id="ts-draft" class="ghost">Draft a message to my instructor</button></div>' +
      (res.needs_instructor ? '<p class="ts-note">This one is for your instructor to decide. The draft button prepares a note you can send yourself.</p>' : "");
    // Put everything on the page and move keyboard focus to the new card.
    results.innerHTML = card("ts-local", "Answer from the course rules", res.answer, res.links, related + feedbackHtml(res.id || "none") + actions) + '<div id="ts-claude-slot"></div><div id="ts-draft-slot"></div>';
    var c = results.firstElementChild; c.setAttribute("tabindex", "-1"); c.focus();
    wire();
  }

  /* ---------------- Tier 2: Claude, only when asked ---------------- */
  // askClaude(): sends the question (and the optional snapshot shown in the preview) to the configured helper and shows its reply in a second card.
  // Only runs when the student presses the button.
  function askClaude() {
    var slot = $("ts-claude-slot"), btn = $("ts-claude");
    var body = payload();
    btn.disabled = true; btn.textContent = "Asking…";
    slot.innerHTML = '<p class="ts-loading" role="status">Asking Claude…</p>';
    // Give up after 30000 ms (30 seconds). AbortController may be missing in very old browsers.
    var ctl = window.AbortController ? new AbortController() : null, timer = setTimeout(function () { if (ctl) ctl.abort(); }, 30000);
    fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body), signal: ctl ? ctl.signal : undefined })
      // Read the reply as JSON (null if invalid) together with whether the request succeeded.
      .then(function (r) { return r.json().catch(function () { return null; }).then(function (d) { return { ok: r.ok, d: d }; }); })
      .then(function (r) {
        // Check the reply has the expected shape before showing it.
        if (!r.ok) throw new Error((r.d && r.d.message) || "The helper service is not available right now.");
        if (!r.d || typeof r.d.answer !== "string") throw new Error("The helper service sent something unexpected.");
        var extra = (r.d.needs_instructor ? '<p class="ts-note">Claude suggests checking with your instructor on this one. The draft button prepares a note.</p>' : "") + feedbackHtml("claude");
        slot.innerHTML = card("ts-claude-card", "Claude", r.d.answer, r.d.links, extra);
        wire();
      })
      // If anything fails, show a gentle message; low level network errors are not shown in detail.
      .catch(function (e) {
        slot.innerHTML = '<p class="ts-note ts-error" role="alert">I could not reach Claude just now' + (e && e.message && !/abort|fetch|network/i.test(e.message) ? " (" + esc(e.message) + ")" : "") +
          ". The answer above still applies. You can try again in a minute, or draft a message to your instructor.</p>";
      })
      // Always stop the timeout and re-enable the button, whatever happened.
      .then(function () { clearTimeout(timer); btn.disabled = false; btn.textContent = "Ask Claude for more detail"; });
  }

  /* ---------------- draft message ---------------- */
  // showDraft(): builds an editable message to the instructor from the question and the optional snapshot. Nothing is sent: the student can copy it
  // or open it in their own email app through a mailto link.
  function showDraft() {
    var l = last, snap = inc.checked ? snapshot() : null;
    var d = T.draftMessage(l.question, l.topic, snap, DATA);
    // Fill the draft area; the mail link carries the subject and body, URL encoded.
    $("ts-draft-slot").innerHTML = '<section class="ts-card ts-draftcard" aria-label="Draft message"><h2>Draft message to your instructor</h2>' +
      "<p>This is only a draft. Nothing is sent from this site: copy it or open it in your email app, add your name, and send it yourself.</p>" +
      '<label for="ts-draft-text" class="sr-only">Draft message</label><textarea id="ts-draft-text" rows="10">' + esc(d.body) + "</textarea>" +
      '<div class="ts-actions2"><button type="button" id="ts-copy" class="ghost">Copy draft</button> <a id="ts-mail" class="btnlink" href="mailto:?subject=' +
      encodeURIComponent(d.subject) + "&body=" + encodeURIComponent(d.body) + '">Open in my email app</a><span id="ts-copied" class="ts-thanks" role="status" aria-live="polite"></span></div></section>';
    // Copy button: use the clipboard API, with the old select-and-copy command as a fallback.
    $("ts-copy").addEventListener("click", function () {
      var ta = $("ts-draft-text");
      var done = function () { $("ts-copied").textContent = "Copied."; };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(ta.value).then(done, function () { ta.select(); document.execCommand("copy"); done(); });
      else { ta.select(); try { document.execCommand("copy"); done(); } catch (e) { $("ts-copied").textContent = "Select the text and copy it."; } }
    });
    // If the student edits the draft, keep the email link in step with the new text.
    $("ts-draft-text").addEventListener("input", function () {
      $("ts-mail").setAttribute("href", "mailto:?subject=" + encodeURIComponent(d.subject) + "&body=" + encodeURIComponent(this.value));
    });
    $("ts-draft-text").focus();
  }

  // wire(): attaches handlers to the buttons and links created by the latest render. The __wired flag stops the same element getting a handler twice.
  function wire() {
    // Yes / No feedback buttons: save the answer and disable both buttons.
    Array.prototype.forEach.call(results.querySelectorAll(".ts-feedback button"), function (b) {
      if (b.__wired) return; b.__wired = true;
      b.addEventListener("click", function () {
        var box = b.closest(".ts-feedback");
        var ok = saveFeedback(box.getAttribute("data-id"), b.getAttribute("data-v") === "yes");
        box.querySelector(".ts-thanks").textContent = ok ? "Thanks. Saved on this device only." : "Thanks.";
        Array.prototype.forEach.call(box.querySelectorAll("button"), function (x) { x.disabled = true; });
      });
    });
    // The Claude and Draft buttons.
    var claude = $("ts-claude"); if (claude && !claude.__wired) { claude.__wired = true; claude.addEventListener("click", askClaude); }
    var draft = $("ts-draft"); if (draft && !draft.__wired) { draft.__wired = true; draft.addEventListener("click", showDraft); }
    // A "related" link opens and scrolls to the matching FAQ entry on the page instead of just jumping.
    Array.prototype.forEach.call(results.querySelectorAll("a[data-faq]"), function (a) {
      if (a.__wired) return; a.__wired = true;
      a.addEventListener("click", function (e) {
        var d = document.getElementById(a.getAttribute("data-faq"));
        if (d) { e.preventDefault(); d.open = true; d.scrollIntoView({ block: "center" }); d.querySelector("summary").focus(); }
      });
    });
  }

  // Keep the preview up to date as the student types or changes options.
  qEl.addEventListener("input", refreshSent);
  topicSel.addEventListener("change", refreshSent);
  inc.addEventListener("change", refreshSent);
  // Ctrl+Enter (or Cmd+Enter on a Mac) submits from the question box.
  qEl.addEventListener("keydown", function (e) { if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); showAnswer(); } });
  // Pressing the Ask button submits the form without reloading the page.
  form.addEventListener("submit", function (e) { e.preventDefault(); showAnswer(); });
  // Show the starting preview.
  refreshSent();
})();
