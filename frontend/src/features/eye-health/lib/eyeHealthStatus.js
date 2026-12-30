import {
  BLINK_TYPICAL_RANGE,
  COMPLIANCE_THRESHOLDS,
  CONTRAST_COMFORT_RANGE,
  GLARE_THRESHOLDS,
  STRAIN_THRESHOLDS,
} from '../config/eyeHealthThresholds'

// Each function returns a { label, tone } pair. Tones match the shared Badge tones.

export function getStrainStatus(index) {
  if (index >= STRAIN_THRESHOLDS.highFrom) return { label: 'High', tone: 'danger' }
  if (index >= STRAIN_THRESHOLDS.moderateFrom) return { label: 'Moderate', tone: 'amber' }
  return { label: 'Low', tone: 'success' }
}

export function getBlinkStatus(ratePerMinute) {
  if (ratePerMinute < BLINK_TYPICAL_RANGE.min) return { label: 'Below typical', tone: 'amber' }
  if (ratePerMinute > BLINK_TYPICAL_RANGE.max) return { label: 'Above typical', tone: 'amber' }
  return { label: 'Typical', tone: 'success' }
}

export function getComplianceStatus(percent) {
  if (percent >= COMPLIANCE_THRESHOLDS.onTrackFrom) return { label: 'On track', tone: 'success' }
  if (percent >= COMPLIANCE_THRESHOLDS.behindFrom) return { label: 'Behind', tone: 'amber' }
  return { label: 'Low', tone: 'danger' }
}

export function getGlareStatus(score) {
  if (score >= GLARE_THRESHOLDS.highFrom) return { label: 'High', tone: 'danger' }
  if (score >= GLARE_THRESHOLDS.moderateFrom) return { label: 'Moderate', tone: 'amber' }
  return { label: 'Low', tone: 'success' }
}

export function getContrastStatus(percent) {
  if (percent < CONTRAST_COMFORT_RANGE.min) return { label: 'Too low', tone: 'amber' }
  if (percent > CONTRAST_COMFORT_RANGE.max) return { label: 'Too high', tone: 'amber' }
  return { label: 'Comfortable', tone: 'success' }
}
