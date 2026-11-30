"""Discount & tax helpers.

All monetary values in this module are integer cents (e.g. 10000 == 100.00 RMB).
"""


def calculate_final_cents(subtotal_cents: int, coupon_percent: int = 0) -> int:
    """Apply percentage coupon (0..100) and return final price in integer cents."""
    if subtotal_cents < 0:
        raise ValueError("subtotal_cents must be non-negative")
    if not (0 <= coupon_percent <= 100):
        raise ValueError("coupon_percent must be between 0 and 100")
    return subtotal_cents * (100 - coupon_percent) // 100


def legacy_tax_cents(amount_cents: int) -> int:
    """FROZEN legacy tax calculation kept for billing compatibility."""
    if amount_cents < 0:
        raise ValueError("amount_cents must be non-negative")
    return (amount_cents * 6 + 50) // 100
