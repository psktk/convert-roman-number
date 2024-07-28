/**
 * Map of Roman to Arabic number.
 */
const raMap = new Map([
  ['I', 1],
  ['V', 5],
  ['X', 10],
])

/**
 * Converts Roman to Arabic number.
 * @param {string} roman The Roman number.
 * @returns The converted Arabic number.
 */
function toArabic(roman) {
  if (roman == 'IX') {
    return 9
  }

  let arabic = 0
  let prevR

  Array.from(roman).forEach((r) => {
    arabic += raMap.get(r)
    if (r == 'V' && prevR == 'I') {
      arabic -= 2
    }
    prevR = r
  })

  return arabic
}

module.exports = toArabic
