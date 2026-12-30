import { useId } from 'react'
import Badge from '../../../components/ui/Badge'
import Card from '../../../components/ui/Card'
import IconTile from '../../../components/ui/IconTile'
import ProgressBar from '../../../components/ui/ProgressBar'
import { ClockIcon } from '../../../components/icons/Icons'
import { getComplianceStatus } from '../lib/eyeHealthStatus'

export default function ComplianceCard({ completed, target }) {
  const titleId = useId()
  const percent = target > 0 ? Math.round((completed / target) * 100) : 0
  const status = getComplianceStatus(percent)

  return (
    <Card as="section" aria-labelledby={titleId} className="flex h-full flex-col gap-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 id={titleId} className="text-ui font-semibold text-body">20-20-20 compliance</h2>
          <p className="mt-2 font-heading text-title font-bold text-ink">{`${percent}%`}</p>
        </div>
        <IconTile tone={status.tone}>
          <ClockIcon className="size-5" />
        </IconTile>
      </div>

      <ProgressBar
        value={percent}
        label="20-20-20 compliance today"
        tone={status.tone}
      />

      <div role="status" aria-live="polite" className="flex flex-wrap items-center gap-2">
        <Badge tone={status.tone} showDot>{status.label}</Badge>
        <span className="text-caption text-body">{`${completed} of ${target} resets today`}</span>
      </div>

      <p className="mt-auto text-caption text-body">
        Share of the 20-minute focus resets completed today.
      </p>
    </Card>
  )
}
