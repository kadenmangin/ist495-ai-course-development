"""Troubleshooting helper, Tier 1 (offline) and the knowledge it is built from. Every rule has its own pytest case.

The site has a Troubleshooting page where students pick a topic and describe a problem. "Tier 1" is the fully
offline helper: a JavaScript engine that matches the question against hand-written rules (course/troubleshooting/rules.json)
and a generated FAQ. A separate, optional Tier 2 asks an AI service, tested in test_troubleshoot_server.py.
These tests check the rules, the FAQ, the knowledge file given to the AI (it must not contain answers or secrets)
and the built page."""
import json
import os
import re
import shutil
import subprocess
import sys

import pytest

import build_kb
import troubleshoot_page as troubleshoot
from common import COURSE, DOCS, REPO

# Path to node, or None if not installed.
NODE = shutil.which("node")
# Skip marker for tests that run the JavaScript rule engine.
needs_node = pytest.mark.skipif(NODE is None, reason="node is not installed")
# The hand-written troubleshooting rules, loaded once so each rule can get its own test.
RULES_PATH = os.path.join(COURSE, "troubleshooting", "rules.json")
RULES = json.load(open(RULES_PATH, encoding="utf-8"))["rules"]


@pytest.fixture(scope="module")
def built():
    """Build the course pages once for this file so the troubleshooting page and its data exist."""
    for script in ("build_pages.py",):
        r = subprocess.run([sys.executable, os.path.join(REPO, "scripts", "site", script)], capture_output=True, text=True, timeout=600)
        assert r.returncode == 0, r.stdout[-1500:] + r.stderr[-1500:]


@pytest.fixture(scope="module")
def engine_report(built, tmp_path_factory):
    """Run the JavaScript rule engine's checker once and return its JSON report (shared by the per-rule tests).

    It is given the rules, the page data and the FAQ file, and writes the data to a temporary folder.
    """
    d = tmp_path_factory.mktemp("ts")
    data = d / "data.json"
    data.write_text(json.dumps(troubleshoot.build_data()), encoding="utf-8")
    out = subprocess.run([NODE, os.path.join(REPO, "tests", "js", "troubleshoot_check.js"), RULES_PATH, str(data), build_kb.FAQ_PATH],
                         capture_output=True, text=True, timeout=120)
    assert out.returncode == 0, out.stderr
    return json.loads(out.stdout.strip().splitlines()[-1])


@needs_node
# One test per rule id, so a failure names the exact rule.
@pytest.mark.parametrize("rule_id", [r["id"] for r in RULES])
def test_each_rule_has_a_working_positive_and_negative_case(engine_report, rule_id):
    """Prove one rule matches the questions it should (its "match" cases) and ignores the ones it should not ("nomatch" cases)."""
    assert engine_report["rules"][rule_id] == [], engine_report["rules"][rule_id]


@needs_node
def test_engine_general_checks(engine_report):
    """Prove the engine's general behavior passes the checker's tests that are not tied to any single rule."""
    assert engine_report["general"] == [], engine_report["general"]


def test_rules_are_data_with_the_expected_shape():
    """Prove every rule has the required fields, a valid topic, both a positive and a negative test, a short answer and no external web links."""
    assert len(RULES) >= 15
    for r in RULES:
        assert set(r) >= {"id", "topics", "keywords_any", "requires", "answer", "links", "tests", "priority"}, r["id"]
        assert all(t in ("grades", "labs", "assignments", "lectures", "site", "other") for t in r["topics"])
        assert r["tests"] and {t["expect"] for t in r["tests"]} >= {"match", "nomatch"}, f"{r['id']} needs a positive and a negative test"
        # Splitting on "." approximates counting sentences; answers are kept to eight or fewer.
        assert len(r["answer"].split(".")) <= 8, f"{r['id']}: keep answers short"
        assert "http://" not in r["answer"] and "https://" not in r["answer"]


def test_rules_never_ask_for_or_reveal_secrets():
    """Prove no rule text mentions passwords, API keys or similar, so the helper never invites students to share secrets."""
    text = json.dumps(RULES).lower()
    for bad in ("password", "api key", "sk-ant", "ssn"):
        assert bad not in text


# ------------------------------------------------------------------ FAQ and knowledge ---
def test_faq_is_built_from_the_course_and_is_well_formed(built):
    """Prove the generated FAQ has unique ids, valid topics, real questions and answers, working links, and entries for every topic."""
    faq = json.load(open(build_kb.FAQ_PATH, encoding="utf-8"))
    assert faq["topics"] == build_kb.TOPICS
    ids = [f["id"] for f in faq["faq"]]
    # Unique ids (no duplicates) and at least 20 entries.
    assert len(ids) == len(set(ids)) >= 20
    for f in faq["faq"]:
        assert f["topic"] in build_kb.TOPICS and f["q"].endswith(("?", ".")) and len(f["a"]) > 40 and f["keywords"]
        for l in f["links"]:
            assert os.path.exists(os.path.join(DOCS, l["href"])), f"{f['id']}: broken link {l['href']}"
    topics = {f["topic"] for f in faq["faq"]}
    assert topics == set(build_kb.TOPICS), "every dropdown topic has FAQ entries"


