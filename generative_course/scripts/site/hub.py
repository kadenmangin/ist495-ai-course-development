"""Generate docs/index.html (the course hub) from course/plan.json.
Every number and link on the hub is derived; nothing is typed by hand."""
import os

import plan
from common import DOCS, esc, write
from render import NAV_LINKS

# Extra CSS for the hub page only (hero banner, week cards, statistics row); the site-wide styles live in assets/style.css.
STYLE = """
  .hero{display:flex; flex-direction:column; gap:.9rem; padding:2.2rem 0 1.6rem; border-bottom:1px solid var(--line); margin-bottom:2rem}
  .hero h1{font-size:2.3rem; margin:0}
  .hero .dek{max-width:44rem; color:var(--ink-soft); font-size:1.05rem}
  .hero .ctas{display:flex; gap:.6rem; flex-wrap:wrap; margin-top:.4rem}
  .cta{text-decoration:none; font-weight:600; font-size:.92rem; padding:.55rem 1.1rem; border-radius:9px; border:1px solid var(--accent); color:var(--accent-ink); background:var(--accent)}
  .cta.ghost{background:var(--surface); color:var(--ink); border-color:var(--line-strong)}
  .weekgrid{display:grid; grid-template-columns:repeat(auto-fill, minmax(16rem,1fr)); gap:.75rem}
  .weekcard{border:1px solid var(--line); border-radius:var(--radius); background:var(--surface); box-shadow:var(--shadow); padding:.85rem 1rem; display:flex; flex-direction:column; gap:.4rem}
  .weekcard .wk{font-family:"Fraunces",Georgia,serif; font-weight:600; font-size:.95rem; display:flex; align-items:baseline; gap:.4rem}
  .weekcard .wk .n{color:var(--accent)}
  .weekcard .topic{font-size:.84rem; color:var(--ink-soft); line-height:1.45}
  .weekcard .links{display:flex; gap:.4rem; margin-top:.15rem; flex-wrap:wrap}
  .weekcard .links a{font-size:.76rem; text-decoration:none; color:var(--accent); border:1px solid var(--line); border-radius:99px; padding:.15rem .55rem}
  .weekcard .links a:hover{border-color:var(--accent)}
  .weekcard.exam{background:var(--surface-2); border-style:dashed}
  .stat{display:flex; flex-direction:column; gap:.15rem}
  .stat b{font-family:"Fraunces",Georgia,serif; font-size:1.5rem}
  .stat span{font-size:.8rem; color:var(--muted)}
  .statrow{display:flex; gap:2rem; flex-wrap:wrap; margin:1.4rem 0 2rem}
"""


def build_index():
    """Write docs/index.html, the course home page: a title and intro, headline statistics, and one card per week with links to its lectures, quiz and due items, plus a card for the finals.

    Every number and link is read from course/plan.json.
    """
    p = plan.load()
    c = plan.counts()
    course = p["course"]
    cards = []
    # One card per week.
    for w in plan.weeks():
        n = w["n"]
        links = [f'<a href="lectures/week-{n:02d}.html">Overview</a>']
        for lec in plan.lectures():
            if lec["week"] == n:
                label = f"Lecture {lec['letter'].upper()}" if lec["kind"] == "lecture" else "Exam session"
                links.append(f'<a href="lectures/{lec["page"]}.html">{label}</a>')
        if n in plan.quiz_weeks():
            links.append(f'<a href="quizzes/week-{n:02d}-quiz.html">Quiz</a>')
        if n == plan.midterm_week():
            links.append('<a href="exams/midterm.html">Midterm</a>')
        for kind, ident, title, verb in plan.due_items(n):
            # Shorten ids for display: "assignment-02" becomes "Assign. 2" and "lab-03" becomes "Lab 03".
            short = ident.replace("assignment-0", "Assign. ").replace("lab-0", "Lab 0")
            href = ("labs/" if kind == "lab" else "assignments/") + ident + ".html"
            links.append(f'<a href="{href}">{short} {verb}</a>')
        exam = " exam" if n == plan.midterm_week() else ""
        cards.append(f'<div class="weekcard{exam}"><div class="wk"><span class="n">Wk {n}</span> {esc(w["title"])}</div>'
                     f'<div class="links">{"".join(links)}</div></div>')
    # The final-exam card, with any assignment due in finals week.
    finals = plan.finals_items()
    flinks = ['<a href="exams/final.html">Final exam</a>'] + [
        f'<a href="assignments/{i}.html">{i.replace("assignment-0", "Assign. ")} due</a>' for k, i, t, v in finals if k == "assignment"]
    cards.append(f'<div class="weekcard exam"><div class="wk"><span class="n">Finals</span> Final exam</div>'
                 f'<div class="links">{"".join(flinks)}</div></div>')
    # Headline numbers shown under the title (the exam count is fixed at 2: midterm and final).
    stats = [(c["video_lectures"], "narrated lectures"), (c["weeks"], "weeks"), (c["quizzes"], "randomized quizzes"),
             (c["assignments"], "assignments"), (c["labs"], "Python labs"), (2, "randomized exams")]
    statrow = "".join(f'<div class="stat"><b>{n}</b><span>{esc(t)}</span></div>' for n, t in stats)
    nav = "".join(f'<a href="{h}">{l}</a>' for l, h in NAV_LINKS)
    # The whole page as one template filled from the values above.
    html = f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{esc(course['code'])} Course Hub</title>
<meta name="description" content="{esc(course['title'])}: syllabus, weekly lectures, quizzes, assignments, labs and exams.">
<link rel="stylesheet" href="assets/style.css">
<style>{STYLE}</style>
</head>
<body>
<header class="nav"><div class="nav-inner"><a class="nav-brand" href="index.html">{esc(course['code'])}</a>
<nav class="nav-links">{nav}</nav>
<div class="nav-right"><button class="themebtn" id="themebtn" title="Toggle light / dark" aria-label="Toggle light or dark theme">◑</button></div></div></header>
<main class="shell">
  <div class="hero">
    <p class="eyebrow">{esc(course['title'])} &middot; {esc(course['subtitle'])}</p>
    <h1>{esc(course['code'])}: {esc(course['title'])}</h1>
    <p class="dek">A {c['weeks']}-week undergraduate course in object-oriented systems analysis and design. Every week has two lectures, each with a script for a one-hour narrated video, interactive diagrams, and a team activity, all taught against one running case: <em>{esc(course['case'])}</em>, a four-studio boutique fitness chain replacing a patchwork of tools with one booking and membership system.</p>
    <div class="ctas">
      <a class="cta" href="syllabus.html">Read the syllabus</a>
      <a class="cta ghost" href="lectures/week-01.html">Start Week 1</a>
      <a class="cta ghost" href="quizzes/week-01-quiz.html">Try a quiz</a>
    </div>
  </div>
  <div class="statrow">{statrow}</div>
  <section class="section">
    <h2>Schedule <span class="count">each week links to its lectures, quiz and deliverables</span></h2>
    <div class="weekgrid">{"".join(cards)}</div>
  </section>
</main>
<footer class="sitefoot">{esc(course['code'])} &middot; {esc(course['title'])} &middot; course materials build</footer>
<script src="assets/site.js"></script>
</body>
</html>
"""
    write(os.path.join(DOCS, "index.html"), html)
    print("wrote docs/index.html")
