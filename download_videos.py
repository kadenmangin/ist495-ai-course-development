#!/usr/bin/env python3
"""Download the IST 420 lecture videos and put them where both course sites expect them.

The videos (174 files, 5.5 GB: 29 lectures with 6 parts each) are too big to keep in the git repository itself, so they are
published as files on this repository's GitHub "Releases" page. This script fetches them. You normally do not run it by hand:
run_generative_course.sh and run_agentic_course.sh call it first, and it does nothing if the videos are already there.

    python3 download_videos.py            download whatever is missing (safe to run again; it resumes where it stopped)
    python3 download_videos.py --verify   also re-check every file against its checksum
    SKIP_VIDEOS=1 ./run_generative_course.sh      run a site without downloading (the video players will be empty)

It needs only Python 3.8+ and an internet connection, no extra packages and no account. It uses the "curl" program when
it is installed (macOS, Linux and current Windows have it) and falls back to Python's own downloader otherwise.

Where the files go (one real copy, plus "hard links" that share the same disk space, so the videos are not stored twice):
  generative_course/media/week-NN/week-NN-x-part-N.mp4        the generative course's source folder
  generative_course/docs/media/week-NN/...                    the built generative site (so it also opens by double-click)
  agentic_course/videos/Week_N_Lec_X/Week_N_Lec_X_pt.K.mp4    where the agentic assembler looks for videos
"""
import argparse
import hashlib
import json
import os
import shutil
import subprocess
import sys
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parent
MANIFEST = ROOT / "video_manifest.json"   # the list of files: name, size and SHA-256 checksum of each video


def sha256_of(path):
    """Checksum of a file, read in 1 MB pieces so a big video never has to fit in memory."""
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for block in iter(lambda: f.read(1 << 20), b""):
            h.update(block)
    return h.hexdigest()


def destinations(name):
    """All the places one video belongs. 'week-05-a-part-3.mp4' -> media/week-05, docs/media/week-05 and Week_5_Lec_A."""
    parts = name[:-4].split("-")            # ['week', '05', 'a', 'part', '3']
    week, letter, k = int(parts[1]), parts[2].upper(), parts[4]
    gen = ROOT / "generative_course"
    return {
        "source": gen / "media" / f"week-{week:02d}" / name,                       # the one real copy
        "site": gen / "docs" / "media" / f"week-{week:02d}" / name,                # the built generative site
        "agentic": ROOT / "agentic_course" / "videos" / f"Week_{week}_Lec_{letter}" / f"Week_{week}_Lec_{letter}_pt.{k}.mp4",
    }


def link_or_copy(src, dst):
    """Make dst the same file as src: a hard link (no extra disk space), or a plain copy if links are not possible."""
    if dst.exists() and dst.stat().st_size == src.stat().st_size:
        return
    dst.parent.mkdir(parents=True, exist_ok=True)
    if dst.exists():
        dst.unlink()
    try:
        os.link(src, dst)
    except OSError:
        shutil.copy2(src, dst)


def fetch(url, target):
    """Download url to target (through a temporary '.part' file, so a stopped download never looks finished)."""
    tmp = target.with_name(target.name + ".part")
    target.parent.mkdir(parents=True, exist_ok=True)
    if shutil.which("curl"):
        # -f: fail on an HTTP error, -L: follow GitHub's redirect to the file, -sS: quiet but still show errors
        subprocess.run(["curl", "-fL", "-sS", "--retry", "3", "--retry-delay", "2", "-o", str(tmp), url], check=True)
    else:
        with urllib.request.urlopen(url, timeout=60) as resp, open(tmp, "wb") as out:
            shutil.copyfileobj(resp, out, 1 << 20)
    os.replace(tmp, target)


def main():
    ap = argparse.ArgumentParser(description="Download the IST 420 lecture videos.")
    ap.add_argument("--verify", action="store_true", help="re-check every file's checksum, not just its size")
    ap.add_argument("--workers", type=int, default=4, help="how many files to download at once (default 4)")
    args = ap.parse_args()

    manifest = json.loads(MANIFEST.read_text())
    base = f"https://github.com/{manifest['repository']}/releases/download/{manifest['release_tag']}"
    videos = manifest["videos"]

    # Which files still need downloading? A file counts as present if it has the right size (and checksum with --verify).
    todo = []
    for v in videos:
        src = destinations(v["name"])["source"]
        ok = src.exists() and src.stat().st_size == v["bytes"] and (not args.verify or sha256_of(src) == v["sha256"])
        if not ok:
            todo.append(v)

    if todo:
        need = sum(v["bytes"] for v in todo)
        free = shutil.disk_usage(ROOT).free
        print(f"Downloading {len(todo)} of {len(videos)} lecture videos ({need / 1e9:.1f} GB). This happens once.")
        if free < need * 1.3:
            print(f"WARNING: only {free / 1e9:.1f} GB of disk space is free; the videos need about {need / 1e9:.1f} GB.", file=sys.stderr)

        def work(item):
            target = destinations(item["name"])["source"]
            fetch(f"{base}/{item['name']}", target)
            if target.stat().st_size != item["bytes"] or sha256_of(target) != item["sha256"]:
                target.unlink()
                raise RuntimeError(f"{item['name']}: the downloaded file is damaged")
            return item["name"]

        failed = []
        with ThreadPoolExecutor(max_workers=max(1, args.workers)) as pool:
            futures = {pool.submit(work, v): v for v in todo}
            for i, (fut, v) in enumerate(futures.items(), 1):
                try:
                    fut.result()
                    print(f"  [{i}/{len(todo)}] {v['name']}")
                except Exception as exc:        # keep going; report everything at the end
                    failed.append(v["name"])
                    print(f"  [{i}/{len(todo)}] FAILED {v['name']}: {exc}", file=sys.stderr)
        if failed:
            print(f"\n{len(failed)} video(s) could not be downloaded. Check your internet connection and run this again;"
                  " it will only fetch the missing ones.", file=sys.stderr)
            return 1

    # Put every video in the other places too (hard links; no extra disk space).
    for v in videos:
        places = destinations(v["name"])
        for key in ("site", "agentic"):
            link_or_copy(places["source"], places[key])
    print(f"All {len(videos)} lecture videos are in place.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
