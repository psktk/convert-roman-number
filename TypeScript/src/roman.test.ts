import { toArabic } from './roman'

describe('Roman functions', () => {
  it('should convert to Arabic number correctly', () => {
    expect(toArabic('')).toEqual(0)
  })
})
