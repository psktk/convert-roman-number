const romanArabicMap = new Map<string, number>([
  ['I', 1],
  ['V', 5],
  ['X', 10],
  ['L', 50],
  ['C', 100],
  ['D', 500],
  ['M', 1000],
])

export function toArabic(roman: string): number {
  let arabic: number = 0
  let prev: string

  Array.from(roman).forEach((r) => {
    arabic += romanArabicMap.get(r)
    if ((r == 'V' || r == 'X') && prev == 'I') {
      arabic -= 2 * romanArabicMap.get(prev)
    }
    if ((r == 'L' || r == 'C') && prev == 'X') {
      arabic -= 2 * romanArabicMap.get(prev)
    }
    if ((r == 'D' || r == 'M') && prev == 'C') {
      arabic -= 2 * romanArabicMap.get(prev)
    }
    prev = r
  })

  return arabic
}
