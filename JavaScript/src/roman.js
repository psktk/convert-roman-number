/**
 * Map of Roman to Arabic number.
 */
const raMap = new Map([
  ['I', 1],
  ['V', 5],
  ['X', 10],
  ['L', 50],
  ['C', 100],
  ['D', 500],
  ['M', 1000],
])

/**
 * Converts Roman to Arabic number.
 * @param {string} roman The Roman number.
 * @returns The converted Arabic number.
 */
function toArabic(roman) {
  let arabic = 0
  let prevR

  Array.from(roman).forEach((r) => {
    const a = raMap.get(r) // Arabic value of current Roman numeral
    const prevA = raMap.get(prevR) // Arabic value of previous Roman numeral
    arabic += a
    if ((a == 5 || a == 10) && prevA == 1) {
      arabic -= 2
    }
    if ((a == 50 || a == 100) && prevA == 10) {
      arabic -= 20
    }
    if ((a == 500 || a == 1000) && prevA == 100) {
      arabic -= 200
    }
    prevR = r
  })

  return arabic
}

module.exports = toArabic
