import { toArabic } from './roman'

describe('Roman functions', () => {
  it('should return 1 when input I', () => {
    expect(toArabic('I')).toEqual(1)
  })
})
