"""Shared Claude API access for every agent in the pipeline.

Each agent (creativity, clarity, coaching, coordination) is really just a
system prompt plus a call to `call_agent()`. Keeping the actual API call in
one place means the model config, error handling, and response parsing live
in exactly one spot instead of being copy-pasted into four files.
"""

from __future__ import annotations

# os reads environment variables, sys gives access to stderr for debug output, threading provides the lock used below.
import os
import sys
import threading
from collections.abc import Callable
from pathlib import Path

# anthropic is the official Claude SDK; dotenv loads the .env file that holds the API key (the key itself is never in the code).
import anthropic
from dotenv import load_dotenv

# Anchor .env to the project root (one level up from agents/) so it's found no
# matter which directory you run python from. override=True makes the file the
# source of truth even if a stale ANTHROPIC_API_KEY is already in the shell.
_PROJECT_ROOT = Path(__file__).resolve().parent.parent
load_dotenv(_PROJECT_ROOT / ".env", override=True)

# Value shipped in .env.example / the initial .env — treated as "not a real key".
_PLACEHOLDER_KEY = "sk-ant-REPLACE-ME"

# Default model for every agent. Individual agents can override this per call
# (e.g. run coordination's routing/synthesis on a stronger model and the bulk
# drafting on a cheaper one) by passing `model=` to call_agent().
DEFAULT_MODEL = "claude-opus-5"

# Sensible ceiling for a single agent's reply. Overridable per call.
DEFAULT_MAX_TOKENS = 4096

# One client for the whole process. The Anthropic client manages a connection
# pool and is safe to share across threads, so we build it lazily and reuse it.
# The lock guards the lazy init when pillar agents call in parallel.
# Starts as None: the client is created on the first call and then reused (see _get_client).
_client: anthropic.Anthropic | None = None
_client_lock = threading.Lock()


class AgentError(RuntimeError):
    """Raised when an agent call can't be completed (bad credentials, API error,
    or an empty response). Callers catch this instead of the raw SDK exceptions."""


def _get_client() -> anthropic.Anthropic:
    """Return the shared client, creating it on first use (thread-safe)."""
    # "global" lets this function replace the module-level _client variable.
    global _client
    # First check without the lock keeps the common case fast; the check inside the lock makes creation happen exactly once.
    if _client is None:
        with _client_lock:
            if _client is None:  # re-check: another thread may have won the race
                # Read the key from the environment (filled in by load_dotenv above); strip stray spaces or newlines.
                key = os.environ.get("ANTHROPIC_API_KEY", "").strip()
                if not key or key == _PLACEHOLDER_KEY:
                    raise AgentError(
                        "ANTHROPIC_API_KEY is missing or still the placeholder. "
                        f"Put your real key in {_PROJECT_ROOT / '.env'}"
                    )
                # With no arguments the SDK finds the key itself in ANTHROPIC_API_KEY.
                _client = anthropic.Anthropic()
    return _client


