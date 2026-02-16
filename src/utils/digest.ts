import { jobs } from '../data/jobs'
import type { Job } from '../data/jobs'
import { getPreferences } from './preferences'

const DIGEST_PREFIX = 'jobTrackerDigest_'

function getTodayKey(): string {
  const d = new Date()
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

function computeMatchScore(job: Job, prefs: ReturnType<typeof getPreferences>): number {
  let score = 0
  if (prefs.location && job.location === prefs.location) score += 30
  if (prefs.mode && job.mode === prefs.mode) score += 30
  if (prefs.experience && job.experience === prefs.experience) score += 30
  if (prefs.keywords) {
    const kws = prefs.keywords.toLowerCase().split(/\s+/).filter(Boolean)
    const haystack = [job.title, job.company, ...job.skills].join(' ').toLowerCase()
    let kwMatches = 0
    for (const kw of kws) {
      if (haystack.includes(kw)) kwMatches++
    }
    if (kws.length > 0) {
      score += Math.round((kwMatches / kws.length) * 30)
    }
  }
  return score
}

export interface DigestJob extends Job {
  matchScore: number
}

export interface DigestData {
  date: string
  jobs: DigestJob[]
  generatedAt: string
}

function selectTop10Jobs(): DigestJob[] {
  const prefs = getPreferences()
  const withScores = jobs.map((job) => ({
    ...job,
    matchScore: computeMatchScore(job, prefs),
  }))
  return withScores
    .sort((a, b) => {
      if (b.matchScore !== a.matchScore) return b.matchScore - a.matchScore
      return a.postedDaysAgo - b.postedDaysAgo
    })
    .slice(0, 10)
}

function loadExistingDigest(): DigestData | null {
  if (typeof window === 'undefined') return null
  const key = DIGEST_PREFIX + getTodayKey()
  const raw = window.localStorage.getItem(key)
  if (!raw) return null
  try {
    const parsed = JSON.parse(raw) as DigestData
    if (parsed.date === getTodayKey() && Array.isArray(parsed.jobs)) return parsed
  } catch {
    // ignore
  }
  return null
}

function saveDigest(data: DigestData): void {
  if (typeof window === 'undefined') return
  const key = DIGEST_PREFIX + getTodayKey()
  window.localStorage.setItem(key, JSON.stringify(data))
}

export function getTodayDigest(forceRegenerate: boolean = false): DigestData | null {
  if (!forceRegenerate) {
    const existing = loadExistingDigest()
    return existing
  }
  const top10 = selectTop10Jobs()
  const data: DigestData = {
    date: getTodayKey(),
    jobs: top10,
    generatedAt: new Date().toISOString(),
  }
  saveDigest(data)
  return data
}

export function hasDigestForToday(): boolean {
  return loadExistingDigest() !== null
}
