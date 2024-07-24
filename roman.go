package roman

func ToInt(s string) (i int) {
	for _, r := range s {
		if r == 'I' {
			i++
		}
	}
	return
}
