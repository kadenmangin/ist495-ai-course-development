/* IST 420 course site — shared behavior for non-quiz pages:
   theme toggle, code-block copy buttons, and a persistent deliverable checklist. */
// How it is used: every ordinary course page loads this file at the end of the page. It looks for the theme button, the code blocks and the
// checklist on the page and wires up whichever of them exist; pages without them are unaffected. Everything is stored in this browser only.
// The whole file is wrapped in an immediately invoked function so its variables stay private.
(function () {
  "use strict";

  /* ---- theme toggle (shared key with the quiz engine) ---- */
  // btn is the light/dark toggle button, if this page has one.
  var btn = document.getElementById("themebtn");
  // Restore the visitor's saved theme choice (the same saved value is used by the quiz engine, so the choice carries across pages).
  // The try/catch is there because some browsers block storage.
  try {
    var saved = localStorage.getItem("ist420-theme");
    if (saved) document.documentElement.setAttribute("data-theme", saved);
  } catch (e) {}
  // Only wire the button if the page has one.
  if (btn) {
    btn.addEventListener("click", function () {
      // cur is the theme currently set on the page: "dark", "light" or not set.
      var cur = document.documentElement.getAttribute("data-theme");
      // Toggle: dark becomes light, light becomes dark. If no choice has been made yet, flip away from what the device prefers (dark mode on the device gives light).
      var next = cur === "dark" ? "light" : (cur === "light" ? "dark" :
        (window.matchMedia("(prefers-color-scheme: dark)").matches ? "light" : "dark"));
      // Apply the new theme and remember it for next time.
      document.documentElement.setAttribute("data-theme", next);
      try { localStorage.setItem("ist420-theme", next); } catch (e) {}
    });
  }

  /* ---- code-block copy buttons ---- */
  // For each code block that has a copy button: when it is clicked, copy the code text to the clipboard.
  document.querySelectorAll(".codeblock .copybtn").forEach(function (b) {
    b.addEventListener("click", function () {
      // pre is the code element inside the same block; text is its plain text.
      var pre = b.closest(".codeblock").querySelector("pre");
      var text = pre ? pre.textContent : "";
      // done(): briefly changes the button label to "Copied" for 1500 ms (1.5 seconds), then restores it.
      var done = function () {
        var orig = b.textContent;
        b.textContent = "Copied";
        b.classList.add("copied");
        setTimeout(function () { b.textContent = orig; b.classList.remove("copied"); }, 1500);
      };
      // Preferred method: the modern clipboard API. done runs whether it succeeds or fails.
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, done);
      } else {
        // Fallback for older browsers: put the text into a hidden text box, select it and use the old copy command.
        try {
          var ta = document.createElement("textarea");
          ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
          document.body.appendChild(ta); ta.select();
          document.execCommand("copy");
          document.body.removeChild(ta);
        } catch (e) {}
        done();
      }
    });
  });

  /* ---- deliverable checklist persistence (per page) ---- */
  // list is the checklist element, if the page has one. Each page remembers its own checklist, keyed by the page address (pathname).
  var list = document.querySelector(".checklist");
  if (list) {
    var key = "ist420-checklist-" + location.pathname;
    // boxes = all checkboxes in the checklist; progressEl = the "N of M checked" text, if present.
    var boxes = Array.prototype.slice.call(list.querySelectorAll('input[type="checkbox"]'));
    var progressEl = document.querySelector(".checklist-progress");

    // loadState(): reads the saved checked/unchecked values (an object keyed by checkbox position) or an empty object.
    function loadState() {
      try { return JSON.parse(localStorage.getItem(key) || "{}"); } catch (e) { return {}; }
    }
    // saveState(state): saves the object back to storage, ignoring failures.
    function saveState(state) {
      try { localStorage.setItem(key, JSON.stringify(state)); } catch (e) {}
    }
    // updateProgress(): shows how many boxes are checked, for example "2 of 5 checked".
    function updateProgress() {
      if (!progressEl) return;
      var n = boxes.filter(function (b) { return b.checked; }).length;
      progressEl.textContent = n + " of " + boxes.length + " checked";
    }

    // Restore saved checkmarks, then save and update the count every time a box is changed.
    var state = loadState();
    boxes.forEach(function (b, i) {
      if (state[i]) b.checked = true;
      b.addEventListener("change", function () {
        var s = loadState();
        s[i] = b.checked;
        saveState(s);
        updateProgress();
      });
    });
    // Show the starting count.
    updateProgress();
  }
})();
