#!/usr/bin/env python3
"""Student-email inbox draft-response agent.

Reads sample student questions from inbox/sample_questions.json, drafts a
reply to each by grounding the answer in the ACTUAL current course/syllabus.md
text (and, for content questions, the matching week's lecture title) — it
never hand-duplicates policy wording, so a syllabus edit is reflected the
next time this script runs. Drafts are written to inbox/drafts/ as local
markdown files; nothing is ever sent anywhere over the network.

Modes (set in inbox/config.json, a single flag):
  "draft_only" (default) — only writes inbox/drafts/<id>.md.
  "auto_send"             — ALSO writes a local-only simulated "sent" copy to
                             inbox/sent/<id>.md with a [SIMULATED SEND] banner
                             and appends a line to inbox/sent/log.md. This is
                             a local file-system simulation for demonstrating
                             the on/off switch end-to-end — it never contacts
                             a real mail server or leaves this machine.

Usage:  python3 scripts/inbox_agent.py
"""
import json
import os
import re
import sys
from datetime import datetime, timezone

# Repo root (this file lives in scripts/); the course text and the inbox folder are found relative to it.
REPO = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
COURSE = os.path.join(REPO, "course")
INBOX = os.path.join(REPO, "inbox")

# Matches a syllabus heading such as "## 5. Policies" or "### 5.2 Late Work". Groups: the # marks (level), the number, the title.
SECTION_RE = re.compile(r"^(#{2,3})\s+(\d+(?:\.\d+)?)\.?\s+(.+?)\s*$")


def read(path):
    """Return the full text of a UTF-8 file."""
    with open(path, encoding="utf-8") as f:
        return f.read()


# ---------------------------------------------------------- syllabus ---
def parse_syllabus_sections(text):
    """Return {"5.2": {"title": "Late Work", "body": "..."}, ...} parsed
    directly from the syllabus's own "## N. Title" / "### N.M Title" headings.
    """
    lines = text.split("\n")
    # Pass 1: find every numbered heading.
    headings = []  # (line_index, level, number, title)
    for i, line in enumerate(lines):
        m = SECTION_RE.match(line)
        if m:
            level = len(m.group(1))
            headings.append((i, level, m.group(2), m.group(3)))

    # Pass 2: a section's body runs until the next heading at the same or a higher level (so "5" includes its "5.1", "5.2" subsections, but "5.2" stops at "5.3").
    sections = {}
    for idx, (line_i, level, number, title) in enumerate(headings):
        end = len(lines)
        for later_i, later_level, _, _ in headings[idx + 1:]:
            if later_level <= level:
                end = later_i
                break
        body = "\n".join(lines[line_i + 1:end]).strip()
        sections[number] = {"title": title, "body": body}
    return sections


# ---------------------------------------------------------- lectures ---
# Make the shared site helpers importable; plan.py reads the course schedule (course/plan.json).
sys.path.insert(0, os.path.join(REPO, "scripts", "site"))
import plan  # noqa: E402


def parse_week_titles():
    """{lecture id: "Week N, Lecture A: title"} derived from course/plan.json."""
    return {l["id"]: f"Week {l['week']}, Lecture {l['letter'].upper()}: {l['title']}" for l in plan.lectures()}


# Keywords that signal a content question, keyed by lecture id. If a student's message contains one, the reply points to that lecture. Entries are checked in order, so the first match wins.
CONTENT_TOPIC_KEYWORDS = {
    "1b": ["system boundary", "systems thinking", "technological system"],
    "2a": ["hype cycle", "diffusion", "toe framework", "build vs buy", "build or buy"],
    "2b": ["social informatics", "winners and losers", "value-neutral"],
    "3a": ["feasibility", "business case", "project selection"],
    "3b": ["sdlc", "analyst role", "systems development life cycle"],
    "4a": ["waterfall", "agile", "scrum", "methodology", "unified process", "devops"],
    "4b": ["requirement", "interview", "jad", "questionnaire", "observation"],
    "5a": ["traceability", "as-is", "to-be", "system request"],
    "5b": ["use case", "use-case", "include", "extend", "actor", "uml"],
    "6a": ["class diagram", "attribute", "multiplicity", "textual analysis"],
    "6b": ["crc card", "aggregation", "composition", "generalization"],
    "7a": ["activity diagram", "sequence diagram", "lifeline", "swimlane"],
    "7b": ["state machine", "guard", "transition"],
    "8a": ["coupling", "cohesion", "connascence", "layer", "package diagram"],
    "10a": ["design pattern", "precondition", "postcondition", "invariant", "singleton", "factory", "observer"],
    "11a": ["nosql", "relational database", "persistence"],
    "11b": ["data access layer", " dal", "crud", "orm"],
    "12a": ["interface design", "usability", "input validation"],
    "12b": ["wireframe"],
    "13a": ["three-tier", "client-server", "cloud", "deployment diagram", "iot"],
    "14a": ["unit test", "integration test", "acceptance test", "alpha test", "beta test"],
    "15a": ["conversion", "cutover", "change management", "parallel conversion", "pilot"],
}


