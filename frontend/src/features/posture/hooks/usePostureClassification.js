import { useCallback, useRef, useState } from 'react'
import { createPostureClassifier, UNKNOWN_REASON } from '../lib/postureClassifier'
import { READOUT_INTERVAL_MS } from '../../pose/config/landmarkConfig'

// Phases after which the classifier is cleared. While a person is simply not in view, frames keep
// arriving and the classifier handles that with its own confirmation rules.
const STOPPED_PHASES = new Set(['camera-off', 'model-off', 'paused', 'waiting', 'error'])

/*
 * Connects the landmark stream to the posture classifier.
 * - onLandmarks receives every frame (from CameraPanel). The classifier updates on each frame,
 *   but React state is only set when the state changes or about four times a second.
 * - onDetectionPhase clears the classifier when detection stops, so no stale result is shown.
 * The hook does not subscribe to anything itself. CameraPanel owns the subscription and cleans it up.
 */
export function usePostureClassification() {
  const [classifier] = useState(() => {
    const created = createPostureClassifier()
    created.reset(UNKNOWN_REASON.CAMERA_OFF)
    return created
  })
  const [view, setView] = useState(() => classifier.snapshot())
  const lastPublishRef = useRef(0)

  // Stable identity: CameraPanel subscribes once and does not re-subscribe on every publish.
  const onLandmarks = useCallback(
    (frame) => {
      const { changed } = classifier.update(frame)
      const now = performance.now()
      if (changed || now - lastPublishRef.current >= READOUT_INTERVAL_MS) {
        lastPublishRef.current = now
        setView(classifier.snapshot())
      }
    },
    [classifier],
  )

  const onDetectionPhase = useCallback(
    (phase) => {
      if (!STOPPED_PHASES.has(phase)) return
      classifier.reset(phase)
      setView(classifier.snapshot())
    },
    [classifier],
  )

  return { view, onLandmarks, onDetectionPhase }
}
