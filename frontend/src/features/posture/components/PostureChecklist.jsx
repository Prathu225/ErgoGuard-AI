import { useId } from 'react'
import Badge from '../../../components/ui/Badge'
import Card from '../../../components/ui/Card'
import { getTargetBadge } from '../lib/livePosture'

export default function PostureChecklist({ checks, caption = 'Simulated result for each body area' }) {
  const titleId = useId()

  return (
    <Card as="section" aria-labelledby={titleId} className="flex h-full flex-col">
      <div>
        <h2 id={titleId} className="font-heading text-heading font-bold text-ink">Posture checks</h2>
        <p className="mt-1 text-caption text-muted">{caption}</p>
      </div>

      <ul role="list" className="mt-5 divide-y divide-line">
        {checks.map((check) => (
          <li key={check.id} className="flex items-start justify-between gap-3 py-3 first:pt-0 last:pb-0">
            <div className="min-w-0">
              <p className="text-ui font-semibold text-ink">{check.label}</p>
              <p className="mt-0.5 text-caption text-body">{check.detail}</p>
            </div>
            <Badge tone={getTargetBadge(check.onTarget).tone} className="shrink-0">
              {getTargetBadge(check.onTarget).label}
            </Badge>
          </li>
        ))}
      </ul>
    </Card>
  )
}
