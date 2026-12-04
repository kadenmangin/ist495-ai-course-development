#!/usr/bin/env python3
"""Render the syllabus, lectures, assignments, and labs as styled pages under
docs/, sharing docs/assets/style.css and docs/assets/site.js with the
interactive quizzes/exams. Source of truth stays the markdown in course/.

Usage:  python3 scripts/site/build_pages.py
Requires: pip install markdown  (scripts/site/requirements.txt)

How it works: each build_* function reads markdown files from course/, converts them to HTML with the python-markdown library,
wraps the result in the shared page layout (page()), and writes the finished file under docs/. The quizzes and exams are
built by a separate script (build_quizzes.py). The docs/ folder is what gets published as the course website.
"""
import os
import re

import markdown as md

# REPO is the tech_pm_course folder (two levels above this script); COURSE holds the markdown sources, DOCS the generated website.
REPO = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
COURSE = os.path.join(REPO, "course")
DOCS = os.path.join(REPO, "docs")

# python-markdown extensions: tables, fenced ``` code blocks, tidier lists, and {: attributes } on elements.
MD_EXT = ["tables", "fenced_code", "sane_lists", "attr_list"]

# A line that starts a list item: optional spaces, then a bullet (- * +) or a number and a dot, then a space.
LIST_ITEM_RE = re.compile(r"^\s*(?:[-*+]|\d+\.)\s+")
# A line that opens or closes a fenced code block (three backticks).
FENCE_RE = re.compile(r"^\s*```")


def ensure_blank_before_lists(text):
    """python-markdown (unlike GitHub's CommonMark renderer) needs a blank
    line before a list even when the preceding line ends with ':' — insert
    one wherever it's missing, skipping fenced code blocks.
    """
    lines = text.split("\n")
    out = []
    # While inside a code fence, lines that look like list items are code, not lists, so they are left alone.
    in_fence = False
    for line in lines:
        if FENCE_RE.match(line):
            in_fence = not in_fence
        elif not in_fence and LIST_ITEM_RE.match(line):
            # Add a blank line only when the previous line is text (not blank and not itself a list item).
            prev = out[-1] if out else ""
            if prev.strip() != "" and not LIST_ITEM_RE.match(prev):
                out.append("")
        out.append(line)
    return "\n".join(out)

# Google Fonts links added to every page <head>.
FONT_LINKS = (
    '<link rel="preconnect" href="https://fonts.googleapis.com">\n'
    '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n'
    '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600'
    '&family=IBM+Plex+Mono:wght@400;500&family=Public+Sans:wght@400;600&display=swap">\n'
)

# The top navigation bar: (label shown, page address relative to docs/).
NAV_LINKS = [
    ("Syllabus", "syllabus.html"),
    ("Lectures", "lectures/week-01.html"),
    ("Quizzes", "quizzes/week-01-quiz.html"),
    ("Assignments", "assignments/assignment-01.html"),
    ("Labs", "labs/lab-00.html"),
    ("Exams", "exams/midterm.html"),
]


def md_to_html(text):
    """Convert markdown text to an HTML string (after making sure lists are preceded by a blank line)."""
    return md.markdown(ensure_blank_before_lists(text), extensions=MD_EXT)


def strip_leading_h1(html):
    """Remove the first <h1>...</h1> (the markdown's own title) — the page
    template supplies its own heading via the crumbs/title area instead.
    Returns (title_text, remaining_html).
    """
    # Match a heading at the very start of the page; re.S lets "." cross line breaks.
    m = re.match(r"\s*<h1>(.*?)</h1>\s*", html, re.S)
    if m:
    # Strip any tags inside the heading to get its plain text.
        title = re.sub("<[^>]+>", "", m.group(1)).strip()
        return title, html[m.end():]
    return None, html


