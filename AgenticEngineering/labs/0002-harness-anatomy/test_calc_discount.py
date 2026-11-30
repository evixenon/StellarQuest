import unittest

from calc_discount import calculate_final_cents, legacy_tax_cents


class TestCalcDiscount(unittest.TestCase):
    def test_no_coupon(self):
        self.assertEqual(calculate_final_cents(10000), 10000)

    def test_percentage_coupon_floors_cents(self):
        self.assertEqual(calculate_final_cents(1000, 15), 850)
        self.assertEqual(calculate_final_cents(333, 10), 299)

    def test_invalid_inputs_raise(self):
        with self.assertRaises(ValueError):
            calculate_final_cents(-1, 10)
        with self.assertRaises(ValueError):
            calculate_final_cents(1000, 120)

    def test_legacy_tax_contract_unchanged(self):
        self.assertEqual(legacy_tax_cents(10000), 600)
        self.assertEqual(legacy_tax_cents(100), 6)


if __name__ == "__main__":
    unittest.main()
