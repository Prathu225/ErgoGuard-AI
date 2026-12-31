import { useId } from 'react'
import Badge from '../../../components/ui/Badge'
import Button from '../../../components/ui/Button'
import Card from '../../../components/ui/Card'
import { PostureIcon, StopIcon } from '../../../components/icons/Icons'
import { DELEGATE_LABEL, POSE_MODEL_STATUS } from '../config/poseModelStatus'
import { usePoseLandmarker } from '../hooks/usePoseLandmarker'

// Loads and releases the Pose Landmarker. The model is only loaded when the user asks for it.
export default function PoseModelPanel() {
  const titleId = useId()
  const pose = usePoseLandmarker()
  const status = POSE_MODEL_STATUS[pose.status]
  const isLoading = pose.status === 'loading'
  const isReady = pose.status === 'ready'

  return (
    <Card as="section" aria-labelledby={titleId} className="flex flex-col gap-5">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h2 id={titleId} className="font-heading text-heading font-bold text-ink">Pose model</h2>
          <p className="mt-1 text-caption text-body">
            MediaPipe Pose Landmarker, used for body tracking in a later phase.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button onClick={pose.load} disabled={isLoading || isReady}>
            <PostureIcon className="size-4" />
            {pose.status === 'error' ? 'Try again' : 'Load pose model'}
          </Button>
          <Button variant="secondary" onClick={pose.release} disabled={!isReady}>
            <StopIcon className="size-4" />
            Release model
          </Button>
        </div>
      </header>

      <div role="status" aria-live="polite" className="flex flex-col gap-3 rounded-tile border border-line bg-surface-subtle p-4">
        <Badge tone={status.tone} showDot pulse={Boolean(status.pulse)} className="self-start">
          {status.label}
        </Badge>
        <p className="text-caption text-body">{status.description}</p>
        {isReady && pose.delegate && (
          <p className="text-caption font-semibold text-ink">{DELEGATE_LABEL[pose.delegate]}</p>
        )}
        {pose.status === 'error' && pose.error && (
          <p className="text-caption font-semibold text-danger">{pose.error.message}</p>
        )}
      </div>
    </Card>
  )
}