def test_faq_numbers_come_from_the_data(built):
    """Prove numbers quoted in FAQ answers (midterm week and length, grade percentages) match the plan rather than being typed by hand."""
    import plan
    d = plan.load()
    mid = next(f for f in json.load(open(build_kb.FAQ_PATH, encoding="utf-8"))["faq"] if "midterm" in f["q"].lower())
    assert f"Week {d['course']['midterm_week']}" in mid["a"] and str(d["exams"]["midterm"]["minutes"]) in mid["a"]
    w = next(f for f in json.load(open(build_kb.FAQ_PATH, encoding="utf-8"))["faq"] if "percentage" in f["q"])
    for g in d["grading"]:
        assert f"{g['weight']}%" in w["a"]


# The knowledge file given to the optional AI helper; it is generated and kept on the server only.
KB = os.path.join(REPO, "server", "knowledge.md")


def kb_text(built):
    """Return the text of the generated knowledge file (the `built` fixture ensures it exists)."""
    return open(KB, encoding="utf-8").read()


def test_knowledge_has_the_course_rules(built):
    """Prove the knowledge file states the grading weights and names every lab and assignment, plus key policies."""
    import plan
    t = kb_text(built)
    d = plan.load()
    for g in d["grading"]:
        assert f"{g['label']}: {g['weight']}%" in t
    for lab in d["labs"]:
        assert lab["title"] in t
    for a in d["assignments"]:
        assert a["title"] in t
    assert "Late work" in t and "official grades are in Canvas" in t and "Submit" in t


def test_knowledge_has_no_answer_keys_no_solutions_no_secrets(built):
    """Prove the knowledge file leaks no quiz answers, lab solution code, assignment solutions or keys.

    It compares overlapping eight-word runs of text and exact long code lines against the private answer material.
    """
    t = kb_text(built)
    # Lowercase text with collapsed whitespace for phrase searches.
    low = re.sub(r"\s+", " ", t.lower())
    # no 8-word run from any quiz model answer or explanation
    def shingles(text, n=8):
        """Return the set of overlapping n-word runs in a text, after removing HTML tags and punctuation.

        Two texts that share a run copied some wording.
        """
        w = re.sub(r"[^a-z0-9' ]", " ", re.sub(r"<[^>]+>", " ", text.lower())).split()
        return {" ".join(w[i:i + n]) for i in range(len(w) - n + 1)}
    # Word runs in the knowledge file, to compare against each answer or explanation.
    kb_sh = shingles(t)
    leaks = []
    for name in os.listdir(os.path.join(COURSE, "quizbank")):
        bank = json.load(open(os.path.join(COURSE, "quizbank", name), encoding="utf-8"))
        for item in bank["items"]:
            for v in item["variants"]:
                # "model" is the sample answer and "explain" the explanation, both private.
                for field in ("model", "explain"):
                    if v.get(field) and shingles(v[field]) & kb_sh:
                        leaks.append(f"{name}:{v['id']}:{field}")
    assert leaks == [], f"quiz answers or explanations in the knowledge file: {leaks[:5]}"
    # no lab solution code, no solution or key files, no assignment solution text
    for lab in os.listdir(os.path.join(COURSE, "labs")):
        sol = os.path.join(COURSE, "labs", lab, "solution")
        if os.path.isdir(sol):
            for f in os.listdir(sol):
                # Only whole code lines longer than 30 characters, ignoring comments, count as meaningful lines to look for.
                if f.endswith(".py"):
                    code = [l.strip() for l in open(os.path.join(sol, f), encoding="utf-8") if len(l.strip()) > 30 and not l.strip().startswith("#")]
                    assert not [l for l in code if l in t], f"lab solution line in knowledge: {lab}/{f}"
    for name in os.listdir(os.path.join(COURSE, "assignments")):
        # Instructor solution files for assignments must not be summarized into the knowledge.
        if name.endswith("-solutions.md"):
            assert shingles(open(os.path.join(COURSE, "assignments", name), encoding="utf-8").read()) & kb_sh == set(), f"{name} text is in the knowledge file"
    # Key prefixes, key assignments or private-key blocks must not appear.
    assert not re.search(r"sk-ant-|ANTHROPIC_API_KEY\s*=\s*\S|BEGIN [A-Z ]*PRIVATE KEY", t)
    # the policy text may say "do not share solution files"; these phrases would mean a key or a solution was pulled in
    # Phrases that would mean a solution or key was pulled in (the policy text may still say "do not share").
    for phrase in ("reference solution", "solution & grading key", "-solutions", "grading key", "answer key", "solution/", "grade_solution", "model answer"):
        assert phrase not in low, f"'{phrase}' appears in the knowledge file"


def test_knowledge_is_server_only(built):
    """Prove the knowledge file is not in the public site folder and the page does not mention it."""
    assert not os.path.exists(os.path.join(DOCS, "knowledge.md"))
    for root, _, files in os.walk(DOCS):
        for f in files:
            assert f != "knowledge.md"
    page = open(os.path.join(DOCS, "troubleshooting.html"), encoding="utf-8").read()
    assert "Knowledge for the" not in page and "kb_links" not in page


