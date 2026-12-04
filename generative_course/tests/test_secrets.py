"""No API key anywhere it must not be: the working tree, the published docs/, config files and the whole git history.
The scanner itself is tested by planting fake keys in a throwaway repo.

The course uses an AI service that needs a secret API key. That key must live only in a private, git-ignored
.env file. scripts/check_secrets.py scans for anything key-shaped; these tests run it against the real repo
(which must be clean) and against temporary repos seeded with obviously fake keys (to prove it can detect them).
"""
import json
import os
import re
import subprocess
import sys

import pytest

from common import DOCS, REPO

# check_secrets.py lives in scripts/, which is not on the import path by default.
sys.path.insert(0, os.path.join(REPO, "scripts"))
import check_secrets as cs  # noqa: E402

# A made-up key shaped like a real one, built from two pieces so this file itself does not look like it contains a key.
FAKE = "sk-ant-api03-" + "A1b2C3d4E5f6G7h8I9j0"


def test_working_tree_has_no_keys():
    """Prove no file in the current repository contains something that looks like an API key."""
    assert cs.scan_tree() == []


def test_git_history_has_no_keys():
    """Prove no key was ever committed, even in old versions of files (history keeps deleted secrets)."""
    assert cs.scan_history() == []


def test_env_is_ignored_and_never_tracked():
    """Prove the private .env file is git-ignored, and that .gitignore lists every pattern protecting secret files."""
    assert cs.env_is_ignored()
    ign = open(os.path.join(REPO, ".gitignore"), encoding="utf-8").read().split("\n")
    for pattern in (".env", ".env.*", "!.env.example", "worker/.dev.vars"):
        assert pattern in ign, f"{pattern} missing from .gitignore"


def test_every_published_file_is_free_of_keys():
    """Prove no file in the published site folder contains a key, the AI service address or an API key header.

    Anything in the published folder is public, so the key must never be there.
    """
    bad = []
    for root, _, files in os.walk(DOCS):
        for f in files:
            # Skip images, fonts and other binary files; they cannot be searched as text.
            if f.lower().endswith(cs.BINARY):
                continue
            try:
                text = open(os.path.join(root, f), encoding="utf-8").read()
            # A file that is not valid UTF-8 text is binary too; skip it.
            except UnicodeDecodeError:
                continue
            if cs.KEY_RE.search(text) or "api.anthropic.com" in text or "x-api-key" in text.lower():
                bad.append(os.path.relpath(os.path.join(root, f), DOCS))
    assert bad == [], bad


def test_config_json_is_only_the_helper_url_and_is_not_token_shaped():
    """Prove the public config.json holds only the helper address, as a plain https URL or same-site path, with no embedded credentials."""
    cfg = json.load(open(os.path.join(DOCS, "config.json"), encoding="utf-8"))
    assert set(cfg) == {"troubleshootApiUrl"}
    url = cfg["troubleshootApiUrl"]
    # Allowed: empty (offline mode), a plain https address, or the same-origin path /api/ask.
    assert url == "" or re.match(r"^(https://[a-z0-9.-]+(/[A-Za-z0-9._/-]*)?|/api/ask)$", url), "the URL must be a plain https address or the same-origin path"
    # "@" would allow user:password@host, and "?" would allow ?token=... in the address.
    assert "@" not in url and "?" not in url, "no credentials or tokens in the URL"
    assert not cs.TOKEN_RE.search(open(os.path.join(DOCS, "config.json"), encoding="utf-8").read())


def test_env_example_has_no_value_for_the_key():
    """Prove the shared .env.example template names the key variable but leaves its value empty."""
    text = open(os.path.join(REPO, ".env.example"), encoding="utf-8").read()
    # Line must be exactly the variable name with nothing after the equals sign.
    assert re.search(r"^ANTHROPIC_API_KEY=\s*$", text, re.M) and not cs.KEY_RE.search(text)


# ------------------------------------------------------------------ the scanner can really detect things ---
def make_repo(tmp_path):
    """Create an empty git repository in tmp_path and return a helper that runs git commands inside it.

    Used to give the scanner a throwaway repo to examine.
    """
    def git(*a):
        """Run one git command in the temporary repo with a dummy identity, raising an error if it fails."""
        return subprocess.run(["git", "-c", "user.email=t@t", "-c", "user.name=t"] + list(a), cwd=tmp_path, capture_output=True, text=True, check=True)
    git("init", "-q")
    return git


