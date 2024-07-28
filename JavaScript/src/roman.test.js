const toArabic = require('./roman')

describe('Roman functions', () => {
  it('should return 1 when input I', () => {
    expect(toArabic('I')).toBe(1)
  })
})
