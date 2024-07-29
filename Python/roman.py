from functools import reduce

r2a = {
    "": 0,
    "I": 1,
    "V": 5,
    "X": 10,
    "L": 50,
    "C": 100,
    "D": 500,
    "M": 1000,
}


def to_arabic(roman):
    def reducer(acc, r):
        prevR, arabic = acc
        a = r2a[r]
        prevA = r2a[prevR]
        arabic += a if prevA >= a else a - 2 * prevA
        return r, arabic

    return reduce(reducer, roman, ("", 0))[1]
