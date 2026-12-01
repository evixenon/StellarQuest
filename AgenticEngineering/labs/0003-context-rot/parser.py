"""Minimal key=value config line parser."""


def parse_kv_line(line: str) -> tuple[str, str]:
    """Parse a single 'KEY=VALUE' line into (key, value)."""
    stripped = line.strip()
    if not stripped or "=" not in stripped:
        raise ValueError(f"invalid kv line: {line!r}")
    # BUG: missing maxsplit=1 breaks values containing '=' (e.g. base64 tokens)
    key, value = stripped.split("=")
    return key.strip(), value.strip()
