import { toArabic } from './roman'

describe('Roman functions', () => {
  it('should return 1 when input I', () => {
    expect(toArabic('I')).toEqual(1)
  })

  it('should return 2 when input II', () => {
    expect(toArabic('II')).toEqual(2)
  })

  it('should return 3 when input III', () => {
    expect(toArabic('III')).toEqual(3)
  })
})
