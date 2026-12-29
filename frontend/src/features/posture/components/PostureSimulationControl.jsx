import { useId } from 'react'
import Button from '../../../components/ui/Button'
import Card from '../../../components/ui/Card'
import { AlertIcon, CheckIcon } from '../../../components/icons/Icons'
import { POSTURE_STATE, POSTURE_STATES } from '../config/postureStates'

// Testing control for switching the simulated posture state. Not part of a real workflow.
export default function PostureSimulationControl({ simulatedState, onChange }) {
  const titleId = useId()

  const options = [
    { value: POSTURE_STATE.GOOD, Icon: CheckIcon },
    { value: POSTURE_STATE.BAD, Icon: AlertIcon },
  ]

  return (
    <Card as="section" aria-labelledby={titleId} className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <h2 id={titleId} className="font-heading text-heading font-bold text-ink">Simulation control</h2>
        <p className="mt-1 text-caption text-body">
          Switch the simulated state to preview both designs. This changes mock data only.
        </p>
      </div>

      <div role="group" aria-labelledby={titleId} className="flex flex-wrap gap-2">
        {options.map(({ value, Icon }) => {
          const isSelected = simulatedState === value
          return (
            <Button
              key={value}
              variant={isSelected ? 'primary' : 'secondary'}
              aria-pressed={isSelected}
              onClick={() => onChange(value)}
            >
              <Icon className="size-4" />
              {POSTURE_STATES[value].label}
            </Button>
          )
        })}
      </div>
    </Card>
  )
}
