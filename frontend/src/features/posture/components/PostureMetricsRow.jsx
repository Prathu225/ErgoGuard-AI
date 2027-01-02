import IconTile from '../../../components/ui/IconTile'
import ProgressRing from '../../../components/ui/ProgressRing'
import Badge from '../../../components/ui/Badge'
import { ClockIcon, PostureIcon } from '../../../components/icons/Icons'
import SummaryMetricCard from '../../dashboard/components/SummaryMetricCard'
import { POSTURE_TARGETS } from '../data/postureMock'
import { POSTURE_THRESHOLDS } from '../config/postureThresholds'
import { getTargetBadge, getUnavailableText } from '../lib/livePosture'
import { formatMinutes } from '../../../lib/formatters'

function formatDuration(seconds) {
  if (seconds === null) return null
  if (seconds < 60) return `${Math.floor(seconds)} s`
  return formatMinutes(Math.floor(seconds / 60))
}

// Live metrics: measured values, or an explicit unavailable state. Never fabricated numbers.
function LiveMetricsRow({ view, presentation }) {
  const tilt = view.metrics.shoulders
  const head = view.metrics.head
  const tiltBadge = getTargetBadge(tilt.status === 'good' ? true : tilt.status === 'bad' ? false : tilt.status === 'hold' ? 'borderline' : null)
  const headBadge = getTargetBadge(head.status === 'good' ? true : head.status === 'bad' ? false : head.status === 'hold' ? 'borderline' : null)
  const duration = formatDuration(view.durationSeconds)

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      <SummaryMetricCard
        title="Shoulder tilt"
        value={tilt.value === null ? 'Unavailable' : `${tilt.value.toFixed(1)}°`}
        detail={tilt.value === null ? getUnavailableText(view, 'shoulders') : `Limit ${POSTURE_THRESHOLDS.shoulderTiltDegrees.good}°`}
        visual={
          <IconTile tone={presentation.iconTone}>
            <PostureIcon className="size-5" />
          </IconTile>
        }
        footer={<Badge tone={tiltBadge.tone}>{tiltBadge.label}</Badge>}
      />

      <SummaryMetricCard
        title="Head offset"
        value={head.value === null ? 'Unavailable' : `${Math.round(Math.abs(head.value) * 100)}%`}
        detail={
          head.value === null
            ? getUnavailableText(view, 'head')
            : `Of shoulder width. Limit ${Math.round(POSTURE_THRESHOLDS.headOffsetRatio.good * 100)}%`
        }
        visual={
          <IconTile tone="neutral">
            <PostureIcon className="size-5" />
          </IconTile>
        }
        footer={<Badge tone={headBadge.tone}>{headBadge.label}</Badge>}
      />

      <SummaryMetricCard
        title="Time in this state"
        value={duration ?? 'Unavailable'}
        detail={duration === null ? 'Starts once a state is confirmed' : view.uncertain ? 'Last confirmed state' : 'Live duration'}
        visual={
          <IconTile tone="neutral">
            <ClockIcon className="size-5" />
          </IconTile>
        }
      />
    </div>
  )
}

// Reuses the dashboard SummaryMetricCard so posture metrics match the dashboard visually.
export default function PostureMetricsRow({ source = 'simulated', view = null, snapshot, presentation }) {
  if (source === 'live' && view) return <LiveMetricsRow view={view} presentation={presentation} />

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
