import type { JobExperience, JobMode } from '../data/jobs'

const STORAGE_KEY = 'jobTrackerPreferences'

export interface Preferences {
  location?: string
  mode?: JobMode | ''
  experience?: JobExperience | ''
  keywords?: string
}

function parsePrefs(raw: string | null): Preferences {
  if (!raw) return {}
  try {
    const parsed = JSON.parse(raw) as Record<string, unknown>
    return {
      location: typeof parsed.location === 'string' ? parsed.location : undefined,
      mode: typeof parsed.mode === 'string' ? (parsed.mode as JobMode | '') : undefined,
      experience: typeof parsed.experience === 'string' ? (parsed.experience as JobExperience | '') : undefined,
      keywords: typeof parsed.keywords === 'string' ? parsed.keywords : undefined,
    }
  } catch {
    return {}
  }
}

export function getPreferences(): Preferences {
  if (typeof window === 'undefined') return {}
  const raw = window.localStorage.getItem(STORAGE_KEY)
  return parsePrefs(raw)
}

export function setPreferences(prefs: Preferences): void {
  if (typeof window === 'undefined') return
  const sanitized: Preferences = {
    location: prefs.location?.trim() || undefined,
    mode: (prefs.mode?.trim() || undefined) as JobMode | '' | undefined,
    experience: (prefs.experience?.trim() || undefined) as JobExperience | '' | undefined,
    keywords: prefs.keywords?.trim() || undefined,
  }
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(sanitized))
}

export function hasPreferences(): boolean {
  const p = getPreferences()
  return !!(p.location || p.mode || p.experience || (p.keywords && p.keywords.length > 0))
}