def test_kb_links_exist_in_the_built_site(built):
    """Prove every page the AI may link to (server/kb_links.json) exists in the built site."""
    links = json.load(open(os.path.join(REPO, "server", "kb_links.json"), encoding="utf-8"))
    assert len(links) > 20
    for l in links:
        assert os.path.exists(os.path.join(DOCS, l["href"])), l


def test_no_hardcoded_counts_in_the_prose_source():
    """The generated knowledge uses numbers only from data; the script itself must not hard-code course counts."""
    src = open(os.path.join(REPO, "scripts", "site", "build_kb.py"), encoding="utf-8").read()
    for bad in (r"\b15 weeks\b", r"\b13 quizzes\b", r"\bsix assignments\b", r"\b7 labs\b", r"\bseven labs\b"):
        assert not re.search(bad, src, re.I), bad


# ------------------------------------------------------------------ the page and the config ---
def test_page_is_built_linked_and_degrades_without_a_proxy(built):
    """Prove the page has its controls and headings, ships only the intended data, defaults to offline mode, and is linked from the site navigation."""
    page = open(os.path.join(DOCS, "troubleshooting.html"), encoding="utf-8").read()
    assert "Troubleshooting / Inbox" in page and "Answers come from this course's rules. For grade changes, extensions or accommodations, your instructor decides." in page
    for must in ('id="ts-topic"', 'id="ts-question"', 'id="ts-include"', "What gets sent", 'id="ts-ask"', "Common problems", "Include my progress on this device"):
        assert must in page, must
    for topic in ("Grades and quizzes", "Labs and autograder", "Assignments and rubrics", "Lectures and videos", "Site not working", "Other"):
        assert f">{topic}<" in page
    # The page embeds its data as `window.IST420_TS = {...};`; extract and parse that JSON.
    m = re.search(r"window\.IST420_TS = (\{.*?\});</script>", page, re.S)
    ts = json.loads(m.group(1))
    # An empty helper URL means Tier 1 only (no AI service is configured).
    assert ts["config"] == {"troubleshootApiUrl": ""}, "the committed config is Tier 1 only"
    assert all("tests" not in r for r in ts["rules"]), "rule test cases are not shipped"
    assert set(ts) == {"config", "data", "rules", "faq"}
    for rel in ("index.html", "syllabus.html", "grades.html", "lectures/week-01.html", "labs/lab-00.html"):
        assert re.search(r'<a href="[^"]*troubleshooting\.html"', open(os.path.join(DOCS, rel), encoding="utf-8").read()), rel


def test_config_json_is_only_the_proxy_url_and_the_build_keeps_your_edit(built, tmp_path, monkeypatch):
    """Prove config.json holds only the helper URL, the build never overwrites a custom value, and a file with extra fields (like a key) makes the build stop."""
    cfg = json.load(open(os.path.join(DOCS, "config.json"), encoding="utf-8"))
    assert set(cfg) == {"troubleshootApiUrl"}
    custom = tmp_path / "config.json"
    # Use a temporary config file so the real one is not touched.
    custom.write_text(json.dumps({"troubleshootApiUrl": "https://example.test/api/ask"}), encoding="utf-8")
    monkeypatch.setattr(troubleshoot, "CONFIG_PATH", str(custom))
    assert troubleshoot.load_config()["troubleshootApiUrl"] == "https://example.test/api/ask"
    assert json.loads(custom.read_text())["troubleshootApiUrl"] == "https://example.test/api/ask", "load_config never overwrites"
    # Any extra field, especially a key, must be refused.
    custom.write_text(json.dumps({"troubleshootApiUrl": "", "apiKey": "x"}), encoding="utf-8")
    with pytest.raises(SystemExit):
        troubleshoot.load_config()


def test_inbox_agent_is_untouched_and_still_draft_only():
    """Prove the email-inbox agent still only drafts replies (never sends), and the troubleshooting page code does not touch it."""
    cfg = json.load(open(os.path.join(REPO, "inbox", "config.json"), encoding="utf-8"))
    assert cfg["mode"] == "draft_only"
    src = open(os.path.join(REPO, "scripts", "site", "troubleshoot_page.py"), encoding="utf-8").read()
    assert "inbox" not in src.replace("Troubleshooting / Inbox", ""), "the page never touches inbox/"


@needs_node
def test_troubleshooting_page_under_jsdom(built):
    """Prove the built Troubleshooting page works in a simulated browser (jsdom): selecting topics, asking questions and showing answers."""
    jsdom = os.path.join(REPO, "scripts", "dev", "node_modules", "jsdom")
    if not os.path.isdir(jsdom):
        pytest.skip("jsdom is not installed (cd scripts/dev && npm install)")
    out = subprocess.run([NODE, os.path.join(REPO, "tests", "js", "troubleshoot_page_check.js")], capture_output=True, text=True, timeout=180)
    assert out.returncode == 0, out.stderr
    rep = json.loads(out.stdout.strip().splitlines()[-1])
    assert rep["problems"] == [], rep["problems"]
