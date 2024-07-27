package roman

// The map of Roman to Arabic numerals
var m = map[rune]int{
	'I': 1,
	'V': 5,
	'X': 10,
	'L': 50,
	'C': 100,
	'D': 500,
	'M': 1000,
}

func ToArabic(roman string) (arabic int) {
	var prev int
	for _, r := range roman {
		var a = m[r] // Arabic number
		arabic += a
		// It will work if you make sure the input is correct.
		if prev < a {
			arabic -= 2 * prev
		}
		prev = a
	}
	return
}
