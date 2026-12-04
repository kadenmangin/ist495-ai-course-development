/* IST 420 lecture widgets: tiny registry and DOM helpers. No dependencies, no network.
   A widget file calls ISTW.register("name", function (root, ctx) { ... }).
   The page loads this file first, then each widget the lecture uses; widgets are
   mounted into <figure class="widget" data-widget="name"> elements on DOMContentLoaded. */
// How a widget uses it: the helper bundle passed as ctx (el, svg, clear, store, css, slider, button and so on) is the toolkit for building the widget
// inside its own box. Nothing here talks to the network. The whole file is wrapped in an immediately invoked function so only window.ISTW is public.
(function () {
  "use strict";
  // reg is the registry: widget name mapped to the function that builds that widget.
  var reg = {};
  // The XML namespace needed to create SVG (drawing) elements.
  var SVGNS = "http://www.w3.org/2000/svg";
  // Counter used to give each widget a unique id.
  var uidN = 0;

  // kids(node, c): adds children to a node. c can be nothing (ignored), a list (each item added), a DOM node, or text/number (turned into a text node).
  function kids(node, c) {
    if (c == null || c === false) return;
    if (Array.isArray(c)) { c.forEach(function (x) { kids(node, x); }); return; }
    node.appendChild(c.nodeType ? c : document.createTextNode(String(c)));
  }
  // setAttrs(node, attrs): applies an object of settings to a node. Special keys: "class", "text" (text content), "html" (inner HTML), "style" (an object of CSS values),
  // and names starting with "on" followed by a function (an event listener, for example onclick). Anything else becomes a normal attribute; true becomes an empty attribute.
  // Values that are null or false are skipped.
  function setAttrs(node, attrs) {
    Object.keys(attrs || {}).forEach(function (k) {
      var v = attrs[k];
      if (v == null || v === false) return;
      if (k === "class") node.setAttribute("class", v);
      else if (k === "text") node.textContent = v;
      else if (k === "html") node.innerHTML = v;
      else if (k === "style" && typeof v === "object") Object.keys(v).forEach(function (s) { node.style[s] = v[s]; });
      else if (k.slice(0, 2) === "on" && typeof v === "function") node.addEventListener(k.slice(2), v);
      else node.setAttribute(k, v === true ? "" : v);
    });
  }
  // el(tag, attrs, children): creates an HTML element with attributes and children and returns it.
  function el(tag, attrs, children) {
    var n = document.createElement(tag);
    setAttrs(n, attrs); kids(n, children); return n;
  }
  // svg(tag, attrs, children): the same as el, but for SVG drawing elements.
  function svg(tag, attrs, children) {
    var n = document.createElementNS(SVGNS, tag);
    setAttrs(n, attrs); kids(n, children); return n;
  }
  // clear(node): removes all children of a node and returns it.
  function clear(node) { while (node.firstChild) node.removeChild(node.firstChild); return node; }

  // store: small saved-value helper for widgets (for example remembering a slider position). Keys are prefixed to avoid clashing with other pages.
  // get returns the default d if nothing is saved or storage is blocked; set ignores failures.
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem("ist420-w-" + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem("ist420-w-" + k, JSON.stringify(v)); } catch (e) {} }
  };
  // reduced is true when the visitor's device asks for reduced motion, so widgets can skip animation.
  var reduced = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  // slider(label, min, max, val, onInput, step): builds a labelled range slider with a live value readout. onInput gets the new number. Returns the label element.
  function slider(label, min, max, val, onInput, step) {
    var out = el("span", { "class": "widget-val", text: String(val) });
    var inp = el("input", { type: "range", min: min, max: max, step: step || 1, value: val, "aria-label": label });
    inp.addEventListener("input", function () { out.textContent = inp.value; onInput(Number(inp.value)); });
    return el("label", null, [label, inp, out]);
  }
  // button(label, onClick, attrs): builds a button; onClick gets the click event and the button itself. Returns the button element.
  function button(label, onClick, attrs) {
    var b = el("button", Object.assign({ type: "button" }, attrs || {}), label);
    b.addEventListener("click", function (e) { onClick(e, b); });
    return b;
  }

  // css(id, text): adds a style block to the page once per id (repeat calls with the same id do nothing), so a widget can bring its own styling.
  var injected = {};
  function css(id, text) {
    if (injected[id]) return;
    injected[id] = true;
    var st = document.createElement("style");
    st.setAttribute("data-widget-css", id);
    st.textContent = text;
    document.head.appendChild(st);
  }

  // mount(figure): builds one widget into its figure element. Finds (or creates) the mount box, looks up the widget by the figure's data-widget name, runs it,
  // and sets data-widget-status to "ok", "missing" (no such widget loaded) or "error" (the widget threw an error, which is also shown and logged).
  function mount(figure) {
    var name = figure.getAttribute("data-widget");
    var root = figure.querySelector(".widget-mount");
    if (!root) { root = el("div", { "class": "widget-mount" }); figure.appendChild(root); }
    clear(root);
    var fn = reg[name];
    if (!fn) { root.appendChild(el("div", { "class": "widget-fail", text: "Interactive element '" + name + "' did not load." })); figure.setAttribute("data-widget-status", "missing"); return; }
    try {
      // The widget function receives the box to draw into and a context object of helpers. uid(prefix) returns a unique id such as "w-1".
      fn(root, { name: name, el: el, svg: svg, clear: clear, store: store, css: css, reduced: reduced, slider: slider, button: button, uid: function (p) { return (p || "w") + "-" + (++uidN); }, figure: figure });
      figure.setAttribute("data-widget-status", "ok");
    } catch (e) {
      clear(root);
      root.appendChild(el("div", { "class": "widget-fail", text: "Interactive element '" + name + "' hit an error: " + e.message }));
      figure.setAttribute("data-widget-status", "error");
      if (window.console) console.error("widget " + name, e);
    }
  }
  // init(): mounts every widget figure on the page.
  function init() { Array.prototype.forEach.call(document.querySelectorAll("figure.widget[data-widget]"), mount); }

  // The public API on window.ISTW. A widget file calls ISTW.register("name", fn) to add itself.
  window.ISTW = { css: css, register: function (n, f) { reg[n] = f; }, el: el, svg: svg, clear: clear, store: store, slider: slider, button: button, mount: mount, init: init, registry: reg };
  // Start now if the page is already loaded; otherwise wait for it to finish loading.
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else setTimeout(init, 0);
})();
