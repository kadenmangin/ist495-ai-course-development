#!/usr/bin/env python3
"""Live dashboard for the IST 420 agent pipeline. Read-only: it only looks at files the pipeline already writes.

  python dashboard.py            then open http://127.0.0.1:8450

It shows every job (29 lectures, 13 quiz banks, 2 exams), which agents are working right now, the steps each one has
finished (read from the files that appear in its scratch copy while it works), the plain-code verifier's checks,
tokens, and an activity feed. Standard library only. Nothing here starts, stops or changes a job.

How it works: the page (a small HTML and JavaScript app stored in PAGE below) asks this server for /api/state every 2.5
seconds. The server rebuilds that answer from files on disk: swarm/state.json (job status), swarm/events.jsonl (activity
feed), each job's scratch workspace (which files exist so far) and report.json (the verifier's checks). A "job" is one
lecture, quiz bank or exam; an "author agent" is the AI writing its files; the "verifier" is the plain-code check step.
Apart from two optional buttons on the page (start the agent run, build the site), which launch swarm.py or
assemble_site.py as separate processes, the server only reads.
"""
import json
import re
import subprocess
import sys
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlparse

# swarm gives the job list, status file and output folders; config gives the scratch-workspace location.
import swarm
from sad_crew import config

# Port to listen on: the first command-line argument if given, otherwise 8450.
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8450
# The steps shown for each kind of job, in order. The dashboard marks each step done, active or not started.
STEP_ORDER = {"lecture": ["Scratch copy and brief", "Lecture page", "Narration script", "Diagrams", "Interactive widget", "Verifier checks"],
              "bank": ["Scratch copy and brief", "Quiz bank file", "Verifier checks"],
              "exam": ["Scratch copy and brief", "Exam bank file", "Verifier checks"]}


def base_dir(slug: str) -> Path | None:
    """Return the folder to inspect for a job: its live scratch workspace if it exists, else the saved output folder, else None."""
    ws = config.WORKSPACES / slug
    if ws.is_dir():
        return ws
    out = swarm.OUT / slug
    return out if out.is_dir() else None


def latest_report(slug: str):
    """Return the job's newest verifier report, or None if there is none (or it cannot be read yet)."""
    try:
        return swarm.latest_report(slug)
    except Exception:
        return None


def widget_of(slug: str) -> str | None:
    """Find the interactive widget name the job's prompt asks for (text like: registered as `name`), or None."""
    pf = swarm.SWARM / "prompts" / f"{slug}.md"
    if pf.exists():
        m = re.search(r"registered as `([a-z0-9-]+)`", pf.read_text(errors="ignore"))
        return m.group(1) if m else None
    return None


