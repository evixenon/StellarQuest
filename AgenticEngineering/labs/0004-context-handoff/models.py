"""Order data model."""

from dataclasses import dataclass


@dataclass(frozen=True)
class Order:
    order_id: str
    subtotal_cents: int
    is_vip: bool = False
