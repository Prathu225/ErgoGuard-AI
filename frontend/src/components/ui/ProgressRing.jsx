// Circular progress for scores. Announces its value as an image label.
export default function ProgressRing({ value, max = 100, size = 48, strokeWidth = 4, label = 'Score', className = '' }) {
  const clamped = Math.min(Math.max(value, 0), max)
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference * (1 - clamped / max)

  return (
    <div
      role="img"
      aria-label={`${label}: ${clamped} out of ${max}`}
      className={`relative inline-grid shrink-0 place-items-center ${className}`}
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true" className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" strokeWidth={strokeWidth} className="stroke-chip" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="stroke-brand transition-[stroke-dashoffset] duration-500 motion-reduce:transition-none"
        />
      </svg>
      <span aria-hidden="true" className="absolute font-heading text-ui font-bold text-ink">
        {clamped}
      </span>
    </div>
  )
}