def job_view(job: str, st: dict, now: float) -> dict:
    """Build everything the page shows for one job: status, step-by-step progress, timings, checks and saved files.

    job is a name like "lecture:8b"; st is the saved swarm state; now is the current time. Returns a plain dict that is sent
    to the page as JSON.
    """
    # The job's name is "kind:id"; the slug (kind-id) names its folders.
    kind, ident = job.split(":")
    slug = f"{kind}-{ident}"
    j = st["jobs"].get(job, {"status": "queued"})
    status = j.get("status", "queued")
    # base: where to look for the files this job has written so far (None before the scratch copy exists).
    base = base_dir(slug)
    # Only finished jobs have a verifier report worth reading.
    rep = latest_report(slug) if status in ("pass", "fail") else None
    steps = []
    # last: the time of the newest file the agent has written, used to show how long the agent has been idle.
    last = None

    def mt(paths):
        """Remember the newest modification time among the given files (they may not exist yet)."""
        nonlocal last
        for p in paths:
            try:
                t = p.stat().st_mtime
                last = max(last or 0, t)
            except OSError:
                pass

    def state_of(done: bool, active_if_running: bool) -> str:
        """Return "done", "active" or "todo" for one step, given whether it is finished and whether it can be active now."""
        if done:
            return "done"
        return "active" if status == "running" and active_if_running else "todo"

    if kind == "lecture":
        # Lecture ids look like "8b": week number then a or b.
        m = re.match(r"(\d+)([ab])$", ident)
        n, ab = int(m.group(1)), m.group(2)
        # The files an author agent writes for a lecture: the page, the narration script, the diagrams and the widget.
        page = base / f"course/lectures/week-{n:02d}-{ab}.md" if base else None
        script = base / f"course/lectures/scripts/week-{n:02d}-{ab}-script.md" if base else None
        svgs = sorted((base / "course/lectures/diagrams").glob(f"w{n:02d}{ab}-*.svg")) if base else []
        wname = widget_of(slug)
        widget = base / f"docs/assets/widgets/{wname}.js" if base and wname else None
        # the scratch copy starts without these targets, so a file that exists was written by the agent;
        # for a finished job the copy is gone and the saved output holds them
        has = lambda p: bool(p and p.exists())
        mt([x for x in [page, script, widget] if x] + svgs)
        # (step name, is it finished, unused flag) in the order the agent produces them.
        order = [("Scratch copy and brief", base is not None, False),
                 ("Lecture page", has(page), True),
                 ("Narration script", has(script), True),
                 ("Diagrams", bool(svgs), True),
                 ("Interactive widget", has(widget), True)]
        # A step is "active" only if the job is running and every step before it is finished.
        prev_done = True
        for name, done, _ in order:
            d = "done" if done else ("active" if status == "running" and prev_done else "todo")
            detail = f"{len(svgs)} SVG(s)" if name == "Diagrams" and svgs else ""
            steps.append({"name": name, "state": d, "detail": detail})
            prev_done = prev_done and done
    else:
        # Quiz banks and exams have a single output file: course/quizbank/week-NN.json, midterm.json or final.json.
        target = (base / f"course/quizbank/{'week-%02d' % int(ident) if kind == 'bank' else ident}.json") if base else None
        mt([target] if target else [])
        done = bool(target and target.exists())
        steps = [{"name": "Scratch copy and brief", "state": "done" if base else "todo", "detail": ""},
                 {"name": STEP_ORDER[kind][1], "state": state_of(done, base is not None), "detail": ""}]

    # Last step for every job: the verifier. It shows how many checks passed, or why the job failed.
    checks = (rep or {}).get("checks", [])
    if status == "pass":
        steps.append({"name": "Verifier checks", "state": "done", "detail": f"{sum(c['passed'] for c in checks)}/{len(checks)} passed"})
    elif status == "fail":
        steps.append({"name": "Verifier checks", "state": "failed", "detail": j.get("note", "")})
    else:
        steps.append({"name": "Verifier checks", "state": "todo", "detail": ""})
    # when all earlier steps are done and the job is still running, the agent is iterating on the checks
    if status == "running" and all(s["state"] == "done" for s in steps[:-1]):
        steps[-1]["state"] = "active"
        steps[-1]["detail"] = "agent is running and fixing the course checks"

    # Files the job has saved so far (shown as links in the page).
    files = []
    out = swarm.OUT / slug
    if out.is_dir():
        for f in sorted(out.rglob("*")):
            if f.is_file():
                files.append({"rel": f.relative_to(out).as_posix(), "url": f"/files/{slug}/{f.relative_to(out).as_posix()}"})
    started = j.get("started")
    # The answer is a plain dict. elapsed is the running time of a running job or the stored time of a finished one; idle is seconds since the agent last wrote a file.
    return {"job": job, "kind": kind, "ident": ident, "status": status, "note": j.get("note", ""), "engine": j.get("engine", ""),
            "steps": steps, "elapsed": (now - started) if (status == "running" and started) else j.get("seconds"),
            "idle": (now - last) if (status == "running" and last) else None, "tokens": j.get("tokens"),
            "checks": [{"check": c["check"], "passed": c["passed"]} for c in checks], "files": files}


