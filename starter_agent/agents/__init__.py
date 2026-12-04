"""Four-pillar agent package.

Public surface is intentionally tiny: everything goes through `call_agent`.
"""

# call_agent is the single function that talks to the Claude API; AgentError is the one exception callers need to catch.
from .base import AgentError, call_agent

# Names exposed when someone writes: from agents import *
__all__ = ["call_agent", "AgentError"]
