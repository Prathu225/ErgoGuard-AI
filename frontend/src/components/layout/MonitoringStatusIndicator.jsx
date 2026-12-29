import Badge from '../ui/Badge'
import { MONITORING_MODE, MONITORING_STATUS } from '../../config/app'

// Every state is simulated in this phase, so the label always says so.
const STATUS_TONES = {
  [MONITORING_STATUS.active]: { tone: 'success', pulse: true, label: 'Monitoring active' },
  [MONITORING_STATUS.paused]: { tone: 'amber', pulse: false, label: 'Paused' },
  [MONITORING_STATUS.error]: { tone: 'rose', pulse: false, label: 'Attention needed' },
  [MONITORING_STATUS.inactive]: { tone: 'neutral', pulse: false, label: 'Monitoring off' },
}

export default function MonitoringStatusIndicator({ status = MONITORING_STATUS.inactive }) {
  const style = STATUS_TONES[status] ?? STATUS_TONES[MONITORING_STATUS.inactive]
  const modeSuffix = MONITORING_MODE === 'mock' ? ' (mock)' : ''

  return (
    <Badge role="status" tone={style.tone} showDot pulse={style.pulse}>
      {/* Label is visible from the small breakpoint up, and always available to screen readers. */}
      <span className="sr-only sm:not-sr-only">{`${style.label}${modeSuffix}`}</span>
    </Badge>
  )
}
