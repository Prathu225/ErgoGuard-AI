import Badge from './Badge'
import Card from './Card'

// Tells visitors that the figures on a page are mock data, not real measurements.
export default function SimulatedDataNotice({ title, message }) {
  return (
    <Card as="aside" role="note" aria-label={title} className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <p className="text-ui font-semibold text-ink">{title}</p>
        <p className="mt-1 text-caption text-body">{message}</p>
      </div>
      <Badge tone="amber" className="self-start sm:self-center">Mock data</Badge>
    </Card>
  )
}
