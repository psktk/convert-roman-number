package roman

func ToInt(s string) (i int) {
	var prev rune
	for _, r := range s {
		if r == 'I' {
			i++
		}
		if r == 'V' {
			i += 5
			if prev == 'I' {
				i -= 2
			}
		}
		if r == 'X' {
			i += 10
			if prev == 'I' {
				i -= 2
			}
		}
		prev = r
	}
	return
}
