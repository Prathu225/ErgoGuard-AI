import { useId } from 'react'
import Badge from '../../../components/ui/Badge'
import { KEY_LANDMARKS } from '../config/landmarkConfig'
import { LANDMARK_STATUS } from '../config/landmarkStatus'

// Shows the detection status and the coordinates of the key landmarks when a person is detected.
export default function LandmarkReadout({ view }) {
  const titleId = useId()
  const status = LANDMARK_STATUS[view.phase]

  return (
    <section aria-labelledby={titleId} className="flex flex-col gap-3 rounded-tile border border-line bg-surface-subtle p-4">
      <div className="flex items-center justify-between gap-2">
        <h3 id={titleId} className="text-ui font-semibold text-ink">Body landmarks</h3>
        {view.phase === 'tracking' && view.fps > 0 && (
          <span className="text-label text-muted">{`${view.fps} fps`}</span>
        )}
      </div>

      <div role="status" aria-live="polite" className="flex flex-col gap-2">
        <Badge tone={status.tone} showDot pulse={Boolean(status.pulse)} className="self-start">
          {status.label}
        </Badge>
        <p className="text-caption text-body">{status.description}</p>
      </div>

      {view.keyLandmarks && (
        <dl className="divide-y divide-line">
          {KEY_LANDMARKS.map(({ key, label }) => {
            const landmark = view.keyLandmarks[key]
            return (
              <div key={key} className="flex items-center justify-between gap-3 py-2 first:pt-0 last:pb-0">
                <dt className="text-caption text-body">{label}</dt>
                <dd className="text-caption font-semibold tabular-nums text-ink">
                  {landmark?.visible ? `x ${landmark.x.toFixed(2)}, y ${landmark.y.toFixed(2)}` : 'Not visible'}
                </dd>
              </div>
            )
          })}
        </dl>
      )}
    </section>
  )
}
