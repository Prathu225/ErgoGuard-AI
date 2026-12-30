import { STRAIN_THRESHOLDS } from '../config/eyeHealthThresholds'

// Segmented 0 to 100 gauge: green (low), amber (moderate), red (high), with a marker for the value.
export default function StrainGauge({ value, max = 100 }) {
  const clamped = Math.min(Math.max(value, 0), max)
  const markerPercent = (clamped / max) * 100
  const lowWidth = STRAIN_THRESHOLDS.moderateFrom
  const moderateWidth = STRAIN_THRESHOLDS.highFrom - STRAIN_THRESHOLDS.moderateFrom
  const highWidth = max - STRAIN_THRESHOLDS.highFrom

  return (
    <div role="img" aria-label={`Strain index ${clamped} out of ${max}`} className="pt-2">
      <div className="relative flex h-3 overflow-hidden rounded-full">
        <span className="h-full bg-success" style={{ width: `${lowWidth}%` }} />
        <span className="h-full bg-amber" style={{ width: `${moderateWidth}%` }} />
        <span className="h-full bg-danger" style={{ width: `${highWidth}%` }} />
      </div>
      <div className="relative mt-1 h-4">
        <span
          aria-hidden="true"
          className="absolute -top-3 h-5 w-1 -translate-x-1/2 rounded-full bg-ink ring-2 ring-surface"
          style={{ left: `${markerPercent}%` }}
        />
      </div>
      <div aria-hidden="true" className="mt-1 flex justify-between text-label text-muted">
        <span>0</span>
        <span>{STRAIN_THRESHOLDS.moderateFrom}</span>
        <span>{STRAIN_THRESHOLDS.highFrom}</span>
        <span>{max}</span>
      </div>
    </div>
  )
}
