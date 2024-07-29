def to_arabic(roman):
    arabic = 0
    for r in roman:
        if r == "I":
            arabic += 1
        if r == "V":
            arabic += 5
    return arabic
