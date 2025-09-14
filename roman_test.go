package roman

import (
	"fmt"
	"testing"
)

func TestToArabic(t *testing.T) {
	cases := []struct {
		roman  string
		arabic int
	}{
		{"I", 1},
		{"II", 2},
		{"III", 3},
		{"IV", 4},
		{"V", 5},
		{"VI", 6},
		{"VII", 7},
		{"VIII", 8},
		{"IX", 9},
		{"X", 10},
		{"XI", 11},
		{"XII", 12},
		{"XIII", 13},
		{"XIV", 14},
		{"XV", 15},
		{"XVI", 16},
		{"XVII", 17},
		{"XVIII", 18},
		{"XIX", 19},
		{"XX", 20},
		{"XL", 40},
		{"L", 50},
		{"LX", 60},
		{"LXX", 70},
		{"LXXX", 80},
		{"XC", 90},
		{"C", 100},
	}

	for _, c := range cases {
		t.Run(fmt.Sprintf("should return %d for %s", c.arabic, c.roman), func(t *testing.T) {
			assertEqual(t, ToArabic(c.roman), c.arabic)
		})
	}
}

func assertEqual(t *testing.T, got, want int) {
	if got != want {
		t.Errorf("got %d, want %d", got, want)
	}
}
