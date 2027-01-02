// Posture measurements from key landmarks.
//
// Landmark x and y are fractions of the frame width and height, so they are not on the same scale.
// All geometry is done in pixels (x * frameWidth, y * frameHeight) so angles are true image angles.
//
// What these measurements can and cannot tell us:
// - Shoulder tilt: the angle of the shoulder line in the image. Reliable when the person faces the camera.
// - Head offset: how far the nose sits to one side of the shoulder midpoint. Reliable for a frontal view.
// - Spine lean: the angle of the shoulder-to-hip line from vertical, in the image plane. Needs visible hips.
// Not measured here: forward head depth, true spinal curvature, and rotation away from the camera.
// Those need depth or side-view information that a single 2D frontal camera does not provide.

const RAD_TO_DEG = 180 / Math.PI

function toPixels(landmark, frameWidth, frameHeight) {
  return { x: landmark.x * frameWidth, y: landmark.y * frameHeight }
}

// Returns null for any measurement whose landmarks are not visible.
export function computePostureMetrics(keyLandmarks, frameWidth, frameHeight) {
  const result = { shoulderWidthPx: null, shoulderTiltDegrees: null, headOffsetRatio: null, spineLeanDegrees: null }
  const visible = (name) => Boolean(keyLandmarks?.[name]?.visible)

  if (!visible('leftShoulder') || !visible('rightShoulder')) return result

  const left = toPixels(keyLandmarks.leftShoulder, frameWidth, frameHeight)
  const right = toPixels(keyLandmarks.rightShoulder, frameWidth, frameHeight)
  const dx = right.x - left.x
  const dy = right.y - left.y
  const shoulderWidthPx = Math.hypot(dx, dy)
  if (shoulderWidthPx === 0) return result

  result.shoulderWidthPx = shoulderWidthPx
  // Absolute values keep the result the same whichever shoulder the camera sees on the left.
  result.shoulderTiltDegrees = Math.atan2(Math.abs(dy), Math.abs(dx)) * RAD_TO_DEG

  const midpoint = { x: (left.x + right.x) / 2, y: (left.y + right.y) / 2 }

  if (visible('nose')) {
    const nose = toPixels(keyLandmarks.nose, frameWidth, frameHeight)
    result.headOffsetRatio = (nose.x - midpoint.x) / shoulderWidthPx
  }

  if (visible('leftHip') && visible('rightHip')) {
    const leftHip = toPixels(keyLandmarks.leftHip, frameWidth, frameHeight)
    const rightHip = toPixels(keyLandmarks.rightHip, frameWidth, frameHeight)
    const hipMid = { x: (leftHip.x + rightHip.x) / 2, y: (leftHip.y + rightHip.y) / 2 }
    result.spineLeanDegrees = Math.atan2(Math.abs(hipMid.x - midpoint.x), Math.abs(hipMid.y - midpoint.y)) * RAD_TO_DEG
  }

  return result
}