def build_state() -> dict:
    """Gather the data for the whole dashboard: every job's view, totals per status, recent events and the site build summary."""
    now = time.time()
    st = swarm.load_state()
    jobs = [job_view(j, st, now) for j in swarm.job_list()]
    counts: dict[str, int] = {}
    for j in jobs:
        counts[j["status"]] = counts.get(j["status"], 0) + 1
    events = []
    if swarm.EVENTS.exists():
        # Only the newest 60 feed lines are sent; unreadable lines (half-written) are skipped.
        for line in swarm.EVENTS.read_text().splitlines()[-60:]:
            try:
                events.append(json.loads(line))
            except Exception:
                pass
    # Summary of the last "Agentic Created" site build, if one exists.
    asm = swarm.SWARM / "agentic_site_report.json"      # written by assemble_site.py (the Agentic Created build)
    asm_info = None
    if asm.exists():
        a = json.loads(asm.read_text())
        asm_info = {"time": asm.stat().st_mtime, "videos_linked": len((a.get("videos") or {}).get("lectures_with_videos_linked", [])),
                    "parts_linked": (a.get("videos") or {}).get("parts_linked"), "accepted_agent_jobs": a.get("jobs_applied", 0),
                    "steps_passed": all(x.get("passed") for x in a.get("steps", [])), "title_has_tag": a.get("title_has_tag")}
    # events are newest first for display.
    return {"now": now, "jobs": jobs, "counts": counts, "total": len(jobs), "tokens": st.get("tokens", 0), "halted": st.get("halted"),
            "events": events[::-1], "assembled": asm_info}


