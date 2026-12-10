import unittest

from calc import safe_divide


class TestCalc(unittest.TestCase):
    def test_safe_divide_normal(self):
        self.assertEqual(safe_divide(10, 2), 5.0)

    def test_safe_divide_zero_raises(self):
        with self.assertRaises(ValueError):
            safe_divide(10, 0)


if __name__ == "__main__":
    unittest.main()
