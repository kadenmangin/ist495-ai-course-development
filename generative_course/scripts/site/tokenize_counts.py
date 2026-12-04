#!/usr/bin/env python3
"""Rewrite hand-typed course counts in a lecture page or script into [[plan:...]] tokens.
Usage: python3 scripts/site/tokenize_counts.py course/lectures/week-01-a.md [more files]"""
import os
import re
import sys

# Make the 'plan' module importable when this file is run as a script from another folder.
sys.path.insert(0, os.path.dirname(__file__))
import plan


def tokenize(text):
    """Replace hand-typed course counts in text with [[plan:...]] tokens and return the new text.

    For example 'twelve quizzes' becomes '[[plan:quizzes_word]] quizzes' when twelve is the true count,
    so the number updates automatically if the plan changes. Phrases like 'lowest two' and 'best ten'
    (quiz drop rules) are also tokenized.
    """
    c = plan.counts()
    # Maps each noun the pattern finder looks for to the plan token key that holds its count.
    keymap = {"weeks": "weeks", "quizzes": "quizzes", "labs": "labs", "assignments": "assignments",
              "lectures": "lectures", "sessions": "lectures", "narrated lectures": "video_lectures",
              "narrated": "video_lectures"}
    for noun, n, rx in plan.hardcoded_count_patterns():
        key = keymap[noun]

        def sub(m):
            """Convert one matched phrase to a token, keeping the rest of the phrase.

            If the number was written as a word, the '_word' form of the token is used (and capitalized when the word was).
            """
            raw = m.group(0)
            first = raw.split()[0]
            rest = raw[len(first):]
            word_form = not first.isdigit()
            tok = key + ("_word" if word_form else "")
            if first[0].isupper() and word_form:
                tok = tok[0].upper() + tok[1:]
            return f"[[plan:{tok}]]{rest}"
        text = rx.sub(sub, text)
    p = plan.load()["course"]
    qd = p["quiz_drop_lowest"]
    # Quiz-drop phrases: 'lowest N' (the number dropped) and 'best N' (the number counted).
    text = re.sub(r"\blowest (%d|%s)\b" % (qd, plan.word(qd)), lambda m: "lowest [[plan:quiz_drop%s]]" % ("" if m.group(1).isdigit() else "_word"), text)
    qc = c["quizzes"] - qd
    text = re.sub(r"\bbest (%d|%s)\b" % (qc, plan.word(qc)), lambda m: "best [[plan:quizzes_counted%s]]" % ("" if m.group(1).isdigit() else "_word"), text)
    return text


# Run as a script: rewrite each file named on the command line in place, only if something changed.
if __name__ == "__main__":
    for path in sys.argv[1:]:
        s = open(path, encoding="utf-8").read()
        t = tokenize(s)
        if t != s:
            open(path, "w", encoding="utf-8").write(t)
            print("tokenized", path)
