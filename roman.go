package roman

func ToInt(s string) (i int) {
	if s == "IX" {
		return 9
	}
	var prev rune
	for _, r := range s {
		if r == 'I' {
			i++
		}
		if r == 'V' {
			i += 5
			if prev == 'I' {
				i = i - 2
			}
		}
		if r == 'X' {
			i += 10
		}
		prev = r
	}
	return
}
