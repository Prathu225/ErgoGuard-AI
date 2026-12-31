import { KEY_LANDMARKS, MIN_VISIBILITY } from '../config/landmarkConfig'

// Returns the first detected person's 33 landmarks, or null when no person is in the frame.
export function getPrimaryPose(result) {
  const pose = result?.landmarks?.[0]
  return pose && pose.length > 0 ? pose : null
}

// A landmark is visible when the detector is confident about it AND it lies inside the frame.
// The detector can still report confidence for body parts cropped out of the frame, so both checks apply.
export function isVisible(landmark) {
  if (!landmark || (landmark.visibility ?? 0) < MIN_VISIBILITY) return false
  return landmark.x >= 0 && landmark.x <= 1 && landmark.y >= 0 && landmark.y <= 1
}

// Key landmarks keyed by name, for example { nose: { x, y, visibility, visible }, ... }.
export function extractKeyLandmarks(pose) {
  return Object.fromEntries(
    KEY_LANDMARKS.map(({ key, index }) => {
      const landmark = pose[index]
      return [
        key,
        landmark
          ? { x: landmark.x, y: landmark.y, visibility: landmark.visibility ?? 0, visible: isVisible(landmark) }
          : null,
      ]
    }),
  )
}
