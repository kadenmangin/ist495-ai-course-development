#!/usr/bin/env python3
"""Build the knowledge for the Troubleshooting helper from the course data.

Writes three files:
  server/knowledge.md      the helper's knowledge (server-only: never published, never sent to the browser)
  server/kb_links.json     the site pages the helper is allowed to link to
  docs/assets/faq.json     the public FAQ (also used by the offline Tier 1 helper)

Sources: course/plan.json (schedule, weights, labs, assignments), course/syllabus.md (policies), each assignment's
rubric table (criterion names and points only), each lab's README and rubric.md (how to run, how it is graded), and
the generated flow of pages. Nothing is hand-typed twice, and no count is written into prose: every number comes from
the data. The knowledge holds NO answer keys, NO lab solutions, NO student data and NO secrets (a test checks it).

Usage:  python3 scripts/site/build_kb.py
"""
import json
import os
import re
import sys

# Allow importing sibling modules (flow, plan, common, rubrics) when this file is run directly.
sys.path.insert(0, os.path.dirname(__file__))
import flow  # noqa: E402
import plan  # noqa: E402
from common import COURSE, DOCS, REPO, read  # noqa: E402
from rubrics import parse_rubric_table  # noqa: E402

# Output locations. The knowledge and link list stay in server/ (never published); the FAQ goes into the public site.
KB_PATH = os.path.join(REPO, "server", "knowledge.md")
LINKS_PATH = os.path.join(REPO, "server", "kb_links.json")
FAQ_PATH = os.path.join(DOCS, "assets", "faq.json")
# FAQ topic buckets, in display order.
TOPICS = ["grades", "labs", "assignments", "lectures", "site", "other"]


# ------------------------------------------------------------------ helpers ---
def compress(nums):
    """[1,2,3,5,6] -> '1-3, 5-6' (derived from data, so prose never hard-codes weeks)."""
    nums = sorted(nums)
    out, start, prev = [], None, None
    # A trailing None sentinel flushes the last run of consecutive numbers.
    for n in nums + [None]:
        if start is None:
            start = prev = n
        elif n is not None and n == prev + 1:
            prev = n
        else:
            out.append(str(start) if start == prev else f"{start}-{prev}")
            start = prev = n
    return ", ".join(out)


def syllabus_section(heading_prefix):
    """The body text of a '### x.y Title' or '## Title' syllabus section."""
    text = read(os.path.join(COURSE, "syllabus.md"))
    # Find the heading (## or ###) starting with the prefix, then capture everything up to the next ## or ### heading or the end of the file. re.M makes ^ match at line starts; re.S lets . cross newlines.
    m = re.search(rf"^#{{2,3}} {re.escape(heading_prefix)}[^\n]*\n(.*?)(?=^#{{2,3}} |\Z)", text, re.M | re.S)
    if not m:
        raise SystemExit(f"build_kb: syllabus section {heading_prefix!r} not found")
    # Drop a trailing horizontal rule (---) that separates sections in the syllabus.
    return re.sub(r"\n---\s*$", "", m.group(1).strip()).strip()


def plain(md):
    """Markdown to plain text for the knowledge file."""
    md = re.sub(r"\*\*(.*?)\*\*", r"\1", md)
    md = re.sub(r"`([^`]*)`", r"\1", md)
    md = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", md)
    return re.sub(r"[ \t]+\n", "\n", md).strip()


def first_sentences(text, n):
    """Return the first n sentences of a text as one line (sentences split after . ! or ?)."""
    parts = re.split(r"(?<=[.!?])\s+", plain(text).replace("\n", " "))
    return " ".join(parts[:n])


def lab_info(lab):
    """What a student needs to know about running and being graded on a lab, from its own README and rubric.md."""
    d = os.path.join(COURSE, "labs", lab["id"])
    readme, rubric = read(os.path.join(d, "README.md")), read(os.path.join(d, "rubric.md"))
    # The fenced bash block under the README's "Run the tests" heading.
    run = re.search(r"## Run the tests\s*```bash\n(.*?)\n```", readme, re.S)
    lines = []
    for l in (run.group(1).splitlines() if run else []):
        l = re.sub(r"\s+#.*$", "", l.strip())          # drop trailing comments
        if l.startswith(("cd ", "source ")) or "pytest" in l:  # only what is needed to run the tests
            lines.append(l)
    cmd = " && ".join(lines)
    # The rubric wording tells us how the lab is graded: credit/no-credit, or points for tests, code quality and write-up.
    credit = bool(re.search(r"credit\s*/\s*no-credit", rubric, re.I))
    auto = re.search(r"Autograder\s*[—-]\s*(\d+)\s*points", rubric)
    tests = re.search(r"tests passing\s*/\s*(\d+)", rubric)
    cq = re.search(r"Code quality\s*[—-]\s*(\d+)\s*points", rubric)
    wu = re.search(r"Write-up\s*[—-]\s*(\d+)\s*points", rubric)
    return {"run": cmd, "credit": credit, "auto": int(auto.group(1)) if auto else None,
            "tests": int(tests.group(1)) if tests else None, "quality": int(cq.group(1)) if cq else None,
            "writeup": int(wu.group(1)) if wu else None}


