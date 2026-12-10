"""Tiny numeric utility module for Lab 0005."""


def safe_divide(a: float, b: float) -> float:
    """Divide a by b, raising ValueError on zero divisor."""
    if b == 0:
        raise ValueError("divisor cannot be zero")
    return a / b
