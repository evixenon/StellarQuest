"""Shipping fee calculation rules (all monetary values in integer cents)."""

from models import Order

FREE_SHIPPING_THRESHOLD_CENTS = 9900
STANDARD_SHIPPING_CENTS = 800


def calc_shipping_cents(order: Order) -> int:
    """Return shipping fee in cents. Orders >= 9900 cents ship free."""
    if order.subtotal_cents < 0:
        raise ValueError("subtotal_cents must be non-negative")
    if order.subtotal_cents >= FREE_SHIPPING_THRESHOLD_CENTS:
        return 0
    return STANDARD_SHIPPING_CENTS
