import { useId } from 'react'
import Button from '../../../components/ui/Button'
import Card from '../../../components/ui/Card'
import ProgressRing from '../../../components/ui/ProgressRing'
import { ClockIcon, PlayIcon, StopIcon } from '../../../components/icons/Icons'
import { FOCUS_RESET_SECONDS } from '../config/eyeHealthThresholds'
import { useFocusReset } from '../hooks/useFocusReset'

const PHASE_COPY = {
  idle: {
    title: 'Ready when you are',
    body: 'Start a reset to rest your eyes for 20 seconds.',
  },
  running: {
    title: 'Focus reset in progress',
    body: 'Look at something about 20 feet away and blink slowly.',
  },
  complete: {
    title: 'Reset complete',
    body: 'Good work. Return to your task and keep a comfortable distance from the screen.',
  },
}

export default function FocusResetCard() {
  const titleId = useId()
  const { phase, remaining, completedCount, start, stop } = useFocusReset(FOCUS_RESET_SECONDS)
  const copy = PHASE_COPY[phase]

  return (
    <Card as="section" aria-labelledby={titleId} className="flex h-full flex-col gap-5">
      <div>
        <h2 id={titleId} className="font-heading text-heading font-bold text-ink">20-20-20 focus reset</h2>
        <p className="mt-1 text-caption text-body">
          Every 20 minutes, look at something about 20 feet (6 m) away for 20 seconds.
        </p>
      </div>

      <div className="flex flex-col items-center gap-4 sm:flex-row lg:flex-col xl:flex-row">
        <ProgressRing
          value={remaining}
          max={FOCUS_RESET_SECONDS}
          size={96}
          strokeWidth={6}
          label="Seconds remaining"
        />
        <div role="status" aria-live="polite" className="min-w-0 text-center sm:text-left lg:text-center xl:text-left">
          <p className="text-ui font-semibold text-ink">{copy.title}</p>
          <p className="mt-1 text-caption text-body">{copy.body}</p>
        </div>
      </div>

      <div className="mt-auto flex flex-col gap-3">
        <div className="flex flex-wrap gap-2">
          {phase === 'idle' && (
            <Button onClick={start}>
              <PlayIcon className="size-4" />
              {`Start ${FOCUS_RESET_SECONDS}-second reset`}
            </Button>
          )}
          {phase === 'running' && (
            <>
              <Button variant="secondary" onClick={start}>
                <ClockIcon className="size-4" />
                Restart
              </Button>
              <Button variant="secondary" onClick={stop}>
                <StopIcon className="size-4" />
                Stop
              </Button>
            </>
          )}
          {phase === 'complete' && (
            <Button onClick={start}>
              <PlayIcon className="size-4" />
              Start another reset
            </Button>
          )}
        </div>
        <p className="text-label text-muted">{`Completed this session: ${completedCount}`}</p>
      </div>
    </Card>
  )
}