def find_content_week(body_lower, week_titles):
    """Find the lecture whose keywords appear in a lower-cased message.

    Returns (lecture id, label), or (None, None) when nothing matches.
    """
    for lec_id, keywords in CONTENT_TOPIC_KEYWORDS.items():
        if lec_id not in week_titles:
            continue
        if any(kw in body_lower for kw in keywords):
            return lec_id, week_titles[lec_id]
    return None, None


# --------------------------------------------------------- drafting ---
def draft_reply(question, sections, week_titles):
    """Draft a reply to one student question.

    question: dict with id, from, subject and body. sections: parsed syllabus sections. week_titles: lecture labels. Returns (category, reply text). Anything not clearly covered by the syllabus or a lecture is routed to the instructor instead of guessed.
    """
    # Keyword rules below are matched against the lower-cased message.
    body_lower = question["body"].lower()
    # Guess a greeting name from an address like "alex.smith@school.edu": the part before the first dot.
    first_name = question["from"].split(".")[0].split("@")[0].capitalize()

    def blockquote(text):
        """Format text as a Markdown block quote, keeping blank lines inside the quote."""
        return "\n".join("> " + line if line else ">" for line in text.split("\n"))

    def section_answer(number, lead_in):
        """Quote a syllabus section under a lead-in sentence, or return None if that section number does not exist."""
        sec = sections.get(number)
        if not sec:
            return None
        return (
            f"{lead_in} (syllabus §{number} {sec['title']}):\n\n"
            f"{blockquote(sec['body'])}"
        )

    answer = None
    category = None

    # Ordered keyword rules: the first one that matches decides the category. Each answer quotes the live syllabus section, never hand-copied wording.
    if re.search(r"\blate\b|\bextension\b|\bdeadline\b", body_lower):
        answer = section_answer("5.2", "Here's the course's late-work policy")
        category = "late-work"
    elif re.search(r"\bai\b|chatgpt|generative|gpt", body_lower):
        answer = section_answer("5.4", "Here's the course's generative-AI policy")
        category = "ai-policy"
    elif re.search(r"\bedition\b|\btextbook\b|\bbook\b", body_lower):
        materials = sections.get("3")
        if materials:
            answer = (
                "Here's the required-materials note (syllabus §3 Required Materials & Tools):\n\n"
                f"{blockquote(materials['body'])}"
            )
        category = "materials"
    elif re.search(r"\baccommodat|disability|\bsdr\b", body_lower):
        answer = section_answer("5.5", "Here's the course's accommodations policy")
        category = "accommodations"
    # Matches regrade or grade-dispute wording.
    elif re.search(r"\bregrade\b|grade\b.*\bdispute|understand.*grade|look(ed)? at again", body_lower):
        answer = section_answer("5.6", "Here's the course's process for grading questions")
        category = "grading-question"
    else:
        # No policy matched: try to point the student to the lecture that covers the topic.
        lec_id, title = find_content_week(body_lower, week_titles)
        if lec_id:
            answer = (
                f"This looks like it's covered in **{title}** "
                f"(see that lecture's page for the worked example, terminology and the check-yourself questions)."
            )
            category = "content-lecture-" + lec_id

    # Nothing matched anywhere: tell the student a human will reply, rather than guessing.
    if answer is None:
        category = "needs-human-review"
        body = (
            f"Hi {first_name},\n\n"
            "Thanks for writing in. This one isn't something I can answer confidently from the "
            "syllabus or lecture content alone, so I'm flagging it for the instructor to reply to "
            "you directly rather than guessing. You should hear back within the course's normal "
            "1-business-day email turnaround.\n\n"
            "— IST 420 course inbox (draft — routed to instructor, not auto-answered)"
        )
    else:
        body = (
            f"Hi {first_name},\n\n"
            f"Thanks for the question — \"{question['subject']}\".\n\n"
            f"{answer}\n\n"
            "Let me know if that doesn't fully answer it and I'll loop in the instructor directly.\n\n"
            "— IST 420 course inbox (auto-drafted from the syllabus; not yet reviewed by a human)"
        )

    return category, body


