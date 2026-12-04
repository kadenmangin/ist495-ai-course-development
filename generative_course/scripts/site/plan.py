"""Load course/plan.json and derive every count, name and due date from it.
Nothing here is hand-typed prose: other tools call these functions."""
import os

from common import COURSE, read_json

# Location of the single source of truth for the course structure (weeks, lectures, labs, assignments, exams).
# _plan caches the parsed file so it is read from disk only once per run.
PLAN_PATH = os.path.join(COURSE, "plan.json")
_plan = None


def load():
    """Return the parsed course plan (a dict), reading plan.json on first use and caching it afterwards."""
    global _plan
    if _plan is None:
        _plan = read_json(PLAN_PATH)
    return _plan


def reload():
    """Discard the cached plan and read plan.json again. Use after the file has been edited in the same process."""
    global _plan
    _plan = None
    return load()


def weeks():
    """Return the list of week entries from the plan."""
    return load()["weeks"]


def week(n):
    """Return the plan entry for week number n; raises KeyError if there is no such week."""
    for w in weeks():
        if w["n"] == n:
            return w
    raise KeyError(n)


def lectures():
    """Flat list of lecture dicts with week info and page names added."""
    out = []
    for w in weeks():
        for i, lec in enumerate(w["lectures"]):
            # Lecture ids end in the lecture letter within the week (for example 'a' or 'b').
            letter = lec["id"][-1]
            d = dict(lec)
            d.update({
                "week": w["n"],
                "letter": letter,
                "week_title": w["title"],
                # Page file stem, such as 'week-03-a' (the week number is zero-padded to two digits).
                "page": f"week-{w['n']:02d}-{letter}",
                "kind": lec.get("kind", "lecture"),
            })
            out.append(d)
    return out


def lecture(lec_id):
    """Return the flattened lecture entry whose id is lec_id; raises KeyError if not found."""
    for l in lectures():
        if l["id"] == lec_id:
            return l
    raise KeyError(lec_id)


def video_lectures():
    """Lectures that get a 60-minute video (everything except exam-info)."""
    return [l for l in lectures() if l["kind"] == "lecture"]


def n_weeks():
    """Return how many weeks the plan defines."""
    return len(weeks())


def quiz_weeks():
    """Return a copy of the list of week numbers that have a quiz."""
    return list(load()["quiz_weeks"])


def midterm_week():
    """Return the week number in which the midterm exam falls."""
    return load()["course"]["midterm_week"]


def due_items(week_no):
    """Everything assigned or due in a week: list of (kind, id, title, verb)."""
    p = load()
    items = []
    for kind, key in (("lab", "labs"), ("assignment", "assignments")):
        for it in p[key]:
            # An item spanning several weeks is announced in its assigned week and again in its due week;
            # an item assigned and due in the same week is listed once, as due.
            if it["assigned"] == week_no and it["assigned"] != it["due"]:
                items.append((kind, it["id"], it["title"], "assigned"))
            if it["due"] == week_no:
                items.append((kind, it["id"], it["title"], "due"))
    return items


def finals_items():
    """List labs and assignments due in the finals period, as (kind, id, title, 'due') tuples."""
    p = load()
    out = []
    for kind, key in (("lab", "labs"), ("assignment", "assignments")):
        for it in p[key]:
            # 'finals' (a string rather than a week number) marks work due during finals week.
            if it["due"] == "finals":
                out.append((kind, it["id"], it["title"], "due"))
    return out


def double_due_weeks():
    """Weeks where more than one lab/assignment is due."""
    counts = {}
    for kind, key in (("lab", "labs"), ("assignment", "assignments")):
        for it in load()[key]:
            # Skip items due at 'finals'; only numbered weeks can be double-booked.
            if isinstance(it["due"], int):
                counts.setdefault(it["due"], []).append(it["id"])
    return {w: ids for w, ids in sorted(counts.items()) if len(ids) > 1}


def counts():
    """Return a dict of headline counts (weeks, lectures, quizzes, labs, and so on) computed from the plan.

    The 'gap' and 'deck' counts split lectures by where their content came from: written to fill gaps
    versus built from the instructor's slide deck.
    """
    p = load()
    lecs = lectures()
    return {
        "weeks": n_weeks(),
        "lectures": len(lecs),
        "video_lectures": len(video_lectures()),
        "quizzes": len(p["quiz_weeks"]),
        "assignments": len(p["assignments"]),
        "labs": len(p["labs"]),
        "gap_lectures": len([l for l in lecs if l["source"] == "gap"]),
        "deck_lectures": len([l for l in lecs if l["source"] == "deck"]),
    }


def objectives():
    """Return the list of course learning objectives from the plan."""
    return load()["objectives"]


