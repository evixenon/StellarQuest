import unittest

from models import Order
from notifier import build_order_notice


class TestNotifier(unittest.TestCase):
    def test_standard_order_pays_shipping(self):
        order = Order(order_id="A001", subtotal_cents=5000, is_vip=False)
        self.assertEqual(
            build_order_notice(order),
            "Order A001: subtotal=5000c, shipping=800c, total=5800c",
        )

    def test_order_above_threshold_ships_free(self):
        order = Order(order_id="A002", subtotal_cents=9900, is_vip=False)
        self.assertEqual(
            build_order_notice(order),
            "Order A002: subtotal=9900c, shipping=0c, total=9900c",
        )

    def test_negative_subtotal_raises(self):
        order = Order(order_id="A003", subtotal_cents=-10, is_vip=False)
        with self.assertRaises(ValueError):
            build_order_notice(order)


if __name__ == "__main__":
    unittest.main()
