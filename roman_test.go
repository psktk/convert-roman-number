package roman

import "testing"

func TestToArabic(t *testing.T) {
	t.Run("should return 1 for I", func(t *testing.T) {
		got := ToArabic("I")
		want := 1

		if got != want {
			t.Errorf("got %d, want %d", got, want)
		}
	})

	t.Run("should return 2 for II", func(t *testing.T) {
		got := ToArabic("II")
		want := 2

		if got != want {
			t.Errorf("got %d, want %d", got, want)
		}
	})

	t.Run("should return 3 for III", func(t *testing.T) {
		got := ToArabic("III")
		want := 3

		if got != want {
			t.Errorf("got %d, want %d", got, want)
		}
	})
}
