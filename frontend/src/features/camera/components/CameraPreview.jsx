import IconTile from '../../../components/ui/IconTile'
import { CameraOffIcon } from '../../../components/icons/Icons'

// Video frame for the live feed. The <video> element is always mounted so the hook can attach
// the stream to it; the placeholder covers it whenever the camera is not active.
export default function CameraPreview({ videoRef, isActive, placeholderText, children = null }) {
  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-tile bg-ink">
      <video
        ref={videoRef}
        aria-label="Live webcam preview"
        autoPlay
        muted
        playsInline
        className={`h-full w-full object-cover -scale-x-100 ${isActive ? 'visible' : 'invisible'}`}
      />

      {children}

      {!isActive && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
          <IconTile tone="neutral">
            <CameraOffIcon className="size-5" />
          </IconTile>
          <p className="max-w-xs font-heading text-subheading font-bold text-surface">{placeholderText}</p>
        </div>
      )}
    </div>
  )
}
