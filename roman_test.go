package roman

import (
	"testing"

	"github.com/stretchr/testify/assert"
)

func TestToInt(t *testing.T) {
	assert.Equal(t, 1, ToInt("I"))
	assert.Equal(t, 2, ToInt("II"))
	assert.Equal(t, 3, ToInt("III"))
	assert.Equal(t, 4, ToInt("IV"))
	assert.Equal(t, 5, ToInt("V"))
	assert.Equal(t, 6, ToInt("VI"))
	assert.Equal(t, 7, ToInt("VII"))
	assert.Equal(t, 8, ToInt("VIII"))
	assert.Equal(t, 10, ToInt("X"))
}
