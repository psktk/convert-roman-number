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
    let prevA = raMap.get(prevR) // previous Arabic value of Roman numeral
    arabic += raMap.get(r)
    if ((r == 'V' || r == 'X') && prevA == 1) {
      arabic -= 2
    }
    if ((r == 'L' || r == 'C') && prevA == 10) {
      arabic -= 20
    }
    if ((r == 'D' || r == 'M') && prevA == 100) {
      arabic -= 200
    }
    prevR = r
  })

  return arabic
}

module.exports = toArabic
