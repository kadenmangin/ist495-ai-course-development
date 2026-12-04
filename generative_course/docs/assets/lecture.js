// How it works: the page markup holds ".check" boxes (one question each) whose buttons carry data-i (the option number) and the box carries
// data-correct (the right option number). Nothing is sent anywhere. The second block below handles lectures that are split into several video parts.
/* Lecture pages: "check yourself" questions, smooth in-page nav. Offline, no dependencies. */
(function () {
  "use strict";
  // For every "check yourself" box on the page: wire up its answer buttons.
  Array.prototype.forEach.call(document.querySelectorAll(".check"), function (box) {
    // The number of the correct option, as written in the page markup.
    var correct = box.getAttribute("data-correct");
    // All the answer buttons in this box.
    var buttons = box.querySelectorAll("button.copt");
    Array.prototype.forEach.call(buttons, function (b) {
      b.addEventListener("click", function () {
        // Only the first answer counts; once the box is marked done, further clicks are ignored.
        if (box.classList.contains("done")) return;
        // ok is true when the clicked option is the correct one.
        var ok = b.getAttribute("data-i") === correct;
        b.classList.add(ok ? "right" : "wrong");
        // If the student was wrong, also highlight the correct option.
        if (!ok) Array.prototype.forEach.call(buttons, function (x) { if (x.getAttribute("data-i") === correct) x.classList.add("right"); });
        // Lock every button after answering.
        Array.prototype.forEach.call(buttons, function (x) { x.disabled = true; });
        box.classList.add("done");
        var v = box.querySelector(".cverdict");
        // Show "Correct." or "Not quite." in the verdict text if the page has a verdict element.
        if (v) v.textContent = ok ? "Correct." : "Not quite.";
      });
    });
  });
})();

/* Multi-part lecture video: switch parts, and play the next part when one ends. */
// panel = the multi-part video area; if the page has none, there is nothing to do.
(function () {
  "use strict";
  var panel = document.querySelector(".videopanel.multipart");
  if (!panel) return;
  var video = panel.querySelector("video");
  // now = the "Now playing" status line; buttons = one button per video part.
  var now = panel.querySelector(".vp-now");
  var buttons = Array.prototype.slice.call(panel.querySelectorAll(".vp-part"));
  // Index of the part that is currently loaded.
  var current = 0;
  // show(i, autoplay): switches to video part i (ignored if out of range), marks its button as current for screen readers, loads its file
  // and updates the status line. If autoplay is true it also starts playback; a blocked autoplay is ignored.
  function show(i, autoplay) {
    if (i < 0 || i >= buttons.length) return;
    current = i;
    buttons.forEach(function (b, k) { b.setAttribute("aria-current", k === i ? "true" : "false"); });
    video.src = buttons[i].getAttribute("data-src");
    video.load();
    if (now) now.textContent = "Now playing: " + buttons[i].querySelector(".t").textContent + " of " + buttons.length + (i < buttons.length - 1 ? ". The next part starts automatically." : ". This is the last part.");
    // play() may return nothing in old browsers or reject if the browser blocks autoplay, so guard both.
    if (autoplay) { var p = video.play(); if (p && p.catch) p.catch(function () {}); }
  }
  // Clicking a part button plays that part.
  buttons.forEach(function (b, i) { b.addEventListener("click", function () { show(i, true); }); });
  // When one part ends, automatically start the next one.
  video.addEventListener("ended", function () { show(current + 1, true); });
})();