def page(title, description, body_html, depth=1, active=None, favicon_note=""):
    """Wrap body_html in the full page layout and return the complete HTML document as a string.

    depth is how many folders below docs/ the page lives (0 = docs/, 1 = docs/lectures/ ...), so links and the stylesheet
    can climb back to the top with "../". active names the nav item to highlight. favicon_note is unused.
    """
    # Prefix that leads from this page back up to the docs/ folder, e.g. "../" for one level down.
    prefix = "../" * depth
    # Build the nav links; the current section gets class="current" for highlighting.
    nav_items = "".join(
        '<a href="{}{}"{}>{}</a>'.format(
            prefix, href, ' class="current"' if label == active else "", label
        )
        for label, href in NAV_LINKS
    )
    # The home link: from a page inside a subfolder go back up first.
    home_href = prefix + "index.html" if depth else "index.html"
    return (
        "<!doctype html>\n<html lang=\"en\">\n<head>\n"
        "<meta charset=\"utf-8\">\n"
        "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n"
        f"<title>{title}</title>\n"
        f"<meta name=\"description\" content=\"{description}\">\n"
        f"{FONT_LINKS}"
        f'<link rel="stylesheet" href="{prefix}assets/style.css">\n'
        "</head>\n<body>\n"
        '<header class="nav"><div class="nav-inner">'
        f'<a class="nav-brand" href="{home_href}">ETI 3XX</a>'
        f'<nav class="nav-links">{nav_items}</nav>'
        '<div class="nav-right"><button class="themebtn" id="themebtn" '
        'title="Toggle light / dark" aria-label="Toggle light or dark theme">◑</button></div>'
        "</div></header>\n"
        f'<main class="shell narrow">{body_html}</main>\n'
        '<footer class="sitefoot">ETI 3XX &middot; Technology Project Management '
        '&middot; Penn State College of IST &middot; course materials build</footer>\n'
        f'<script src="{prefix}assets/site.js"></script>\n'
        "</body>\n</html>\n"
    )


def read(path):
    """Return the text of a UTF-8 file."""
    with open(path, encoding="utf-8") as f:
        return f.read()


def write(path, content):
    """Write text to a file, creating its folder first if needed."""
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8") as f:
        f.write(content)


def crumbs(*parts):
    """parts: list of (label, href_or_None). href None = current page (no link)."""
    bits = []
    for label, href in parts:
        bits.append(f'<a href="{href}">{label}</a>' if href else f"<span>{label}</span>")
    return '<p class="crumbs">' + " / ".join(bits) + "</p>"


def prevnext(prev_href, prev_label, next_href, next_label):
    """Return the previous/next navigation block; an empty prev or next hides that side."""
    left = f'<a href="{prev_href}"><span class="lbl">← Previous</span>{prev_label}</a>' if prev_href else "<span></span>"
    right = f'<a class="next" href="{next_href}"><span class="lbl">Next →</span>{next_label}</a>' if next_href else ""
    return f'<div class="prevnext">{left}{right}</div>'


# ------------------------------------------------------------- Syllabus ---
def build_syllabus():
    """Build docs/syllabus.html from course/syllabus.md."""
    # Convert the markdown syllabus to HTML, take its title out, and place it in a page with a breadcrumb trail.
    html = md_to_html(read(os.path.join(COURSE, "syllabus.md")))
    title, html = strip_leading_h1(html)
    body = crumbs(("Course Home", "index.html"), ("Syllabus", None)) + f"<h1>{title}</h1>" + html
    out = page("Syllabus", "ETI 3XX course syllabus: description, objectives, grading, policies, and the 14-week schedule.",
                body, depth=0, active=None)
    write(os.path.join(DOCS, "syllabus.html"), out)
    print("wrote docs/syllabus.html")


# ------------------------------------------------------------- Lectures ---
def build_lectures():
    """Build one page per week (docs/lectures/week-01.html ... week-14.html) from the markdown lecture notes."""
    # Fourteen teaching weeks.
    weeks = list(range(1, 15))
    for i, wk in enumerate(weeks):
        num = f"{wk:02d}"
        path = os.path.join(COURSE, "lectures", f"week-{num}.md")
        # Skip weeks that have no markdown file yet.
        if not os.path.exists(path):
            continue
        html = md_to_html(read(path))
        title, html = strip_leading_h1(html)
        body = crumbs(("Course Home", "../index.html"), ("Lectures", None), (f"Week {wk}", None))
        body += f"<h1>{title}</h1>{html}"
        # Previous/next links are None at the ends of the series.
        prev_href = f"week-{weeks[i-1]:02d}.html" if i > 0 else None
        next_href = f"week-{weeks[i+1]:02d}.html" if i < len(weeks) - 1 else None
        body += prevnext(prev_href, f"Week {weeks[i-1]}" if prev_href else "", next_href, f"Week {weeks[i+1]}" if next_href else "")
        out = page(f"Week {wk} Lecture", f"Lecture notes for Week {wk} of ETI 3XX Technology Project Management.",
                    body, depth=1, active="Lectures")
        write(os.path.join(DOCS, "lectures", f"week-{num}.html"), out)
    print(f"wrote {len(weeks)} lecture pages")


