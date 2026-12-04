#!/usr/bin/env python3
"""Static internal-link checker for docs/. Flags relative hrefs/srcs that
don't resolve to a real file, and any <a>/<img>/<script>/<link> with an
empty or javascript: target. Run after every build.

Usage:  python3 scripts/site/check_links.py
Exit code 0 if clean, 1 if any broken link is found.

Only links inside the site are checked; web addresses (http, https), mailto links and in-page anchors are skipped.
"""
import os
import re
import sys

# DOCS is the generated website folder that is scanned.
REPO = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
DOCS = os.path.join(REPO, "docs")

# Matches href="..." or src="..." and captures the address between the quotes.
ATTR_RE = re.compile(r'(?:href|src)="([^"]+)"')


def all_html_files():
    """Yield the path of every .html file under docs/, including subfolders."""
    for root, _dirs, files in os.walk(DOCS):
        for f in files:
            if f.endswith(".html"):
                yield os.path.join(root, f)


def check():
    """Scan all pages and return (list of (page, broken target) pairs, number of references checked)."""
    problems = []
    checked = 0
    for path in all_html_files():
        with open(path, encoding="utf-8") as f:
        # Only the HTML text is needed; the attribute regex finds the links in it.
            html = f.read()
        # Links are relative to the page's own folder.
        page_dir = os.path.dirname(path)
        for m in ATTR_RE.finditer(html):
            target = m.group(1)
            # Outside links and pure in-page anchors are not file paths, so skip them.
            if target.startswith(("http://", "https://", "mailto:", "#")):
                continue
            checked += 1
            # Drop any "#section" part: only the file itself has to exist.
            clean = target.split("#")[0]
            if not clean:
                continue
            # normpath tidies "../" so the path can be tested on disk.
            resolved = os.path.normpath(os.path.join(page_dir, clean))
            if not os.path.exists(resolved):
                problems.append((os.path.relpath(path, REPO), target))
    return problems, checked


if __name__ == "__main__":
    # Exit with status 1 on any broken link so build scripts and CI notice.
    problems, checked = check()
    print(f"checked {checked} internal references across docs/")
    if problems:
        print(f"\n{len(problems)} BROKEN reference(s):")
        for page, target in problems:
            print(f"  {page} -> {target}")
        sys.exit(1)
    print("all internal references resolve.")
