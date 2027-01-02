import { useId } from 'react'
import Badge from '../../../components/ui/Badge'
import Card from '../../../components/ui/Card'
import IconTile from '../../../components/ui/IconTile'

// Main status display. The status and feedback sit in one live region, so screen readers
// announce the new state and message whenever the simulated posture changes.
export default function PostureStatusCard({
  presentation,
  simulatedState,
  caption = 'Simulated state, no camera input',
}) {
  const titleId = useId()
  const { Icon } = presentation

  return (
    <Card
      as="section"
      aria-labelledby={titleId}
      data-posture-state={simulatedState}
      className="flex h-full flex-col gap-6"
    >
      <div>
        <h2 id={titleId} className="font-heading text-heading font-bold text-ink">Current posture</h2>
        <p className="mt-1 text-caption text-muted">{caption}</p>
      </div>

      <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
        <IconTile tone={presentation.iconTone} size="lg">
          <Icon className="size-8" />
        </IconTile>

        <div role="status" aria-live="polite" className="min-w-0">
          <Badge tone={presentation.tone} showDot>{presentation.label}</Badge>
          <p className="mt-3 text-lead text-ink">{presentation.feedback}</p>
        </div>
      </div>
    </Card>
  )
}
