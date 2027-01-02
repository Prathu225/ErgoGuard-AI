import { useId } from 'react'
import Button from '../../../components/ui/Button'
import Card from '../../../components/ui/Card'
import { AlertIcon, CheckIcon } from '../../../components/icons/Icons'
import { POSTURE_STATE, POSTURE_STATES } from '../config/postureStates'

// Testing control for switching the simulated posture state. Not part of a real workflow.
export default function PostureSimulationControl({ source = 'live', onSourceChange = null, simulatedState, onChange }) {
  const titleId = useId()
  const isLive = source === 'live'

  const options = [
    { value: POSTURE_STATE.GOOD, Icon: CheckIcon },
    { value: POSTURE_STATE.BAD, Icon: AlertIcon },
  ]

  return (
    <Card as="section" aria-labelledby={titleId} className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <h2 id={titleId} className="font-heading text-heading font-bold text-ink">Data source</h2>
        <p className="mt-1 text-caption text-body">
          {isLive
            ? 'Posture status comes from your camera when it is running. Switch to Simulated to preview designs with mock data.'
            : 'Switch the simulated state to preview both designs. This changes mock data only.'}
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {onSourceChange && (
          <div role="group" aria-label="Data source" className="flex flex-wrap gap-2">
            {[
              { value: 'live', label: 'Live camera' },
              { value: 'simulated', label: 'Simulated' },
            ].map((item) => (
              <Button
                key={item.value}
                variant={source === item.value ? 'primary' : 'secondary'}
                aria-pressed={source === item.value}
                onClick={() => onSourceChange(item.value)}
              >
                {item.label}
              </Button>
            ))}
          </div>
        )}
        {!isLive && (
      <div role="group" aria-label="Simulated state" className="flex flex-wrap gap-2">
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
        )}
      </div>
    </Card>
  )
}
