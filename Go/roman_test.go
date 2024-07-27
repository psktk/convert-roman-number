package roman

import (
	"testing"

	"github.com/stretchr/testify/assert"
)

func TestToArabic(t *testing.T) {
	for _, tc := range []struct {
		input string
		want  int
	}{
		{input: "I", want: 1},
		{input: "II", want: 2},
		{input: "III", want: 3},
		{input: "IV", want: 4},
		{input: "V", want: 5},
		{input: "VI", want: 6},
		{input: "VII", want: 7},
		{input: "VIII", want: 8},
		{input: "IX", want: 9},
		{input: "X", want: 10},
		{input: "XI", want: 11},
		{input: "XII", want: 12},
		{input: "XIII", want: 13},
		{input: "XIV", want: 14},
		{input: "XV", want: 15},
		{input: "XVI", want: 16},
		{input: "XVII", want: 17},
		{input: "XVIII", want: 18},
		{input: "XIX", want: 19},
		{input: "XX", want: 20},
		{input: "XXX", want: 30},
		{input: "XL", want: 40},
		{input: "L", want: 50},
		{input: "LX", want: 60},
		{input: "LXX", want: 70},
		{input: "LXXX", want: 80},
		{input: "XC", want: 90},
		{input: "C", want: 100},
		{input: "CC", want: 200},
		{input: "CCC", want: 300},
		{input: "CD", want: 400},
		{input: "D", want: 500},
		{input: "DC", want: 600},
		{input: "DCC", want: 700},
		{input: "DCCC", want: 800},
		{input: "CM", want: 900},
		{input: "M", want: 1000},
	} {
		assert.Equal(t, tc.want, ToArabic(tc.input))
	}
}
