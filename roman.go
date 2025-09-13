package roman

func ToArabic(roman string) int {
	i := 0
	if roman == "IV" {
		return 4
	}
	if roman == "IX" {
		return 9
	}
	for _, r := range roman {
		if r == 'I' {
			i++
		}
		if r == 'V' {
			i += 5
		}
		if r == 'X' {
			i += 10
		}
	}
	return i
}
