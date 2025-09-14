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
		prevVal := value[prev]
		if prevVal == 1 && (value[r] == 5 || value[r] == 10) {
			i -= 2
		}
		if prevVal == 10 && (value[r] == 5*prevVal || value[r] == 10*prevVal) {
			i -= 2 * prevVal
		}
		i += value[r]
		prev = r
	}
	return i
}