# ------------------------------------------------------------ write ---
def write_draft(question, category, body, mode, timestamp):
    """Save a draft reply as a Markdown file in inbox/drafts/ and return its path.

    In "auto_send" mode it also writes a clearly labelled SIMULATED copy to inbox/sent/ and appends to a log. No email is ever sent.
    """
    draft_path = os.path.join(INBOX, "drafts", f"{question['id']}.md")
    content = (
        f"# Draft reply — {question['id']}\n\n"
        f"**To:** {question['from']}  \n"
        f"**Subject:** Re: {question['subject']}  \n"
        f"**Category:** {category}  \n"
        f"**Drafted:** {timestamp}\n\n"
        "---\n\n"
        f"{body}\n"
    )
    os.makedirs(os.path.dirname(draft_path), exist_ok=True)
    with open(draft_path, "w", encoding="utf-8") as f:
        f.write(content)

    # Local-only simulation of sending: files are written, nothing leaves this computer.
    if mode == "auto_send":
        sent_path = os.path.join(INBOX, "sent", f"{question['id']}.md")
        sent_content = (
            "**[SIMULATED SEND — local file only, no network call was made]**\n\n" + content
        )
        os.makedirs(os.path.dirname(sent_path), exist_ok=True)
        with open(sent_path, "w", encoding="utf-8") as f:
            f.write(sent_content)
        log_path = os.path.join(INBOX, "sent", "log.md")
        # Append mode: the log accumulates one line per simulated send.
        with open(log_path, "a", encoding="utf-8") as f:
            f.write(f"- {timestamp} — simulated-sent reply to {question['from']} (id={question['id']}, category={category})\n")

    return draft_path


def write_index(entries, mode):
    """Write inbox/drafts/index.md, a table linking to every draft, and return its path."""
    lines = [
        "# Inbox drafts — index",
        "",
        f"Mode: `{mode}`" + (" (drafts only — nothing else happens automatically)"
                              if mode == "draft_only" else
                              " (drafts are ALSO copied into inbox/sent/ as a local simulation — no real email is sent)"),
        "",
        "| ID | From | Subject | Category | Draft |",
        "|---|---|---|---|---|",
    ]
    for e in entries:
        lines.append(
            f"| {e['id']} | {e['from']} | {e['subject']} | {e['category']} | "
            f"[{e['id']}.md]({e['id']}.md) |"
        )
    index_path = os.path.join(INBOX, "drafts", "index.md")
    with open(index_path, "w", encoding="utf-8") as f:
        f.write("\n".join(lines) + "\n")
    return index_path


def main():
    """Read the settings and sample questions, draft a reply to each, and write the drafts plus an index.

    The single "mode" flag in inbox/config.json (draft_only or auto_send) controls whether simulated sent copies are also written.
    """
    config = json.loads(read(os.path.join(INBOX, "config.json")))
    mode = config.get("mode", "draft_only")
    questions = json.loads(read(os.path.join(INBOX, "sample_questions.json")))
    sections = parse_syllabus_sections(read(os.path.join(COURSE, "syllabus.md")))
    week_titles = parse_week_titles()
    # One timestamp (UTC, to the minute) shared by every draft in this run.
    timestamp = datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M UTC")

    entries = []
    for q in questions:
        category, body = draft_reply(q, sections, week_titles)
        path = write_draft(q, category, body, mode, timestamp)
        entries.append({**q, "category": category})
        print(f"drafted {q['id']} -> {os.path.relpath(path, REPO)} [{category}]")

    index_path = write_index(entries, mode)
    print(f"wrote {os.path.relpath(index_path, REPO)}")
    print(f"{len(entries)} draft(s) written. mode={mode}")


if __name__ == "__main__":
    main()
