import { POSTURE_THRESHOLDS } from '../config/postureThresholds'
import { computePostureMetrics } from './postureMetrics'

export const VERDICT = { GOOD: 'GOOD', BAD: 'BAD', UNKNOWN: 'UNKNOWN', HOLD: 'HOLD' }
export const UNKNOWN_REASON = {
  NO_PERSON: 'no-person',
  LANDMARKS_MISSING: 'landmarks-missing',
  TOO_FAR: 'too-far',
  NO_FRAME_SIZE: 'no-frame-size',
  PENDING: 'pending', // a GOOD or BAD reading is being confirmed
  CAMERA_OFF: 'camera-off',
  MODEL_OFF: 'model-off',
  WAITING: 'waiting',
  ERROR: 'error',
}

const emptyMetrics = () => ({
  shoulders: { value: null, status: null },
  head: { value: null, status: null },
  spine: { value: null, status: null },
})

// 'good', 'bad', 'hold', or null when the reading is not available.
// Boundary values count as the better side: exactly at "good" is good, exactly at "bad" is bad.
export function rateMetric(value, limits, { absolute = false } = {}) {
  if (value === null || value === undefined) return null
  const magnitude = absolute ? Math.abs(value) : value
  if (magnitude <= limits.good) return 'good'
  if (magnitude >= limits.bad) return 'bad'
  return 'hold'
}

// Classifies one frame with no memory. Smoothing is applied separately by createPostureClassifier.
export function classifyFrame(frame, thresholds = POSTURE_THRESHOLDS) {
  const base = (verdict, reason, extra = {}) => ({
    verdict,
    reason,
    missing: [],
    failing: [],
    metrics: emptyMetrics(),
    ...extra,
  })

  if (!frame || !frame.personDetected || !frame.keyLandmarks) {
    return base(VERDICT.UNKNOWN, UNKNOWN_REASON.NO_PERSON)
  }
  if (!(frame.frameWidth > 0 && frame.frameHeight > 0)) {
    return base(VERDICT.UNKNOWN, UNKNOWN_REASON.NO_FRAME_SIZE)
  }

  const missing = thresholds.requiredLandmarks.filter((name) => !frame.keyLandmarks[name]?.visible)
  if (missing.length > 0) {
    return base(VERDICT.UNKNOWN, UNKNOWN_REASON.LANDMARKS_MISSING, { missing })
  }

  const measured = computePostureMetrics(frame.keyLandmarks, frame.frameWidth, frame.frameHeight)
  if (measured.shoulderWidthPx / frame.frameWidth < thresholds.minShoulderWidthRatio) {
    return base(VERDICT.UNKNOWN, UNKNOWN_REASON.TOO_FAR)
  }

  const metrics = {
    shoulders: {
      value: measured.shoulderTiltDegrees,
      status: rateMetric(measured.shoulderTiltDegrees, thresholds.shoulderTiltDegrees),
    },
    head: {
      value: measured.headOffsetRatio,
      status: rateMetric(measured.headOffsetRatio, thresholds.headOffsetRatio, { absolute: true }),
    },
    spine: {
      value: measured.spineLeanDegrees,
      status: rateMetric(measured.spineLeanDegrees, thresholds.spineLeanDegrees),
    },
  }

  const failing = Object.keys(metrics).filter((id) => metrics[id].status === 'bad')
  const required = [metrics.shoulders.status, metrics.head.status]
  const spineOk = metrics.spine.status === null || metrics.spine.status === 'good'

  let verdict = VERDICT.HOLD
  if (failing.length > 0) verdict = VERDICT.BAD
  else if (required.every((status) => status === 'good') && spineOk) verdict = VERDICT.GOOD

  return { verdict, reason: null, missing: [], failing, metrics }
}

// Stateful classifier. A state changes only after enough consecutive frames agree:
// - GOOD or BAD needs thresholds.confirmFrames frames in a row.
// - UNKNOWN needs thresholds.unknownConfirmFrames frames in a row, so a brief loss of the person does not flicker.
// A HOLD frame, or a frame that agrees with the current state, breaks any pending change.
export function createPostureClassifier(thresholds = POSTURE_THRESHOLDS) {
  let state = VERDICT.UNKNOWN
  let unknownReason = UNKNOWN_REASON.WAITING
  let candidate = null
  let streak = 0
  let stateSince = null
  let latest = { verdict: VERDICT.UNKNOWN, reason: UNKNOWN_REASON.WAITING, missing: [], failing: [], metrics: emptyMetrics() }
  let latestTimestamp = null

  const framesNeeded = (verdict) =>
    verdict === VERDICT.UNKNOWN ? thresholds.unknownConfirmFrames : thresholds.confirmFrames

  return {
    update(frame) {
      const raw = classifyFrame(frame, thresholds)
      latest = raw
      if (frame?.timestamp !== undefined) latestTimestamp = frame.timestamp

      let changed = false
      if (raw.verdict === VERDICT.HOLD || raw.verdict === state) {
        candidate = null
        streak = 0
      } else {
        streak = raw.verdict === candidate ? streak + 1 : 1
        candidate = raw.verdict
        if (streak >= framesNeeded(raw.verdict)) {
          state = raw.verdict
          if (state === VERDICT.UNKNOWN) unknownReason = raw.reason
          stateSince = frame?.timestamp ?? null
          candidate = null
          streak = 0
          changed = true
        }
      }
      return { changed }
    },

    // Clears the state, for example when the camera or the pose model stops.
    reset(reason = UNKNOWN_REASON.WAITING) {
      state = VERDICT.UNKNOWN
      unknownReason = reason
      candidate = null
      streak = 0
      stateSince = null
      latestTimestamp = null
      latest = { verdict: VERDICT.UNKNOWN, reason, missing: [], failing: [], metrics: emptyMetrics() }
    },

    snapshot() {
      const durationSeconds =
        stateSince !== null && latestTimestamp !== null ? Math.max(0, (latestTimestamp - stateSince) / 1000) : null
      // While the state is UNKNOWN, explain the latest frame, not the last confirmed change.
      let reason = null
      if (state === VERDICT.UNKNOWN) {
        if (latest.verdict === VERDICT.UNKNOWN) reason = latest.reason
        else if (latest.verdict === VERDICT.HOLD || latest.verdict === VERDICT.GOOD || latest.verdict === VERDICT.BAD) {
          reason = UNKNOWN_REASON.PENDING
        } else reason = unknownReason
      }
      // The last confirmed state is kept while the latest frame cannot be classified.
      // `uncertain` tells the UI that the confirmed state is not backed by the current frame.
      const uncertain = state !== VERDICT.UNKNOWN && latest.verdict === VERDICT.UNKNOWN
      return {
        state,
        reason,
        uncertain,
        detectionReason: latest.verdict === VERDICT.UNKNOWN ? latest.reason : null,
        missing: latest.missing,
        failing: latest.failing,
        metrics: latest.metrics,
        rawVerdict: latest.verdict,
        durationSeconds,
      }
    },
  }
}
