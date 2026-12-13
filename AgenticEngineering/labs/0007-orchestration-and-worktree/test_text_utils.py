import unittest

from text_utils import slugify


class TestSlugify(unittest.TestCase):
    def test_basic_sentence(self):
        self.assertEqual(slugify("Hello, Agentic World!"), "hello-agentic-world")

    def test_collapses_separators(self):
        self.assertEqual(slugify("  multi   space -- dash  "), "multi-space-dash")


if __name__ == "__main__":
    unittest.main()
