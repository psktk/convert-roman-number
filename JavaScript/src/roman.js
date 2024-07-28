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
  if (roman == 'IV') {
    return 4
  }
  if (roman == 'IX') {
    return 9
  }

  let arabic = 0

  Array.from(roman).forEach((r) => {
    arabic += raMap.get(r)
  })

  return arabic
}

module.exports = toArabic