# The whole web page (HTML, CSS and JavaScript) as one string, served at "/". It is left untouched here; it calls the /api/ URLs below.
PAGE = r"""<!doctype html><html lang=en><head><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1">
<title>IST 420 Agent Pipeline</title>
<style>
:root{--bg:#f6f7f9;--card:#fff;--ink:#1a1d23;--mut:#667085;--line:#e3e6eb;--ok:#1b7f3b;--okbg:#e6f4ea;--run:#9a6700;--runbg:#fff4d6;--bad:#b3261e;--badbg:#fde7e5;--q:#98a2b3;--acc:#2f5bea}
@media (prefers-color-scheme:dark){:root{--bg:#0f1218;--card:#171b23;--ink:#e8eaf0;--mut:#9aa3b2;--line:#2a303b;--ok:#5fd38a;--okbg:#14301f;--run:#f2c14e;--runbg:#33290d;--bad:#ff8a80;--badbg:#3a1714;--q:#667085;--acc:#7c9bff}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:14px/1.45 system-ui,-apple-system,Segoe UI,sans-serif}
.wrap{max-width:1180px;margin:0 auto;padding:20px 16px 48px}
h1{font-size:22px;margin:0 0 2px}h2{font-size:13px;letter-spacing:.06em;text-transform:uppercase;color:var(--mut);margin:26px 0 10px}
.sub{color:var(--mut)}.live{display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--ok);margin-right:6px;animation:p 1.4s infinite}
@keyframes p{50%{opacity:.25}}
.top{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin-top:14px}
.stat{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:10px 12px}.stat b{display:block;font-size:22px}.stat span{color:var(--mut);font-size:12px}
.bar{height:10px;background:var(--line);border-radius:6px;overflow:hidden;margin-top:12px;display:flex}.bar i{display:block;height:100%}
.pipe{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:8px}
.stage{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:10px 12px;position:relative}
.stage .n{font-size:11px;color:var(--mut)}.stage b{display:block;margin:2px 0}.stage small{color:var(--mut)}
.stage.done{border-color:var(--ok)}.stage.active{border-color:var(--run);background:var(--runbg)}
.agents{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:12px}
.agent{background:var(--card);border:1px solid var(--run);border-radius:12px;padding:12px 14px}
.agent h3{margin:0 0 2px;font-size:15px}.agent .meta{color:var(--mut);font-size:12px;margin-bottom:8px}
ol.steps{list-style:none;margin:0;padding:0}ol.steps li{display:flex;gap:8px;align-items:baseline;padding:3px 0}
.dot{flex:none;width:16px;text-align:center;font-weight:700}.done .dot{color:var(--ok)}.active .dot{color:var(--run);animation:p 1s infinite}.failed .dot{color:var(--bad)}.todo .dot,.todo{color:var(--q)}
li small{color:var(--mut)}
.empty{color:var(--mut);padding:14px;border:1px dashed var(--line);border-radius:10px;background:var(--card)}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(64px,1fr));gap:6px}
.tile{border-radius:8px;border:1px solid var(--line);background:var(--card);padding:6px 4px;text-align:center;cursor:pointer;font-size:12px;font-weight:600}
.tile small{display:block;font-weight:400;color:var(--mut);font-size:10px}
.tile.pass{background:var(--okbg);border-color:var(--ok);color:var(--ok)}.tile.running{background:var(--runbg);border-color:var(--run);color:var(--run)}
.tile.fail,.tile.blocked{background:var(--badbg);border-color:var(--bad);color:var(--bad)}.tile.sel{outline:2px solid var(--acc)}
.detail{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:12px 14px;margin-top:10px}
.detail a{color:var(--acc)}.chk{display:inline-block;margin:2px 6px 2px 0;padding:1px 8px;border-radius:99px;font-size:12px}.chk.p{background:var(--okbg);color:var(--ok)}.chk.f{background:var(--badbg);color:var(--bad)}
.feed{background:var(--card);border:1px solid var(--line);border-radius:12px;max-height:280px;overflow:auto}
.feed div{padding:6px 12px;border-bottom:1px solid var(--line)}.feed div:last-child{border:0}.feed time{color:var(--mut);margin-right:8px;font-variant-numeric:tabular-nums}
.legend span{margin-right:14px;color:var(--mut);font-size:12px}.legend i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:4px;vertical-align:-1px}
.halt{background:var(--badbg);color:var(--bad);padding:10px 12px;border-radius:10px;margin-top:12px}
.ctl{margin:14px 0;display:flex;flex-wrap:wrap;gap:10px;align-items:center}
.ctl button{background:var(--ink,#111);color:#fff;border:0;border-radius:10px;padding:10px 16px;font-weight:600;cursor:pointer}
.ctl button.alt{background:transparent;color:inherit;border:1px solid currentColor}
.ctl button:disabled{opacity:.5;cursor:default}.ctl a{font-size:13px}.ctl #ctlmsg{flex-basis:100%}
</style></head><body><div class=wrap>
<h1>IST 420 agent pipeline</h1>
<div class=sub><span class=live></span><span id=upd>connecting…</span> · AI agents write course files; plain code (not the agents) decides pass or fail.</div>
<div class=ctl>
<button id=startbtn onclick="startRun()">&#9654; Start the full agent run</button>
<button id=asmbtn class=alt onclick="buildSite()">Build the Agentic Created site</button>
<a href="http://127.0.0.1:8440/" target=_blank>Agentic Created site (8440)</a>
<a href="http://127.0.0.1:8420/" target=_blank>Original generative site (8420)</a>
<div id=ctlmsg class=sub></div></div>
<div id=halt></div>
<div class=top id=top></div><div class=bar id=bar></div>
<h2>How it flows</h2><div class=pipe id=pipe></div>
<h2>Agents working now</h2><div class=agents id=agents></div>
<h2>All 44 jobs <span class=legend style="text-transform:none;letter-spacing:0"><span><i style="background:var(--ok)"></i>passed</span><span><i style="background:var(--run)"></i>working</span><span><i style="background:var(--bad)"></i>failed</span><span><i style="background:var(--q)"></i>not started</span></span></h2>
<div class=grid id=grid></div><div id=detail></div>
<h2>Activity</h2><div class=feed id=feed></div>
</div>
<script>
let sel=null,last=null;
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const dur=s=>{if(s==null)return'';s=Math.round(s);const m=Math.floor(s/60);return m?m+'m '+(s%60)+'s':s+'s'};
const ago=t=>{const s=Date.now()/1000-t;return (s>172800?Math.round(s/86400)+' days':s>7200?Math.round(s/3600)+' hours':dur(s))+' ago'};
const label=j=>(j.kind==='lecture'?'Lecture '+j.ident.toUpperCase():j.kind==='bank'?'Week '+j.ident+' quiz bank':j.ident[0].toUpperCase()+j.ident.slice(1)+' exam');
const sym={done:'✓',active:'●',todo:'○',failed:'✕'};
function steps(j){return '<ol class=steps>'+j.steps.map(s=>`<li class="${s.state}"><span class=dot>${sym[s.state]}</span><span>${esc(s.name)} ${s.detail?'<small>· '+esc(s.detail)+'</small>':''}</span></li>`).join('')+'</ol>'}
function render(d){
  last=d;const c=d.counts,p=c.pass||0,r=c.running||0,f=(c.fail||0)+(c.blocked||0),q=d.total-p-r-f;
  document.getElementById('upd').textContent='live · updated '+new Date(d.now*1000).toLocaleTimeString();
  document.getElementById('halt').innerHTML=d.halted?'<div class=halt><b>Halted:</b> '+esc(d.halted)+'</div>':'';
  document.getElementById('top').innerHTML=[[p+' / '+d.total,'jobs passed all checks'],[r,'agents working now'],[f,'failed'],[d.tokens?(d.tokens/1e6).toFixed(2)+'M':'0','tokens used (plan usage, not API $)']].map(a=>`<div class=stat><b>${a[0]}</b><span>${a[1]}</span></div>`).join('');
  document.getElementById('bar').innerHTML=`<i style="width:${p/d.total*100}%;background:var(--ok)"></i><i style="width:${r/d.total*100}%;background:var(--run)"></i><i style="width:${f/d.total*100}%;background:var(--bad)"></i>`;
  const a=d.assembled,done=p+f;
  const st=[['1','Plan','29 lectures, 13 quiz banks, 2 exams',d.total?'done':'todo'],
   ['2','Author agents',`${done+r} of ${d.total} started · ${r} working`,r?'active':(done>=d.total?'done':'todo')],
   ['3','Verifier (plain code)',`${p} passed · ${f} failed`,p+f?(r?'active':'done'):'todo'],
   ['4','Video integrator (code)',a?`${a.videos_linked} lectures · ${a.parts_linked} parts linked`:'not run yet',a?'done':'todo'],
   ['5','Assemble and test site',a?`last built ${ago(a.time)} · ${a.accepted_agent_jobs} agent jobs in it`:'not run yet',a?'done':'todo']];
  document.getElementById('pipe').innerHTML=st.map(s=>`<div class="stage ${s[3]}"><span class=n>STEP ${s[0]}</span><b>${s[1]}</b><small>${esc(s[2])}</small></div>`).join('');
  const run=d.jobs.filter(j=>j.status==='running');
  document.getElementById('agents').innerHTML=run.length?run.map(j=>`<div class=agent><h3>${label(j)}</h3><div class=meta>author agent · ${esc(j.engine||'')} · working ${dur(j.elapsed)}${j.idle!=null?' · last file '+dur(j.idle)+' ago':''}</div>${steps(j)}</div>`).join(''):'<div class=empty>No agent is working right now. Finished jobs are in the grid below; click one to see its steps, checks and files.</div>';
  document.getElementById('grid').innerHTML=d.jobs.map(j=>`<div class="tile ${j.status} ${sel===j.job?'sel':''}" onclick="pick('${j.job}')">${j.kind==='lecture'?j.ident.toUpperCase():j.kind==='bank'?'Q'+j.ident:j.ident.slice(0,3).toUpperCase()}<small>${j.kind==='lecture'?'lecture':j.kind==='bank'?'quiz':'exam'}</small></div>`).join('');
  const j=d.jobs.find(x=>x.job===sel);
  document.getElementById('detail').innerHTML=j?`<div class=detail><b>${label(j)}</b> · ${esc(j.status)}${j.elapsed?' · '+dur(j.elapsed):''}${j.tokens?' · '+(j.tokens/1000).toFixed(0)+'k tokens':''}<div class=sub>${esc(j.note)}</div>${steps(j)}${j.checks.length?'<div>'+j.checks.map(c=>`<span class="chk ${c.passed?'p':'f'}">${c.passed?'✓':'✕'} ${esc(c.check)}</span>`).join('')+'</div>':''}${j.files.length?'<div style="margin-top:8px"><b>Files the agent wrote</b><br>'+j.files.map(f=>`<a href="${f.url}" target=_blank>${esc(f.rel)}</a>`).join('<br>')+'</div>':''}</div>`:'';
  document.getElementById('feed').innerHTML=d.events.length?d.events.map(e=>`<div><time>${new Date(e.t*1000).toLocaleTimeString()}</time><b>${esc(e.job)}</b> ${esc(e.step)} <span class=sub>${esc(e.detail)}</span></div>`).join(''):'<div>No activity yet.</div>';
}
function pick(j){sel=sel===j?null:j;if(last)render(last)}
async function tick(){try{const r=await fetch('/api/state',{cache:'no-store'});render(await r.json())}catch(e){document.getElementById('upd').textContent='dashboard server not reachable'}}
async function post(u){const r=await fetch(u,{method:'POST'});return r.json()}
async function startRun(){if(!confirm('Start the full agent run? This launches all author agents (about a day of wall-clock on your plan limits).'))return;
  const d=await post('/api/start');document.getElementById('ctlmsg').textContent=d.message;}
async function buildSite(){document.getElementById('ctlmsg').textContent='Building…';
  const d=await post('/api/assemble');document.getElementById('ctlmsg').textContent=d.message;}
async function ctl(){try{const r=await fetch('/api/control',{cache:'no-store'});const d=await r.json();
  if(d.message)document.getElementById('ctlmsg').textContent=d.message;
  document.getElementById('startbtn').disabled=!!d.running}catch(e){}}
tick();setInterval(tick,2500);ctl();setInterval(ctl,5000);
</script></body></html>"""


