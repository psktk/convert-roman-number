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

func ToInt(s string) (i int) {
	var prev int
	for _, r := range s {
		var a = m[r] // Arabic number
		i += a
		// It will work if you make sure the input is correct.
		if prev < a {
			i -= 2 * prev
		}
		prev = a
	}
	return
}
