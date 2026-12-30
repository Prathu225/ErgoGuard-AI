import { lazy, Suspense, useId } from 'react'
import Badge from '../../../components/ui/Badge'
import Card from '../../../components/ui/Card'
import Skeleton from '../../../components/ui/Skeleton'
import { describeSeries } from '../../dashboard/lib/analytics'

const StrainHistoryChart = lazy(() => import('./StrainHistoryChart'))

export default function StrainHistoryCard({ points, average, peak }) {
  const titleId = useId()

  return (
    <Card as="section" aria-labelledby={titleId} className="flex h-full flex-col">
      <header className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 id={titleId} className="font-heading text-heading font-bold text-ink">Eye strain history</h2>
          <p className="mt-1 text-caption text-body">Daily strain index for the last 14 days</p>
        </div>
        <Badge tone="neutral">Last 14 days</Badge>
      </header>

      <dl className="mt-4 grid grid-cols-2 gap-4">
        <div>
          <dt className="text-label text-muted">Average</dt>
          <dd className="mt-1 font-heading text-subheading font-bold text-ink">{`${average} / 100`}</dd>
        </div>
        <div>
          <dt className="text-label text-muted">Peak</dt>
          <dd className="mt-1 font-heading text-subheading font-bold text-ink">
            {`${peak.value} on ${peak.fullLabel}`}
          </dd>
        </div>
      </dl>

      <p className="mt-3 text-label text-muted">Dashed lines mark the moderate level (30) and the high level (60).</p>

      <div className="mt-5 h-64 min-w-0">
        <Suspense fallback={<Skeleton className="h-full w-full" />}>
          <StrainHistoryChart
            points={points}
            summaryLabel={describeSeries(points.map((p) => ({ label: p.fullLabel, value: p.value })), 'Eye strain index', '')}
          />
        </Suspense>
      </div>
    </Card>
  )
}
