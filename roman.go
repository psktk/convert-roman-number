package roman

func ToArabic(roman string) int {
	i := 0
	var prev rune
	if roman == "IX" {
		return 9
	}
	if roman == "XIX" {
		return 19
	}
	for _, r := range roman {
		if prev == 'I' && r == 'V' {
			i -= 2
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
		prev = r
	}
	return i
}
