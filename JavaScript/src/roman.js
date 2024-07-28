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
  return Array.from(roman).reduce((arabic, r, i, romans) => {
    const a = raMap.get(r)
    const prevA = raMap.get(romans[i - 1])
    arabic += a
    arabic -= isFiveOrTenTimes(a, prevA) ? 2 * prevA : 0
    return arabic
  }, 0)
}

module.exports = toArabic
