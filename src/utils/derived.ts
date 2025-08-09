/**
 * Very small helper to evaluate formulas for derived fields.
 * Formula should reference other fields using {{fieldId}}. Example:
 *   "{{f1}} + {{f2}}"
 * It will replace variables with their current values and evaluate.
 * Returns null on failure.
 */
export function evalFormula(formula: string, values: Record<string, any>): any {
  try {
    let expr = formula.replace(/\{\{(.*?)\}\}/g, (_, id) => {
      const v = values[id]
      if (v === undefined || v === null) return '0'
      if (typeof v === 'string') {
        // if it looks like a date yyyy-mm-dd, convert to timestamp
        const date = Date.parse(v)
        if (!isNaN(date)) return `${date}`
        // escape quotes
        return JSON.stringify(v)
      }
      return String(v)
    })
    // eslint-disable-next-line no-new-func
    const fn = new Function('return (' + expr + ')')
    return fn()
  } catch (e) {
    return null
  }
}