# REQ is the file recording a "start the run" request; _proc remembers a run launched from the button so its progress can be reported.
REQ = swarm.SWARM / "start_request.json"
_proc = {"p": None}


def claude_logged_in() -> bool:
    """True if the Claude Code command-line tool (claude) reports a signed-in user. Any failure counts as not signed in."""
    try:
        r = subprocess.run(["claude", "auth", "status"], capture_output=True, text=True, timeout=20)
        return bool(json.loads(r.stdout).get("loggedIn"))
    except Exception:
        return False


def site_line() -> str:
    """One sentence saying when the Agentic Created site was last built, or that it has not been built yet."""
    f = swarm.SWARM / "agentic_site_report.json"
    if not f.is_file():
        return "Agentic Created site: not built yet (the assembly agent builds it after every lecture, quiz bank and exam passes)."
    r = json.loads(f.read_text())
    return f"Agentic Created site last built {r.get('built_at')} from {r.get('jobs_applied')} passing agent jobs."


def control_status() -> dict:
    """Return what the page's control box should say: whether a run is in progress, a start request is waiting, or neither."""
    p = _proc["p"]
    running = p is not None and p.poll() is None
    if running:
        return {"running": True, "message": "Agent run in progress (launched from this button). " + site_line()}
    if REQ.is_file():
        q = json.loads(REQ.read_text())
        return {"running": False, "message": q.get("message", "Start requested.") + " " + site_line(), "request": q}
    return {"running": False, "message": site_line()}


