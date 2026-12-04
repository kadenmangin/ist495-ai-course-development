/*
 * _reference.js: template widget (not used by any lecture page).
 *
 * What it teaches: the difference between an open and a closed system. The student presses one button
 * to toggle the system boundary and reads a one-sentence explanation of each case.
 *
 * How it is used: a lecture page includes this script after the widget host (ISTW). Registration happens
 * when the file loads, through ISTW.register(name, function (root, ctx)). The host later calls that
 * function with root (the empty container element for this widget) and ctx (helper functions such as
 * el, svg, css, button, clear and uid). Every other widget in this folder follows the same pattern.
 */
/* Reference widget: a model for the structure every lecture widget should follow.
   Not used by any lecture. Copy the pattern: one registered function, DOM built with
   ctx.el / ctx.svg, theming through the site's CSS variables, keyboard-operable
   controls, an aria-live result line, and no network access. */
ISTW.register("_reference", function (root, ctx) {
  // Shortcuts to two helpers supplied by the widget host (ctx): el builds HTML elements, svg builds SVG elements.
  var el = ctx.el, svg = ctx.svg;
  // Register this widget's styles once. The colors come from CSS variables defined by the site theme, so the widget follows light and dark themes.
  ctx.css("ref-widget", ".refw-box{fill:var(--surface-2);stroke:var(--ink-soft);stroke-width:1.4}" +
    ".refw-on{fill:color-mix(in srgb,var(--accent) 18%,var(--surface));stroke:var(--accent)}");

  // The only piece of state: whether the boundary is open (true) or closed (false).
  var state = { open: false };
  // Static text parts: a title, a one-line instruction and an output area. aria-live="polite" makes screen readers announce changes to the output.
  var title = el("p", { "class": "widget-title", text: "Open or closed system?" });
  var help = el("p", { "class": "widget-help", text: "Press the button to let inputs cross the boundary." });
  var out = el("div", { "class": "widget-out", "aria-live": "polite" });
  // The drawing: a 360 by 120 SVG with a text label for assistive technology.
  // The rect is the system box (x/y are its top-left corner, rx rounds the corners).
  var drawing = svg("svg", { viewBox: "0 0 360 120", role: "img", "aria-label": "A box with a boundary" });
  var box = svg("rect", { "class": "refw-box", x: 90, y: 20, width: 180, height: 80, rx: 8 });
  drawing.appendChild(box);
  // Toggle button. ctx.button(label, onClick, extraAttributes) makes a keyboard-operable button.
  // On each press it flips the state, updates the box styling, the aria-pressed flag and the explanation text.
  var btn = ctx.button("Toggle boundary", function () {
    state.open = !state.open;
    box.setAttribute("class", state.open ? "refw-box refw-on" : "refw-box");
    btn.setAttribute("aria-pressed", String(state.open));
    out.textContent = state.open ? "Open: it exchanges inputs and outputs with its environment." : "Closed: nothing crosses the boundary.";
  }, { "aria-pressed": "false" });
  // Initial explanation, shown before the first press.
  out.textContent = "Closed: nothing crosses the boundary.";
  // Assemble the pieces and attach them to the container the host gave us (root).
  root.appendChild(el("div", null, [title, help, drawing, el("div", { "class": "widget-controls" }, btn), out]));
});
