const TONES = {
  success: { chip: 'bg-success-bg text-success-text', dot: 'bg-success' },
  teal: { chip: 'bg-teal-bg text-teal-text', dot: 'bg-teal' },
  amber: { chip: 'bg-amber-bg text-amber-text', dot: 'bg-amber' },
  rose: { chip: 'bg-rose-bg text-rose-text', dot: 'bg-danger' },
  danger: { chip: 'bg-danger/10 text-danger', dot: 'bg-danger' },
  neutral: { chip: 'bg-chip text-body', dot: 'bg-muted' },
}

// Status pill. Pass role="status" to announce changes to screen readers.
export default function Badge({ tone = 'neutral', showDot = false, pulse = false, className = '', children, ...props }) {
  const styles = TONES[tone] ?? TONES.neutral

  return (
    <span
      className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full px-2.5 py-1 text-label font-semibold ${styles.chip} ${className}`}
      {...props}
    >
      {showDot && (
        <span className="relative flex size-2" aria-hidden="true">
          {pulse && (
            <span
              className={`absolute inline-flex size-full animate-ping rounded-full opacity-75 motion-reduce:animate-none ${styles.dot}`}
            />
          )}
          <span className={`relative inline-flex size-2 rounded-full ${styles.dot}`} />
        </span>
      )}
      {children}
    </span>
  )
}
