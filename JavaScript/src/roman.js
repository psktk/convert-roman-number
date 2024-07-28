function toArabic(roman) {
  let arabic = 0

  Array.from(roman).forEach((r) => {
    if (r == 'I') {
      arabic += 1
    }
  })

  return arabic
}

module.exports = toArabic
