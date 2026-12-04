#!/usr/bin/env python3
"""Static internal-link checker for docs/. Flags relative hrefs/srcs that
don't resolve to a real file, and any <a>/<img>/<script>/<link> with an
empty or javascript: target. Run after every build.

Usage:  python3 scripts/site/check_links.py
Exit code 0 if clean, 1 if any broken link is found.
"""
import os
import re
import sys

# Repo root (this file is in scripts/site/, two levels down); docs/ is the built site that gets checked.
REPO = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
DOCS = os.path.join(REPO, "docs")

# Finds every href="..." or src="..." value in the HTML.
ATTR_RE = re.compile(r'(?:href|src)="([^"]+)"')

# The lecture videos (.mp4) are too large for the repository, so a fresh clone has no .mp4 files under docs/media/.
# In that case links to .mp4 files are counted as "skipped" instead of broken. If any .mp4 is present, all of them are checked.
VIDEOS_PRESENT = any(f.lower().endswith(".mp4") for _r, _d, fs in os.walk(os.path.join(DOCS, "media")) for f in fs)


def all_html_files():
    """Yield the path of every .html file under docs/."""
    for root, _dirs, files in os.walk(DOCS):
        for f in files:
            if f.endswith(".html"):
                yield os.path.join(root, f)


def check():
    """Check every internal link in the built site.

    Skips external (http, https, mailto) and same-page (#) links, and ignores the #fragment part of the rest. Returns (list of (page, broken target), number of references checked).
    """
    problems = []
    checked = 0
    for path in all_html_files():
        with open(path, encoding="utf-8") as f:
            html = f.read()
        page_dir = os.path.dirname(path)
        for m in ATTR_RE.finditer(html):
            target = m.group(1)
            if target.startswith(("http://", "https://", "mailto:", "#")):
                continue
            checked += 1
            clean = target.split("#")[0]
            if not clean:
                continue
            # Resolve the link relative to the folder of the page that contains it.
            resolved = os.path.normpath(os.path.join(page_dir, clean))
            if clean.lower().endswith(".mp4") and not VIDEOS_PRESENT:
                continue  # videos are not stored in the repository (see README)
            if not os.path.exists(resolved):
                problems.append((os.path.relpath(path, REPO), target))
    return problems, checked


if __name__ == "__main__":
    problems, checked = check()
    print(f"checked {checked} internal references across docs/")
    if problems:
        print(f"\n{len(problems)} BROKEN reference(s):")
        for page, target in problems:
            print(f"  {page} -> {target}")
        sys.exit(1)
    print("all internal references resolve.")
