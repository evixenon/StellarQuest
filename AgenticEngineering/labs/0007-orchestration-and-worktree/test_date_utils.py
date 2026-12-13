import unittest
from datetime import date

from date_utils import parse_iso_date


class TestParseIsoDate(unittest.TestCase):
    def test_valid_date(self):
        self.assertEqual(parse_iso_date("2024-02-29"), date(2024, 2, 29))

    def test_rejects_loose_formats(self):
        for bad in ["2024-2-9", "20240229", "2023-02-29", "not a date"]:
            with self.subTest(bad=bad):
                with self.assertRaises(ValueError):
                    parse_iso_date(bad)


if __name__ == "__main__":
    unittest.main()
