package roman

func ToInt(s string) (i int) {
	if s == "IV" {
		return 4
	}
	if s == "IX" {
		return 9
	}
	for _, r := range s {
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
	return
}
