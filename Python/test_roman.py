import unittest

from roman import to_arabic


class TestRoman(unittest.TestCase):
    def test_to_arabic(self):
        self.assertEqual(to_arabic("I"), 1, "when input I should return 1")


if __name__ == "__main__":
    unittest.main()
