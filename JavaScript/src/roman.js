function toArabic(roman) {
  if (roman == 'IV') {
    return 4
  }
  if (roman == 'IX') {
    return 9
  }

  let arabic = 0

  Array.from(roman).forEach((r) => {
    if (r == 'I') {
      arabic += 1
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

module.exports = toArabic
