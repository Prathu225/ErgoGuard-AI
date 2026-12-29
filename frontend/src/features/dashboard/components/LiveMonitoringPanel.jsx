import { useId } from 'react'
import { Link } from 'react-router'
import Badge from '../../../components/ui/Badge'
import Button from '../../../components/ui/Button'
import Card from '../../../components/ui/Card'
import IconTile from '../../../components/ui/IconTile'
import { buttonClasses } from '../../../components/ui/buttonStyles'
import { ArrowRightIcon, CameraOffIcon, PlayIcon, StopIcon } from '../../../components/icons/Icons'
import { formatClockTime } from '../../../lib/formatters'
import { useMonitoring } from '../../monitoring/useMonitoring'
import SessionDetails from './SessionDetails'

// Start/Stop only changes local simulated state. No camera or detection is involved.
export default function LiveMonitoringPanel({ postureAlertsToday, breaksTakenToday }) {
  const { isActive, startedAt, toggle } = useMonitoring()
  const titleId = useId()

  const sessionRows = [
    { label: 'Session', value: isActive ? 'Running (mock)' : 'Not running' },
    { label: 'Started', value: isActive && startedAt ? formatClockTime(startedAt) : 'Not started' },
    { label: 'Posture alerts today', value: postureAlertsToday },
    { label: 'Breaks taken today', value: breaksTakenToday },
  ]

  return (
    <Card as="section" aria-labelledby={titleId} className="flex h-full flex-col">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-3">
            <h3 id={titleId} className="font-heading text-heading font-bold text-ink">Live monitoring</h3>
            <Badge role="status" tone={isActive ? 'success' : 'neutral'} showDot pulse={isActive}>
              {isActive ? 'Mock session on' : 'Mock session off'}
            </Badge>
          </div>
          <p className="mt-1 text-caption text-body">
            Simulated state for design review. The camera is not accessed and no posture detection runs.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button variant={isActive ? 'secondary' : 'primary'} onClick={toggle}>
            {isActive ? <StopIcon className="size-4" /> : <PlayIcon className="size-4" />}
            {isActive ? 'Stop monitoring' : 'Start monitoring'}
          </Button>
          <Link to="/posture-monitor" className={buttonClasses({ variant: 'secondary' })}>
            Open full monitor
            <ArrowRightIcon className="size-4" />
          </Link>
        </div>
      </div>

      <div className="mt-5 grid flex-1 gap-5 md:grid-cols-2">
        <div className="flex min-h-56 flex-col items-center justify-center gap-3 rounded-tile border border-dashed border-line bg-surface-subtle p-6 text-center">
          <IconTile tone="neutral">
            <CameraOffIcon className="size-5" />
          </IconTile>
          <p className="font-heading text-subheading font-bold text-ink">Camera preview inactive</p>
          <p className="max-w-xs text-caption text-body">
            Camera access arrives in a later phase. Nothing is recorded or analyzed here.
          </p>
        </div>
        <SessionDetails rows={sessionRows} />
      </div>
    </Card>
  )
}
