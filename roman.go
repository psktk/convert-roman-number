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
		i += add(prev, r)
		prev = r
	}
	return i
}

func add(prev, r rune) int {
	prevVal := value[prev]
	val := value[r]
	if val == 5*prevVal || val == 10*prevVal {
		return val - 2*prevVal
	}
	return val
}
