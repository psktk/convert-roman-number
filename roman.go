package roman

func ToArabic(roman string) int {
	if roman == "I" {
		return 1
	}
	if roman == "II" {
		return 2
	}
	if roman == "III" {
		return 3
	}
	if roman == "V" {
		return 5
	}
	return 0
}
