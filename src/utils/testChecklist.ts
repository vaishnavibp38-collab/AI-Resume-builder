/**
 * Built-in Test Checklist — persisted in localStorage.
 * Used to gate /jt/08-ship until all 10 items are checked.
 */

const STORAGE_KEY = 'jt-test-checklist'
const TOTAL_ITEMS = 10

export function getTestChecklist(): boolean[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return Array(TOTAL_ITEMS).fill(false)
    const parsed = JSON.parse(raw) as unknown
    if (!Array.isArray(parsed) || parsed.length !== TOTAL_ITEMS) {
      return Array(TOTAL_ITEMS).fill(false)
    }
    return parsed.map((x) => Boolean(x))
  } catch {
    return Array(TOTAL_ITEMS).fill(false)
  }
}

export function setTestChecklist(checks: boolean[]): void {
  const slice = checks.slice(0, TOTAL_ITEMS)
  while (slice.length < TOTAL_ITEMS) slice.push(false)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(slice))
}

export function allTestsPassed(): boolean {
  const checks = getTestChecklist()
  return checks.length === TOTAL_ITEMS && checks.every(Boolean)
}

export { TOTAL_ITEMS as TEST_CHECKLIST_TOTAL }
