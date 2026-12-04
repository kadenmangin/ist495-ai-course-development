# Lab 03 — State Machine Engine

**Points:** 100 (autograder 70 · code quality 15 · write-up 15) · **Due:** Week 8 · **Tied to:** Week 7 Lecture B (State Machine Diagrams)

## Background

Week 7 Lecture B gave you the Booking state machine on the board. A state machine diagram is only a *model* until something actually drives an object through it. In this lab you build a small, general finite-state-machine engine, then configure it with the **exact** Booking state machine from lecture — and you make the engine itself reject the one thing Week 7 Lecture B called out as a real modeling defect: **two transitions from the same state, on the same event, whose guards can both be true at once** (ambiguous — which one actually fires?).

## The canonical Booking state machine (reproduced from Week 7 Lecture B)

- **States:** `Requested` (initial), `Confirmed`, `Waitlisted`, `CheckedIn`, `Completed` (final), `Cancelled` (final), `NoShow` (final).
- **Transitions** — event, guard key (the exact string your context dict should use), target:

| Source | Event | Guard key | Target |
|---|---|---|---|
| Requested | `capacityChecked` | `seats_available` | Confirmed |
| Requested | `capacityChecked` | `class_full` | Waitlisted |
| Waitlisted | `spotOpened` | `next_in_line` | Confirmed |
| Waitlisted | `memberCancels` | *(none)* | Cancelled |
| Confirmed | `memberCancels` | `before_class_start` | Cancelled |
| Confirmed | `checkIn` | `on_class_day_before_end` | CheckedIn |
| Confirmed | `classEnds` | `never_checked_in` | NoShow |
| CheckedIn | `classEnds` | *(none)* | Completed |

A transition with **no guard** always fires when its (source, event) is matched. A transition **with** a guard fires only when the caller-supplied `context` dict has that key set to `True`.

## What to implement

Edit `starter/state_machine.py`. Implement every function per its docstring:

| Function | Does |
|---|---|
| `build_machine(states, initial, final_states, transitions)` | Validates and returns a machine dict; raises `StateMachineError` on an unknown state referenced anywhere, or `initial` not in `states`. |
| `available_transitions(machine, state, event, context)` | Every transition matching `(state, event)` whose guard is `None` or `context.get(guard)` is `True`. |
| `fire(machine, state, event, context=None)` | The new state after firing. Raises `StateMachineError` if zero transitions match ("no transition"), or if **more than one** matches ("ambiguous transition") — this is the guard-overlap rejection Week 7 Lecture B asked for. |
| `is_final(machine, state)` | `True` if `state` is in the machine's final states. |
| `run(machine, state, events)` | Fires a list of `(event, context)` pairs in order starting from `state`; returns the list of states visited (including the start state). Stops and re-raises on the first invalid firing. |
| `reachable_states(machine)` | Every state reachable from `initial` by following transitions, **ignoring guards** (i.e., treat every transition as available) — used to catch states nobody can ever reach. |
| `booking_machine()` | Returns the canonical Booking state machine above, built via `build_machine`. |

## Run the tests

```bash
cd course && source .venv/bin/activate
pytest labs/lab-03/tests -v
```

## Submit

- `starter/state_machine.py`
- `WRITEUP.md` (≈ ½ page): explain, in your own words, why `fire` treats "more than one matching transition" as an error rather than just picking the first match — connect it to Week 7 Lecture B's discussion of overlapping guards. AI-use note if applicable.

## Rubric

See `rubric.md`.