def assignment_info(a):
    """Read an assignment page and return its submission instructions, point total, due text and rubric criteria (name, points, whether it is a penalty). Values come from the page's own table rows."""
    text = read(os.path.join(COURSE, "assignments", f"{a['id']}.md"))
    sub = re.search(r"\|\s*\*\*Submission\*\*\s*\|\s*(.*?)\s*\|", text)
    pts = re.search(r"\|\s*\*\*Points\*\*\s*\|\s*(\d+)\s*\|", text)
    due = re.search(r"\|\s*\*\*Due\*\*\s*\|\s*(.*?)\s*\|", text)
    crit = [(c["name"], c["points"], c["penalty"]) for c in parse_rubric_table(text)]
    return {"submission": plain(sub.group(1)) if sub else "", "points": int(pts.group(1)) if pts else None,
            "due": plain(due.group(1)) if due else "", "criteria": crit}


# ------------------------------------------------------------------ links ---
def build_links(man):
    """List the site pages the helper may link to (label and site-relative address), built from the page flow manifest with duplicates removed."""
    links = [{"label": "Course home", "href": "index.html"}, {"label": "Syllabus", "href": "syllabus.html"},
             {"label": "Grades", "href": "grades.html"}, {"label": "Troubleshooting", "href": "troubleshooting.html"}]
    for w in man["weeks"]:
        for s in w["steps"]:
            if s["key"] == "overview":
                links.append({"label": f"Week {w['n']} overview", "href": s["href"]})
            elif s["key"].startswith("lecture"):
                links.append({"label": f"Week {w['n']} {s['label']}", "href": s["href"]})
            elif s["key"] == "quiz":
                links.append({"label": s["title"] if s["title"].endswith(("quiz", "exam")) else s["label"], "href": s["href"]})
            else:
                links.append({"label": s["label"], "href": s["href"]})
    # Keep only the first link for each address.
    seen, out = set(), []
    for l in links:
        if l["href"] not in seen:
            seen.add(l["href"])
            out.append(l)
    return out


# ------------------------------------------------------------------ knowledge ---
def schedule_rows(data):
    """For each week, return (week number, title, list of what is due or assigned), including quiz and midterm."""
    rows = []
    for w in data["weeks"]:
        n = w["n"]
        items = [f"{verb} {title}" for kind, ident, title, verb in plan.due_items(n)]
        if n in data["quiz_weeks"]:
            items.append("quiz")
        if n == data["course"]["midterm_week"]:
            items.append("midterm exam")
        rows.append((n, w["title"], items))
    return rows


