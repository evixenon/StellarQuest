"""Simulated verbose build & test runner that buries real failures in noise."""

import sys
import unittest


def main() -> int:
    for i in range(1, 381):
        print(
            f"[INFO] step={i:03d} cache=miss module=core.worker.{i % 12} "
            f"status=compiling elapsed_ms={(i * 7) % 43}"
        )

    suite = unittest.defaultTestLoader.discover(".", pattern="test_*.py")
    result = unittest.TextTestRunner(stream=sys.stdout, verbosity=2).run(suite)
    return 0 if result.wasSuccessful() else 1


if __name__ == "__main__":
    raise SystemExit(main())
