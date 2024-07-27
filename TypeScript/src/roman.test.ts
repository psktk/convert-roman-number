import { toArabic } from './roman'

describe('Roman functions', () => {
  const testCases: {
    roman: string
    arabic: number
  }[] = [
    { roman: 'I', arabic: 1 },
    { roman: 'II', arabic: 2 },
    { roman: 'III', arabic: 3 },
    { roman: 'V', arabic: 5 },
  ]

  testCases.forEach((tc) => {
    it(`should return ${tc.arabic} when input ${tc.roman}`, () => {
      expect(toArabic(tc.roman)).toEqual(tc.arabic)
    })
  })
})
