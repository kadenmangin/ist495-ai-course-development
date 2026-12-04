#!/usr/bin/env python3
"""Render the syllabus, lectures, week overviews, assignments, labs and the course hub
as styled static pages under docs/. Source of truth stays the markdown and JSON in course/.

Usage:  python3 scripts/site/build_pages.py
Requires: pip install markdown  (scripts/site/requirements.txt)
"""
import json
import os
import re
import sys

# Allow importing the sibling modules (hub, lectures, plan, ...) when this file is run directly.
sys.path.insert(0, os.path.dirname(__file__))
import hub  # noqa: E402
import lectures  # noqa: E402
import plan  # noqa: E402
import script_tools  # noqa: E402
import sync_course  # noqa: E402
from common import COURSE, DOCS, read, write  # noqa: E402
import flow  # noqa: E402
import build_kb  # noqa: E402
import grades  # noqa: E402
import submissions  # noqa: E402
import troubleshoot_page  # noqa: E402
from render import crumbs, md_to_html, page, prevnext, strip_leading_h1  # noqa: E402
from rubrics import build_rubric_json  # noqa: E402


# ------------------------------------------------------------- Syllabus ---
def build_syllabus():
    """Render course/syllabus.md into docs/syllabus.html, with a link to the Week 1 syllabus walkthrough video."""
    html = md_to_html(read(os.path.join(COURSE, "syllabus.md")))
    title, html = strip_leading_h1(html)
    # A small "chip" link shown under the title; the Unicode escape is a play triangle.
    walkthrough = (
        '<p class="chip accent" style="display:inline-block;margin-bottom:1rem">'
        '<a href="lectures/week-01-a.html" style="text-decoration:none;color:inherit">'
        "\u25B6 Watch the 10-minute syllabus walkthrough (Week 1, Lecture A)</a></p>"
    )
    # Breadcrumb navigation, then the title, the walkthrough link and the rendered syllabus.
    body = crumbs(("Course Home", "index.html"), ("Syllabus", None)) + f"<h1>{title}</h1>" + walkthrough + html
    out = page("Syllabus", "IST 420 course syllabus: description, objectives, grading, policies, and the schedule.",
               body, depth=0, active=None)
    write(os.path.join(DOCS, "syllabus.html"), out)
    print("wrote docs/syllabus.html")


def build_rubric_scorer_section(rubric_id, raw_markdown):
    """A live rubric-to-score widget, built directly from the assignment's
    own "## Grading rubric" table — see scripts/site/rubrics.py and
    docs/assets/rubric-scorer.js.
    """
    rubric = build_rubric_json(rubric_id, raw_markdown, total_points=100)
    if not rubric["criteria"]:
        return ""
    # Embed the rubric as JSON inside a <script> tag; escaping the closing script tag stops the data from ending the tag early.
    rubric_json = json.dumps(rubric, ensure_ascii=False).replace("</script>", "<\\/script>")
    return (
        '<h2>Score this rubric</h2>'
        '<p>Self-assess your draft against each criterion below before you submit. '
        "This maps your picks to an estimated score using a fixed convention — "
        "see the note inside the tool.</p>"
        '<div id="rubricroot"></div>'
        f"<script>window.RUBRIC = {rubric_json};</script>"
        '<script src="../assets/grades-core.js"></script>'
        '<script src="../assets/rubric-scorer.js"></script>'
    )


def build_dropbox_section(item_id, title):
    """The submission form (docs/assets/dropbox.js) shown on every assignment and lab page that has a rubric."""
    # Settings read by dropbox.js (docs/assets/dropbox.js), embedded the same safe way.
    cfg = json.dumps({"itemId": item_id, "title": title}).replace("</script>", "<\\/script>")
    return (
        '<link rel="stylesheet" href="../assets/dropbox.css">'
        '<section class="dropbox" aria-labelledby="dbh"><h2 id="dbh">Submit your work</h2>'
        "<p>Upload your finished file here. It goes to your instructor, and you get a receipt number. "
        "An AI assistant may also give you a provisional score against the rubric above.</p>"
        '<div id="dropboxroot"></div></section>'
        f"<script>window.DROPBOX = {cfg};</script>"
        '<script src="../assets/dropbox.js"></script>'
    )


def build_assignments():
    """Render every assignment page into docs/assignments/ (task text, the solution key in a collapsible block, the rubric scorer and the submission form), plus the shared case packet."""
    build_case_packet()
    # Assignment ids such as assignment-01, from the course plan.
    ids = sorted(a["id"] for a in plan.load()["assignments"])
    written = 0
    for aid in ids:
        n = int(aid.rsplit("-", 1)[1])
        num = f"{n:02d}"
        # Each assignment has a task file and an optional solutions file.
        a_path = os.path.join(COURSE, "assignments", f"assignment-{num}.md")
        s_path = os.path.join(COURSE, "assignments", f"assignment-{num}-solutions.md")
        if not os.path.exists(a_path):
            continue
        a_raw = read(a_path)
        a_html = md_to_html(a_raw)
        title, a_html = strip_leading_h1(a_html)
        body = crumbs(("Course Home", "../index.html"), ("Assignments", None), (f"Assignment {n}", None))
        body += f"<h1>{title}</h1>"
        body += '<p class="chip accent" style="display:inline-block;margin-bottom:1rem">' \
                '<a href="case-pulse-fitness.html" style="text-decoration:none;color:inherit">' \
                "\U0001F4C1 Pulse Fitness case packet</a></p>"
        body += a_html
        # The solution key is included in a collapsed <details> block when it exists.
        if os.path.exists(s_path):
            s_html = md_to_html(read(s_path))
            _, s_html = strip_leading_h1(s_html)
            body += (
                '<details class="solution"><summary>Solution &amp; grading key</summary>'
                f'<div class="solution-body">{s_html}</div></details>'
            )
        body += build_rubric_scorer_section(f"assignment-{num}", a_raw)
        body += build_dropbox_section(f"assignment-{num}", f"Assignment {n}")
        # Prefer the generated week-by-week navigation (flow); fall back to simple previous/next links between assignments.
        flow_href = f"assignments/assignment-{num}.html"
        prev_href = f"assignment-{n-1:02d}.html" if n > 1 else None
        next_href = f"assignment-{n+1:02d}.html" if n < len(ids) else None
        body += flow.nav_html(flow_href) or prevnext(prev_href, f"Assignment {n-1}" if prev_href else "", next_href, f"Assignment {n+1}" if next_href else "")
        out = page(f"Assignment {n}", f"Assignment {n} for IST 420 Systems Analysis and Design, with rubric and solution key.",
                    body, depth=1, active="Assignments")
        write(os.path.join(DOCS, "assignments", f"assignment-{num}.html"), out)
        written += 1
    print(f"wrote {written} assignment pages")


