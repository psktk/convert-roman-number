// Roman to Arabic number map
const raMap = new Map<string, number>([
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
    const prevNum = raMap.get(prev)
    const num = raMap.get(r)
    arabic += num
    if (num == 5 * prevNum || num == 10 * prevNum) {
      arabic -= 2 * prevNum
    }
    prev = r
  })

  return arabic
}
