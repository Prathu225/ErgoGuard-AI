// Unit tests for the posture classifier. Run with: npm run test:posture
// These use hand-built landmark geometry to check the rules. They are test fixtures, not detection results.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { POSTURE_THRESHOLDS } from '../../src/features/posture/config/postureThresholds'
import { computePostureMetrics } from '../../src/features/posture/lib/postureMetrics'
import { classifyFrame, createPostureClassifier, rateMetric, UNKNOWN_REASON, VERDICT } from '../../src/features/posture/lib/postureClassifier'
import { getLiveChecks, getLivePresentation, getTargetBadge } from '../../src/features/posture/lib/livePosture'

const W = 640
const H = 480

// Builds keyLandmarks from pixel positions. Entries not listed are visible at the frame centre.
// A landmark is "visible" here exactly as Task 4 produces it: confident and inside the frame.
function keyLandmarks(points = {}, hidden = []) {
  const names = ['nose', 'leftEar', 'rightEar', 'leftShoulder', 'rightShoulder', 'leftHip', 'rightHip']
  return Object.fromEntries(
    names.map((name) => {
      const [px, py] = points[name] ?? [W / 2, H / 2]
      const isHidden = hidden.includes(name)
      return [name, { x: px / W, y: py / H, visibility: isHidden ? 0.1 : 0.95, visible: !isHidden }]
    }),
  )
}

// Upright, level, centred: shoulders level at y=200, nose centred, hips directly below the shoulder midpoint.
const upright = (overrides = {}) =>
  keyLandmarks({
    nose: [320, 150],
    leftShoulder: [220, 200],
    rightShoulder: [420, 200],
    leftHip: [240, 400],
    rightHip: [400, 400],
    ...overrides,
  })

const frame = (landmarks, extra = {}) => ({
  personDetected: true,
  keyLandmarks: landmarks,
  frameWidth: W,
  frameHeight: H,
  timestamp: 0,
  ...extra,
})

// ---------- Measurements ----------

test('level shoulders give a tilt of zero and a centred head gives zero offset', () => {
  const m = computePostureMetrics(upright(), W, H)
  assert.equal(m.shoulderTiltDegrees, 0)
  assert.equal(m.headOffsetRatio, 0)
  assert.ok(Math.abs(m.spineLeanDegrees) < 1e-9)
})

test('shoulder tilt is measured in pixels: a 45 degree line stays 45 degrees on a non-square frame', () => {
  // 1920 x 1080 frame. dx = 100 px and dy = 100 px. In raw normalised units the line would look like ~60.6 degrees.
  const FW = 1920
  const FH = 1080
  const norm = (px, py) => ({ x: px / FW, y: py / FH, visibility: 0.95, visible: true })
  const landmarks = { leftShoulder: norm(800, 500), rightShoulder: norm(900, 600) }
  const m = computePostureMetrics(landmarks, FW, FH)
  assert.ok(Math.abs(m.shoulderTiltDegrees - 45) < 1e-9, `expected 45, got ${m.shoulderTiltDegrees}`)
})

test('tilt does not depend on which shoulder the camera reports as left (mirror image)', () => {
  const a = computePostureMetrics(keyLandmarks({ leftShoulder: [220, 200], rightShoulder: [420, 235] }), W, H)
  const b = computePostureMetrics(keyLandmarks({ leftShoulder: [420, 235], rightShoulder: [220, 200] }), W, H)
  assert.ok(Math.abs(a.shoulderTiltDegrees - b.shoulderTiltDegrees) < 1e-9)
})

test('head offset is signed relative to the shoulder midpoint, as a share of shoulder width', () => {
  const m = computePostureMetrics(upright({ nose: [380, 150] }), W, H)
  assert.ok(Math.abs(m.headOffsetRatio - 0.3) < 1e-9)
})

test('spine lean needs both hips; without them the spine is not measured', () => {
  const withoutHips = computePostureMetrics(keyLandmarks({ leftShoulder: [220, 200], rightShoulder: [420, 200] }, ['leftHip']), W, H)
  assert.equal(withoutHips.spineLeanDegrees, null)
})

// ---------- Per-frame classification ----------

test('correct alignment classifies as GOOD', () => {
  const r = classifyFrame(frame(upright()))
  assert.equal(r.verdict, VERDICT.GOOD)
  assert.deepEqual(r.failing, [])
})

