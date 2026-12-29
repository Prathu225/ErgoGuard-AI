import Badge from '../../../components/ui/Badge'
import { ClockIcon } from '../../../components/icons/Icons'
import { formatMinutes } from '../../../lib/formatters'

export default function WelcomeHeader({ firstName, monitoredMinutes, isMock }) {
  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        <h2 className="font-heading text-display font-bold text-ink">Welcome back, {firstName}</h2>
        <p className="mt-1 text-lead text-body">Here is how your posture and eye health look today.</p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Badge tone="neutral">
          <ClockIcon className="size-3.5" />
          {`Today · ${formatMinutes(monitoredMinutes)} logged`}
        </Badge>
        {isMock && <Badge tone="amber">Mock data</Badge>}
      </div>
    </header>
  )
}
