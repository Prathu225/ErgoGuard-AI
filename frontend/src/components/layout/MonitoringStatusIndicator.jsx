import { MONITORING_STATUS } from '../../config/app'

const STATUS_STYLES = {
  [MONITORING_STATUS.active]: {
    label: 'Monitoring active',
    chip: 'bg-success-bg text-success-text',
    dot: 'bg-success',
    pulse: true,
  },
  [MONITORING_STATUS.paused]: {
    label: 'Paused',
    chip: 'bg-amber-bg text-amber-text',
    dot: 'bg-amber',
    pulse: false,
  },
  [MONITORING_STATUS.error]: {
    label: 'Attention needed',
    chip: 'bg-rose-bg text-rose-text',
    dot: 'bg-danger',
    pulse: false,
  },
  [MONITORING_STATUS.inactive]: {
    label: 'Monitoring off',
    chip: 'bg-chip text-body',
    dot: 'bg-muted',
    pulse: false,
  },
}

export default function MonitoringStatusIndicator({ status = MONITORING_STATUS.inactive }) {
  const style = STATUS_STYLES[status] ?? STATUS_STYLES[MONITORING_STATUS.inactive]

  return (
    <div
      role="status"
      className={`inline-flex items-center gap-2 rounded-full px-2.5 py-1 text-label font-semibold ${style.chip}`}
    >
      <span className="relative flex size-2" aria-hidden="true">
        {style.pulse && (
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-75 motion-reduce:animate-none" />
        )}
        <span className={`relative inline-flex size-2 rounded-full ${style.dot}`} />
      </span>
      {/* Label is visible from the small breakpoint up, and always available to screen readers. */}
      <span className="sr-only sm:not-sr-only">{style.label}</span>
    </div>
  )
}