def build_case_packet():
    """Render the shared Pulse Fitness case packet (the running scenario used by every assignment) into docs/assignments/case-pulse-fitness.html."""
    path = os.path.join(COURSE, "assignments", "CASE-pulse-fitness.md")
    html = md_to_html(read(path))
    title, html = strip_leading_h1(html)
    body = crumbs(("Course Home", "../index.html"), ("Assignments", None), ("Case Packet", None))
    body += f"<h1>{title}</h1>{html}"
    out = page("Pulse Fitness Case", "The shared running case packet used by every IST 420 assignment.",
                body, depth=1, active="Assignments")
    write(os.path.join(DOCS, "assignments", "case-pulse-fitness.html"), out)


# ----------------------------------------------------------------- Labs ---
def code_block(code, label=""):
    """Return HTML for a code listing with an optional caption bar and a Copy button. The code is HTML-escaped first."""
    escaped = (code.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;"))
    cap = f'<div class="capbar"><span>{label}</span><button class="copybtn" type="button">Copy</button></div>' if label else ""
    return f'<div class="codeblock">{cap}<pre><code>{escaped}</code></pre></div>'


def build_labs():
    """Render every lab into docs/labs/: the README, starter code, rubric, a collapsed reference solution, the submission form and navigation links."""
    names = sorted(l["id"] for l in plan.load()["labs"])
    # Ids of the labs that accept submissions; only those get a submit form.
    lab_items = set(submissions.build())
    for i, name in enumerate(names):
        lab_dir = os.path.join(COURSE, "labs", name)
        readme = os.path.join(lab_dir, "README.md")
        rubric = os.path.join(lab_dir, "rubric.md")
        if not os.path.exists(readme):
            continue
        html = md_to_html(read(readme))
        title, html = strip_leading_h1(html)
        body = crumbs(("Course Home", "../index.html"), ("Labs", None), (title, None))
        body += f"<h1>{title}</h1>{html}"

        # Show each starter .py file so students can read it on the page.
        starter_dir = os.path.join(lab_dir, "starter")
        if os.path.isdir(starter_dir):
            for fname in sorted(os.listdir(starter_dir)):
                if fname.endswith(".py"):
                    body += f"<h3>Starter: <code>{fname}</code></h3>"
                    body += code_block(read(os.path.join(starter_dir, fname)), f"starter/{fname}")

        if os.path.exists(rubric):
            r_html = md_to_html(read(rubric))
            _, r_html = strip_leading_h1(r_html)
            body += "<h2>Rubric</h2>" + r_html

        # Reference solutions are shown inside a collapsed <details> block.
        solution_dir = os.path.join(lab_dir, "solution")
        if os.path.isdir(solution_dir):
            sol_body = ""
            for fname in sorted(os.listdir(solution_dir)):
                if fname.endswith(".py"):
                    sol_body += f"<h3><code>{fname}</code></h3>"
                    sol_body += code_block(read(os.path.join(solution_dir, fname)), f"solution/{fname}")
            body += (
                '<details class="solution"><summary>Reference solution</summary>'
                f'<div class="solution-body">{sol_body}</div></details>'
            )

        if name in lab_items:
            body += build_dropbox_section(name, title)
        # Fallback previous/next links between labs, used only when the page flow has no entry.
        prev_href = f"{names[i-1]}.html" if i > 0 else None
        next_href = f"{names[i+1]}.html" if i < len(names) - 1 else None
        flow_href = f"labs/{name}.html"
        body += flow.nav_html(flow_href) or prevnext(prev_href, names[i-1].replace("-", " ").title() if prev_href else "",
                          next_href, names[i+1].replace("-", " ").title() if next_href else "")
        out = page(title, f"{title} for IST 420 Systems Analysis and Design: instructions, starter code, rubric, and solution.",
                    body, depth=1, active="Labs")
        write(os.path.join(DOCS, "labs", f"{name}.html"), out)
    print(f"wrote {len(names)} lab pages")


def build_all():
    """Run the whole site build in order: sync course files, process lecture scripts, then build every page type, the grades page, the helper's knowledge, the troubleshooting page and the navigation manifest."""
    sync_course.sync()
    script_tools.process_all(fix=True)
    build_syllabus()
    lectures.build_all()
    build_assignments()
    build_labs()
    hub.build_index()
    grades.build()
    build_kb.main()
    troubleshoot_page.build()
    flow.write_manifest()


if __name__ == "__main__":
    build_all()
