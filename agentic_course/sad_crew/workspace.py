"""Scratch copy of the course repo. The crew only ever reads and writes inside this copy."""
import shutil
from pathlib import Path

from . import config


def _inside(child: Path, parent: Path) -> bool:
    """True if child is the same folder as parent or lies inside it, after resolving symlinks and '..'."""
    try:
        child.resolve().relative_to(parent.resolve())
        return True
    except ValueError:
        return False


def prepare(slug: str) -> Path:
    """Make a fresh scratch copy of the course repo for one job and return its path.

    slug names the job (for example "lecture-8b"). The copy is the only place the AI author may read and write. The function
    refuses any location that is not inside workspaces/ or that overlaps the real course repo, and replaces an older copy.
    """
    # Safety checks: the destination must be a new folder inside workspaces/, never workspaces/ itself.
    dest = (config.WORKSPACES / slug).resolve()
    if not _inside(dest, config.WORKSPACES) or dest == config.WORKSPACES.resolve():
        raise ValueError(f"unsafe workspace path: {dest}")
    # The scratch copy and the real course must never contain each other, so a mistake cannot write to the real course.
    if _inside(dest, config.SOURCE_REPO) or _inside(config.SOURCE_REPO, dest):
        raise ValueError("workspace must be separate from the source repo")
    # Start from a clean copy every time.
    if dest.exists():
        shutil.rmtree(dest)
    config.WORKSPACES.mkdir(parents=True, exist_ok=True)

    def ignore(src, names):
        """Tell copytree which names to leave out of the copy (secrets, git history, caches, videos)."""
        skip = set(shutil.ignore_patterns(*config.COPY_IGNORE)(src, names))
        # The same ignore list applies everywhere, plus the docs/media folder, which only holds large lecture videos.
        if Path(src).resolve() == config.SOURCE_REPO / "docs":
            skip.add("media")          # lecture videos; the crew never needs them
        return skip

    # symlinks=False copies real file contents rather than links, so nothing in the copy points back at the real course.
    shutil.copytree(config.SOURCE_REPO, dest, ignore=ignore, symlinks=False)
    nm = config.SOURCE_REPO / "scripts/dev/node_modules"
    if nm.exists():                     # jsdom for widget_smoke.js, linked read-only
        (dest / "scripts/dev/node_modules").symlink_to(nm)
    return dest