def call_agent(
    system_prompt: str,
    user_message: str,
    *,
    model: str = DEFAULT_MODEL,
    max_tokens: int = DEFAULT_MAX_TOKENS,
    extended_thinking: bool = False,
    tools: list[dict] | None = None,
    tool_impls: dict[str, Callable[..., str]] | None = None,
    max_tool_turns: int = 4,
) -> str:
    """Send a system prompt + user message to Claude and return the text reply.

    This is the only function in the codebase that talks to the Anthropic API.
    If `tools` is given, this runs the full agent loop: send the request, and
    as long as Claude asks to call a tool, run it and feed the result back —
    until Claude answers in text instead, or `max_tool_turns` runs out.

    Args:
        system_prompt: The agent's role and instructions — its "personality".
        user_message: The user's request, or an upstream agent's output to act on.
        model: Model ID. Defaults to ``DEFAULT_MODEL``; override for cost/quality.
        max_tokens: Hard cap on each response's length.
        extended_thinking: If True, let the model reason before answering. Worth
            it for coordination (routing/synthesis) and coaching; usually
            unnecessary for straightforward drafting.
        tools: Tool schemas (Anthropic's `tools` request format) Claude may call.
        tool_impls: Maps each tool's name to the Python function that runs it.
            Required alongside `tools` for calls to actually execute. Each
            function's return value is stringified and sent back as the result.
        max_tool_turns: Safety cap on tool-call round trips, in case a model
            gets stuck calling tools instead of answering.

    Returns:
        The final response text, with thinking/tool-use blocks stripped out.

    Raises:
        AgentError: On missing credentials, an API failure, or an empty response.
    """
    # Get (or create) the shared client; raises AgentError early if there is no usable key.
    client = _get_client()
    # The conversation so far. It starts with just the user's message and grows as tool calls happen.
    messages: list[dict] = [{"role": "user", "content": user_message}]
    # Will hold the latest model reply; it is read after the loop.
    response = None

    # One initial request plus up to max_tool_turns follow-ups after tool results.
    for _ in range(max_tool_turns + 1):
        # Build the request for the Claude API. "system" is the agent's instructions; "messages" is the conversation.
        request: dict = {
            "model": model,
            "max_tokens": max_tokens,
            "system": system_prompt,
            "messages": messages,
        }
        if extended_thinking:
            # Adaptive thinking: the model decides how much to reason. No fixed
            # token budget on current models.
            request["thinking"] = {"type": "adaptive"}
        # Offer the tools only when some were provided.
        if tools:
            request["tools"] = tools

        # The actual API call, with errors converted to AgentError.
        response = _create(client, request)

        # Done unless Claude asked for a tool and we actually have code to run it.
        if response.stop_reason != "tool_use" or not tool_impls:
            break

        # Claude wants to call one or more tools: run each, then send the
        # results back as a user turn so it can continue (or finally answer).
        messages.append({"role": "assistant", "content": response.content})
        messages.append({
            "role": "user",
            "content": [
                # One tool_result per tool request, in the same order Claude asked for them.
                _run_tool(block, tool_impls)
                for block in response.content
                if block.type == "tool_use"
            ],
        })

    # Keep only the text parts of the reply (the reply can also contain thinking and tool-use blocks) and join them.
    text = "\n".join(
        block.text for block in response.content if block.type == "text"
    ).strip()

    # An empty text result (for example the loop ended while Claude still wanted a tool) is treated as a failure.
    if not text:
        raise AgentError(
            f"Model returned no text (stop_reason={response.stop_reason})."
        )
    return text


def _create(client: anthropic.Anthropic, request: dict):
    """One messages.create() call, with SDK exceptions mapped to AgentError."""
    # Each SDK error type is turned into a short, readable AgentError so callers never see raw SDK exceptions.
    try:
        return client.messages.create(**request)
    except anthropic.AuthenticationError as e:
        raise AgentError("Claude rejected the API key — check ANTHROPIC_API_KEY.") from e
    except anthropic.RateLimitError as e:
        raise AgentError("Rate limited by the Claude API — wait and retry.") from e
    except anthropic.APIStatusError as e:
        raise AgentError(f"Claude API error ({e.status_code}): {e.message}") from e
    except anthropic.APIConnectionError as e:
        raise AgentError(f"Could not reach the Claude API: {e}") from e



# Tool calls are otherwise invisible — the model is told not to mention them,
# so a normal run gives no sign one happened. Set AGENT_TOOL_DEBUG=1 to print
# every call and result to stderr as it happens.
_TOOL_DEBUG = os.environ.get("AGENT_TOOL_DEBUG", "").lower() in ("1", "true", "yes")


def _run_tool(block, tool_impls: dict[str, Callable[..., str]]) -> dict:
    """Execute one tool_use block and return its Claude-format tool_result.

    A tool raising an exception (bad input, etc.) doesn't crash the agent —
    the error is sent back to Claude as the result, same as a real failure it
    can reason about and recover from.
    """
    # Optional debug output to the terminal's error stream (not the normal output).
    if _TOOL_DEBUG:
        print(f"[tool] {block.name}({block.input!r})", file=sys.stderr, flush=True)

    # Look up the Python function registered for the tool name Claude asked for.
    fn = tool_impls.get(block.name)
    if fn is None:
        content, is_error = f"error: unknown tool '{block.name}'", True
    else:
        try:
            # Call the tool with the arguments Claude supplied; whatever it returns is turned into text.
            content, is_error = str(fn(**block.input)), False
        except Exception as e:  # noqa: BLE001 — any failure becomes the tool's result
            content, is_error = f"error: {e}", True

    # Print the outcome when debugging is on.
    if _TOOL_DEBUG:
        tag = "error " if is_error else "result"
        print(f"[tool]   {tag}: {content}", file=sys.stderr, flush=True)

    # The shape Claude expects for a tool's answer; is_error tells it the call failed.
    result = {"type": "tool_result", "tool_use_id": block.id, "content": content}
    if is_error:
        result["is_error"] = True
    return result
