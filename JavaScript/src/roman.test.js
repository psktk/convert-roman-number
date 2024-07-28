const toArabic = require('./roman')

describe('Roman functions', () => {
  it('should convert Roman to Arabic correctly', () => {
    expect(toArabic('')).toBe(0)
  })
})
