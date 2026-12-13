import unittest

from wallet import format_yuan, transfer_cents


class TestWallet(unittest.TestCase):
    def test_transfer_success(self):
        balances = {"alice": 10000, "bob": 500}
        transfer_cents(balances, "alice", "bob", 2500)
        self.assertEqual(balances, {"alice": 7500, "bob": 3000})

    def test_transfer_insufficient_raises(self):
        balances = {"alice": 1000, "bob": 0}
        with self.assertRaises(ValueError):
            transfer_cents(balances, "alice", "bob", 1500)

    def test_format_yuan_contract(self):
        self.assertEqual(format_yuan(10005), "100.05")
        self.assertEqual(format_yuan(-50), "-0.50")


if __name__ == "__main__":
    unittest.main()
