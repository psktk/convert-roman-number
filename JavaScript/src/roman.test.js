const toArabic = require('./roman')

describe('Roman functions', () => {
  it('should return 1 when input I', () => {
    expect(toArabic('I')).toBe(1)
  })
  it('should return 2 when input II', () => {
    expect(toArabic('II')).toBe(2)
  })
  it('should return 3 when input III', () => {
    expect(toArabic('III')).toBe(3)
  })
})
