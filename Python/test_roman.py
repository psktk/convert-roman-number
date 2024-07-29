import unittest

from roman import to_arabic


class TestRoman(unittest.TestCase):
    def test_to_arabic(self):
        self.assertEqual(to_arabic("I"), 1, "when input I should return 1")
        self.assertEqual(to_arabic("II"), 2, "when input II should return 2")
        self.assertEqual(to_arabic("III"), 3, "when input III should return 3")


if __name__ == "__main__":
    unittest.main()
