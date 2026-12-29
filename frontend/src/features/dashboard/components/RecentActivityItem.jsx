import IconTile from '../../../components/ui/IconTile'
import { formatRelativeTime } from '../../../lib/formatters'
import { ACTIVITY_META } from '../lib/activityTypes'

export default function RecentActivityItem({ event }) {
  const meta = ACTIVITY_META[event.type] ?? { label: 'Activity', icon: null, tone: 'neutral' }
  const Icon = meta.icon

  return (
    <li className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
      <IconTile tone={meta.tone} size="sm">
        {Icon && <Icon className="size-4" />}
      </IconTile>
      <div className="min-w-0 flex-1">
        <p className="text-ui font-semibold text-ink">{meta.label}</p>
        <p className="mt-0.5 text-caption text-body">{event.description}</p>
      </div>
      <time dateTime={event.timestamp} className="shrink-0 text-label text-muted">
        {formatRelativeTime(event.timestamp)}
      </time>
    </li>
  )
}
