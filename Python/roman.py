r2a = {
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
        arabic += r2a[r]
        if (r == "V" or r == "X") and prevR == "I":
            arabic -= 2
        if (r == "L" or r == "C") and prevR == "X":
            arabic -= 20
        if (r == "D" or r == "M") and prevR == "C":
            arabic -= 200
        prevR = r

    return arabic
