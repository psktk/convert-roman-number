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
    arabic += raMap.get(r)
    if ((r == 'V' || r == 'X') && prevR == 'I') {
      arabic -= 2
    }
    if ((r == 'L' || r == 'C') && prevR == 'X') {
      arabic -= 20
    }
    if ((r == 'D' || r == 'M') && prevR == 'C') {
      arabic -= 200
    }
    prevR = r
  })

  return arabic
}

module.exports = toArabic
