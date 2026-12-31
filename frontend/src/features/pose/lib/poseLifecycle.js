// Announces when a Pose Landmarker is created or closed. Other code and tests can listen on window
// for these events to confirm that the model is released when it is no longer needed.
export const POSE_LIFECYCLE_EVENT = 'ergoguard:pose-landmarker'

export function recordPoseLifecycle(type, detail = {}) {
  if (typeof window === 'undefined') return
  window.dispatchEvent(new CustomEvent(POSE_LIFECYCLE_EVENT, { detail: { type, at: Date.now(), ...detail } }))
}
