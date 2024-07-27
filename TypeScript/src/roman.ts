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
    if (
      ((raMap.get(r) == 5 || raMap.get(r) == 10) && raMap.get(prev) == 1) ||
      ((raMap.get(r) == 50 || raMap.get(r) == 100) && raMap.get(prev) == 10) ||
      ((raMap.get(r) == 500 || raMap.get(r) == 1000) && raMap.get(prev) == 100)
    ) {
      arabic -= 2 * raMap.get(prev)
    }
    prev = r
  })

  return arabic
}
