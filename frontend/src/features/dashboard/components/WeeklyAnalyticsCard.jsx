import { useId } from 'react'
import Badge from '../../../components/ui/Badge'
import Card from '../../../components/ui/Card'

export default function WeeklyAnalyticsCard({ title, subtitle, rangeLabel, stats, children }) {
  const titleId = useId()

  return (
    <Card as="article" aria-labelledby={titleId} className="flex h-full flex-col">
      <header className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 id={titleId} className="font-heading text-heading font-bold text-ink">{title}</h3>
          <p className="mt-1 text-caption text-body">{subtitle}</p>
        </div>
        <Badge tone="neutral">{rangeLabel}</Badge>
      </header>

      <dl className="mt-4 grid grid-cols-2 gap-4">
        {stats.map((stat) => (
          <div key={stat.label}>
            <dt className="text-label text-muted">{stat.label}</dt>
            <dd className="mt-1 font-heading text-subheading font-bold text-ink">{stat.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-5 h-56 min-w-0">{children}</div>
    </Card>
  )
}