def test_scanner_finds_a_key_in_the_working_tree(tmp_path):
    """Prove the scanner flags a fake key and an assignment with a real-looking value, but ignores documentation placeholders."""
    git = make_repo(tmp_path)
    (tmp_path / "notes.txt").write_text(f"my key is {FAKE}\n")
    assert cs.scan_tree(str(tmp_path)) == ["notes.txt: key pattern"]
    (tmp_path / "notes.txt").write_text("ANTHROPIC_API_KEY=abcdef1234567890xyz\n")
    assert cs.scan_tree(str(tmp_path)) == ["notes.txt: key pattern"]
    (tmp_path / "notes.txt").write_text("ANTHROPIC_API_KEY=...\nexport ANTHROPIC_API_KEY=\n")
    assert cs.scan_tree(str(tmp_path)) == [], "documentation placeholders are not keys"


def test_scanner_finds_a_token_shaped_string_in_a_config_file(tmp_path):
    """Prove the scanner flags a long random-looking string in a config file, but not a normal URL."""
    make_repo(tmp_path)
    (tmp_path / "config.json").write_text(json.dumps({"troubleshootApiUrl": "", "token": "Zk9fXq3LmN7vR2sT8wY1uB4cD6eH0jPa"}))
    assert cs.scan_tree(str(tmp_path)) == ["config.json: long token-looking string in a config file"]
    (tmp_path / "config.json").write_text(json.dumps({"troubleshootApiUrl": "https://my-project-name.vercel.app/api/ask"}))
    assert cs.scan_tree(str(tmp_path)) == [], "a normal URL is fine"


def test_scanner_ignores_gitignored_files_and_fake_keys_in_tests(tmp_path):
    """Prove git-ignored files (such as .env) and test files holding fake keys are not reported as leaks."""
    make_repo(tmp_path)
    (tmp_path / ".gitignore").write_text(".env\n")
    (tmp_path / ".env").write_text(f"ANTHROPIC_API_KEY={FAKE}\n")
    (tmp_path / "tests").mkdir()
    (tmp_path / "tests" / "t.py").write_text(f'KEY = "{FAKE}"\n')
    assert cs.scan_tree(str(tmp_path)) == []


def test_scanner_finds_a_key_that_was_committed_and_later_deleted(tmp_path):
    """Prove a key removed from the files is still found in git history, which is why history is scanned separately."""
    git = make_repo(tmp_path)
    (tmp_path / "oops.txt").write_text(f"{FAKE}\n")
    git("add", "-A")
    git("commit", "-q", "-m", "oops")
    (tmp_path / "oops.txt").write_text("removed\n")
    git("commit", "-aq", "-m", "remove it")
    assert cs.scan_tree(str(tmp_path)) == [], "gone from the tree..."
    hist = cs.scan_history(str(tmp_path))
    # Found in two commits: the one that added it and the one that replaced it with text.
    assert len(hist) == 2 and any("oops" in h for h in hist), "...but still found in history"


def test_command_line_exits_nonzero_on_a_problem_and_never_prints_the_key(tmp_path):
    """Prove the command-line scanner exits with an error code when it finds a key, names the file, and never prints the key itself."""
    make_repo(tmp_path)
    (tmp_path / "x.txt").write_text(f"{FAKE}\n")
    r = subprocess.run([sys.executable, os.path.join(REPO, "scripts", "check_secrets.py"), "--no-history"], cwd=REPO, capture_output=True, text=True)
    assert r.returncode == 0, "the real repo is clean"
    # Run the scanner's main() in a child process, pointed at the temporary repo by overriding its REPO setting and default arguments.
    out = subprocess.run([sys.executable, "-c", f"import sys; sys.path.insert(0, {os.path.join(REPO, 'scripts')!r}); import check_secrets as c; c.REPO={str(tmp_path)!r}; "
                          "c.scan_tree.__defaults__=(c.REPO,); c.env_is_ignored.__defaults__=(c.REPO,); sys.exit(c.main(['--no-history']))"],
                         cwd=REPO, capture_output=True, text=True)
    assert out.returncode == 1 and "x.txt" in out.stdout and FAKE not in out.stdout + out.stderr