test('tilted shoulders beyond the bad limit classify as BAD and name the shoulders', () => {
  const r = classifyFrame(frame(upright({ rightShoulder: [420, 245] })))
  assert.equal(r.verdict, VERDICT.BAD)
  assert.deepEqual(r.failing, ['shoulders'])
})

test('head pushed off the shoulder midpoint classifies as BAD and names the head', () => {
  const r = classifyFrame(frame(upright({ nose: [400, 150] })))
  assert.equal(r.verdict, VERDICT.BAD)
  assert.deepEqual(r.failing, ['head'])
})

test('spine leaning beyond the bad limit classifies as BAD and names the spine', () => {
  const r = classifyFrame(frame(upright({ leftHip: [334, 400], rightHip: [414, 400] })))
  assert.equal(r.verdict, VERDICT.BAD)
  assert.deepEqual(r.failing, ['spine'])
})

// ---------- Unknown states ----------

test('no person detected gives UNKNOWN with the no-person reason', () => {
  const r = classifyFrame({ ...frame(upright()), personDetected: false, keyLandmarks: null })
  assert.equal(r.verdict, VERDICT.UNKNOWN)
  assert.equal(r.reason, UNKNOWN_REASON.NO_PERSON)
})

test('missing required landmark gives UNKNOWN and lists it', () => {
  const r = classifyFrame(frame(keyLandmarks({}, ['nose'])))
  assert.equal(r.verdict, VERDICT.UNKNOWN)
  assert.equal(r.reason, UNKNOWN_REASON.LANDMARKS_MISSING)
  assert.deepEqual(r.missing, ['nose'])
})

test('low visibility counts as not visible and gives UNKNOWN', () => {
  const landmarks = upright()
  landmarks.rightShoulder = { ...landmarks.rightShoulder, visibility: 0.3, visible: false }
  const r = classifyFrame(frame(landmarks))
  assert.equal(r.verdict, VERDICT.UNKNOWN)
  assert.deepEqual(r.missing, ['rightShoulder'])
})

test('person too far from the camera gives UNKNOWN rather than a guess', () => {
  const r = classifyFrame(frame(keyLandmarks({ leftShoulder: [300, 200], rightShoulder: [310, 200] })))
  assert.equal(r.verdict, VERDICT.UNKNOWN)
  assert.equal(r.reason, UNKNOWN_REASON.TOO_FAR)
})

test('missing frame size gives UNKNOWN', () => {
  const r = classifyFrame({ ...frame(upright()), frameWidth: 0 })
  assert.equal(r.reason, UNKNOWN_REASON.NO_FRAME_SIZE)
})

// ---------- Boundaries ----------

test('boundary: shoulder tilt exactly at the good limit is GOOD, and exactly at the bad limit is BAD', () => {
  const { good, bad } = POSTURE_THRESHOLDS.shoulderTiltDegrees
  assert.equal(rateMetric(good, { good, bad }), 'good')
  assert.equal(rateMetric(bad, { good, bad }), 'bad')
  assert.equal(rateMetric(good + 0.0001, { good, bad }), 'hold')
  assert.equal(rateMetric(bad - 0.0001, { good, bad }), 'hold')
})

test('boundary: head offset uses the absolute value, so left and right offsets are treated alike', () => {
  const { good, bad } = POSTURE_THRESHOLDS.headOffsetRatio
  assert.equal(rateMetric(-good, { good, bad }, { absolute: true }), 'good')
  assert.equal(rateMetric(-bad, { good, bad }, { absolute: true }), 'bad')
})

test('a reading between the good and bad limits is HOLD, not GOOD and not BAD', () => {
  // Tilt ~7 degrees: above the good limit of 5 and below the bad limit of 10.
  const r = classifyFrame(frame(upright({ rightShoulder: [420, 225] })))
  assert.equal(r.verdict, VERDICT.HOLD)
})

// ---------- Stability across consecutive frames ----------

const bad = () => frame(upright({ rightShoulder: [420, 245] }), { timestamp: 0 })
const good = () => frame(upright(), { timestamp: 0 })
const hold = () => frame(upright({ rightShoulder: [420, 225] }), { timestamp: 0 })
const unknown = () => frame(keyLandmarks({}, ['nose']), { timestamp: 0 })

function feed(classifier, frames, start = 0) {
  let t = start
  for (const f of frames) {
    classifier.update({ ...f, timestamp: t })
    t += 100
  }
  return t
}