def request_start() -> dict:
    """Button: run the whole pipeline. Headless launch needs the claude CLI signed in; otherwise the request is queued for the Claude Code session."""
    if claude_logged_in():
        # headless: launch swarm.py in the background with the Claude Code engine and 6 parallel workers; its output goes to run.log.
        _proc["p"] = subprocess.Popen([sys.executable, "swarm.py", "run", "--engine", "claude", "--workers", "6"],
                                      cwd=str(swarm.config.CREW_ROOT), stdout=open(swarm.SWARM / "run.log", "a"), stderr=subprocess.STDOUT)
        msg = "Started: the full agent run is launching now (headless Claude Code)."
        mode = "headless"
    else:
        # Not signed in: leave a request file instead; the interactive Claude Code session that watches this dashboard starts the run.
        msg = ("Start requested at " + time.strftime("%H:%M:%S") + ". The claude CLI is not signed in, so the Claude Code "
               "session that is watching this dashboard will pick the request up and launch the agents.")
        mode = "queued"
    # Remember the request so the control box can show it, and add it to the activity feed.
    REQ.write_text(json.dumps({"requested_at": time.time(), "mode": mode, "message": msg, "picked_up": False}))
    swarm.log_event("pipeline", "start requested", mode)
    return {"ok": True, "mode": mode, "message": msg}


