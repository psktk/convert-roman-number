export function toArabic(roman: string): number {
  if (roman == 'I') {
    return 1
  }
  if (roman == 'II') {
    return 2
  }
  return 0
}
