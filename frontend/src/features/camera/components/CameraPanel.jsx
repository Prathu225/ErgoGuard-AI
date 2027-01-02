import { useEffect, useId, useRef } from 'react'
import Button from '../../../components/ui/Button'
import Card from '../../../components/ui/Card'
import { PlayIcon, StopIcon } from '../../../components/icons/Icons'
import { CAMERA_STATUS } from '../config/cameraStatus'
import { useCamera } from '../hooks/useCamera'
import { useBodyLandmarks } from '../../pose/hooks/useBodyLandmarks'
import LandmarkOverlay from '../../pose/components/LandmarkOverlay'
import LandmarkReadout from '../../pose/components/LandmarkReadout'
import CameraPreview from './CameraPreview'
import CameraStatusDetails from './CameraStatusDetails'

// Live webcam preview with Start and Stop controls. The camera runs only after the user presses Start.
// When the page passes the pose state, body landmarks are detected on the live frames and drawn over them.
export default function CameraPanel({
  pose = null,
  onLandmarks = null,
  onDetectionPhase = null,
  analysisEnabled = true,
}) {
  const titleId = useId()
  const camera = useCamera()
  const status = CAMERA_STATUS[camera.status]
  const isActive = camera.status === 'active'
  const isStarting = camera.status === 'starting'
  const overlayRef = useRef(null)
  const landmarks = useBodyLandmarks({
    videoRef: camera.videoRef,
    canvasRef: overlayRef,
    isActive,
    landmarker: pose?.landmarker ?? null,
    enabled: analysisEnabled,
  })
  const { subscribe } = landmarks

  useEffect(() => {
    if (!onLandmarks) return undefined
    return subscribe(onLandmarks)
  }, [subscribe, onLandmarks])

  const detectionPhase = landmarks.view.phase
  useEffect(() => {
    if (onDetectionPhase) onDetectionPhase(detectionPhase)
  }, [detectionPhase, onDetectionPhase])

  return (
    <Card as="section" aria-labelledby={titleId} className="flex flex-col gap-5">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h2 id={titleId} className="font-heading text-heading font-bold text-ink">Live camera preview</h2>
          <p className="mt-1 text-caption text-body">Check your framing before posture monitoring begins.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button onClick={camera.start} disabled={isActive || isStarting}>
            <PlayIcon className="size-4" />
            Start camera
          </Button>
          <Button variant="secondary" onClick={camera.stop} disabled={!isActive && !isStarting}>
            <StopIcon className="size-4" />
            Stop camera
          </Button>
        </div>
      </header>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <CameraPreview
          videoRef={camera.videoRef}
          isActive={isActive}
          placeholderText={status.label}
        >
          {pose && <LandmarkOverlay canvasRef={overlayRef} />}
        </CameraPreview>
        <div className="flex flex-col gap-5">
          <CameraStatusDetails status={status} detail={camera.detail} />
          {pose && <LandmarkReadout view={landmarks.view} />}
        </div>
      </div>
    </Card>
  )
}
