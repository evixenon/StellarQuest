"""Static module-boundary gate for the two independent modules.

Checks two invariants that keep parallel work safe to merge:
1. text_utils.py and date_utils.py never import each other (disjoint modules).
2. Both modules import only the Python standard library (zero dependencies).
"""

import ast
import sys
from pathlib import Path

MODULES = {"text_utils": "date_utils", "date_utils": "text_utils"}


def imported_roots(tree: ast.AST) -> list[tuple[int, str]]:
    roots: list[tuple[int, str]] = []
    for node in ast.walk(tree):
        if isinstance(node, ast.Import):
            roots.extend((node.lineno, alias.name.split(".")[0]) for alias in node.names)
        elif isinstance(node, ast.ImportFrom) and node.module:
            roots.append((node.lineno, node.module.split(".")[0]))
    return roots


def main() -> int:
    errors: list[str] = []
    for module, sibling in MODULES.items():
        path = Path(f"{module}.py")
        tree = ast.parse(path.read_text(encoding="utf-8"))
        for lineno, root in imported_roots(tree):
            if root == sibling:
                errors.append(f"{path}:{lineno}: must not import sibling module '{sibling}'")
            elif root not in sys.stdlib_module_names:
                errors.append(f"{path}:{lineno}: third-party import '{root}' is forbidden")

    if errors:
        print("BOUNDARY CHECK FAILED:")
        for err in errors:
            print(f"  - {err}")
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
