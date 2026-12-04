"""Shared page chrome and markdown rendering for every generated page.

No external resources are loaded at runtime: fonts fall back to the system
stack named in docs/assets/style.css."""
import re

import markdown as md

from common import esc, slugify

# Markdown extensions used everywhere: tables, fenced code blocks, tidy lists, and {: .class } attributes.
MD_EXT = ["tables", "fenced_code", "sane_lists", "attr_list"]
# LIST_ITEM_RE matches the start of a bullet or numbered list line; FENCE_RE matches a code fence line.
LIST_ITEM_RE = re.compile(r"^\s*(?:[-*+]|\d+\.)\s+")
FENCE_RE = re.compile(r"^\s*```")

# Top navigation bar entries as (label, page path relative to the site root).
# Each points at the first page of its section.
NAV_LINKS = [
    ("Syllabus", "syllabus.html"),
    ("Lectures", "lectures/week-01.html"),
    ("Quizzes", "quizzes/week-01-quiz.html"),
    ("Assignments", "assignments/assignment-01.html"),
    ("Labs", "labs/lab-00.html"),
    ("Exams", "exams/midterm.html"),
    ("Grades", "grades.html"),
    ("Troubleshooting / Inbox", "troubleshooting.html"),
]


def ensure_blank_before_lists(text):
    """python-markdown needs a blank line before a list even when the preceding
    line ends with ':' - insert one wherever it is missing (outside code fences)."""
    out = []
    in_fence = False
    for line in text.split("\n"):
        # Track whether we are inside a code block; list-like lines in code must be left alone.
        if FENCE_RE.match(line):
            in_fence = not in_fence
        elif not in_fence and LIST_ITEM_RE.match(line):
            # Insert a blank line when a list starts right after a non-list line, because the markdown library would not start a list there.
            prev = out[-1] if out else ""
            if prev.strip() != "" and not LIST_ITEM_RE.match(prev):
                out.append("")
        out.append(line)
    return "\n".join(out)


def md_to_html(text, toc=False):
    """Convert markdown text to HTML.

    toc=True also adds a table-of-contents extension, which gives headings id attributes (made with the
    site's own slugify so anchor links match the quiz and lecture links). Tables are wrapped for scrolling.
    """
    ext = MD_EXT + (["toc"] if toc else [])
    # Use the site's slugify so heading ids match the anchors computed elsewhere.
    cfg = {"toc": {"slugify": lambda value, sep: slugify(value, sep)}} if toc else {}
    html = md.markdown(ensure_blank_before_lists(text), extensions=ext, extension_configs=cfg)
    return wrap_tables(html)


def wrap_tables(html):
    """Put each table in a scroll container so a wide table never widens the page on a phone."""
    return re.sub(r"<table>.*?</table>", lambda m: '<div class="tablewrap">' + m.group(0) + "</div>", html, flags=re.S)


def strip_leading_h1(html):
    """Remove a leading <h1> from HTML.

    Returns (title_text, remaining_html); title_text is None if the HTML does not start with an h1.
    """
    m = re.match(r"\s*<h1>(.*?)</h1>\s*", html, re.S)
    if m:
        return re.sub("<[^>]+>", "", m.group(1)).strip(), html[m.end():]
    return None, html


def crumbs(*parts):
    """Build the breadcrumb line. Each part is (label, href); a part with no href is shown as plain text (the current page)."""
    bits = []
    for label, href in parts:
        bits.append(f'<a href="{href}">{label}</a>' if href else f"<span>{label}</span>")
    return '<p class="crumbs">' + " / ".join(bits) + "</p>"


def prevnext(prev_href, prev_label, next_href, next_label):
    """Build the previous/next navigation bar. A missing href leaves an empty slot, keeping the other link on its side."""
    left = (f'<a href="{prev_href}"><span class="lbl">← Previous</span>{prev_label}</a>'
            if prev_href else "<span></span>")
    right = (f'<a class="next" href="{next_href}"><span class="lbl">Next →</span>{next_label}</a>'
             if next_href else "")
    return f'<div class="prevnext">{left}{right}</div>'


def page(title, description, body_html, depth=1, active=None, main_class="narrow",
         css=(), js=(), head_extra=""):
    """css/js: asset file names under docs/assets (e.g. 'lecture.css')."""
    # Relative path back to the site root: depth is how many folders deep the page sits (docs/lectures/x.html is depth 1).
    prefix = "../" * depth
    # Navigation links, with the current section highlighted using the 'current' class.
    nav_items = "".join(
        '<a href="{}{}"{}>{}</a>'.format(prefix, href, ' class="current"' if label == active else "", label)
        for label, href in NAV_LINKS
    )
    # Link target for the brand name in the header.
    home_href = prefix + "index.html" if depth else "index.html"
    css_links = "".join(f'<link rel="stylesheet" href="{prefix}assets/{c}">\n' for c in css)
    js_tags = "".join(f'<script src="{prefix}{j}"></script>\n' for j in js)
    return (
        # Assemble the full HTML document: head (title, description, stylesheets), nav bar, main content, footer, scripts.
        "<!doctype html>\n<html lang=\"en\">\n<head>\n"
        "<meta charset=\"utf-8\">\n"
        "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n"
        f"<title>{esc(title)}</title>\n"
        f"<meta name=\"description\" content=\"{esc(description)}\">\n"
        f'<link rel="stylesheet" href="{prefix}assets/style.css">\n'
        f"{css_links}{head_extra}"
        "</head>\n<body>\n"
        '<header class="nav"><div class="nav-inner">'
        f'<a class="nav-brand" href="{home_href}">IST 420</a>'
        f'<nav class="nav-links">{nav_items}</nav>'
        '<div class="nav-right"><button class="themebtn" id="themebtn" '
        'title="Toggle light / dark" aria-label="Toggle light or dark theme">◑</button></div>'
        "</div></header>\n"
        f'<main class="shell {main_class}">{body_html}</main>\n'
        '<footer class="sitefoot">IST 420 &middot; Systems Analysis and Design '
        '&middot; course materials build</footer>\n'
        f'<script src="{prefix}assets/site.js"></script>\n'
        f"{js_tags}"
        "</body>\n</html>\n"
    )
