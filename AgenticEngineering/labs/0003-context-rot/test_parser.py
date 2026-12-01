import unittest

from parser import parse_kv_line


class TestParser(unittest.TestCase):
    def test_simple_pair(self):
        self.assertEqual(parse_kv_line("HOST=localhost"), ("HOST", "localhost"))

    def test_trims_whitespace(self):
        self.assertEqual(parse_kv_line("  PORT = 8080  \n"), ("PORT", "8080"))

    def test_value_with_equals_sign(self):
        self.assertEqual(parse_kv_line("TOKEN=abc=="), ("TOKEN", "abc=="))


if __name__ == "__main__":
    unittest.main()
