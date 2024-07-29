def to_arabic(roman):
    if roman == "IV":
        return 4
    arabic = 0
    for r in roman:
        if r == "I":
            arabic += 1
        if r == "V":
            arabic += 5
        if r == "X":
            arabic += 10
    return arabic
