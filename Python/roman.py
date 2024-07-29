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
    arabic = 0
    prevR = ""

    for r in roman:
        a = r2a[r]
        prevA = r2a[prevR]
        arabic += a
        if (a == 5 or a == 10) and prevA == 1:
            arabic -= 2 * prevA
        if (a == 50 or a == 100) and prevA == 10:
            arabic -= 2 * prevA
        if (a == 500 or a == 1000) and prevA == 100:
            arabic -= 2 * prevA
        prevR = r

    return arabic
