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
 *
 * @param {number} a
 * @param {number} b
 * @returns A boolean indicating if `a` is five or ten times of `b` or not.
 */
function isFiveOrTenTimes(a, b) {
  return a == 5 * b || a == 10 * b
}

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
    arabic -= isFiveOrTenTimes(a, prevA) ? 2 * prevA : 0
    prevR = r
  })

  return arabic
}

module.exports = toArabic