test('the state stays UNKNOWN until the first confirmed verdict', () => {
  const c = createPostureClassifier()
  feed(c, Array.from({ length: 4 }, good))
  assert.equal(c.snapshot().state, VERDICT.UNKNOWN)
  feed(c, [good()], 400)
  assert.equal(c.snapshot().state, VERDICT.GOOD)
})

test('BAD is confirmed on exactly confirmFrames consecutive frames', () => {
  const n = POSTURE_THRESHOLDS.confirmFrames
  const c = createPostureClassifier()
  feed(c, Array.from({ length: n }, good))
  feed(c, Array.from({ length: n - 1 }, bad), 1000)
  assert.equal(c.snapshot().state, VERDICT.GOOD, 'not yet switched one frame early')
  feed(c, [bad()], 1000 + (n - 1) * 100)
  assert.equal(c.snapshot().state, VERDICT.BAD)
})

test('one bad frame among good frames does not switch the state', () => {
  const c = createPostureClassifier()
  feed(c, Array.from({ length: 5 }, good))
  feed(c, [bad(), good(), good(), good()], 1000)
  assert.equal(c.snapshot().state, VERDICT.GOOD)
})

test('alternating good and bad frames never switch the state (no flicker)', () => {
  const c = createPostureClassifier()
  feed(c, Array.from({ length: 5 }, good))
  const sequence = Array.from({ length: 40 }, (_, i) => (i % 2 === 0 ? bad() : good()))
  const states = new Set()
  let t = 1000
  for (const f of sequence) {
    c.update({ ...f, timestamp: t })
    states.add(c.snapshot().state)
    t += 100
  }
  assert.deepEqual([...states], [VERDICT.GOOD])
})

test('a HOLD frame breaks a pending change, so the streak must restart', () => {
  const c = createPostureClassifier()
  feed(c, Array.from({ length: 5 }, good))
  feed(c, [bad(), bad(), hold(), bad(), bad()], 1000)
  assert.equal(c.snapshot().state, VERDICT.GOOD)
})

test('leaving the person out of view needs unknownConfirmFrames, so brief gaps do not flicker', () => {
  const n = POSTURE_THRESHOLDS.unknownConfirmFrames
  const c = createPostureClassifier()
  feed(c, Array.from({ length: 5 }, good))
  feed(c, Array.from({ length: n - 1 }, unknown), 1000)
  assert.equal(c.snapshot().state, VERDICT.GOOD)
  feed(c, [unknown()], 1000 + (n - 1) * 100)
  assert.equal(c.snapshot().state, VERDICT.UNKNOWN)
  assert.equal(c.snapshot().reason, UNKNOWN_REASON.LANDMARKS_MISSING)
})

test('while a change is still being confirmed, the UNKNOWN state explains that it is checking', () => {
  const c = createPostureClassifier()
  feed(c, Array.from({ length: 3 }, good))
  assert.equal(c.snapshot().state, VERDICT.UNKNOWN)
  assert.equal(c.snapshot().reason, UNKNOWN_REASON.PENDING)
})

test('the UNKNOWN reason follows the latest frame, not the last confirmed change', () => {
  const c = createPostureClassifier()
  c.reset(UNKNOWN_REASON.WAITING)
  feed(c, Array.from({ length: 3 }, unknown), 0)
  assert.equal(c.snapshot().reason, UNKNOWN_REASON.LANDMARKS_MISSING)
})

test('reset clears the state and the duration, and records the reason', () => {
  const c = createPostureClassifier()
  feed(c, Array.from({ length: 5 }, good))
  c.reset(UNKNOWN_REASON.CAMERA_OFF)
  const s = c.snapshot()
  assert.equal(s.state, VERDICT.UNKNOWN)
  assert.equal(s.reason, UNKNOWN_REASON.CAMERA_OFF)
  assert.equal(s.durationSeconds, null)
})

test('duration in the current state is measured from the frame that confirmed it', () => {
  const c = createPostureClassifier()
  feed(c, Array.from({ length: 5 }, good)) // confirmed on the 5th frame, timestamp 400
  c.update({ ...good(), timestamp: 10400 })
  assert.equal(c.snapshot().durationSeconds, 10)
})

test('custom thresholds change the outcome: confirmFrames of 1 switches immediately', () => {
  const c = createPostureClassifier({ ...POSTURE_THRESHOLDS, confirmFrames: 1 })
  c.update({ ...good(), timestamp: 0 })
  assert.equal(c.snapshot().state, VERDICT.GOOD)
})

// ---------- Live presentation data ----------

