import { MOCK_EYE_HEALTH } from '../data/eyeHealthMock'
import strainHistory from '../data/eyeStrainHistory.json'

/*
 * Eye health data access. Components call these functions and never call fetch().
 * Set USE_MOCK_DATA to false once the FastAPI endpoints below exist.
 * Endpoints expected by the frontend (not implemented in the backend yet):
 *   GET /api/eye-health/summary        -> MOCK_EYE_HEALTH shape
 *   GET /api/eye-health/strain-history -> eyeStrainHistory.json shape
 */
export const USE_MOCK_DATA = true
const MOCK_LATENCY_MS = 350

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

async function request(path, mockPayload) {
  if (USE_MOCK_DATA) {
    await wait(MOCK_LATENCY_MS)
    return structuredClone(mockPayload)
  }

  // Routed through the Vite proxy in development: /api/... -> http://127.0.0.1:8000/...
  const response = await fetch(`/api${path}`, { headers: { Accept: 'application/json' } })
  if (!response.ok) {
    throw new Error(`Request to ${path} failed with status ${response.status}`)
  }
  return response.json()
}

export function getEyeHealthSummary() {
  return request('/eye-health/summary', MOCK_EYE_HEALTH)
}

export function getEyeStrainHistory() {
  return request('/eye-health/strain-history', strainHistory)
}
