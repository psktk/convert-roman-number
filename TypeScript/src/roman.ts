export function toArabic(roman: string): number {
  let arabic: number = 0

  Array.from(roman).forEach((r) => {
    if (r == 'I') {
      arabic++
    }
    if (r == 'V') {
      arabic += 5
    }
  })

  return arabic
}
