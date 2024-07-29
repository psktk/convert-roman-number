r2a = {"I": 1, "V": 5, "X": 10}


def to_arabic(roman):
    arabic = 0
    prevR = ""

    for r in roman:
        arabic += r2a[r]
        # if r == "I":
        #     arabic += 1
        if r == "V":
            # arabic += 5
            if prevR == "I":
                arabic -= 2
        if r == "X":
            # arabic += 10
            if prevR == "I":
                arabic -= 2
        prevR = r

    return arabic
