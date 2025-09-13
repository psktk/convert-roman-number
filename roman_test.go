package roman

import "testing"

func TestToArabic(t *testing.T) {
	t.Run("should return 1 for I", func(t *testing.T) {
		got := ToArabic("I")
		want := 1

		assertEqual(t, got, want)
	})

	t.Run("should return 2 for II", func(t *testing.T) {
		got := ToArabic("II")
		want := 2

		assertEqual(t, got, want)
	})

	t.Run("should return 3 for III", func(t *testing.T) {
		got := ToArabic("III")
		want := 3

		assertEqual(t, got, want)
	})
}

func assertEqual(t *testing.T, got, want int) {
	if got != want {
		t.Errorf("got %d, want %d", got, want)
	}
}
