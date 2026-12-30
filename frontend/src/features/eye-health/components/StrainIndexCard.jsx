import { useId } from 'react'
import Badge from '../../../components/ui/Badge'
import Card from '../../../components/ui/Card'
import IconTile from '../../../components/ui/IconTile'
import { PulseIcon } from '../../../components/icons/Icons'
import { getStrainStatus } from '../lib/eyeHealthStatus'
import StrainGauge from './StrainGauge'

export default function StrainIndexCard({ strainIndex }) {
  const titleId = useId()
  const status = getStrainStatus(strainIndex)

  return (
    <Card as="section" aria-labelledby={titleId} className="flex h-full flex-col gap-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 id={titleId} className="text-ui font-semibold text-body">Eye strain index</h2>
          <p className="mt-2 font-heading text-title font-bold text-ink">{`${strainIndex} / 100`}</p>
        </div>
        <IconTile tone={status.tone}>
          <PulseIcon className="size-5" />
        </IconTile>
      </div>

      <div role="status" aria-live="polite" className="flex items-center gap-2">
        <Badge tone={status.tone} showDot>{`${status.label} strain`}</Badge>
      </div>

      <StrainGauge value={strainIndex} />

      <p className="mt-auto text-caption text-body">
        Estimated from mock signals. Lower is better, and the gauge shows where the current reading sits.
      </p>
    </Card>
  )
}
