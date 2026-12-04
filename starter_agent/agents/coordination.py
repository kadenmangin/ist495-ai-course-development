"""Coordination agent — does double duty:

1. Routing:   classify the incoming request, decide which pillar agents to call.
2. Synthesis: merge the pillar agents' outputs into one coherent final answer.

Both jobs are just ``call_agent()`` with a purpose-built system prompt. Routing
asks for JSON and parses it defensively; synthesis gets the pillar outputs in
its user message and weaves them together in one voice.
"""

from __future__ import annotations

import json
import re

from .base import call_agent

# The pillar agents this coordinator can call. Keep these names in sync with the
# module names under agents/ — they're used both to route and to validate.
PILLARS: tuple[str, ...] = ("creativity", "clarity", "coaching")

# Short description of each agent; shown to the router model so it can choose.
PILLAR_DESCRIPTIONS: dict[str, str] = {
    "creativity": (
        "Generates ideas, alternative angles, names, metaphors, and unexpected "
        "connections. Use for brainstorming and 'help me think of...' requests."
    ),
    "clarity": (
        "Tightens structure and wording, cuts jargon and filler, makes the core "
        "point land. Use for editing, rewriting, and 'make this clearer' requests."
    ),
    "coaching": (
        "Gives motivation, concrete next steps, accountability, and honest "
        "pushback. Use for planning, decisions, and 'what should I do' requests."
    ),
}

# One bullet line per pillar ("- name: description"), pasted into the routing prompt below.
_AGENT_MENU = "\n".join(
    f"- {name}: {desc}" for name, desc in PILLAR_DESCRIPTIONS.items()
)

# The router's instructions. It is an f-string so the agent menu can be inserted; the doubled braces {{ }} produce literal
# { } characters in the JSON example the model is shown.
_ROUTING_SYSTEM_PROMPT = f"""You are the router for a multi-agent assistant. \
Given a user request, decide which specialist agents should handle it.

Available agents:
{_AGENT_MENU}

Pick every agent that would meaningfully improve the answer — often more than
one, sometimes all three. Only include an agent if it genuinely adds value.

Respond with ONLY a JSON object, no other text:
{{"agents": ["<name>", ...], "reasoning": "<one sentence>"}}"""

# The coordinator's instructions for merging several agents' answers into one.
_SYNTHESIS_SYSTEM_PROMPT = """You are the coordinator for a multi-agent \
assistant. Several specialist agents have each answered the user's request from \
their own angle. Merge their contributions into a single coherent response in \
your own voice.

- Integrate the perspectives; don't list them separately or name the agents.
- Resolve contradictions, keeping whatever best serves the user.
- Keep what's useful; drop repetition and filler.
- Match the scope of the request — stay concise when it's a small ask."""


def route(user_message: str) -> list[str]:
    """Return the pillar agents that should handle this request, in PILLARS order.

    Falls back to all pillars if the router's response can't be parsed.
    """
    # A small max_tokens is enough: the router only returns a short JSON object.
    raw = call_agent(_ROUTING_SYSTEM_PROMPT, user_message, max_tokens=512)
    # If nothing usable came back, run every agent rather than none.
    return _parse_agent_list(raw) or list(PILLARS)


def synthesize(user_message: str, pillar_outputs: dict[str, str]) -> str:
    """Merge pillar outputs into the final answer.

    Args:
        user_message: The original request, for context.
        pillar_outputs: Maps pillar name -> that agent's response. Must be non-empty.
    """
    # Guard: an empty dict would mean the router chose nobody, which is a programming error.
    if not pillar_outputs:
        raise ValueError("synthesize() needs at least one pillar output.")

    if len(pillar_outputs) == 1:
        # Only one agent ran — nothing to merge, return its work as-is.
        return next(iter(pillar_outputs.values()))

    # Label each agent's answer with a heading so the coordinator can tell them apart.
    sections = "\n\n".join(
        f"## {name} agent\n{text}" for name, text in pillar_outputs.items()
    )
    merged_input = (
        f"Original request:\n{user_message}\n\n"
        f"Specialist responses:\n\n{sections}"
    )
    # extended_thinking lets this stronger reasoning step plan the merge before writing it.
    return call_agent(
        _SYNTHESIS_SYSTEM_PROMPT, merged_input, extended_thinking=True
    )


def _parse_agent_list(raw: str) -> list[str]:
    """Pull a validated, de-duplicated list of known agent names out of the
    router's reply. Tolerant of code fences and stray prose around the JSON."""
    # names holds whatever the router named; it is cleaned up and checked at the end.
    names: list = []

    # Find the JSON object even if the model wrapped it in a code fence or added a sentence: from the first "{" to the last "}".
    # re.DOTALL lets "." match line breaks so a multi-line object is captured.
    match = re.search(r"\{.*\}", raw, re.DOTALL)
    if match:
        try:
            data = json.loads(match.group(0))
            if isinstance(data, dict):
                names = data.get("agents", []) or []
        except json.JSONDecodeError:
            names = []

    # Fallback: scan the raw text for known agent names.
    if not names:
        # \b means a whole word only; rf"..." builds the pattern with the agent name inserted; IGNORECASE ignores capitals.
        names = [p for p in PILLARS if re.search(rf"\b{p}\b", raw, re.IGNORECASE)]

    # Normalise (text, lower case, no spaces) into a set; the final list keeps only known names, in the fixed PILLARS order.
    wanted = {str(n).strip().lower() for n in names}
    return [p for p in PILLARS if p in wanted]
