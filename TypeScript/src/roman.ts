export function toArabic(roman: string): number {
  if (roman == 'IV') {
    return 4
  }
  if (roman == 'IX') {
    return 9
  }

  let arabic: number = 0

  Array.from(roman).forEach((r) => {
    if (r == 'I') {
      arabic++
    }
    if (r == 'V') {
      arabic += 5
    }
    if (r == 'X') {
      arabic += 10
    }
  })

  return arabic
}
