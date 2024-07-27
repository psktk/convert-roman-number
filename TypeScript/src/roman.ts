export function toArabic(roman: string): number {
  let arabic: number = 0
  let prev: string

  Array.from(roman).forEach((r) => {
    if (r == 'I') {
      arabic++
    }
    if (r == 'V') {
      if (prev == 'I') {
        arabic -= 2
      }
      arabic += 5
    }
    if (r == 'X') {
      if (prev == 'I') {
        arabic -= 2
      }
      arabic += 10
    }
    prev = r
  })

  return arabic
}
