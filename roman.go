package roman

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
		if r == 'I' {
			i++
		}
		if r == 'V' {
			i += 5
		}
		if r == 'X' {
			i += 10
		}
		if r == 'L' {
			i += 50
		}
		if r == 'C' {
			i += 100
		}
		prev = r
	}
	return i
}
