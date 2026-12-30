// Option lists for the Settings controls. Values keep their native types.

export const SENSITIVITY_OPTIONS = [
  { value: 'relaxed', label: 'Relaxed' },
  { value: 'balanced', label: 'Balanced' },
  { value: 'strict', label: 'Strict' },
]

export const ALERT_DELAY_OPTIONS = [
  { value: 10, label: '10 seconds' },
  { value: 30, label: '30 seconds' },
  { value: 60, label: '60 seconds' },
]

export const BREAK_INTERVAL_OPTIONS = [
  { value: 30, label: 'Every 30 minutes' },
  { value: 45, label: 'Every 45 minutes' },
  { value: 60, label: 'Every 60 minutes' },
]

export const BREAK_DURATION_OPTIONS = [
  { value: 3, label: '3 minutes' },
  { value: 5, label: '5 minutes' },
  { value: 10, label: '10 minutes' },
]

export const THEME_OPTIONS = [{ value: 'light', label: 'Light' }]

export const LANGUAGE_OPTIONS = [{ value: 'en-US', label: 'English (US)' }]

export const DISTANCE_UNIT_OPTIONS = [
  { value: 'cm', label: 'Centimetres' },
  { value: 'in', label: 'Inches' },
]

export const RETENTION_OPTIONS = [
  { value: 30, label: '30 days' },
  { value: 90, label: '90 days' },
  { value: 365, label: '1 year' },
]
