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

func TestCalc(t *testing.T) {
	t.Run("should return the value when previous is zero", func(t *testing.T) {
		assertEqual(t, calc(0, 'I'), 1)
		assertEqual(t, calc(0, 'V'), 5)
		assertEqual(t, calc(0, 'X'), 10)
		assertEqual(t, calc(0, 'L'), 50)
		assertEqual(t, calc(0, 'C'), 100)
	})

	t.Run("should return the value when the current is smaller or equal to the previous", func(t *testing.T) {
		assertEqual(t, calc('I', 'I'), 1)
		assertEqual(t, calc('V', 'I'), 1)
		assertEqual(t, calc('X', 'V'), 5)
		assertEqual(t, calc('L', 'X'), 10)
		assertEqual(t, calc('C', 'L'), 50)
	})

	t.Run("should return 3 when prev is I and current is V", func(t *testing.T) {
		assertEqual(t, calc('I', 'V'), 3)
	})

	t.Run("should return 8 when prev is I and current is X", func(t *testing.T) {
		assertEqual(t, calc('I', 'X'), 8)
	})

	t.Run("should return 30 when prev is X and current is L", func(t *testing.T) {
		assertEqual(t, calc('X', 'L'), 30)
	})

	t.Run("should return 80 when prev is X and current is C", func(t *testing.T) {
		assertEqual(t, calc('X', 'C'), 80)
	})
}

func assertEqual(t *testing.T, got, want int) {
	if got != want {
		t.Errorf("got %d, want %d", got, want)
	}
}
