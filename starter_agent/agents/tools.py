"""Deterministic tools the pillar agents can call.

Each tool exists because of a specific, real LLM limitation:
  - analyze_readability / plan_timeline: LLMs are unreliable at exact counting
    and date arithmetic — these give an agent a real answer instead of a guess.
  - random_constraint: LLMs aren't actually random when asked to be — sampling
    is biased toward a small set of statistically likely answers ("pick a
    random number" skews hard toward a few values). This pulls a genuine
    random seed from Python's RNG instead of the model's idea of "random".

Each function's return value is exactly what the model sees as the tool's
result, so keep it short and readable — no objects, just a string.

Each tool is a (schema, function) pair:
  - the *_TOOL dict is Claude's tool schema (name, description, input_schema)
  - the function with the matching name is what actually runs

agents/base.py's call_agent() takes both: `tools=[...]` to tell the model
what's available, `tool_impls={"name": function}` to actually execute a call.
"""

from __future__ import annotations

import random
import re
from datetime import date, datetime, timedelta

# ---------------------------------------------------------------------------
# analyze_readability — for the Clarity agent
# ---------------------------------------------------------------------------

READABILITY_TOOL = {
    "name": "analyze_readability",
    "description": (
        "Compute objective readability statistics for a piece of text: word "
        "count, sentence count, average words per sentence, and an approximate "
        "Flesch Reading Ease score (0-100, higher = easier to read). Call this "
        "on a draft before finalizing it, to check it's actually simple rather "
        "than assuming so — then revise and re-check if it isn't."
    ),
    "input_schema": {
        "type": "object",
        "properties": {
            "text": {"type": "string", "description": "The text to analyze."},
        },
        "required": ["text"],
    },
}


def analyze_readability(text: str) -> str:
    """Return word/sentence counts and an approximate Flesch Reading Ease score."""
    # A "word" is a run of letters and apostrophes (so "don't" counts once).
    words = re.findall(r"[A-Za-z']+", text)
    # Sentences are the non-empty pieces left after splitting on . ! or ?
    sentences = [s for s in re.split(r"[.!?]+", text) if s.strip()]
    word_count = len(words)
    # max(..., 1) avoids dividing by zero when the text has no sentence ending.
    sentence_count = max(len(sentences), 1)
    syllable_count = sum(_count_syllables(w) for w in words)

    avg_words_per_sentence = word_count / sentence_count
    avg_syllables_per_word = syllable_count / max(word_count, 1)
    # Flesch Reading Ease formula: 206.835 - 1.015 x (words per sentence) - 84.6 x (syllables per word).
    # Higher scores mean easier text; the result is clamped to the usual 0 to 100 range.
    score = 206.835 - 1.015 * avg_words_per_sentence - 84.6 * avg_syllables_per_word
    score = round(max(0.0, min(100.0, score)), 1)

    # Plain-English label for the score (70 and above is easy, 50 to 69 is fairly difficult, below that is hard).
    if score >= 70:
        level = "easy to read, roughly 7th-8th grade"
    elif score >= 50:
        level = "fairly difficult, roughly high-school level"
    else:
        level = "difficult, dense or technical"

    return (
        f"words={word_count}, sentences={sentence_count}, "
        f"avg_words_per_sentence={avg_words_per_sentence:.1f}, "
        f"flesch_reading_ease={score} ({level})"
    )


def _count_syllables(word: str) -> int:
    """Rough syllable count: count vowel-sound groups, drop a silent trailing e."""
    word = word.lower()
    # vowels: letters counted as vowel sounds ("y" included).
    vowels = "aeiouy"
    count = 0
    prev_was_vowel = False
    # Each new group of consecutive vowels counts as one syllable ("beautiful" has several groups).
    for ch in word:
        is_vowel = ch in vowels
        if is_vowel and not prev_was_vowel:
            count += 1
        prev_was_vowel = is_vowel
    # A final "e" is usually silent ("make"), unless it is the only vowel group.
    if word.endswith("e") and count > 1:
        count -= 1
    # Every word has at least one syllable.
    return max(count, 1)


# ---------------------------------------------------------------------------
# plan_timeline — for the Coaching agent
# ---------------------------------------------------------------------------

