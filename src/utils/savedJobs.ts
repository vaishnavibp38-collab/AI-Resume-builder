const STORAGE_KEY = 'kodnest_saved_jobs'

export function getSavedJobIds(): string[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? (parsed as string[]) : []
  } catch {
    return []
  }
}

export function saveJobId(id: string): void {
  if (typeof window === 'undefined') return
  const current = new Set(getSavedJobIds())
  current.add(id)
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(current)))
}

export function removeJobId(id: string): void {
  if (typeof window === 'undefined') return
  const current = new Set(getSavedJobIds())
  current.delete(id)
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(current)))
}

export function isJobSaved(id: string): boolean {
  return getSavedJobIds().includes(id)
}

