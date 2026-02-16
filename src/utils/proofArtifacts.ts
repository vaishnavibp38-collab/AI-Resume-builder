/**
 * Artifact links for Final Proof — persisted in localStorage.
 * Used only for /jt/proof display and "Shipped" status (with test checklist).
 */

const STORAGE_KEY = 'rb_final_submission'

export const ARTIFACT_KEYS = {
  lovable: 'lovableProjectLink',
  github: 'githubRepositoryLink',
  deployed: 'deployedUrl',
} as const

export type ArtifactStore = {
  [ARTIFACT_KEYS.lovable]: string
  [ARTIFACT_KEYS.github]: string
  [ARTIFACT_KEYS.deployed]: string
}

const DEFAULT_ARTIFACTS: ArtifactStore = {
  [ARTIFACT_KEYS.lovable]: '',
  [ARTIFACT_KEYS.github]: '',
  [ARTIFACT_KEYS.deployed]: '',
}

/** Basic URL format validation (http/https, has host). */
export function isValidUrl(value: string): boolean {
  if (!value || typeof value !== 'string') return false
  const trimmed = value.trim()
  if (!trimmed) return false
  try {
    const u = new URL(trimmed)
    return u.protocol === 'http:' || u.protocol === 'https:'
  } catch {
    return false
  }
}

export function getProofArtifacts(): ArtifactStore {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { ...DEFAULT_ARTIFACTS }
    const parsed = JSON.parse(raw) as Record<string, unknown>
    if (!parsed || typeof parsed !== 'object') return { ...DEFAULT_ARTIFACTS }
    return {
      [ARTIFACT_KEYS.lovable]: String(parsed[ARTIFACT_KEYS.lovable] ?? '').trim(),
      [ARTIFACT_KEYS.github]: String(parsed[ARTIFACT_KEYS.github] ?? '').trim(),
      [ARTIFACT_KEYS.deployed]: String(parsed[ARTIFACT_KEYS.deployed] ?? '').trim(),
    }
  } catch {
    return { ...DEFAULT_ARTIFACTS }
  }
}

export function setProofArtifact(
  key: keyof ArtifactStore,
  value: string
): void {
  const store = getProofArtifacts()
  store[key] = value.trim()
  localStorage.setItem(STORAGE_KEY, JSON.stringify(store))
}

export function allArtifactsProvided(): boolean {
  const a = getProofArtifacts()
  return (
    isValidUrl(a[ARTIFACT_KEYS.lovable]) &&
    isValidUrl(a[ARTIFACT_KEYS.github]) &&
    isValidUrl(a[ARTIFACT_KEYS.deployed])
  )
}
