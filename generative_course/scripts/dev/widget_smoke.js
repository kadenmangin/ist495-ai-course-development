#!/usr/bin/env node
// What it does, in plain terms: for each lecture widget file in docs/assets/widgets/, it builds a fake browser page (jsdom, a browser simulated in Node),
// loads the shared widgets-core.js and the widget, lets the widget draw itself, then clicks every button, drags every slider, changes every menu
// and types in every text box. A widget passes when nothing throws an error, nothing tries to use the network or an outside web address,
// and it actually shows interactive controls. It prints OK or FAIL for each widget and exits with a non zero code if any failed.
// It needs the jsdom package and Python 3 (to read the course plan). It is a developer tool and is not part of the published site.
/* Smoke-test lecture widgets in jsdom: mount, click every button, move every slider,
   change every select, and fail on any exception or any network/CDN use.
   Usage: node scripts/dev/widget_smoke.js [widget-name ...]   (default: every widget) */
// Node built-ins: fs reads files, path builds file paths, child_process runs Python.
const fs = require("fs");
const path = require("path");
// jsdom provides the simulated browser.
const { JSDOM } = require("jsdom");
const { spawnSync } = require("child_process");
// Ask the site's plan script for the course plan as JSON; widgets that show course data read it from window.ISTW_PLAN.
const planJson = spawnSync("python3", [path.join(__dirname, "..", "site", "plan.py"), "--widget-json"], { encoding: "utf8" }).stdout;

// root is the course folder (two levels up from this script); wdir is the widgets folder; core is the text of the shared widget toolkit.
const root = path.resolve(__dirname, "..", "..");
const wdir = path.join(root, "docs", "assets", "widgets");
const core = fs.readFileSync(path.join(root, "docs", "assets", "widgets-core.js"), "utf8");
// Widget names to test: any given on the command line, otherwise every .js file in the widgets folder whose name does not start with an underscore.
let names = process.argv.slice(2);
if (!names.length) names = fs.readdirSync(wdir).filter(f => f.endsWith(".js") && !f.startsWith("_")).map(f => f.replace(/\.js$/, ""));

// failed counts widgets that did not pass.
let failed = 0;
// Test one widget per loop turn.
for (const name of names) {
  const file = path.join(wdir, name + ".js");
  // problems collects the reasons this widget fails.
  const problems = [];
  if (!fs.existsSync(file)) { console.log(`FAIL ${name}: file missing`); failed++; continue; }
  const src = fs.readFileSync(file, "utf8");
  // Static check of the widget's source: it must not use fetch, XMLHttpRequest, dynamic import, WebSocket, sendBeacon or any http(s) address (the W3C SVG namespace is the only allowed one).
  if (/\bfetch\s*\(|XMLHttpRequest|\bimport\s*\(|https?:\/\/(?!www\.w3\.org)|\bWebSocket\b|navigator\.sendBeacon/.test(src)) problems.push("uses network or external URL");
  // Layout measuring functions do not work in jsdom, so widgets must avoid them.
  if (/\bgetBBox\b|getComputedTextLength/.test(src)) problems.push("uses getBBox/getComputedTextLength (not testable; avoid)");
  // Build a minimal page that holds one widget figure with an empty mount box. Scripts are run only by the explicit w.eval calls below.
  const dom = new JSDOM(`<!doctype html><body><figure class="widget" data-widget="${name}"><div class="widget-mount"></div></figure></body>`,
    { runScripts: "outside-only", pretendToBeVisual: true });
  const w = dom.window;
  const errors = [];
  // Give the widget the course plan data if it could be read (ignore failure).
  try { w.ISTW_PLAN = JSON.parse(planJson); } catch (e) {}
  // jsdom has no matchMedia, so provide a stand in that says "no reduced motion" and ignores listeners.
  w.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} });
  // Capture anything the widget sends to console.error so it can be reported.
  w.console.error = (...a) => errors.push(a.map(String).join(" "));
  try {
    // Load the toolkit, then the widget, then ask the toolkit to mount it. Any exception is recorded as a load error.
    w.eval(core);
    w.eval(src);
    w.ISTW.init();
  } catch (e) { problems.push("load error: " + e.message); }
  // After loading: the widget's status must be "ok" and it must have drawn something into the mount box.
  const fig = w.document.querySelector("figure.widget");
  if (fig.getAttribute("data-widget-status") !== "ok") problems.push("mount status: " + fig.getAttribute("data-widget-status") + " " + (fig.textContent || "").slice(0, 120));
  const mount = fig.querySelector(".widget-mount");
  if (!mount || !mount.children.length) problems.push("mounted nothing");
  // actions counts how many interactions were simulated; fire(el, type) sends a bubbling event of that type to an element.
  let actions = 0;
  const fire = (el, type) => el.dispatchEvent(new w.Event(type, { bubbles: true }));
  try {
    // Two rounds of interaction, so repeated clicks (toggling) are exercised as well.
    for (let round = 0; round < 2; round++) {
      // Click every button.
      fig.querySelectorAll("button").forEach(b => { b.click(); actions++; });
      // Move every slider to its minimum, its maximum and its middle (the unary plus turns the text values into numbers).
      fig.querySelectorAll("input[type=range]").forEach(r => {
        for (const v of [r.min || 0, r.max || 100, Math.round((+r.min + +r.max) / 2)]) { r.value = v; fire(r, "input"); fire(r, "change"); actions++; }
      });
      // Go through every option of every select menu.
      fig.querySelectorAll("select").forEach(s => { for (let i = 0; i < s.options.length; i++) { s.selectedIndex = i; fire(s, "change"); actions++; } });
      // Click every checkbox and radio button.
      fig.querySelectorAll("input[type=checkbox],input[type=radio]").forEach(c => { c.click(); actions++; });
      // Type "x" into every text box.
      fig.querySelectorAll("input[type=text],textarea").forEach(t => { t.value = "x"; fire(t, "input"); actions++; });
    }
  } catch (e) { problems.push("interaction error: " + e.message); }
  // The widget must still be healthy after all that interaction, with no console errors, and it must have had something to interact with.
  if (fig.getAttribute("data-widget-status") !== "ok") problems.push("status after interaction: " + fig.getAttribute("data-widget-status"));
  if (errors.length) problems.push("console errors: " + errors.slice(0, 2).join(" | "));
  if (actions === 0) problems.push("no interactive controls found (buttons, sliders, selects, checkboxes)");
  // Report the result for this widget.
  if (problems.length) { failed++; console.log(`FAIL ${name}`); problems.forEach(p => console.log("     - " + p)); }
  else console.log(`OK   ${name}  (${actions} interactions)`);
  w.close();
}
// Summary line and exit code (1 if any widget failed).
console.log(`${names.length} widget(s) checked, ${failed} failed.`);
process.exit(failed ? 1 : 0);
