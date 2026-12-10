"""Top-level order notice entry point."""

from formatter import format_notice
from models import Order
from pricing import calc_shipping_cents


def build_order_notice(order: Order) -> str:
    """Compute shipping and return the final order notice string."""
    shipping_cents = calc_shipping_cents(order)
    return format_notice(order, shipping_cents)
