package roman

var m = map[rune]int{
	'I': 1,
	'V': 5,
	'X': 10,
	'L': 50,
	'C': 100,
}

func ToInt(s string) (i int) {
	var prev rune
	for _, r := range s {
		i += m[r]
		if (r == 'V' || r == 'X') && prev == 'I' {
			i -= 2
		}
		if (r == 'L' || r == 'C') && prev == 'X' {
			i -= 20
		}
		prev = r
	}
	return
}
