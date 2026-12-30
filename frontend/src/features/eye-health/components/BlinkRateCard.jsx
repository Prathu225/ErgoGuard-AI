import { useId } from 'react'
import Badge from '../../../components/ui/Badge'
import Card from '../../../components/ui/Card'
import IconTile from '../../../components/ui/IconTile'
import { EyeIcon } from '../../../components/icons/Icons'
import { BLINK_TYPICAL_RANGE } from '../config/eyeHealthThresholds'
import { getBlinkStatus } from '../lib/eyeHealthStatus'

export default function BlinkRateCard({ ratePerMinute }) {
  const titleId = useId()
  const status = getBlinkStatus(ratePerMinute)

  return (
    <Card as="section" aria-labelledby={titleId} className="flex h-full flex-col gap-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 id={titleId} className="text-ui font-semibold text-body">Blink rate</h2>
          <p className="mt-2 font-heading text-title font-bold text-ink">{`${ratePerMinute} / min`}</p>
        </div>
        <IconTile tone="teal">
          <EyeIcon className="size-5" />
        </IconTile>
      </div>

      <div role="status" aria-live="polite">
        <Badge tone={status.tone} showDot>{status.label}</Badge>
      </div>

      <p className="mt-auto text-caption text-body">
        {`Blinks per minute while you work. A typical range is ${BLINK_TYPICAL_RANGE.min} to ${BLINK_TYPICAL_RANGE.max}. Focusing on a screen often lowers the rate, which can dry out your eyes.`}
      </p>
    </Card>
  )
}
