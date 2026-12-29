import { MOCK_ACTIVITY, MOCK_OVERVIEW, MOCK_WEEKLY } from '../data/dashboardMock'

/*
 * Dashboard data access. Components call these functions and never call fetch().
 * Set USE_MOCK_DATA to false once the FastAPI endpoints below exist.
 * Endpoints expected by the frontend (not implemented in the backend yet):
 *   GET /api/dashboard/overview          -> MOCK_OVERVIEW shape
 *   GET /api/dashboard/weekly-analytics  -> MOCK_WEEKLY shape
 *   GET /api/dashboard/activity          -> MOCK_ACTIVITY shape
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

export function getDashboardOverview() {
  return request('/dashboard/overview', MOCK_OVERVIEW)
}

export function getWeeklyAnalytics() {
  return request('/dashboard/weekly-analytics', MOCK_WEEKLY)
}

export function getRecentActivity() {
  return request('/dashboard/activity', MOCK_ACTIVITY)
}