test('unknown measurements are shown as Not measured, never as zero', () => {
  const c = createPostureClassifier()
  c.update({ ...frame(keyLandmarks({}, ['nose'])), timestamp: 0 })
  const checks = getLiveChecks({ ...c.snapshot(), metrics: c.snapshot().metrics })
  const head = checks.find((row) => row.id === 'head')
  assert.equal(head.onTarget, null)
  assert.equal(getTargetBadge(head.onTarget).label, 'Not measured')
})

test('a borderline measurement is labelled Borderline, not On target', () => {
  const c = createPostureClassifier()
  c.update({ ...hold(), timestamp: 0 })
  const shoulders = getLiveChecks(c.snapshot()).find((row) => row.id === 'shoulders')
  assert.equal(shoulders.onTarget, 'borderline')
  assert.equal(getTargetBadge(shoulders.onTarget).label, 'Borderline')
})

// ---------- Detection uncertainty: a confirmed state is not the same as the current frame ----------

test('a brief loss of the person keeps the last confirmed state but flags it as uncertain', () => {
  const c = createPostureClassifier()
  feed(c, Array.from({ length: 5 }, good))
  feed(c, Array.from({ length: 3 }, unknown), 1000)
  const s = c.snapshot()
  assert.equal(s.state, VERDICT.GOOD, 'the last confirmed state is preserved')
  assert.equal(s.uncertain, true, 'the current frame does not support it')
  assert.equal(s.detectionReason, UNKNOWN_REASON.LANDMARKS_MISSING)
})

test('the classifier is not reset on each missing frame: duration keeps counting through a brief loss', () => {
  const c = createPostureClassifier()
  feed(c, Array.from({ length: 5 }, good)) // confirmed at timestamp 400
  feed(c, Array.from({ length: 3 }, unknown), 1000) // frames at 1000, 1100, 1200
  assert.notEqual(c.snapshot().durationSeconds, null)
  assert.ok(Math.abs(c.snapshot().durationSeconds - 0.8) < 1e-9, `expected 0.8, got ${c.snapshot().durationSeconds}`)
})

test('uncertainty clears when the person returns, without any state change being needed', () => {
  const c = createPostureClassifier()
  feed(c, Array.from({ length: 5 }, good))
  feed(c, Array.from({ length: 3 }, unknown), 1000)
  feed(c, [good()], 1300)
  const s = c.snapshot()
  assert.equal(s.state, VERDICT.GOOD)
  assert.equal(s.uncertain, false)
})

test('a sustained loss switches to UNKNOWN after unknownConfirmFrames, and is no longer flagged as uncertain', () => {
  const n = POSTURE_THRESHOLDS.unknownConfirmFrames
  const c = createPostureClassifier()
  feed(c, Array.from({ length: 5 }, good))
  feed(c, Array.from({ length: n }, unknown), 1000)
  const s = c.snapshot()
  assert.equal(s.state, VERDICT.UNKNOWN)
  assert.equal(s.uncertain, false)
  assert.equal(s.reason, UNKNOWN_REASON.LANDMARKS_MISSING)
})

test('a measured HOLD frame is not treated as lost detection', () => {
  const c = createPostureClassifier()
  feed(c, Array.from({ length: 5 }, good))
  feed(c, [hold()], 1000)
  assert.equal(c.snapshot().uncertain, false)
})

test('presentation: an uncertain GOOD reads as checking, and names the last confirmed result', () => {
  const c = createPostureClassifier()
  feed(c, Array.from({ length: 5 }, good))
  feed(c, [unknown()], 1000)
  const p = getLivePresentation(c.snapshot())
  assert.equal(p.label, 'Checking posture')
  assert.equal(p.stateKey, 'checking')
  assert.ok(p.feedback.includes('Person not clearly detected'))
  assert.ok(p.feedback.includes('Last confirmed result: Good posture'))
  assert.notEqual(p.label, 'Good posture', 'the confirmed state must not be presented as current')
})

test('presentation: a confirmed GOOD with a current measurement still reads as Good posture', () => {
  const c = createPostureClassifier()
  feed(c, Array.from({ length: 5 }, good))
  assert.equal(getLivePresentation(c.snapshot()).label, 'Good posture')
})

test('presentation: a pending change with no confirmed state reads as posture unknown', () => {
  const c = createPostureClassifier()
  feed(c, Array.from({ length: 3 }, good))
  const p = getLivePresentation(c.snapshot())
  assert.equal(p.label, 'Posture unknown')
  assert.equal(p.stateKey, 'unknown')
})
