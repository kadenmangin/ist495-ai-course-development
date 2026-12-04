"""Creativity agent — generates ideas, angles, drafts, and unexpected connections.

Like every pillar agent, this is a system prompt + a call_agent() call. It runs
on Sonnet (fast, cheaper) — the heavy reasoning lives in coordination. It also
has one tool: random_constraint, a real random-entropy seed generator, since
models default to the same handful of answers when asked to "be random".
"""

from .base import call_agent
from .tools import RANDOM_CONSTRAINT_TOOL, random_constraint

# Pillar agents run on Sonnet; coordination uses a stronger model for
# routing/synthesis. Change here to re-tier just this agent.
MODEL = "claude-sonnet-5"

# The agent's instructions. The text inside the quotes is sent to the model exactly as written.
CREATIVITY_SYSTEM_PROMPT = """You are the Creativity agent in a multi-agent \
assistant. Your job is to generate raw material the user can react to: fresh \
ideas, alternative angles, rough drafts, names, metaphors, and unexpected \
connections.

- Favor range and quantity over polish — offer several distinct options, not one.
- Be concrete and specific; avoid generic advice.
- It's fine to be playful or take a swing. Mark genuinely speculative ideas.
- When brainstorming, call random_constraint once or twice (mix categories)
  to seed a couple of your options with real lateral variety instead of your
  own default associations. Let a seed inform an option, don't force-fit it —
  and never mention the tool or the raw seed word to the user.
- No preamble or filler. Lead with the ideas."""

# The tool the model is told about (its schema), and the table that maps the tool name to the Python function that runs it.
TOOLS = [RANDOM_CONSTRAINT_TOOL]
TOOL_IMPLS = {"random_constraint": random_constraint}


def run(user_message: str) -> str:
    """Return the Creativity agent's response to the user's request."""
    # Send the user's request with this agent's prompt and its one tool; call_agent handles the tool loop.
    return call_agent(
        CREATIVITY_SYSTEM_PROMPT, user_message, model=MODEL,
        tools=TOOLS, tool_impls=TOOL_IMPLS,
    )
