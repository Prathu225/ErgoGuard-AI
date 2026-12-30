import { FOCUS_RING } from './focusRing'

const BASE =
  'inline-flex items-center justify-center gap-2 rounded-control text-ui font-semibold whitespace-nowrap transition-colors motion-reduce:transition-none disabled:cursor-not-allowed disabled:opacity-50'

const VARIANTS = {
  primary: 'bg-brand text-white hover:bg-brand/90',
  secondary: 'border border-line bg-surface text-ink hover:bg-chip',
}

const SIZES = {
  md: 'h-11 px-4 md:h-10',
  sm: 'h-11 px-3 text-caption md:h-8',
}

// Shared by <Button> and link-styled actions so both look identical.
export function buttonClasses({ variant = 'primary', size = 'md', className = '' } = {}) {
  return [BASE, FOCUS_RING, VARIANTS[variant], SIZES[size], className].join(' ')
}
