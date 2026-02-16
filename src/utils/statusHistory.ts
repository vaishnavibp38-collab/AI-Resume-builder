import type { JobStatus } from './jobStatus'

const STORAGE_KEY = 'jobTrackerStatusHistory'
const MAX_ENTRIES = 20

export interface StatusHistoryEntry {
  jobId: string
  title: string
  company: string
  status: JobStatus
  dateChanged: string
}

function loadHistory(): StatusHistoryEntry[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? (parsed as StatusHistoryEntry[]) : []
  } catch {
    return []
  }
}

function saveHistory(entries: StatusHistoryEntry[]): void {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries))
}

export function addStatusHistory(
  jobId: string,
  title: string,
  company: string,
  status: JobStatus,
): void {
  const entries = loadHistory()
  entries.unshift({
    jobId,
    title,
    company,
    status,
    dateChanged: new Date().toISOString(),
  })
  saveHistory(entries.slice(0, MAX_ENTRIES))
}

export function getRecentStatusUpdates(): StatusHistoryEntry[] {
  return loadHistory()
}