def request_assemble() -> dict:
    """Button: build the "Agentic Created" site in the background (runs assemble_site.py) and return a message for the page."""
    subprocess.Popen([sys.executable, "assemble_site.py"], cwd=str(swarm.config.CREW_ROOT),
                     stdout=open(swarm.SWARM / "assemble.log", "a"), stderr=subprocess.STDOUT)
    swarm.log_event("pipeline", "site build requested", "agentic created")
    return {"ok": True, "message": "Building the Agentic Created site from every passing job (about 30 seconds). Then refresh the 8440 link."}


class H(BaseHTTPRequestHandler):
    """The small web server's request handler: serves the page, the JSON data and the saved output files, and accepts two button POSTs."""
    def log_message(self, *a):
        """Silence the default access log so the terminal stays clean."""
        pass

    def send(self, code, body: bytes, ctype: str):
        """Send a complete response: status code, content type, no caching (so the page always shows fresh data), then the body bytes."""
        self.send_response(code)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def do_POST(self):
        """Handle the two buttons: /api/start launches the agent run, /api/assemble builds the site. Anything else is a 404."""
        path = urlparse(self.path).path
        if path == "/api/start":
            return self.send(200, json.dumps(request_start()).encode(), "application/json")
        if path == "/api/assemble":
            return self.send(200, json.dumps(request_assemble()).encode(), "application/json")
        self.send(404, b"not found", "text/plain")

    def do_GET(self):
        """Handle page loads: "/" (the page), /api/state, /api/control and /files/<job>/<path> (saved agent files)."""
        path = unquote(urlparse(self.path).path)
        if path in ("/", "/index.html"):
            return self.send(200, PAGE.encode(), "text/html; charset=utf-8")
        if path == "/api/state":
            try:
                return self.send(200, json.dumps(build_state()).encode(), "application/json")
            except Exception as e:  # never crash the page on a half-written file
                return self.send(500, json.dumps({"error": str(e)}).encode(), "application/json")
        if path == "/api/control":
            return self.send(200, json.dumps(control_status()).encode(), "application/json")
        if path.startswith("/files/"):
            # Serve a saved agent file, but only if it really lies inside swarm/out (blocks ../ tricks and symlink escapes).
            f = (swarm.OUT / path[len("/files/"):]).resolve()
            try:
                f.relative_to(swarm.OUT.resolve())
            except ValueError:
                return self.send(403, b"forbidden", "text/plain")
            if f.is_file():
                # Pick a Content-Type for the browser from the file ending; anything else is shown as plain text.
                ctype = {".svg": "image/svg+xml", ".json": "application/json", ".js": "text/javascript"}.get(f.suffix, "text/plain; charset=utf-8")
                return self.send(200, f.read_bytes(), ctype)
        self.send(404, b"not found", "text/plain")


if __name__ == "__main__":
    print(f"Dashboard: http://127.0.0.1:{PORT}")
    # Listen on the local machine only (127.0.0.1), so the dashboard is not reachable from other computers.
    ThreadingHTTPServer(("127.0.0.1", PORT), H).serve_forever()
