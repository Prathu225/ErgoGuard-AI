import { DEFAULT_SETTINGS } from '../data/settingsMock'

/*
 * Settings access. Components call these functions and never call fetch().
 * Set USE_MOCK_DATA to false once the FastAPI endpoints below exist.
 * Endpoints expected by the frontend (not implemented in the backend yet):
 *   GET /api/settings  -> settings object shaped like DEFAULT_SETTINGS
 *   PUT /api/settings  -> saves the settings object and returns it
 */
export const USE_MOCK_DATA = true
const MOCK_LATENCY_MS = 400

// Session-only store. It lives in memory, so a page reload restores the defaults.
let sessionSettings = structuredClone(DEFAULT_SETTINGS)
const listeners = new Set()

// Every change to the saved settings goes through here, so subscribers (such as the sidebar profile)
// always receive the latest saved values.
function commitSessionSettings(nextSettings) {
  sessionSettings = nextSettings
  listeners.forEach((listener) => listener())
}

// Subscribe to saved-settings changes. Returns an unsubscribe function, as useSyncExternalStore expects.
export function subscribeToSettings(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

// Current saved settings. The reference changes only when a save commits, so it is safe to compare.
export function getSettingsSnapshot() {
  return sessionSettings
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export async function getSettings() {
  if (USE_MOCK_DATA) {
    await wait(MOCK_LATENCY_MS / 2)
    return structuredClone(sessionSettings)
  }

  // Routed through the Vite proxy in development: /api/... -> http://127.0.0.1:8000/...
  const response = await fetch('/api/settings', { headers: { Accept: 'application/json' } })
  if (!response.ok) throw new Error(`Request to /settings failed with status ${response.status}`)
  return response.json()
}

export async function saveSettings(settings) {
  if (USE_MOCK_DATA) {
    await wait(MOCK_LATENCY_MS)
    commitSessionSettings(structuredClone(settings))
    return structuredClone(sessionSettings)
  }

  const response = await fetch('/api/settings', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(settings),
  })
  if (!response.ok) throw new Error(`Saving settings failed with status ${response.status}`)
  const saved = await response.json()
  commitSessionSettings(saved)
  return saved
}
