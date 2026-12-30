import { FOCUS_RING } from './focusRing'

// Accessible on/off switch built on a native button with role="switch".
export default function Switch({ checked, onChange, labelledBy, describedBy, disabled = false }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-labelledby={labelledBy}
      aria-describedby={describedBy}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors before:absolute before:left-0 before:top-1/2 before:h-11 before:w-full before:-translate-y-1/2 before:content-[''] motion-reduce:transition-none disabled:cursor-not-allowed disabled:opacity-50 ${
        checked ? 'bg-brand' : 'bg-muted'
      } ${FOCUS_RING}`}
    >
      <span
        aria-hidden="true"
        className={`inline-block size-5 rounded-full bg-surface shadow-card transition-transform motion-reduce:transition-none ${
          checked ? 'translate-x-[22px]' : 'translate-x-0.5'
        }`}
      />
    </button>
  )
}
