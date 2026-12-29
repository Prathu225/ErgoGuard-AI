/*
 * MOCK DATA: fixture values for dashboard design review only. Not real user data.
 * Each response carries meta.source = 'mock'. The shapes match the intended FastAPI
 * responses, so the service can switch to HTTP without changing any component.
 * Timestamps are computed relative to module load so they never look stale.
 */

const MOCK_META = { source: 'mock' }
const minutesAgo = (minutes) => new Date(Date.now() - minutes * 60_000).toISOString()

export const MOCK_OVERVIEW = {
  meta: MOCK_META,
  user: { firstName: 'Maya' },
  today: {
    monitoredMinutes: 45,
    sessions: 2,
    postureAlerts: 3,
    breaksTaken: 4,
    eyeStrainChecks: 6,
  },
  summary: {
    ergonomicScore: 84,
    posture: { status: 'Good', detail: 'Spine aligned at last check' },
    eyeStrain: { status: 'Low', detail: 'Strain index 18%', indexPercent: 18 },
    nextBreak: { value: '45 min', minutesUntilNext: 12 },
  },
  quickTip: {
    tag: 'Quick tip',
    text: 'Take a break every 45 to 60 minutes to reduce eye strain and improve focus.',
    linkLabel: 'Explore eye care tips',
    linkTo: '/eye-health',
  },
}

export const MOCK_WEEKLY = {
  meta: MOCK_META,
  days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  postureScore: [86, 88, 84, 90, 87, 94, 89],
  eyeStrainIndex: [22, 19, 26, 18, 21, 15, 18],
}

export const MOCK_ACTIVITY = {
  meta: MOCK_META,
  events: [
    { id: 'mock-1', type: 'posture_alert', timestamp: minutesAgo(8), description: 'Forward lean for 6 minutes. Roll your shoulders back.' },
    { id: 'mock-2', type: 'break_taken', timestamp: minutesAgo(35), description: '5-minute stretch completed.' },
    { id: 'mock-3', type: 'eye_strain_check', timestamp: minutesAgo(52), description: 'Strain index 18%, within the healthy range.' },
    { id: 'mock-4', type: 'posture_alert', timestamp: minutesAgo(95), description: 'Slouching detected for 4 minutes.' },
    { id: 'mock-5', type: 'monitoring_stopped', timestamp: minutesAgo(140), description: 'Session ended after 1 h 25 min.' },
    { id: 'mock-6', type: 'break_taken', timestamp: minutesAgo(210), description: '5-minute walk completed.' },
    { id: 'mock-7', type: 'monitoring_started', timestamp: minutesAgo(225), description: 'Session started at your desk.' },
    { id: 'mock-8', type: 'eye_strain_check', timestamp: minutesAgo(300), description: 'Strain index 24%, low.' },
  ],
}
