package roman

var value = map[rune]int{
	'I': 1,
	'V': 5,
	'X': 10,
	'L': 50,
	'C': 100,
}

func ToArabic(roman string) int {
	i := 0
	var prev rune
	for _, r := range roman {
		if prev == 'I' && (r == 'V' || r == 'X') {
			i -= 2
		}
		if prev == 'X' && (r == 'L' || r == 'C') {
			i -= 20
		}
		i += value[r]
		prev = r
	}
	return i
}
