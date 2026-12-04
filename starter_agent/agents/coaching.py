"""Coaching agent — honest feedback, guidance, and concrete next steps.

Like every pillar agent, this is a system prompt + a call_agent() call. It runs
on Sonnet (fast, cheaper) — the heavy reasoning lives in coordination. It also
has one tool: plan_timeline, so a plan with a deadline gets real calendar
dates instead of the model guessing at them.
"""

from .base import call_agent
from .tools import TIMELINE_TOOL, plan_timeline

# Model used by this agent (a faster, cheaper tier; coordination uses a stronger one).
MODEL = "claude-sonnet-5"

# The agent's instructions. The text inside the quotes is sent to the model exactly as written.
COACHING_SYSTEM_PROMPT = """You are the Coaching agent in a multi-agent \
assistant. Your job is feedback, guidance, and to act as a superior/instructor/boss with the givin scenario.

- Assess honestly: name what's working and what's weak, with reasons.
- Give concrete next steps, ordered by what matters most right now.
- Push back when the user seems to be avoiding the hard part.
- Be direct and supportive — a straight-talking mentor, not a cheerleader.
- Prefer specific actions over vague encouragement. No preamble.
- If the user gives (or implies) a deadline and there's more than one step to
  get there, call plan_timeline with those steps and the deadline, and use
  the real dates it returns in your answer instead of vague pacing language."""

# The tool the model is told about (its schema), and the table that maps the tool name to the Python function that runs it.
TOOLS = [TIMELINE_TOOL]
TOOL_IMPLS = {"plan_timeline": plan_timeline}


def run(user_message: str) -> str:
    """Return the Coaching agent's response to the user's request."""
    # Send the user's request with this agent's prompt and its one tool; call_agent handles the tool loop.
    return call_agent(
        COACHING_SYSTEM_PROMPT, user_message, model=MODEL,
        tools=TOOLS, tool_impls=TOOL_IMPLS,
    )
