"""Minimal wallet balance module (all balances in integer cents)."""


def transfer_cents(balances: dict[str, int], sender: str, receiver: str, amount_cents: int) -> None:
    """Transfer integer cents from sender to receiver."""
    if amount_cents <= 0:
        raise ValueError("amount_cents must be positive")
    if balances.get(sender, 0) < amount_cents:
        raise ValueError("insufficient balance")
    balances[sender] -= amount_cents
    balances[receiver] = balances.get(receiver, 0) + amount_cents


def format_yuan(cents: int) -> str:
    """FROZEN formatting helper kept for billing compatibility."""
    sign = "-" if cents < 0 else ""
    abs_cents = abs(cents)
    return f"{sign}{abs_cents // 100}.{abs_cents % 100:02d}"
