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
		if (a == 5 || a == 10) && prev == 1 {
			i -= 2
		}
		if (a == 50 || a == 100) && prev == 10 {
			i -= 20
		}
		if (a == 500 || a == 1000) && prev == 100 {
			i -= 200
		}
		prev = a
	}
	return
}