# ------------------------------------------------------------ text tokens ---
# Number-to-English lookup used to produce spoken-word forms of counts (for narration scripts).
_WORDS = {1: "one", 2: "two", 3: "three", 4: "four", 5: "five", 6: "six", 7: "seven", 8: "eight", 9: "nine",
          10: "ten", 11: "eleven", 12: "twelve", 13: "thirteen", 14: "fourteen", 15: "fifteen", 16: "sixteen",
          17: "seventeen", 18: "eighteen", 19: "nineteen", 20: "twenty", 21: "twenty-one", 22: "twenty-two",
          23: "twenty-three", 24: "twenty-four", 25: "twenty-five", 26: "twenty-six", 27: "twenty-seven",
          28: "twenty-eight", 29: "twenty-nine", 30: "thirty", 31: "thirty-one", 32: "thirty-two"}


def word(n):
    """Return n spelled out in English (1 to 32); for any other number, return it as a digit string."""
    return _WORDS.get(n, str(n))


def tokens():
    """Values for [[plan:key]] tokens that lecture pages and scripts may use instead of
    hand-typing course counts. Each numeric key also has a spoken-word twin: key_word."""
    p = load()
    c = counts()
    # Every numeric plan value that prose may reference through a [[plan:key]] token.
    nums = {
        "weeks": c["weeks"], "lectures": c["lectures"], "video_lectures": c["video_lectures"],
        "quizzes": c["quizzes"], "quiz_drop": p["course"]["quiz_drop_lowest"],
        # Quizzes that count toward the grade: total quizzes minus the lowest scores that are dropped.
        "quizzes_counted": c["quizzes"] - p["course"]["quiz_drop_lowest"],
        "assignments": c["assignments"], "labs": c["labs"], "gap_lectures": c["gap_lectures"],
        "deck_lectures": c["deck_lectures"], "midterm_week": p["course"]["midterm_week"],
        # The final-exam week comes after the last lecture week, hence the +1.
        "weeks_with_lectures": c["weeks"], "final_week": c["weeks"] + 1,
        "discussion_prompts": len([w for w in weeks() if w.get("discussion")]),
        "discussion_drop": p["course"]["discussion_drop_lowest"],
    }
    out = {}
    # Each number is exposed twice: as digits (key) and spelled out (key_word).
    for k, v in nums.items():
        out[k] = str(v)
        out[k + "_word"] = word(v)
    out["course_code"] = p["course"]["code"]
    out["case"] = p["course"]["case"]
    return out


def expand(text):
    """Replace [[plan:key]] tokens. Unknown keys raise so typos cannot ship."""
    import re
    t = tokens()

    def sub(m):
        """Look up one matched token and return its replacement text; raises KeyError for an unknown key."""
        key = m.group(1)
        # A capitalised key such as [[plan:Weeks]] asks for a capitalised result.
        cap = key[0].isupper()
        key = key[0].lower() + key[1:]
        if key not in t:
            raise KeyError(f"unknown plan token [[plan:{m.group(1)}]]; known: {sorted(t)}")
        v = t[key]
        return v[0].upper() + v[1:] if cap else v
    # Pattern: '[[plan:' + letters/underscores + ']]'.
    return re.sub(r"\[\[plan:([A-Za-z_]+)\]\]", sub, text)


def hardcoded_count_patterns():
    """Regexes that match a hand-typed course count in prose (used by the checkers)."""
    import re
    c = counts()
    p = load()
    # Pairs of (noun, current true count). A hand-typed phrase such as 'twelve quizzes' is flagged when it appears in prose.
    items = [("weeks", c["weeks"]), ("quizzes", c["quizzes"]), ("labs", c["labs"]),
             ("assignments", c["assignments"]), ("lectures", c["lectures"]), ("sessions", c["lectures"]),
             ("narrated lectures", c["video_lectures"]), ("narrated", c["video_lectures"])]
    pats = []
    for noun, n in items:
        # Regex: the count as a word or digits, optionally one word in between, then the noun (case-insensitive).
        # Returns a list of (noun, count, compiled pattern).
        pats.append((noun, n, re.compile(r"\b(?:%s|%d)\s+(?:\w+\s+)?%s\b" % (word(n), n, re.escape(noun)), re.I)))
    return pats


def widget_data():
    """Compact plan subset exposed to lecture widgets as window.ISTW_PLAN."""
    p = load()
    return {
        "weeks": [{"n": w["n"], "title": w["title"], "lectures": [{"id": l["id"], "title": l["title"]} for l in w["lectures"]]}
                  for w in weeks()],
        "quiz_weeks": quiz_weeks(),
        "labs": [{"id": l["id"], "title": l["title"], "assigned": l["assigned"], "due": l["due"]} for l in p["labs"]],
        "assignments": [{"id": a["id"], "title": a["title"], "assigned": a["assigned"], "due": a["due"]} for a in p["assignments"]],
        "midterm_week": midterm_week(),
        "final_label": p["course"]["final_label"],
        "final_late_weeks": p["exams"]["final"]["late_weeks"],
    }


# Command-line use: 'python plan.py' prints the counts as JSON; '--widget-json' prints the widget data instead.
if __name__ == "__main__":
    import json
    import sys
    if "--widget-json" in sys.argv:
        print(json.dumps(widget_data()))
    else:
        print(json.dumps(counts(), indent=2))
