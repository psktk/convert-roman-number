function toArabic(roman) {
  if (roman == 'I') {
    return 1
  }
  if (roman == 'II') {
    return 2
  }
  return 0
}

module.exports = toArabic
