import { useId } from 'react'
import Badge from '../../../components/ui/Badge'
import Card from '../../../components/ui/Card'
import RecentActivityItem from './RecentActivityItem'

export default function RecentActivityList({ events }) {
  const titleId = useId()

  return (
    <Card as="section" aria-labelledby={titleId}>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h2 id={titleId} className="font-heading text-title font-bold text-ink">Recent activity</h2>
          <p className="mt-1 text-caption text-body">
            Posture alerts, breaks, eye-strain checks, and monitoring sessions.
          </p>
        </div>
        <Badge tone="neutral">{`${events.length} ${events.length === 1 ? 'event' : 'events'}`}</Badge>
      </div>

      {events.length === 0 ? (
        <p className="mt-6 text-caption text-body">No activity yet. Start monitoring to see events here.</p>
      ) : (
        <ol role="list" className="mt-4 divide-y divide-line">
          {events.map((event) => (
            <RecentActivityItem key={event.id} event={event} />
          ))}
        </ol>
      )}
    </Card>
  )
}
