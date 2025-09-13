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
}
