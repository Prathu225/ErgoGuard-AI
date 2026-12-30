const FILL_TONES = {
  brand: 'bg-brand',
  success: 'bg-success',
  amber: 'bg-amber',
  danger: 'bg-danger',
}

// Horizontal progress bar with an accessible progressbar role.
export default function ProgressBar({ value, max = 100, label, tone = 'brand', className = '' }) {
  const clamped = Math.min(Math.max(value, 0), max)
  const percent = (clamped / max) * 100

  return (
    <div className={className}>
      <div
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={clamped}
        className="h-2.5 w-full overflow-hidden rounded-full bg-chip"
      >
        <div
          className={`h-full rounded-full transition-[width] duration-500 motion-reduce:transition-none ${FILL_TONES[tone] ?? FILL_TONES.brand}`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  )
}
