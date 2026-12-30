import { useId } from 'react'
import Card from '../../../components/ui/Card'

export default function SummaryMetricCard({ title, value, detail, visual, footer, className = '' }) {
  const titleId = useId()

  return (
    <Card as="article" aria-labelledby={titleId} className={`flex h-full flex-col gap-4 ${className}`}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 id={titleId} className="text-ui font-semibold text-body">{title}</h3>
          <p className="mt-2 font-heading text-title font-bold text-ink">{value}</p>
          {detail && <p className="mt-1 text-caption text-muted">{detail}</p>}
        </div>
        {visual}
      </div>
      {footer && <div className="mt-auto">{footer}</div>}
    </Card>
  )
}
