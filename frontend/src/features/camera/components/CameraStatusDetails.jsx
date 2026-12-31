import Badge from '../../../components/ui/Badge'
import { CAMERA_PRIVACY_NOTE } from '../config/cameraStatus'

// Live region for camera status. Screen readers hear each change in status and detail text.
export default function CameraStatusDetails({ status, detail }) {
  return (
    <div className="flex flex-col gap-4 rounded-tile border border-line bg-surface-subtle p-4">
      <div role="status" aria-live="polite" className="flex flex-col gap-3">
        <Badge tone={status.tone} showDot pulse={Boolean(status.pulse)} className="self-start">
          {status.label}
        </Badge>
        <p className="text-caption text-body">{status.description}</p>
        {detail && <p className="text-caption font-semibold text-ink">{detail}</p>}
      </div>
      <p className="mt-auto text-label text-muted">{CAMERA_PRIVACY_NOTE}</p>
    </div>
  )
}
