package roman

func ToInt(s string) (i int) {
	for _, r := range s {
		if r == 'I' {
			i++
		}
		if r == 'V' {
			i += 5
		}
	}
	return
}
