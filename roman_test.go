package roman

import "testing"

func TestToArabic(t *testing.T) {
	t.Run("should return 1 for I", func(t *testing.T) {
		assertEqual(t, ToArabic("I"), 1)
	})

	t.Run("should return 2 for II", func(t *testing.T) {
		assertEqual(t, ToArabic("II"), 2)
	})

	t.Run("should return 3 for III", func(t *testing.T) {
		assertEqual(t, ToArabic("III"), 3)
	})

	t.Run("should return 5 for V", func(t *testing.T) {
		assertEqual(t, ToArabic("V"), 5)
	})

	t.Run("should return 6 for VI", func(t *testing.T) {
		assertEqual(t, ToArabic("VI"), 6)
	})
}

func assertEqual(t *testing.T, got, want int) {
	if got != want {
		t.Errorf("got %d, want %d", got, want)
	}
}