def build_knowledge(data, man, links):
    """Build the full text of the helper's knowledge file (Markdown) from the course data.

    Every fact is read from plan.json, the syllabus or the assignment and lab files, so nothing is typed twice and no answer keys are included.
    """
    c = data["course"]
    g = {x["component"]: x for x in data["grading"]}
    qw = data["quiz_weeks"]
    ex = data["exams"]
    out = []
    # Shorthand for adding a line to the output.
    add = out.append
    add(f"# Knowledge for the {c['code']} Troubleshooting helper\n")
    add("Everything below is the course's own stated rules, generated from the course files. If something is not here, it is not known.\n")

    add("## The course")
    add(f"{c['code']}: {c['title']} ({c['subtitle']}). Running case: {c['case']}. Textbook: {c['text']}.")
    add(f"The course has {len(data['weeks'])} weeks with two lectures each (Lecture A and Lecture B), then a final exam in {c['final_label']}.\n")

    add("## Grading weights")
    for x in data["grading"]:
        add(f"- {x['label']}: {x['weight']}% of the course grade")
    add(f"The lowest {c['quiz_drop_lowest']} weekly quizzes are dropped. The Grades page on this site is a practice tracker kept in the student's own browser; "
        "official grades are in Canvas.\n")

    add("## Policies (from the syllabus)")
    # Syllabus policy sections quoted verbatim: the prefix is the section number in the syllabus.
    for title, prefix in (("Attendance and participation", "5.1"), ("Late work", "5.2"), ("Academic integrity", "5.3"),
                          ("Generative AI", "5.4"), ("Accommodations", "5.5"), ("Communication", "5.6"), ("Weekly time", "5.7")):
        add(f"### {title}\n{plain(syllabus_section(prefix))}\n")

    add("## Weekly schedule: what is due and assigned (week by week)")
    for n, title, items in schedule_rows(data):
        add(f"- Week {n}: {title}. " + ("; ".join(items) if items else "Nothing due or assigned."))
    finals = plan.finals_items()
    if finals:
        add(f"- {c['final_label']}: " + "; ".join(f"{verb} {title}" for _, _, title, verb in finals) + "; final exam.")
    add(f"Weekly quizzes are in Weeks {compress(qw)}. The midterm exam is in Week {c['midterm_week']} and covers Weeks "
        f"{ex['midterm']['covers_weeks'][0]}-{ex['midterm']['covers_weeks'][1]} ({ex['midterm']['minutes']} minutes). The final exam is "
        f"cumulative and weighted toward Weeks {ex['final']['late_weeks'][0]}-{ex['final']['late_weeks'][1]} ({ex['final']['minutes']} minutes).\n")

    add("## How quizzes work")
    add("- Each attempt is a randomized paper: the order of questions and answer choices is shuffled and each question has several variants. "
        "A seed (shown on the page) fixes the paper. Adding ?seed=XXXXXXXX to the address, or the link on the results screen, reopens the same paper.")
    add("- Answers are saved in the browser as the student works. A quiz has a timer and is submitted automatically at 0:00. Pressing Submit is what records a score; "
        "an attempt that is saved but not submitted has no score yet.")
    add("- A quiz shows its score and explanations after Submit. The results screen has a button to download the result as a JSON file.")
    add("- Submitted quizzes and exams are recorded on the Grades page in the same browser on the same device. Private windows, cleared site data or blocked storage "
        "mean nothing is saved. The Grades page can export and import its data.")
    add("- The Grades page counts the best attempt by default, with a switch for the latest attempt.")
    add("- Short written answers on weekly quizzes are graded by an AI model when the quiz is submitted, if the grading service is available; that score is labelled "
        "AI-graded practice score and is provisional. If the service is unavailable, the answer is marked for instructor review and the results page offers a retry. "
        "Exams are not AI-graded.\n")

    add("## Labs and the autograder")
    for lab in data["labs"]:
        info = lab_info(lab)
        n = int(lab["id"].rsplit("-", 1)[1])
        due = "end of the assigned week" if lab["due"] == lab["assigned"] else f"due Week {lab['due']}"
        parts = []
        if info["credit"]:
            parts.append("credit/no-credit: all tests must pass")
        else:
            bits = [f"autograder {info['auto']} points" + (f" over {info['tests']} tests (partial credit per test)" if info["tests"] else ""),
                    f"code quality {info['quality']} points" if info["quality"] else "", f"write-up {info['writeup']} points" if info["writeup"] else ""]
            parts.append(", ".join(b for b in bits if b))
        add(f"- Lab {n:02d}, {lab['title']}: assigned Week {lab['assigned']}, {due}. {parts[0]}. Run: {info['run']}")
    add("A lab's tests run on the student's own computer against the starter file they edit. A failing test prints its name and the reason; fix the first failure first "
        "and re-run. The lab README lists what to implement. Do not copy anyone else's solution: that is an academic integrity issue.\n")

    add("## Assignments")
    for a in data["assignments"]:
        info = assignment_info(a)
        n = int(a["id"].rsplit("-", 1)[1])
        due = "the final exam week" if a["due"] == "finals" else f"Week {a['due']}"
        add(f"- Assignment {n}, {a['title']}: {info['points']} points, assigned Week {a['assigned']}, due {due}. Submission: {info['submission']}")
        add("  Rubric criteria: " + "; ".join(f"{nm} ({pt}{' max penalty' if pen else ''})" for nm, pt, pen in info["criteria"]))
    add("Each assignment page has a rubric self-scoring tool that estimates a score; it is an estimate only. Assignments are submitted on Canvas.\n")

    add("## Lectures and videos")
    video = [l for l in plan.lectures() if l.get("parts")]
    add("- Each lecture page has a video panel. Where a recorded video exists it is split into parts: a list of Part buttons under the player, the next part starts "
        "automatically, and the video can be scrubbed. Where no video is published yet the panel says Video coming soon.")
    if video:
        add("- Lectures with recorded video parts: " + ", ".join(f"Week {l['week']} Lecture {l['letter'].upper()}" for l in video) + ".")
    add("- Each lecture page lists Lecture materials at the bottom, including a script and a transcript page. Recorded video parts may not carry a caption track.")
    add("- Each week's pages are meant to be followed in order with the Next button at the bottom of each page: overview, Lecture A, Lecture B, assignment, lab, quiz, then the next week.\n")

    add("## The site and common technical problems")
    add("- The site is plain pages that work offline once running. Serve it with python3 scripts/serve.py (the plain python http.server cannot scrub videos) and open http://localhost:8420.")
    add("- A blank or broken page: refresh with a hard refresh (Cmd+Shift+R on Mac, Ctrl+Shift+R on Windows), open the site through its address and not by double-clicking a file, and make sure JavaScript is on.")
    add("- An old version showing: hard refresh, or clear the site's cached files.")
    add("- Dark mode: use the half-circle button in the page header. The layout adapts to phone width.")
    add("- Quiz progress and grades are stored only in this browser and device. They disappear in a private window, after clearing site data, or on another device. "
        "Export from the Grades page keeps a copy.\n")

    add("## Who decides what")
    add("The helper explains stated policy only. Grade changes, extensions, accommodations and late penalties are decided by the instructor. "
        "Questions about a grade: " + first_sentences(syllabus_section("5.6"), 4))
    add("")
    add("## Pages the helper may link to (site-relative)")
    for l in links:
        add(f"- {l['label']}: {l['href']}")
    return "\n".join(out) + "\n"


