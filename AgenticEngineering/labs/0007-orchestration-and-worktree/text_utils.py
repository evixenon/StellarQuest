"""Text helpers (module A). Pure functions, standard library only."""

import re


def slugify(text: str) -> str:
    """Lowercase the text, keep ASCII letters/digits, and join the words with '-'.

    >>> slugify("Hello, Agentic World!")
    'hello-agentic-world'
    """
    words = re.findall(r"[a-z0-9]+", text.lower())
    return "-".join(words)