# ---------------------------------------------------------- Assignments ---
def build_assignments():
    """Build the six assignment pages (and the shared case packet). Each page includes a collapsible solution key when one exists."""
    build_case_packet()
    # Six assignments, numbered 1 to 6.
    for n in range(1, 7):
        num = f"{n:02d}"
        a_path = os.path.join(COURSE, "assignments", f"assignment-{num}.md")
        s_path = os.path.join(COURSE, "assignments", f"assignment-{num}-solutions.md")
        if not os.path.exists(a_path):
            continue
        a_html = md_to_html(read(a_path))
        title, a_html = strip_leading_h1(a_html)
        body = crumbs(("Course Home", "../index.html"), ("Assignments", None), (f"Assignment {n}", None))
        body += f"<h1>{title}</h1>"
        # A small link chip at the top that points every assignment to the shared case packet.
        body += '<p class="chip accent" style="display:inline-block;margin-bottom:1rem">' \
                '<a href="case-summit-outdoors.html" style="text-decoration:none;color:inherit">' \
                "\U0001F4C1 Summit Outdoors case packet</a></p>"
        body += a_html
        # The solution is hidden inside a collapsible <details> box so students see it only when they choose to.
        if os.path.exists(s_path):
            s_html = md_to_html(read(s_path))
            _, s_html = strip_leading_h1(s_html)
            body += (
                '<details class="solution"><summary>Solution &amp; grading key</summary>'
                f'<div class="solution-body">{s_html}</div></details>'
            )
        prev_href = f"assignment-{n-1:02d}.html" if n > 1 else None
        next_href = f"assignment-{n+1:02d}.html" if n < 6 else None
        body += prevnext(prev_href, f"Assignment {n-1}" if prev_href else "", next_href, f"Assignment {n+1}" if next_href else "")
        out = page(f"Assignment {n}", f"Assignment {n} for ETI 3XX Technology Project Management, with rubric and solution key.",
                    body, depth=1, active="Assignments")
        write(os.path.join(DOCS, "assignments", f"assignment-{num}.html"), out)
    print("wrote 6 assignment pages")


def build_case_packet():
    """Build docs/assignments/case-summit-outdoors.html, the running case study that every assignment uses."""
    path = os.path.join(COURSE, "assignments", "CASE-summit-outdoors.md")
    html = md_to_html(read(path))
    title, html = strip_leading_h1(html)
    body = crumbs(("Course Home", "../index.html"), ("Assignments", None), ("Case Packet", None))
    body += f"<h1>{title}</h1>{html}"
    out = page("Summit Outdoors Case", "The shared running case packet used by every ETI 3XX assignment.",
                body, depth=1, active="Assignments")
    write(os.path.join(DOCS, "assignments", "case-summit-outdoors.html"), out)


# ----------------------------------------------------------------- Labs ---
def code_block(code, label=""):
    """Return HTML for a code listing with an optional caption bar and Copy button. The code is HTML-escaped so it shows as text."""
    # Escape &, < and > so the browser does not treat the code as HTML tags.
    escaped = (code.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;"))
    cap = f'<div class="capbar"><span>{label}</span><button class="copybtn" type="button">Copy</button></div>' if label else ""
    return f'<div class="codeblock">{cap}<pre><code>{escaped}</code></pre></div>'


def build_labs():
    """Build the seven lab pages (lab-00 ... lab-06): instructions, starter code, rubric and a collapsible reference solution."""
    # Lab folders are named lab-00 through lab-06.
    names = [f"lab-{n:02d}" for n in range(0, 7)]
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

        # Show every starter Python file in a code block.
        starter_dir = os.path.join(lab_dir, "starter")
        if os.path.isdir(starter_dir):
            for fname in sorted(os.listdir(starter_dir)):
                if fname.endswith(".py"):
                    body += f"<h3>Starter: <code>{fname}</code></h3>"
                    body += code_block(read(os.path.join(starter_dir, fname)), f"starter/{fname}")

        # Add the grading rubric if the lab has one.
        if os.path.exists(rubric):
            r_html = md_to_html(read(rubric))
            _, r_html = strip_leading_h1(r_html)
            body += "<h2>Rubric</h2>" + r_html

        # Reference solutions go in a collapsible block, hidden by default.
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

        # Previous/next links between labs; the label is made from the folder name ("lab-01" becomes "Lab 01").
        prev_href = f"{names[i-1]}.html" if i > 0 else None
        next_href = f"{names[i+1]}.html" if i < len(names) - 1 else None
        body += prevnext(prev_href, names[i-1].replace("-", " ").title() if prev_href else "",
                          next_href, names[i+1].replace("-", " ").title() if next_href else "")
        out = page(title, f"{title} for ETI 3XX Technology Project Management: instructions, starter code, rubric, and solution.",
                    body, depth=1, active="Labs")
        write(os.path.join(DOCS, "labs", f"{name}.html"), out)
    print(f"wrote {len(names)} lab pages")


# Run all four builders in order when the file is executed directly.
if __name__ == "__main__":
    build_syllabus()
    build_lectures()
    build_assignments()
    build_labs()
