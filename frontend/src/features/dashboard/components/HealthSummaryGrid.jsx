import Badge from '../../../components/ui/Badge'
import IconTile from '../../../components/ui/IconTile'
import ProgressRing from '../../../components/ui/ProgressRing'
import { ClockIcon, CoffeeIcon, EyeIcon, PostureIcon } from '../../../components/icons/Icons'
import { formatMinutes } from '../../../lib/formatters'
import SummaryMetricCard from './SummaryMetricCard'

export default function HealthSummaryGrid({ summary, monitoredMinutes, sessions }) {
  const score = summary.ergonomicScore

  return (
    <section aria-labelledby="health-summary-heading" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
      <h2 id="health-summary-heading" className="sr-only">Health summary metrics</h2>

      <SummaryMetricCard
        title="Ergonomic health score"
        value="Good"
        detail={`Score ${score} out of 100`}
        visual={<ProgressRing value={score} label="Ergonomic health score" />}
        footer={<Badge tone="success" showDot>On track</Badge>}
      />

      <SummaryMetricCard
        title="Posture status"
        value={summary.posture.status}
        detail={summary.posture.detail}
        visual={
          <IconTile tone="success">
            <PostureIcon className="size-5" />
          </IconTile>
        }
        footer={<Badge tone="success">Good posture</Badge>}
      />

      <SummaryMetricCard
        title="Eye-strain status"
        value={summary.eyeStrain.status}
        detail={summary.eyeStrain.detail}
        visual={
          <IconTile tone="teal">
            <EyeIcon className="size-5" />
          </IconTile>
        }
        footer={<Badge tone="teal" showDot>Within healthy range</Badge>}
      />

      <SummaryMetricCard
        title="Monitoring duration"
        value={formatMinutes(monitoredMinutes)}
        detail={`Logged today across ${sessions} sessions`}
        visual={
          <IconTile tone="neutral">
            <ClockIcon className="size-5" />
          </IconTile>
        }
      />

      <SummaryMetricCard
        title="Break reminder"
        className="sm:last:col-span-2 lg:last:col-span-1"
        value={summary.nextBreak.value}
        detail="Recommended interval"
        visual={
          <IconTile tone="amber">
            <CoffeeIcon className="size-5" />
          </IconTile>
        }
        footer={<Badge tone="amber">{`Next break in ${summary.nextBreak.minutesUntilNext} min`}</Badge>}
      />
    </section>
  )
}