TIMELINE_TOOL = {
    "name": "plan_timeline",
    "description": (
        "Given a deadline and an ordered list of steps, compute a real, evenly "
        "paced schedule of calendar dates (starting today) for each step. Call "
        "this whenever giving a plan that has a deadline and more than one "
        "step, instead of guessing at dates."
    ),
    "input_schema": {
        "type": "object",
        "properties": {
            "steps": {
                "type": "array",
                "items": {"type": "string"},
                "description": "Ordered list of step names, first to last.",
            },
            "deadline": {
                "type": "string",
                "description": "Target completion date, as YYYY-MM-DD.",
            },
        },
        "required": ["steps", "deadline"],
    },
}


def plan_timeline(steps: list[str], deadline: str) -> str:
    """Evenly space `steps` between today and `deadline`; return real dates."""
    # The deadline must be a calendar date written like 2026-05-01.
    try:
        end = datetime.strptime(deadline, "%Y-%m-%d").date()
    except ValueError:
        return f"error: deadline must be YYYY-MM-DD, got {deadline!r}"

    # "Today" is read from the computer's clock when the tool runs, so the dates are always real.
    today = date.today()
    total_days = (end - today).days
    if total_days <= 0:
        return f"error: {deadline} is not after today ({today.isoformat()})"
    if not steps:
        return "error: no steps given"

    lines = []
    # Step i of n is due after i/n of the days left, so the steps are evenly spread and the last one lands on the deadline.
    for i, step in enumerate(steps, start=1):
        due = today + timedelta(days=round(total_days * i / len(steps)))
        lines.append(f"{i}. {step} — due {due.isoformat()} ({due.strftime('%A')})")
    return "\n".join(lines)


# ---------------------------------------------------------------------------
# random_constraint — for the Creativity agent
# ---------------------------------------------------------------------------

RANDOM_CONSTRAINT_TOOL = {
    "name": "random_constraint",
    "description": (
        "Pull a genuinely random creative constraint to seed lateral thinking: "
        "a concrete word to riff on, an unrelated domain to borrow imagery or "
        "structure from, or a format twist to apply. Call this before "
        "brainstorming instead of picking a 'random' seed yourself — language "
        "models default to the same handful of statistically likely answers "
        "when asked to be random, which is exactly what this avoids. Call it "
        "more than once for multiple distinct seeds."
    ),
    "input_schema": {
        "type": "object",
        "properties": {
            "category": {
                "type": "string",
                "enum": ["word", "domain", "format"],
                "description": (
                    "'word' — a concrete noun to riff on. 'domain' — an unrelated "
                    "field to draw an analogy or metaphor from. 'format' — a "
                    "structural constraint or twist to apply to the output."
                ),
            }
        },
        "required": ["category"],
    },
}

# The pools of seeds the tool picks from: concrete nouns, unrelated fields to borrow ideas from, and format twists.
_WORDS = [
    "lighthouse", "origami", "glacier", "beehive", "submarine", "campfire",
    "kaleidoscope", "compass", "greenhouse", "anchor", "prism", "orchard",
    "lantern", "tide pool", "clockwork", "meteor", "burrow", "scaffolding",
    "loom", "echo chamber", "root system", "migration", "constellation",
    "trellis", "quarry", "static", "threshold", "undertow", "mosaic", "bellows",
]

_DOMAINS = [
    "astronomy", "gardening", "jazz improvisation", "mountaineering",
    "professional kitchens", "aviation", "beekeeping", "clockmaking",
    "cartography", "competitive chess", "architecture", "ecology",
    "orchestral conducting", "urban planning", "watchmaking", "sailing",
    "stand-up comedy", "immunology", "typography", "geology",
]

_FORMATS = [
    "state it as a single question instead of a statement",
    "describe the failure mode first, then the fix",
    "explain it the way you'd explain it to a curious 10-year-old",
    "write it as a tagline under six words",
    "start from the opposite of the obvious approach",
    "frame it as a rule the user should break",
    "combine it with one completely unrelated concept",
    "describe what it replaces, not what it is",
    "write it as an instruction manual step",
    "compress it to one sentence with no adjectives",
]

# Maps the category name the model sends to the matching pool.
_POOLS = {"word": _WORDS, "domain": _DOMAINS, "format": _FORMATS}


def random_constraint(category: str) -> str:
    """Return one randomly chosen seed from the given category."""
    # An unknown category returns an error string; the agent loop sends it back to the model, which can retry.
    pool = _POOLS.get(category)
    if pool is None:
        return f"error: category must be one of {list(_POOLS)}, got {category!r}"
    # random.choice uses Python's random number generator, which is the point: the model does not pick the "random" value itself.
    return random.choice(pool)
