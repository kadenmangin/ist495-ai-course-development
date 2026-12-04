"""Entry point — takes a user request and runs it through the pipeline.

Flow:

    user input
        -> coordination.route()        decide which pillar agents to call
        -> creativity / clarity / coaching   run the chosen agents
        -> coordination.synthesize()   merge, but only if >1 agent ran
        -> final answer

Run:  python main.py "your request here"
      python main.py -v "your request"   # also print which agents were chosen
      python main.py                     # then type at the prompt
"""

# "annotations" lets type hints be written in modern syntax on older Python versions.
from __future__ import annotations

import sys
from collections.abc import Callable
from concurrent.futures import ThreadPoolExecutor, as_completed
from dataclasses import dataclass, field

# The four agents: three "pillars" (creativity, clarity, coaching) plus coordination, which routes and merges.
from agents import clarity, coaching, coordination, creativity
from agents.base import AgentError

# Map the names coordination.route() returns to the function that runs that
# agent. Keys must match coordination.PILLARS.
# Maps the names the router returns to the function that runs that agent. Keys must match coordination.PILLARS.
PILLAR_RUNNERS = {
    "creativity": creativity.run,
    "clarity": clarity.run,
    "coaching": coaching.run,
}


# A dataclass is a plain container: Python writes the constructor for us from the field list below.
@dataclass
class PipelineResult:
    """Everything the pipeline produced, so callers can show as much as they want."""

    routed: list[str]                       # which pillar agents were chosen
    outputs: dict[str, str] = field(default_factory=dict)  # each agent's raw output
    answer: str = ""                        # final answer (synthesized or single)


def run_pipeline(
    user_message: str,
    progress: Callable[[str], None] | None = None,
) -> PipelineResult:
    """Route the request, run the chosen pillar agents, and merge their output.

    Args:
        user_message: The request to process.
        progress: Optional callback invoked with a short status string before
            each stage (each stage is a blocking API call that can take many
            seconds). Lets a caller show live progress; defaults to a no-op.
    """
    # If no progress callback is given, use a function that ignores messages.
    say = progress or (lambda _msg: None)

    # Step 1: routing. A model call that decides which pillar agents to use.
    say("Routing…")
    routed = coordination.route(user_message)
    say(f"Routed to: {', '.join(routed)}")

    # Step 2: run the chosen agents.
    # The chosen pillar agents don't depend on each other, so run them at the
    # same time — total wait is the slowest one, not the sum. Each call is
    # blocking I/O (an HTTP request), so threads are enough; no asyncio needed.
    outputs: dict[str, str] = {}
    # One agent: just call it. Several: run them on separate threads at the same time.
    if len(routed) == 1:
        name = routed[0]
        say(f"Running {name}…")
        outputs[name] = PILLAR_RUNNERS[name](user_message)
    else:
        say(f"Running {', '.join(routed)} in parallel…")
        # max_workers is the number of chosen agents, so each gets its own thread.
        with ThreadPoolExecutor(max_workers=len(routed)) as pool:
            # submit() starts one agent; the dict remembers which agent name belongs to each running task.
            running = {
                pool.submit(PILLAR_RUNNERS[n], user_message): n for n in routed
            }
            # Handle each agent as soon as it finishes.
            for future in as_completed(running):
                name = running[future]
                outputs[name] = future.result()  # re-raises AgentError from the thread
                say(f"{name} done")

    # Restore the routed order (as_completed yields by finish time) so the
    # synthesis prompt sees the agents in a stable order.
    outputs = {name: outputs[name] for name in routed}

    # Step 3: with one output return it as is; with several, ask the coordinator to merge them.
    if len(outputs) == 1:
        # Only one agent ran — nothing to merge, use its output directly.
        answer = next(iter(outputs.values()))
    else:
        say("Synthesizing…")
        answer = coordination.synthesize(user_message, outputs)

    return PipelineResult(routed=routed, outputs=outputs, answer=answer)


def main() -> None:
    """Command-line entry point: read the request from the arguments (or ask for it), run the pipeline, print the answer."""
    # sys.argv[0] is the program name; the rest are the words of the request.
    args = sys.argv[1:]
    # -v / --verbose also prints each agent's separate output (to stderr).
    verbose = False
    if args and args[0] in ("-v", "--verbose"):
        verbose = True
        args = args[1:]

    # No words on the command line: ask the user to type the request.
    user_message = " ".join(args).strip() or input("Your request: ").strip()
    if not user_message:
        print("Nothing to do.")
        return

    # Each stage is a blocking API call — print progress so the wait is legible.
    def show(msg: str) -> None:
        """Print a progress message to stderr so it does not mix with the answer."""
        print(f"[{msg}]", file=sys.stderr, flush=True)

    try:
        result = run_pipeline(user_message, progress=show)
    except AgentError as e:
        print(f"error: {e}", file=sys.stderr)
        sys.exit(1)

    print()
    print(result.answer)

    if verbose:
        for name, text in result.outputs.items():
            print(f"\n--- {name} ---\n{text}", file=sys.stderr)


if __name__ == "__main__":
    main()
