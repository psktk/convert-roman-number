package roman

// The map of Roman to Arabic numerals
var m = map[rune]int{
	'I': 1,
	'V': 5,
	'X': 10,
	'L': 50,
	'C': 100,
}

func ToInt(s string) (i int) {
	var prev int
	for _, r := range s {
		i += m[r]
		if (r == 'V' || r == 'X') && prev == 1 {
			i -= 2
		}
		if (r == 'L' || r == 'C') && prev == 10 {
			i -= 20
		}
		prev = m[r]
	}
	return
}
