package roman

func ToArabic(roman string) int {
	i := 0
	for _, r := range roman {
		if r == 'I' {
			i++
		}
		if r == 'V' {
			i += 5
		}
	}
	return i
}
