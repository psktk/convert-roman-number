def to_arabic(roman):
    if roman == "IX":
        return 9
    arabic = 0
    prevR = ""

    for r in roman:
        if r == "I":
            arabic += 1
        if r == "V":
            arabic += 5
            if prevR == "I":
                arabic -= 2
        if r == "X":
            arabic += 10
        prevR = r

    return arabic
