import { KEY_LANDMARKS, OVERLAY_COLORS, POSE_CONNECTIONS } from '../config/landmarkConfig'
import { isVisible } from './landmarks'
import { computeCoverTransform, toCanvasPoint } from './overlayTransform'

const KEY_INDEXES = new Set(KEY_LANDMARKS.map((item) => item.index))

// Sizes the canvas to its displayed size, scaled for the screen's pixel density.
// Returns the 2D context set up so that drawing uses CSS pixels.
export function prepareCanvas(canvas) {
  const context = canvas.getContext('2d')
  const dpr = window.devicePixelRatio || 1
  const width = canvas.clientWidth
  const height = canvas.clientHeight
  const pixelWidth = Math.round(width * dpr)
  const pixelHeight = Math.round(height * dpr)
  if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
    canvas.width = pixelWidth
    canvas.height = pixelHeight
  }
  context.setTransform(dpr, 0, 0, dpr, 0, 0)
  return { context, width, height }
}

export function clearCanvas(canvas) {
  if (!canvas) return
  const context = canvas.getContext('2d')
  context.setTransform(1, 0, 0, 1, 0, 0)
  context.clearRect(0, 0, canvas.width, canvas.height)
}

// Draws one person's skeleton. Only landmarks the detector can see are drawn.
export function drawPose(context, pose, transform) {
  context.lineWidth = 2
  context.strokeStyle = OVERLAY_COLORS.connection
  context.beginPath()
  for (const [startIndex, endIndex] of POSE_CONNECTIONS) {
    const start = pose[startIndex]
    const end = pose[endIndex]
    if (!isVisible(start) || !isVisible(end)) continue
    const a = toCanvasPoint(transform, start)
    const b = toCanvasPoint(transform, end)
    context.moveTo(a.x, a.y)
    context.lineTo(b.x, b.y)
  }
  context.stroke()

  pose.forEach((landmark, index) => {
    if (!isVisible(landmark)) return
    const point = toCanvasPoint(transform, landmark)
    const isKey = KEY_INDEXES.has(index)
    context.beginPath()
    context.arc(point.x, point.y, isKey ? 6 : 3.5, 0, Math.PI * 2)
    context.fillStyle = isKey ? OVERLAY_COLORS.keyJoint : OVERLAY_COLORS.joint
    context.fill()
    if (isKey) {
      context.lineWidth = 2
      context.strokeStyle = OVERLAY_COLORS.joint
      context.stroke()
    }
  })
}

// Clears the overlay and, when a person is detected, draws them aligned to the displayed video.
export function drawOverlay(canvas, pose, video) {
  if (!canvas) return
  const { context, width, height } = prepareCanvas(canvas)
  context.clearRect(0, 0, width, height)
  if (!pose || !video.videoWidth) return
  const transform = computeCoverTransform({ videoWidth: video.videoWidth, videoHeight: video.videoHeight, width, height })
  drawPose(context, pose, transform)
}
