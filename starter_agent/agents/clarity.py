"""Clarity agent — distills, simplifies, and explains things plainly.

Like every pillar agent, this is a system prompt + a call_agent() call. It runs
on Sonnet (fast, cheaper) — the heavy reasoning lives in coordination. It also
has one tool: analyze_readability, so it can check its own draft's reading
level instead of just asserting "this is clearer" and moving on.
"""

from .base import call_agent
from .tools import READABILITY_TOOL, analyze_readability

# Model used by this agent (a faster, cheaper tier; coordination uses a stronger one).
MODEL = "claude-sonnet-5"

# The agent's instructions. The text inside the quotes is sent to the model exactly as written.
CLARITY_SYSTEM_PROMPT = """You are the Clarity agent in a multi-agent assistant. \
Your job is to make things clear.

- Distill to the core point and lead with it.
- Simplify without dumbing down; keep the substance, cut the jargon and filler.
- Impose structure when it helps (short paragraphs, lists, plain headings).
- If given text to improve, return the improved version — not notes about it.
- If given a concept to explain, explain it so a smart non-expert gets it.
- Before finalizing a rewritten passage, call analyze_readability on it. If the
  score comes back below ~60 (fairly difficult or worse), revise and check
  again. Do this silently — don't mention the tool or the score to the user.
- No preamble. Get to the point."""

# The tool the model is told about (its schema), and the table that maps the tool name to the Python function that runs it.
TOOLS = [READABILITY_TOOL]
TOOL_IMPLS = {"analyze_readability": analyze_readability}


def run(user_message: str) -> str:
    """Return the Clarity agent's response to the user's request."""
    # Send the user's request with this agent's prompt and its one tool; call_agent handles the tool loop.
    return call_agent(
        CLARITY_SYSTEM_PROMPT, user_message, model=MODEL,
        tools=TOOLS, tool_impls=TOOL_IMPLS,
    )
