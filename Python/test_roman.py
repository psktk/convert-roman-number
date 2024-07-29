import unittest

from roman import to_arabic


class TestRoman(unittest.TestCase):
    def test_to_arabic(self):
        self.assertEqual(to_arabic(""), 0)


if __name__ == "__main__":
    unittest.main()
