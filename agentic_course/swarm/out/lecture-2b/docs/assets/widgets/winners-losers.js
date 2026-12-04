/* Winners and losers sorter: for a proposed Pulse Fitness change, sort the six stakeholder
   groups into Gains, Mixed, Loses or Little effect, check the sort against a reasoned model,
   then switch on the mitigation and watch the distribution of costs move.
   Every model row shows the four dimensions (effort, control, visibility, standing) and a
   reason, and lists the alternative verdicts that are defensible. All Pulse numbers come from
   the case packet; the four changes themselves are illustrative proposals. No network. */
ISTW.register("winners-losers", function (root, ctx) {
  var el = ctx.el;
  ctx.css("winners-losers",
    ".wl-row{display:grid;grid-template-columns:minmax(9rem,12.5rem) 1fr;gap:.35rem .8rem;padding:.65rem .5rem;border-top:1px solid var(--line);border-left:4px solid transparent}" +
    ".wl-row:first-child{border-top:0}" +
    ".wl-name{font-weight:600;color:var(--ink);font-size:.92rem}" +
    ".wl-meta{display:block;font-weight:400;font-size:.76rem;color:var(--muted)}" +
    ".wl-btns{display:flex;flex-wrap:wrap;gap:.3rem;align-content:flex-start}" +
    ".wl-btns button{min-width:5.2rem;padding:.3rem .55rem}" +
    ".wl-fb{grid-column:1 / -1;font-size:.84rem;color:var(--ink-soft)}" +
    ".wl-fb p{margin:.15rem 0}" +
    ".wl-row.wl-ok{border-left-color:var(--correct);background:var(--correct-bg)}" +
    ".wl-row.wl-part{border-left-color:var(--partial);background:var(--partial-bg)}" +
    ".wl-row.wl-bad{border-left-color:var(--incorrect);background:var(--incorrect-bg)}" +
    ".wl-chip{display:inline-block;border:1px solid var(--line-strong);border-radius:99px;padding:.05rem .55rem;font-size:.74rem;margin:.15rem .3rem .1rem 0;color:var(--ink-soft);background:var(--surface)}" +
    ".wl-chip.pos{border-color:var(--correct);color:var(--correct)}" +
    ".wl-chip.neg{border-color:var(--incorrect);color:var(--incorrect)}" +
    ".wl-chip.mix{border-color:var(--partial);color:var(--partial)}" +
    ".wl-blurb{margin:.2rem 0;font-size:.92rem;color:var(--ink)}" +
    ".wl-mit{margin:.2rem 0 .5rem;font-size:.84rem;color:var(--ink-soft)}" +
    ".wl-controls select{max-width:100%}" +
    "@media (max-width:560px){.wl-row{grid-template-columns:1fr}.wl-btns button{flex:1 1 40%}}");

  var VERD = [["G", "Gains"], ["M", "Mixed"], ["L", "Loses"], ["N", "Little effect"]];
  var VNAME = { G: "Gains", M: "Mixed", L: "Loses", N: "Little effect" };
  var DIMS = ["Daily effort", "Control", "Visibility", "Standing"];
  var DIMW = { "+": "better", "-": "worse", "~": "double-edged", "0": "unchanged" };
  var DIMC = { "+": "pos", "-": "neg", "~": "mix", "0": "" };

  var GROUPS = [
    { k: "members", name: "Members", meta: "about 9,000; no formal power, but they can cancel" },
    { k: "instructors", name: "Instructors", meta: "about 35, mostly part-time; formal power low" },
    { k: "desk", name: "Front-desk associates", meta: "about 20, high turnover; formal power low" },
    { k: "managers", name: "Studio managers", meta: "4; formal power medium" },
    { k: "owner", name: "Owner and corporate", meta: "formal power high" },
    { k: "coord", name: "Equipment coordinators", meta: "4, one per studio; formal power low" }
  ];

  function r(v, ok, dims, why) { return { v: v, ok: ok, dims: dims, why: why }; }

  var CHANGES = [
    {
      title: "Corporate ranks instructors by class fill rate",
      blurb: "PBMS reports the share of seats filled for every class. Corporate adds a monthly ranking of instructors by that figure.",
      mit: {
        name: "Context and coaching",
        text: "Show fill rate beside time slot, class type and trend, and use the report for coaching conversations instead of ranking.",
        tool: "Tool used: redesign the feature so the cost shrinks.",
        over: {
          instructors: r("M", "M", "0~~0", "Still measured, but with context, and used for coaching. The number is read the way the instructor would read it."),
          managers: r("G", "GM", "0+~0", "Still gain the comparison, and it now holds up when an instructor challenges it."),
          owner: r("G", "GM", "0+~0", "Keeps the comparison, and has agreed in advance what the report may and may not be used for.")
        }
      },
      base: {
        members: r("N", "NM", "0000", "Members never see the report. Any effect reaches them indirectly, through which classes stay on the schedule."),
        instructors: r("L", "L", "0---", "Judged on a number they only partly control: time slot, class type and season all move fill rate, and a ranking ties standing to it."),
        desk: r("N", "N", "0000", "Check-in and booking work do not change."),
        managers: r("G", "GM", "0+~0", "Gain a cross-studio comparison for scheduling. They may also have to defend their instructors when the ranking arrives."),
        owner: r("G", "GM", "0+~0", "One view of which classes and instructors fill rooms. The risk is reading a utilization number as a verdict on performance."),
        coord: r("N", "N", "0000", "Equipment work does not change.")
      }
    },
    {
      title: "Elite members jump the waitlist",
      blurb: "When a seat opens in a full class, the next Elite member on the waitlist is promoted ahead of Basic and Premium members, whatever time they asked. The case packet lists priority waitlist as an Elite benefit.",
      mit: {
        name: "Visible rule and held seats",
        text: "Show every member their waitlist position and the rule in plain words, and let instructors hold a few seats for their regulars.",
        tool: "Tools used: redesign the feature, and give people a voice by explaining the rule before it bites.",
        over: {
          instructors: r("G", "GM", "0+0+", "Held seats protect the regulars who matter most to them, and classes still fill."),
          desk: r("N", "NM", "0000", "The rule is on the screen, so fewer why-questions reach the desk."),
          members: r("M", "MG", "0~0~", "Lower tiers still wait longer, but they can see where they stand and why, which turns a surprise into a known rule.")
        }
      },
      base: {
        members: r("M", "M", "0~0~", "Elite members get a faster path to a seat. Basic and Premium members wait longer and may not see why. As one group the effect is mixed."),
        instructors: r("M", "ML", "0-0~", "Rooms still fill, but a regular on a lower tier can lose a seat to a higher-tier stranger. That is a cost to the following they built."),
        desk: r("M", "MN", "-000", "More explaining at the desk when a member asks why someone else got the seat."),
        managers: r("M", "MG", "0+0~", "A priced benefit that may support upgrades, and a new source of complaints from lower tiers."),
        owner: r("G", "GM", "0+0+", "Tier priority is part of how Pulse prices Elite. The rule makes that promise real."),
        coord: r("N", "N", "0000", "Equipment work does not change.")
      }
    },
    {
      title: "The console records seconds per check-in for each associate",
      blurb: "The check-in console logs how long every check-in takes. The studio manager sees each associate's figures.",
      mit: {
        name: "Team averages and a stated purpose",
        text: "Record team-level weekly averages, keep them for a short stated period, and write down that they are used for staffing and never for discipline.",
        tool: "Tools used: redesign the feature, and decide knowingly by writing the rule down.",
        over: {
          desk: r("M", "M", "0~~+", "Still measured, but as a team, and they know in writing what the data is for."),
          managers: r("G", "GM", "0+~0", "Team averages still show when Saturday mornings need a second associate.")
        }
      },
      base: {
        members: r("M", "MNG", "+0~0", "Queues may move faster. A rushed check-in feels worse to a nervous new member."),
        instructors: r("N", "N", "0000", "Instructors check rosters, not members in at the desk."),
        desk: r("L", "LM", "~-~-", "Timed on every check-in. The part-time student who spends a minute helping a nervous newcomer now looks slow."),
        managers: r("G", "GM", "0+~0", "Evidence for staffing, such as two associates on a busy Saturday morning."),
        owner: r("N", "NG", "0000", "Little direct effect on corporate goals."),
        coord: r("N", "N", "0000", "Equipment work does not change.")
      }
    },
    {
      title: "A report ranks the four studios by equipment downtime",
      blurb: "PBMS replaces the paper binder with an equipment log. Corporate adds a monthly report that ranks the studios by hours of downtime.",
      mit: {
        name: "Paired measures and a quick log",
        text: "Report downtime by cause, show it beside breakages logged, member complaints and days to repair, and add a quick mobile log form.",
        tool: "Tools used: redesign the feature, and sequence it with support for the people who log.",
        over: {
          managers: r("M", "M", "0+~0", "Time spent waiting for a part is no longer blamed on the studio, and the paired measures show when a figure is being managed."),
          coord: r("M", "M", "+0~0", "Still visible, but a fast form cuts typing time and an honest log is no longer punished.")
        }
      },
      base: {
        members: r("G", "GM", "+000", "If the log is honest, broken machines get fixed sooner. If it is gamed, members gain nothing."),
        instructors: r("N", "NG", "0000", "Classes that depend on working bikes and racks benefit a little."),
        desk: r("N", "NG", "0000", "Fewer members arrive to find a broken treadmill, but the desk's tools do not change."),
        managers: r("L", "LM", "0---", "Judged on one figure. Logging a breakage counts against the studio, and part delays are not in their hands."),
        owner: r("G", "GM", "0+~0", "One company-wide view of what is broken and under warranty. The risk is trusting a figure people have learned to manage."),
        coord: r("L", "LM", "-0--", "Their work becomes visible and measured, typing takes time from repairs, and logging fewer breakages protects the studio.")
      }
    }
  ];

  var state = { cur: 0, mit: false, picks: [], checked: [] };
  CHANGES.forEach(function () { state.picks.push({}); state.checked.push(false); });
  var node = { rows: {} };

  function model(ci, gk, mit) {
    var c = CHANGES[ci];
    return (mit && c.mit.over[gk]) ? c.mit.over[gk] : c.base[gk];
  }

  function build() {
    ctx.clear(root);
    var uid = ctx.uid("wl");
    node.title = el("p", { "class": "widget-title", text: "Winners and losers sorter: Pulse Fitness" });
    node.help = el("p", { "class": "widget-help", text: "Pick a change. For each group press Gains, Mixed, Loses or Little effect, then press Check my sort. Then tick the mitigation and see who moves." });
    node.sel = el("select", { id: uid + "-sel", "aria-label": "Proposed change" });
    CHANGES.forEach(function (c, i) { node.sel.appendChild(el("option", { value: String(i), text: c.title })); });
    node.sel.addEventListener("change", function () { state.cur = Number(node.sel.value); state.mit = false; node.chk.checked = false; sync(); });
    node.chk = el("input", { type: "checkbox", id: uid + "-mit" });
    node.chk.addEventListener("change", function () { state.mit = node.chk.checked; onMit(); });
    node.chkLabel = el("span", { text: "Apply the mitigation" });
    node.blurb = el("p", { "class": "wl-blurb" });
    node.mitText = el("p", { "class": "wl-mit" });
    node.rowsBox = el("div", { role: "group", "aria-label": "Stakeholder groups" });
    GROUPS.forEach(function (g) {
      var btns = el("div", { "class": "wl-btns", role: "group", "aria-label": "Verdict for " + g.name });
      var bnodes = {};
      VERD.forEach(function (vv) {
        var b = ctx.button(vv[1], function () { pick(g.k, vv[0]); }, { "aria-pressed": "false" });
        bnodes[vv[0]] = b;
        btns.appendChild(b);
      });
      var fb = el("div", { "class": "wl-fb" });
      var row = el("div", { "class": "wl-row" }, [
        el("div", { "class": "wl-name" }, [g.name, el("span", { "class": "wl-meta", text: g.meta })]), btns, fb]);
      node.rows[g.k] = { row: row, btns: bnodes, fb: fb };
      node.rowsBox.appendChild(row);
    });
    node.checkBtn = ctx.button("Check my sort", function () { doCheck(); }, { "class": "on" });
    node.clearBtn = ctx.button("Clear my sort", function () { state.picks[state.cur] = {}; state.checked[state.cur] = false; render(); node.out.textContent = "Cleared. Sort the six groups again."; });
    node.revealBtn = ctx.button("Reveal the model sort", function () {
      GROUPS.forEach(function (g) { state.picks[state.cur][g.k] = model(state.cur, g.k, state.mit).v; });
      state.checked[state.cur] = true; render(); summarize();
    });
    node.out = el("div", { "class": "widget-out", "aria-live": "polite" });
    root.appendChild(el("div", null, [
      node.title, node.help,
      el("div", { "class": "widget-controls wl-controls" }, [
        el("label", { "for": uid + "-sel" }, ["Change ", node.sel]),
        el("label", { "for": uid + "-mit" }, [node.chk, node.chkLabel])]),
      node.blurb, node.mitText, node.rowsBox,
      el("div", { "class": "widget-controls" }, [node.checkBtn, node.clearBtn, node.revealBtn]),
      node.out]));
  }

  function sync() {
    var c = CHANGES[state.cur];
    node.sel.value = String(state.cur);
    node.blurb.textContent = "Proposed change: " + c.blurb + " (This is an illustrative proposal, not part of the case packet.)";
    node.mitText.textContent = "Mitigation, " + c.mit.name + ": " + c.mit.text;
    node.chkLabel.textContent = "Apply the mitigation: " + c.mit.name;
    node.chk.checked = state.mit;
    render();
    node.out.textContent = "Sort each group, then press Check my sort.";
  }

  function pick(gk, v) {
    state.picks[state.cur][gk] = v;
    if (state.checked[state.cur]) { render(); summarize(); } else { render(); }
  }

  function onMit() {
    var c = CHANGES[state.cur];
    if (state.checked[state.cur]) { render(); summarize(); return; }
    render();
    node.out.textContent = state.mit
      ? "Mitigation on: " + c.mit.name + ". " + c.mit.tool + " Press Check my sort to compare your sort with the new model."
      : "Mitigation off. Press Check my sort to compare your sort with the unmitigated model.";
  }

  function chips(dims) {
    var out = [];
    for (var i = 0; i < 4; i++) {
      var s = dims.charAt(i);
      out.push(el("span", { "class": "wl-chip " + DIMC[s], text: DIMS[i] + ": " + DIMW[s] }));
    }
    return out;
  }

  function render() {
    var picks = state.picks[state.cur], checked = state.checked[state.cur];
    GROUPS.forEach(function (g) {
      var n = node.rows[g.k];
      VERD.forEach(function (vv) { n.btns[vv[0]].setAttribute("aria-pressed", picks[g.k] === vv[0] ? "true" : "false"); });
      ctx.clear(n.fb);
      n.row.className = "wl-row";
      if (!checked || !picks[g.k]) return;
      var m = model(state.cur, g.k, state.mit), v = picks[g.k];
      var cls, head;
      if (v === m.v) { cls = "wl-ok"; head = "Matches the model: " + VNAME[m.v] + "."; }
      else if (m.ok.indexOf(v) >= 0) { cls = "wl-part"; head = "Defensible. You chose " + VNAME[v] + "; the model says " + VNAME[m.v] + "."; }
      else { cls = "wl-bad"; head = "Differs. You chose " + VNAME[v] + "; the model says " + VNAME[m.v] + "."; }
      n.row.className = "wl-row " + cls;
      n.fb.appendChild(el("p", null, el("b", { text: head })));
      n.fb.appendChild(el("p", { text: m.why }));
      n.fb.appendChild(el("p", null, chips(m.dims)));
    });
  }

  function doCheck() {
    var picks = state.picks[state.cur], left = 0;
    GROUPS.forEach(function (g) { if (!picks[g.k]) left += 1; });
    if (left) { node.out.textContent = "Pick a verdict for every group first: " + left + " still to sort."; return; }
    state.checked[state.cur] = true;
    render(); summarize();
  }

  function summarize() {
    var picks = state.picks[state.cur], ok = 0, part = 0, bad = 0, heavy = [], moved = [];
    GROUPS.forEach(function (g) {
      var m = model(state.cur, g.k, state.mit), b = model(state.cur, g.k, false);
      if (m.v === "L") heavy.push(g.name);
      if (state.mit && m.v !== b.v) moved.push(g.name + " move from " + VNAME[b.v] + " to " + VNAME[m.v]);
      if (!picks[g.k]) return;
      if (picks[g.k] === m.v) ok += 1; else if (m.ok.indexOf(picks[g.k]) >= 0) part += 1; else bad += 1;
    });
    var c = CHANGES[state.cur];
    var parts = [el("b", { text: ok + " match the model, " + part + " defensible, " + bad + " differ. " })];
    if (heavy.length) parts.push("Heaviest cost falls on: " + heavy.join(", ") + ". Check each group's formal power: costs often land where power is lowest. ");
    else parts.push("No group loses outright, so look at the mixed groups for a cost that one dimension is hiding. ");
    if (state.mit) parts.push(moved.length ? "With the mitigation, " + moved.join("; ") + ". " + c.mit.tool : "With the mitigation, no verdict changes, but the reasons do. " + c.mit.tool);
    else parts.push("Now tick the mitigation to see how a design choice changes who pays.");
    ctx.clear(node.out);
    node.out.appendChild(el("span", null, parts));
  }

  build();
  sync();
});
