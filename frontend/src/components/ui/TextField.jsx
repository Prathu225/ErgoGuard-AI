import { useId } from 'react'
import { FOCUS_RING } from './focusRing'

// Labelled text input with optional hint and error text. Errors are linked with aria-describedby.
export default function TextField({ id, label, value, onChange, type = 'text', hint, error, disabled = false, autoComplete, maxLength }) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const hintId = `${inputId}-hint`
  const errorId = `${inputId}-error`
  const describedBy = [error ? errorId : null, hint && !error ? hintId : null].filter(Boolean).join(' ') || undefined

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={inputId} className="text-ui font-semibold text-ink">{label}</label>
      <input
        id={inputId}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        disabled={disabled}
        autoComplete={autoComplete}
        maxLength={maxLength}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={`h-11 w-full rounded-control border bg-surface px-3 text-ui text-ink placeholder:text-muted md:h-10 disabled:cursor-not-allowed disabled:opacity-50 ${
          error ? 'border-danger' : 'border-line'
        } ${FOCUS_RING}`}
      />
      {hint && !error && <p id={hintId} className="text-caption text-muted">{hint}</p>}
      {error && <p id={errorId} className="text-caption font-semibold text-danger">{error}</p>}
    </div>
  )
}
