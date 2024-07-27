import { toArabic } from './roman'

describe('Roman functions', () => {
  const testCases: {
    roman: string
    arabic: number
  }[] = [
    { roman: 'I', arabic: 1 },
    { roman: 'II', arabic: 2 },
    { roman: 'III', arabic: 3 },
    { roman: 'IV', arabic: 4 },
    { roman: 'V', arabic: 5 },
    { roman: 'VI', arabic: 6 },
    { roman: 'VII', arabic: 7 },
    { roman: 'VIII', arabic: 8 },
    { roman: 'IX', arabic: 9 },
    { roman: 'X', arabic: 10 },
    { roman: 'XI', arabic: 11 },
    { roman: 'XII', arabic: 12 },
    { roman: 'XIII', arabic: 13 },
    { roman: 'XIV', arabic: 14 },
    { roman: 'XV', arabic: 15 },
    { roman: 'XVI', arabic: 16 },
    { roman: 'XVII', arabic: 17 },
    { roman: 'XVIII', arabic: 18 },
    { roman: 'XIX', arabic: 19 },
    { roman: 'XX', arabic: 20 },
    { roman: 'XXX', arabic: 30 },
    { roman: 'XL', arabic: 40 },
    { roman: 'L', arabic: 50 },
    { roman: 'LX', arabic: 60 },
    { roman: 'LXX', arabic: 70 },
    { roman: 'LXXX', arabic: 80 },
    { roman: 'XC', arabic: 90 },
    { roman: 'C', arabic: 100 },
    { roman: 'CC', arabic: 200 },
    { roman: 'CCC', arabic: 300 },
    { roman: 'CD', arabic: 400 },
    { roman: 'D', arabic: 500 },
    { roman: 'DC', arabic: 600 },
    { roman: 'DCC', arabic: 700 },
    { roman: 'DCCC', arabic: 800 },
    { roman: 'CM', arabic: 900 },
    { roman: 'M', arabic: 1000 },
  ]

  testCases.forEach((tc) => {
    it(`should return ${tc.arabic} when input ${tc.roman}`, () => {
      expect(toArabic(tc.roman)).toEqual(tc.arabic)
    })
  })
})
