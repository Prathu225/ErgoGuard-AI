import IconTile from '../../../components/ui/IconTile'
import ProgressRing from '../../../components/ui/ProgressRing'
import Badge from '../../../components/ui/Badge'
import { ClockIcon, PostureIcon } from '../../../components/icons/Icons'
import SummaryMetricCard from '../../dashboard/components/SummaryMetricCard'
import { POSTURE_TARGETS } from '../data/postureMock'

// Reuses the dashboard SummaryMetricCard so posture metrics match the dashboard visually.
export default function PostureMetricsRow({ snapshot, presentation }) {
  const alignmentOnTarget = snapshot.alignmentScore >= POSTURE_TARGETS.alignmentMinPercent
  const leanOnTarget = snapshot.forwardLeanDegrees < POSTURE_TARGETS.forwardLeanMaxDegrees

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      <SummaryMetricCard
        title="Alignment score"
        value={`${snapshot.alignmentScore}%`}
        detail="Spine, head, and shoulders combined"
        visual={<ProgressRing value={snapshot.alignmentScore} label="Alignment score" />}
        footer={
          <Badge tone={alignmentOnTarget ? 'success' : 'danger'}>
            {alignmentOnTarget ? 'On target' : 'Below target'}
          </Badge>
        }
      />

      <SummaryMetricCard
        title="Forward lean"
        value={`${snapshot.forwardLeanDegrees}°`}
        detail={`Target: under ${POSTURE_TARGETS.forwardLeanMaxDegrees}°`}
        visual={
          <IconTile tone={presentation.iconTone}>
            <PostureIcon className="size-5" />
          </IconTile>
        }
        footer={
          <Badge tone={leanOnTarget ? 'success' : 'danger'}>
            {leanOnTarget ? 'Within target' : 'Above target'}
          </Badge>
        }
      />

      <SummaryMetricCard
        title="Time in this state"
        value={`${snapshot.minutesInState} min`}
        detail="Simulated duration"
        visual={
          <IconTile tone="neutral">
            <ClockIcon className="size-5" />
          </IconTile>
        }
      />
    </div>
  )
}
