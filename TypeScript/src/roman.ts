const romanArabicMap = new Map<string, number>([
  ['I', 1],
  ['V', 5],
  ['X', 10],
])

export function toArabic(roman: string): number {
  let arabic: number = 0
  let prev: string

  Array.from(roman).forEach((r) => {
    arabic += romanArabicMap.get(r)
    if (r == 'V' && prev == 'I') {
      arabic -= 2
    }
    if (r == 'X' && prev == 'I') {
      arabic -= 2
    }
    prev = r
  })

  return arabic
}
