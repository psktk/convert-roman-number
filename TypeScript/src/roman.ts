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
    arabic += raMap.get(r)
    const prevNum = raMap.get(prev)
    const num = raMap.get(r)
    if (
      ((num == 5 || num == 10) && prevNum == 1) ||
      ((num == 50 || num == 100) && prevNum == 10) ||
      ((num == 500 || num == 1000) && prevNum == 100)
    ) {
      arabic -= 2 * prevNum
    }
    prev = r
  })

  return arabic
}
