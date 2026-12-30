// Thresholds that turn mock measurements into status labels.
// Adjust these when real measurements replace the mock data.
export const STRAIN_THRESHOLDS = { moderateFrom: 30, highFrom: 60 } // index, 0 to 100
export const BLINK_TYPICAL_RANGE = { min: 15, max: 20 } // blinks per minute
export const GLARE_THRESHOLDS = { moderateFrom: 4, highFrom: 7 } // score, 0 to 10
export const CONTRAST_COMFORT_RANGE = { min: 40, max: 70 } // percent
export const COMPLIANCE_THRESHOLDS = { onTrackFrom: 80, behindFrom: 50 } // percent
export const FOCUS_RESET_SECONDS = 20
