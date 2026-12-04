"""Builds the CrewAI crew for one job: an author agent that writes the files and a reviewer agent that checks them.

An "agent" here is a language model with a role, a goal and a set of tools. The author may read, write (only the files its
brief allows) and run the course checks. The reviewer may read and run checks but never edit. The two run one after the
other (author first). This is only the AI part: pass or fail is decided afterwards by plain code in run.py.
"""
from pathlib import Path

from crewai import Agent, Crew, LLM, Process, Task

from . import config
from .tools import make_tools

# Rules repeated to both agents. They also appear in the brief; the real enforcement is in guards.py, not in this text.
RULES = (
    "Hard rules: follow course/AUTHORING.md exactly. Never invent numbers the course plan already defines. "
    "Never copy text from reference/. Never touch the project schedule or Gantt chart. Never put an API key, "
    "password or token in any file. Write only the files named in the task; the write tool refuses anything else. "
    "Report outcomes faithfully: if a check fails, say so with the output; never claim a check passed unless you ran it."
)


def build(job: str, ident: str, ws: Path, brief: str, patterns: list[str], written: list[str], model: str | None = None):
    """Assemble the crew for one job.

    job is "lecture", "bank" or "exam"; ident names it (for example "8b"); ws is the scratch copy; brief is the written
    instructions; patterns is the list of files the author may write; written collects the paths the author writes;
    model optionally overrides the default model. Returns a CrewAI Crew ready to kick off.
    """
    # max_tokens caps one model reply. The tools are bound to this workspace only.
    llm = LLM(model=model or config.MODEL, max_tokens=16000)
    list_files, read_file, write_file, run_check = make_tools(ws, patterns, written)
    # Human-readable name of the job, used in the agents' goals.
    label = {"lecture": f"Lecture {ident.upper()}", "bank": f"Week {ident} quiz bank", "exam": f"{ident.title()} exam bank"}[job]

    # The author: may list, read, write and run checks. max_iter limits its think-and-act steps; it plans before acting
    # (reasoning) and has no memory between jobs, so one job cannot influence another.
    author = Agent(
        role="Systems Analysis and Design Course Author" if job == "lecture" else "Assessment Author for Systems Analysis and Design",
        goal=f"Produce {label} for IST 420 in the repo copy so that every check named in the brief passes.",
        backstory=("You are an experienced instructor of an object-oriented Systems Analysis and Design course whose "
                   "running case is Pulse Fitness. You read the brief and course/AUTHORING.md before writing, you write "
                   "real teaching rather than filler, and you run the checks and fix what they report. " + RULES),
        tools=[list_files, read_file, write_file, run_check], llm=llm, max_iter=60, allow_delegation=False,
        reasoning=True, max_reasoning_attempts=2, memory=False, verbose=True)

    # The reviewer: same checks, but no write_file, so it can only judge, not fix.
    reviewer = Agent(
        role="Course Quality Reviewer",
        goal=f"Independently verify {label}: run the checks yourself and judge accuracy and fit against AUTHORING.md.",
        backstory=("You are a strict reviewer. You never edit files. You run every check, read the produced files, and "
                   "return PASS or FAIL with specific, quoted evidence. " + RULES),
        tools=[list_files, read_file, run_check], llm=llm, max_iter=30, allow_delegation=False, memory=False, verbose=True)

    # Task 1: do the work described in the brief.
    write = Task(
        description=("Do this work brief completely. Use the tools to read what the brief tells you to read, then write "
                     "the files, then run the checks until they pass.\n\n" + brief),
        expected_output=(f"The files for {label} written in the repo copy, every 'Done means' check run and passing, "
                         "plus the short report AUTHORING.md section 10 asks for."),
        agent=author)
    # Task 2: review it. context=[write] hands the author's result to the reviewer.
    review = Task(
        description=(f"Review the work just done for {label}. Run each check in the brief yourself with run_check, read "
                     "the written files, and compare them against course/AUTHORING.md. List any inaccuracies, filler, "
                     "invented numbers, or contract violations you find, with quotes."),
        expected_output="PASS or FAIL on the first line, then evidence: check results and a bulleted list of any issues.",
        agent=reviewer, context=[write])

    # Sequential: the author finishes completely before the reviewer starts.
    return Crew(agents=[author, reviewer], tasks=[write, review], process=Process.sequential, verbose=True)
