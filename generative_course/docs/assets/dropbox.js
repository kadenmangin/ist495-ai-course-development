/* Assignment and lab drop box. A page sets window.DROPBOX = {itemId, title, max} and has <div id="dropboxroot">.
   Sends one file to the site's own POST /api/submit (server/submit.py); nothing else leaves the page, and nothing is sent
   until the student presses Submit. Remembers the name and PSU email and a short receipt list on this device only. */
// How it works, step by step:
// 1. The page defines window.DROPBOX (which assignment or lab this is) and provides an empty element with id "dropboxroot".
// 2. This script builds the upload form inside that element.
// 3. On Submit it checks the name, PSU email, file type and file size in the browser, reads the file, and POSTs it as JSON
//    (file contents base64 encoded) to the site's submission endpoint.
// 4. The server replies with a receipt number (and sometimes a provisional AI score), which is shown on the page and saved locally.
// (This whole file is wrapped in an immediately invoked function so its variables stay private to this page.)
(function () {
  "use strict";
  // CFG is the page's settings object and root is the empty container the form is drawn into. If either is missing, this page has no drop box, so do nothing.
  var CFG = window.DROPBOX, root = document.getElementById("dropboxroot");
  if (!CFG || !root) return;
  // KEY is the localStorage key for the saved name, email and receipts. MAX is the biggest file allowed: 3 MB in bytes (3 * 1024 * 1024).
  var KEY = "ist420-submissions-v1", MAX = 3 * 1024 * 1024;
  // File extensions the drop box accepts. The same list builds the file picker filter and the message shown to students.
  var EXT = ["pdf", "docx", "txt", "md", "py", "ipynb", "zip", "png", "jpg", "jpeg"];
  // Optional site-wide config: lets a deployment point the upload at a different server address.
  var SITE = (window.IST420_CONFIG || {}).submitApiUrl;
  // The address the file is sent to. Defaults to the site's own /api/submit when no config is present.
  var API = String(SITE || "/api/submit");

  // esc(s): turns any value into text that is safe to put inside HTML by replacing & < > " ' with their entity codes. Returns a string.
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  // load(): reads the saved name/email/receipts object from localStorage. Returns a fresh empty object if nothing is saved or storage is unavailable.
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || { who: {}, receipts: [] }; } catch (e) { return { who: {}, receipts: [] }; } }
  // save(st): writes the saved-state object back to localStorage. Silently ignores failures such as blocked storage.
  function save(st) { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { /* storage blocked: the page still works */ } }
  // st holds the remembered student details (who) and the list of receipts for this device.
  var st = load();

  // Draw the form into the page. The consent checkbox and the 3 MB / file type hints are part of the text students see.
  root.innerHTML =
    '<form id="dbform" novalidate>' +
    '<label>Full name<input type="text" id="dbname" autocomplete="name" maxlength="80" required></label>' +
    '<label>PSU email<input type="email" id="dbemail" autocomplete="email" maxlength="120" placeholder="abc1234@psu.edu" required><span class="dbhint">Must end in psu.edu.</span></label>' +
    '<label>Your file<input type="file" id="dbfile" accept=".' + EXT.join(",.") + '" required><span class="dbhint">One file, up to 3 MB: ' + EXT.join(", ") + '. Zip several files together.</span></label>' +
    '<label>Note to your instructor (optional)<textarea id="dbnotes" rows="2" maxlength="1000"></textarea></label>' +
    '<label class="dbconsent"><input type="checkbox" id="dbok"><span>I understand my file is emailed to my instructor, kept in a course folder and may be scored by an AI assistant. The AI score is provisional; my instructor’s grade is the official one.</span></label>' +
    '<button type="submit" class="dbsend" id="dbsend">Submit ' + esc(CFG.title) + '</button>' +
    '</form><div id="dbout" role="status" aria-live="polite"></div><div class="dbhist" id="dbhist"></div>';

  // f(id): short helper that returns the page element with the given id.
  var f = function (id) { return document.getElementById(id); };
  // If the student has submitted before on this device, pre-fill their name and email.
  if (st.who && st.who.name) { f("dbname").value = st.who.name; f("dbemail").value = st.who.email || ""; }

  // history(): shows the receipts saved for THIS assignment (matched by item id) under the form, or clears the area if there are none.
  function history() {
    var mine = (st.receipts || []).filter(function (r) { return r.item === CFG.itemId; });
    f("dbhist").innerHTML = mine.length ? "Your submissions on this device: " + mine.map(function (r) {
      return esc(r.filename) + " (" + esc(r.receipt) + ", " + esc(r.when) + ")"; }).join("; ") : "";
  }
  history();

  // show(cls, html): puts a status message in the output area. cls is a CSS class ("ok", "err" or empty) and html is already-safe markup.
  function show(cls, html) { f("dbout").innerHTML = '<div class="dbmsg ' + cls + '">' + html + "</div>"; }

  // render(res): shows the server's reply after a successful upload. res holds the receipt, filename, whether it was emailed, and optionally an AI score.
  function render(res) {
    var html = "<strong>Received.</strong> Receipt <code>" + esc(res.receipt) + "</code> for " + esc(res.filename) + ". Keep this number." +
      (res.emailed ? " It was emailed to your instructor." : " Your instructor will see it in the course folder.");
    if (res.aiNote && !res.ai) html += "<br>" + esc(res.aiNote);
    show("ok", html);
    // If the server returned a provisional AI score, show a small table with one row per grading criterion.
    if (res.ai) {
      var a = res.ai, rows = a.criteria.map(function (c) {
        // Each table row: criterion name, points earned over points possible (penalties are shown with a minus sign), and the AI's comment.
        return "<tr><td>" + esc(c.name) + "</td><td>" + (c.penalty ? "−" : "") + Math.abs(c.points) + " / " + c.max + "</td><td>" + esc(c.comment) + "</td></tr>"; }).join("");
      f("dbout").insertAdjacentHTML("beforeend",
        '<div class="dbai"><span class="dbscore">' + a.score + " / " + a.max + '</span><span class="dbprov">' + esc(a.label) + " · " + esc(a.confidence) + " confidence</span>" +
        "<table><thead><tr><th>Criterion</th><th>Points</th><th>Comment</th></tr></thead><tbody>" + rows + "</tbody></table>" +
        "<p>" + esc(a.feedback) + "</p><p class=\"dbhint\">" + esc(a.note) + "</p></div>");
      // Also record the AI score in the grades tracker (grades-core.js) for assignments, so the grades page can show it. Labs are not recorded.
      try {
        var GR = window.IST420Grades;
        // Only assignment items (ids starting with "assignment-") are copied into the tracker, and only if the tracker script is loaded on this page.
        if (GR && /^assignment-/.test(CFG.itemId)) {
          var g = GR.load(localStorage);
          // The score is stored as "ai-provisional" because the instructor's grade in Canvas is the official one.
          GR.setManual(g, CFG.itemId, { score: a.score, max: a.max, source: "ai-provisional", at: new Date().toISOString() });
        }
      } catch (e) { /* the grades tracker is optional */ }
    }
  }

  // b64(buf): converts the file's raw bytes (an ArrayBuffer) to a base64 string so it can travel inside JSON.
  // It works in 0x8000 (32768) byte chunks because passing a very large array to String.fromCharCode at once can overflow the call stack.
  function b64(buf) {
    var bytes = new Uint8Array(buf), s = "", chunk = 0x8000;
    for (var i = 0; i < bytes.length; i += chunk) s += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    return btoa(s);
  }

  // Runs when the student presses Submit. Every check below stops early and shows a message if something is wrong.
  f("dbform").addEventListener("submit", function (ev) {
    ev.preventDefault();
    var name = f("dbname").value.trim(), email = f("dbemail").value.trim().toLowerCase(), file = f("dbfile").files[0];
    // Name must be at least 2 characters.
    if (name.length < 2) return show("err", "Enter your full name.");
    // Email must look like name@something.psu.edu: no spaces or extra @ before the @, then any number of subdomains, then psu.edu (case ignored).
    if (!/^[^@\s]+@([A-Za-z0-9-]+\.)*psu\.edu$/i.test(email)) return show("err", "Use your PSU email (it must end in psu.edu).");
    if (!file) return show("err", "Choose the file to submit.");
    // Take the text after the last dot of the file name as the extension (empty if there is none).
    var ext = (file.name.split(".").pop() || "").toLowerCase();
    if (EXT.indexOf(ext) < 0) return show("err", "That file type is not accepted. Use: " + EXT.join(", ") + ".");
    // Reject files over the size limit; the message reports sizes in KB (bytes divided by 1024).
    if (file.size > MAX) return show("err", "That file is " + Math.round(file.size / 1024) + " KB. The limit is " + (MAX / 1024) + " KB; zip it smaller or send fewer files.");
    if (!f("dbok").checked) return show("err", "Tick the box to confirm you understand where your file goes.");
    // Disable the button while sending so the student cannot double submit.
    var btn = f("dbsend"); btn.disabled = true; show("", "Sending… AI scoring can take up to a minute.");
    var rd = new FileReader();
    rd.onerror = function () { btn.disabled = false; show("err", "That file could not be read. Please choose it again."); };
    // Runs once the browser has finished reading the file into memory; now build the request and send it.
    rd.onload = function () {
      // The request body: which item, who sent it, an optional note, the original file name and the file contents in base64.
      var body = JSON.stringify({ itemId: CFG.itemId, name: name, email: email, notes: f("dbnotes").value, filename: file.name, contentBase64: b64(rd.result) });
      fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: body })
        // Parse the server's JSON reply and keep the HTTP status flag (ok) alongside it.
        .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
        .then(function (x) {
          btn.disabled = false;
          if (!x.ok) return show("err", esc((x.j && x.j.message) || "The upload failed. Please try again."));
          st.who = { name: name, email: email };
          // Remember the name and email and add this receipt to the saved list, keeping only the newest 40 receipts.
          st.receipts = (st.receipts || []).concat([{ item: CFG.itemId, receipt: x.j.receipt, filename: x.j.filename, when: new Date().toLocaleString() }]).slice(-40);
          save(st); history(); render(x.j);
        })
        // Network failure (offline, server down): nothing was sent, so tell the student and re-enable the button.
        .catch(function () { btn.disabled = false; show("err", "Could not reach the server. Your file was not sent. Check your connection and try again."); });
    };
    // Start reading the file as raw bytes; the onload handler above fires when it finishes.
    rd.readAsArrayBuffer(file);
  });
})();
