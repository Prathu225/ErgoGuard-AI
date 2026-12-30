import { useId } from 'react'
import { FOCUS_RING } from './focusRing'

// Native select. Option values keep their original type (number or string) when changed.
export default function Select({ id, value, onChange, options, disabled = false, invalid = false, describedBy, labelledBy }) {
  const generatedId = useId()
  const selectId = id ?? generatedId

  return (
    <select
      id={selectId}
      value={String(value)}
      disabled={disabled}
      aria-invalid={invalid || undefined}
      aria-describedby={describedBy}
      aria-labelledby={labelledBy}
      onChange={(event) => {
        const chosen = options.find((option) => String(option.value) === event.target.value)
        if (chosen) onChange(chosen.value)
      }}
      className={`h-11 w-full appearance-none rounded-control border bg-surface md:h-10 bg-[url('data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%23475569%27 stroke-width=%272%27%3E%3Cpath d=%27M6 9l6 6 6-6%27/%3E%3C/svg%3E')] bg-[length:16px] bg-[right_12px_center] bg-no-repeat pr-10 pl-3 text-ui text-ink disabled:cursor-not-allowed disabled:opacity-50 ${
        invalid ? 'border-danger' : 'border-line'
      } ${FOCUS_RING}`}
    >
      {options.map((option) => (
        <option key={String(option.value)} value={String(option.value)}>
          {option.label}
        </option>
      ))}
    </select>
  )
}
