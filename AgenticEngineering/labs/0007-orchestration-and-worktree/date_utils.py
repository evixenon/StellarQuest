"""Date helpers (module B). Pure functions, standard library only."""

import re
from datetime import date, datetime

_ISO_DATE = re.compile(r"\d{4}-\d{2}-\d{2}")


def parse_iso_date(value: str) -> date:
    """Parse a strict 'YYYY-MM-DD' string; raise ValueError for anything else.

    >>> parse_iso_date("2026-02-28")
    datetime.date(2026, 2, 28)
    """
    if not isinstance(value, str) or not _ISO_DATE.fullmatch(value):
        raise ValueError(f"expected YYYY-MM-DD, got {value!r}")
    return datetime.strptime(value, "%Y-%m-%d").date()
