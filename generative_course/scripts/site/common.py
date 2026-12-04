"""Shared helpers for the site build, the script tools and the tests."""
import json
import os
import re
import unicodedata

# Repo root: this file is two folders down (scripts/site/), so go up twice.
REPO = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
# Source material (Markdown, JSON) lives under course/; the built website goes to docs/.
COURSE = os.path.join(REPO, "course")
DOCS = os.path.join(REPO, "docs")
MEDIA = os.path.join(REPO, "media")
LECTURES = os.path.join(COURSE, "lectures")
SCRIPTS_DIR = os.path.join(LECTURES, "scripts")
DIAGRAMS_DIR = os.path.join(LECTURES, "diagrams")
BANK_DIR = os.path.join(COURSE, "quizbank")
# Interactive lecture widgets (JavaScript) shipped with the site.
WIDGETS_DIR = os.path.join(DOCS, "assets", "widgets")

# The style rule for this course bans em dashes in authored content; validators look for this character.
EM_DASH = "—"


def read(path):
    """Return the full text of a UTF-8 file."""
    with open(path, encoding="utf-8") as f:
        return f.read()


def write(path, content):
    """Write text to a file, creating any missing parent folders first."""
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8") as f:
        f.write(content)


def read_json(path):
    """Load and return the JSON content of a file."""
    with open(path, encoding="utf-8") as f:
        return json.load(f)


def slugify(value, separator="-"):
    """Same behaviour as python-markdown's toc slugify, so anchors computed
    here match the ids the rendered pages get."""
    # Fold accented letters to plain ASCII, drop other characters, then keep only word characters, spaces and hyphens.
    value = unicodedata.normalize("NFKD", value).encode("ascii", "ignore").decode("ascii")
    value = re.sub(r"[^\w\s-]", "", value).strip().lower()
    # Collapse runs of the separator and whitespace into a single separator.
    return re.sub(r"[%s\s]+" % re.escape(separator), separator, value)


# Matches a front-matter block at the very start of a file: a --- line, any text (re.S lets . span lines), then a closing --- line.
FRONT_RE = re.compile(r"\A---\s*\n(.*?)\n---\s*\n", re.S)


def split_front_matter(text):
    """Return (dict, body). Front matter is simple `key: value` lines between
    two `---` lines. Values stay strings."""
    m = FRONT_RE.match(text)
    if not m:
        return {}, text
    meta = {}
    for line in m.group(1).split("\n"):
        if ":" in line and not line.startswith("#"):
            k, v = line.split(":", 1)
            meta[k.strip().lower()] = v.strip()
    return meta, text[m.end():]


def esc(s):
    """Escape text for safe use in HTML, including inside double-quoted attributes."""
    return (str(s).replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
            .replace('"', "&quot;"))
