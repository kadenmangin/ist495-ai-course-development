"""Lab 00 — tiny SAD toolkit. Implement the two TODO functions.

SAD means Systems Analysis and Design. This is the student starter file: each
function below has a docstring that states the required behavior and a
placeholder that raises NotImplementedError. Replace each placeholder with a real
implementation, then run the autograder in ../tests with pytest.
"""


def is_use_case(is_complete_interaction: bool, delivers_value: bool) -> bool:
    """Return True only if the interaction is BOTH complete AND delivers value to an actor.

    >>> is_use_case(True, True)
    True
    >>> is_use_case(True, False)
    False
    """
    # TODO: replace with your implementation
    raise NotImplementedError


def instability(ce: int, ca: int) -> float:
    """Return ce / (ce + ca) as a float (Week 10's I = Ce / (Ca + Ce)).

    Raise ValueError if ce < 0, ca < 0, or ce + ca == 0.

    >>> instability(3, 1)
    0.75
    """
    # TODO: replace with your implementation
    raise NotImplementedError
