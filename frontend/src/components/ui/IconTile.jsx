const TONES = {
  brand: 'bg-brand/10 text-brand',
  success: 'bg-success-bg text-success-text',
  teal: 'bg-teal-bg text-teal-text',
  amber: 'bg-amber-bg text-amber-text',
  rose: 'bg-rose-bg text-rose-text',
  neutral: 'bg-chip text-body',
}

// Tinted square behind an icon. Decorative, so it is hidden from assistive tech.
export default function IconTile({ tone = 'neutral', size = 'md', className = '', children }) {
  const sizeClass = size === 'sm' ? 'size-8 rounded-control' : 'size-11 rounded-tile'

  return (
    <span aria-hidden="true" className={`grid shrink-0 place-items-center ${sizeClass} ${TONES[tone] ?? TONES.neutral} ${className}`}>
      {children}
    </span>
  )
}
