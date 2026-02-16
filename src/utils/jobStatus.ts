export type JobStatus = 'Not Applied' | 'Applied' | 'Rejected' | 'Selected'

const STORAGE_KEY = 'jobTrackerStatus'

function loadStatus(): Record<string, JobStatus> {
  if (typeof window === 'undefined') return {}
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw) as Record<string, string>
    const result: Record<string, JobStatus> = {}
    const valid: JobStatus[] = ['Not Applied', 'Applied', 'Rejected', 'Selected']
    for (const [id, v] of Object.entries(parsed)) {
      if (valid.includes(v as JobStatus)) result[id] = v as JobStatus
    }
    return result
  } catch {
    return {}
  }
}

function saveStatus(data: Record<string, JobStatus>): void {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

export function getJobStatus(jobId: string): JobStatus {
  const data = loadStatus()
  return data[jobId] ?? 'Not Applied'
}

export function setJobStatus(jobId: string, status: JobStatus): void {
  const data = loadStatus()
  data[jobId] = status
  saveStatus(data)
}
