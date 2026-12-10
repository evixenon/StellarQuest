"""Order notice text formatting."""

from models import Order


def format_notice(order: Order, shipping_cents: int) -> str:
    """Format a single-line human-readable order notice."""
    total_cents = order.subtotal_cents + shipping_cents
    return (
        f"Order {order.order_id}: subtotal={order.subtotal_cents}c, "
        f"shipping={shipping_cents}c, total={total_cents}c"
    )