# ------------------------------------------------------------------ FAQ ---
def lab_link(data):
    """Return the label and address of the first lab page in the page flow, or the syllabus as a fallback."""
    first = flow.build_manifest(data)
    for w in first["weeks"]:
        for s in w["steps"]:
            if s["key"] == "lab":
                return {"label": s["label"], "href": s["href"]}
    return {"label": "Syllabus", "href": "syllabus.html"}


def build_faq(data, man):
    """Build the public FAQ as a list of dicts (id, topic, question, answer, keywords, links).

    Policy answers quote the syllabus; numbers come from the course data. The keywords power the offline Tier 1 matching in the browser.
    """
    c, g = data["course"], {x["component"]: x for x in data["grading"]}
    ex = data["exams"]
    labs = data["labs"]
    first_lab = lab_info(labs[1] if len(labs) > 1 else labs[0])
    late = plain(syllabus_section("5.2"))
    ai = plain(syllabus_section("5.4"))
    comm = plain(syllabus_section("5.6"))
    weights = ", ".join(f"{x['label'].lower()} {x['weight']}%" for x in data["grading"])
    # Small helper that builds a link dict.
    L = lambda label, href: {"label": label, "href": href}
    mid = L("Midterm exam", "exams/midterm.html")
    # Each entry is (topic, question, answer, matching keywords, related links).
    faq = [
        ("grades", "Why isn't my quiz score showing on the Grades page?",
         "A quiz score is recorded only when you press Submit on the quiz, in the same browser on the same device. If the attempt is saved but not submitted, or some questions are blank, there is no score yet: finish it and press Submit. "
         "If you did submit, check that you are in the same browser and device, not in a private window, and that site storage is not blocked. The results screen also has a button to download your result.",
         ["grade", "grades", "score", "showing", "missing", "not showing", "appear", "tracker", "submitted", "quiz"], [L("Grades", "grades.html")]),
        ("grades", "Is the Grades page my official grade?",
         "No. It is a practice tracker kept in your own browser. Your official grades are in Canvas.",
         ["official", "canvas", "real grade", "grades page", "tracker"], [L("Grades", "grades.html")]),
        ("grades", "How is my course percentage worked out?",
         f"The Grades page uses the syllabus weights ({weights}). It averages only the work you have scores for, so it moves as you add scores. The lowest {c['quiz_drop_lowest']} weekly quizzes are dropped once enough quizzes are in.",
         ["percentage", "percent", "weights", "weighted", "calculate", "average", "drop", "lowest"], [L("Grades", "grades.html"), L("Syllabus", "syllabus.html")]),
        ("grades", "Which quiz attempt counts on the Grades page?",
         "The Grades page counts your best attempt by default. A switch lets you count your latest attempt instead. Which attempts count for your official grade is decided in Canvas by your instructor.",
         ["attempt", "best", "latest", "retake", "which attempt", "counts"], [L("Grades", "grades.html")]),
        ("grades", "What does 'AI-graded practice score' or 'needs instructor review' mean on a written answer?",
         "When you submit a weekly quiz, written answers are graded by an AI model against a rubric and shown as an AI-graded practice score with quotes from your answer and feedback. It is provisional. "
         "If the grading service is not available, the answer is marked for instructor review and the results page offers a Try AI grading again button. Your instructor's Canvas grade is the official one.",
         ["written", "short answer", "ai", "ai-graded", "instructor review", "practice score", "provisional", "retry"], [L("Grades", "grades.html")]),
        ("grades", "I think a quiz graded my answer wrong.",
         "Every quiz result shows an explanation for each question, and the seed on the results screen reopens the exact same paper. Re-read the explanation and the lecture link under it first. "
         "If you still think it is wrong, " + first_sentences(comm.split("Grading questions:")[-1] if "Grading questions:" in comm else comm, 2) + " Include the quiz name and the seed.",
         ["wrong", "graded wrong", "incorrect", "mistake", "error", "regrade", "dispute", "unfair"], [L("Syllabus", "syllabus.html")]),
        ("grades", "Can I retake a quiz? Does it save?",
         "New attempt gives you a fresh randomized paper. Your answers are saved in the browser as you go and the timer submits automatically at 0:00. The Grades page keeps every submitted attempt; "
         "which attempts count for your official grade is up to your instructor and Canvas.",
         ["retake", "again", "new attempt", "save", "saved", "timer", "time", "resume"], []),
        ("grades", "When are the midterm and the final?",
         f"The midterm exam is in Week {c['midterm_week']} and covers Weeks {ex['midterm']['covers_weeks'][0]}-{ex['midterm']['covers_weeks'][1]} ({ex['midterm']['minutes']} minutes). "
         f"The final exam is in {c['final_label']}: it is cumulative and weighted toward Weeks {ex['final']['late_weeks'][0]}-{ex['final']['late_weeks'][1]} ({ex['final']['minutes']} minutes).",
         ["midterm", "final", "exam", "when", "date"], [mid, L("Final exam", "exams/final.html")]),
        ("labs", "How do I run a lab's tests?",
         f"Each lab README has a Run the tests section. For example: {first_lab['run']}. Replace the lab number in the path for your lab. The tests run on your own computer against the starter file you edit.",
         ["run", "tests", "pytest", "autograder", "how", "start", "command"], [lab_link(data)]),
        ("labs", "My lab autograder fails. What should I do?",
         "Read the first failing test: it prints the test name and why it failed. Fix that one first, then run again. You can run one test with pytest -k followed by part of its name. "
         "The README section What to implement says what each function must do, and each test checks one rule. Partial credit is awarded per passing test. Do not copy someone else's solution.",
         ["fail", "failing", "failed", "autograder", "tests fail", "error", "assert", "pytest", "red"], [lab_link(data)]),
        ("labs", "My lab environment will not set up.",
         "You need Python 3.10 or newer. From the course folder create a virtual environment, activate it, and install the lab requirements, then run the tests again. Lab 00 is the setup check: all of its tests must pass for credit.",
         ["setup", "environment", "install", "venv", "python", "pip", "module", "import", "not found"], [lab_link(data)]),
        ("labs", "How is a lab graded?",
         "Most labs combine an autograder score (partial credit per test), a code-quality check and a short write-up; Lab 00 is credit or no credit. Each lab's rubric is on its page.",
         ["graded", "grade", "points", "rubric", "write-up", "writeup", "code quality"], [lab_link(data)]),
        ("assignments", "How and where do I submit an assignment?",
         "Assignments are submitted on Canvas. Each assignment page has a Submission row that says exactly what to upload, and the Due row says when. The weekly page lists what is due that week.",
         ["submit", "submission", "upload", "canvas", "turn in", "where", "format", "pdf"], [L("Syllabus", "syllabus.html")]),
        ("assignments", "How are assignments graded?",
         "Each assignment has a rubric with criteria and points on its page, and a self-scoring tool that gives an estimate before you submit. The estimate is not your grade.",
         ["rubric", "graded", "points", "criteria", "score", "estimate", "self-score"], []),
        ("assignments", "What is the late work policy?", late,
         ["late", "deadline", "extension", "penalty", "overdue", "missed", "past due"], [L("Syllabus", "syllabus.html")]),
        ("assignments", "Can I use generative AI on labs and assignments?", ai,
         ["ai", "chatgpt", "claude", "generative", "allowed", "cheating", "integrity"], [L("Syllabus", "syllabus.html")]),
        ("lectures", "A lecture video will not play or I cannot skip ahead.",
         "Recorded lectures are split into parts: use the Part buttons under the player, and the next part starts by itself. If scrubbing snaps back to the start, the site is being served by a server without range support: "
         "run python3 scripts/serve.py instead of python3 -m http.server. If the panel says Video coming soon, no recording is published for that lecture yet. Try another browser if the player stays black.",
         ["video", "play", "playing", "won't play", "black", "audio", "sound", "skip", "scrub", "seek", "part"], []),
        ("lectures", "Where are the transcript and captions?",
         "Each lecture page lists Lecture materials at the bottom, including a transcript page. Recorded video parts may not carry a caption track, so use the transcript.",
         ["transcript", "captions", "subtitles", "cc", "script", "notes"], []),
        ("lectures", "How do I move through a week?",
         "Use the Next button at the bottom of each page: week overview, Lecture A, Lecture B, the assignment, the lab, then the quiz, which leads on to the next week.",
         ["next", "navigate", "order", "where do i start", "week", "overview"], []),
        ("site", "The page is blank or looks broken.",
         "Do a hard refresh (Cmd+Shift+R on Mac, Ctrl+Shift+R on Windows). Open the site by its address and not by double-clicking a file, and make sure JavaScript is on. If it still looks wrong, try another browser.",
         ["blank", "broken", "white", "nothing", "loading", "error", "javascript", "not working"], []),
        ("site", "My progress or grades disappeared.",
         "Progress and grades are kept only in this browser on this device. They are lost in a private window, after clearing site data, or on a different device. Use Export on the Grades page to keep a copy and Import to restore it.",
         ["disappeared", "gone", "lost", "reset", "cleared", "different computer", "another device", "private"], [L("Grades", "grades.html")]),
        ("site", "I see an old version of the site, or my change did not show.",
         "Do a hard refresh (Cmd+Shift+R on Mac, Ctrl+Shift+R on Windows) so the browser reloads the latest files.",
         ["old", "stale", "outdated", "cache", "refresh", "not updating", "same"], []),
        ("site", "Dark mode or the phone layout looks wrong.",
         "Use the half-circle button in the page header to switch between light and dark. The pages adapt to phone width; if a table is wide, scroll it sideways inside its box.",
         ["dark", "light", "theme", "phone", "mobile", "layout", "small screen", "zoom"], []),
        ("other", "Can I get an extension, a grade change or an accommodation?",
         "Those decisions belong to your instructor. The stated policy: " + late + " For accommodations, see the syllabus section on disability accommodations. Use the Draft a message button to prepare a note to your instructor.",
         ["extension", "grade change", "accommodation", "regrade", "excuse", "sick", "emergency", "appeal", "exception"], [L("Syllabus", "syllabus.html")]),
    ]
    # Number the entries faq-01, faq-02, ... and name the fields.
    return [{"id": f"faq-{i + 1:02d}", "topic": t, "q": q, "a": a, "keywords": kw, "links": ln} for i, (t, q, a, kw, ln) in enumerate(faq)]


def main():
    """Regenerate the three output files (knowledge.md, kb_links.json, faq.json) and print a one-line summary. Returns 0."""
    data = plan.load()
    man = flow.build_manifest(data)
    links = build_links(man)
    kb = build_knowledge(data, man, links)
    faq = build_faq(data, man)
    os.makedirs(os.path.dirname(KB_PATH), exist_ok=True)
    with open(KB_PATH, "w", encoding="utf-8") as fh:
        fh.write(kb)
    with open(LINKS_PATH, "w", encoding="utf-8") as fh:
        json.dump(links, fh, indent=1, ensure_ascii=False)
        fh.write("\n")
    os.makedirs(os.path.dirname(FAQ_PATH), exist_ok=True)
    with open(FAQ_PATH, "w", encoding="utf-8") as fh:
        json.dump({"topics": TOPICS, "faq": faq}, fh, indent=1, ensure_ascii=False)
        fh.write("\n")
    print(f"wrote server/knowledge.md ({len(kb.split())} words), server/kb_links.json ({len(links)} links), docs/assets/faq.json ({len(faq)} entries)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
