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
        a = r2a[r]
        arabic += a
        if (a == 5 or a == 10) and prevR == "I":
            arabic -= 2
        if (a == 50 or a == 100) and prevR == "X":
            arabic -= 20
        if (a == 500 or a == 1000) and prevR == "C":
            arabic -= 200
        prevR = r

    return arabic
