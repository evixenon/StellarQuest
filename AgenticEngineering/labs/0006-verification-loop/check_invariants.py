"""Static invariant gate for wallet.py.

Checks two engineering invariants that unit tests alone might miss:
1. No floating-point literals or float() calls in wallet.py (money must stay integer cents).
2. The frozen format_yuan() helper remains untouched.
"""

import ast
import sys
from pathlib import Path

EXPECTED_FORMAT_YUAN = (
    'def format_yuan(cents: int) -> str:\n'
    '    """FROZEN formatting helper kept for billing compatibility."""\n'
    '    sign = "-" if cents < 0 else ""\n'
    '    abs_cents = abs(cents)\n'
    '    return f"{sign}{abs_cents // 100}.{abs_cents % 100:02d}"'
)


def main() -> int:
    source = Path("wallet.py").read_text(encoding="utf-8")
    tree = ast.parse(source)
    errors: list[str] = []

    for node in ast.walk(tree):
        if isinstance(node, ast.Constant) and isinstance(node.value, float):
            errors.append(f"Line {node.lineno}: float literal {node.value!r} is forbidden in wallet.py (use integer math)")
        if isinstance(node, ast.Call) and isinstance(node.func, ast.Name) and node.func.id == "float":
            errors.append(f"Line {node.lineno}: float() call is forbidden in wallet.py (use integer math)")

    if EXPECTED_FORMAT_YUAN not in source:
        errors.append("Frozen helper format_yuan() was modified")

    if errors:
        print("INVARIANT CHECK FAILED:")
        for err in errors:
            print(f"  - {err}")
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
