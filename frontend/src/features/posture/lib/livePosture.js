import { AlertIcon, CheckIcon, PostureIcon } from '../../../components/icons/Icons'
import { POSTURE_THRESHOLDS } from '../config/postureThresholds'
import { UNKNOWN_REASON } from './postureClassifier'

// Copy and display values for live classification. Nothing here is simulated.

const UNKNOWN_FEEDBACK = {
  [UNKNOWN_REASON.NO_PERSON]: 'No person detected. Sit in front of the camera so your head and shoulders are in view.',
  [UNKNOWN_REASON.LANDMARKS_MISSING]:
    'Some body points needed for the check are not visible. Keep your head and shoulders in the frame.',
  [UNKNOWN_REASON.TOO_FAR]: 'You are too far from the camera to measure reliably. Move closer.',
  [UNKNOWN_REASON.NO_FRAME_SIZE]: 'The camera frame size is not available yet.',
  [UNKNOWN_REASON.CAMERA_OFF]: 'Start the camera to measure your posture.',
  [UNKNOWN_REASON.MODEL_OFF]: 'Load the pose model to start measuring your posture.',
  [UNKNOWN_REASON.WAITING]: 'Waiting for the first video frames.',
  [UNKNOWN_REASON.PENDING]: 'Checking your posture. Hold still for a moment.',
  [UNKNOWN_REASON.ERROR]: 'Landmark detection stopped. Restart the camera to try again.',
}

const UNKNOWN_SHORT = {
  [UNKNOWN_REASON.NO_PERSON]: 'No person detected',
  [UNKNOWN_REASON.LANDMARKS_MISSING]: 'Not visible in this frame',
  [UNKNOWN_REASON.TOO_FAR]: 'Too far from the camera',
  [UNKNOWN_REASON.NO_FRAME_SIZE]: 'Frame size not available',
  [UNKNOWN_REASON.CAMERA_OFF]: 'Camera is off',
  [UNKNOWN_REASON.MODEL_OFF]: 'Pose model not loaded',
  [UNKNOWN_REASON.WAITING]: 'Waiting for video',
  [UNKNOWN_REASON.PENDING]: 'Checking posture',
  [UNKNOWN_REASON.ERROR]: 'Detection stopped',
}

const BAD_FEEDBACK = {
  shoulders: 'Your shoulders are uneven. Relax them and level both shoulders.',
  head: 'Your head is off-centre from your shoulders. Bring it back over your shoulders.',
  spine: 'Your spine is leaning. Sit back and lengthen your back against the chair.',
}

const GOOD_FEEDBACK = 'Nice work. The shoulder and head measurements are within the limits. Hold this position.'

// Label, tone, icon, and feedback for the status card, from the live classification.
export function getLivePresentation(view) {
  if (view.uncertain) {
    const lastConfirmed = view.state === 'GOOD' ? 'Good posture' : 'Bad posture'
    const reasonText = (UNKNOWN_SHORT[view.detectionReason] ?? 'Not clearly detected').toLowerCase()
    return {
      stateKey: 'checking',
      label: 'Checking posture',
      tone: 'amber',
      iconTone: 'amber',
      Icon: PostureIcon,
      feedback: `Person not clearly detected (${reasonText}). Last confirmed result: ${lastConfirmed}. Holding it until a clear reading is available.`,
      pulse: true,
    }
  }
  if (view.state === 'GOOD') {
    return { stateKey: 'good', label: 'Good posture', tone: 'success', iconTone: 'success', Icon: CheckIcon, feedback: GOOD_FEEDBACK }
  }
  if (view.state === 'BAD') {
    const firstFailing = view.failing[0] ?? 'shoulders'
    return {
      stateKey: 'bad',
      label: 'Bad posture',
      tone: 'danger',
      iconTone: 'danger',
      Icon: AlertIcon,
      feedback: BAD_FEEDBACK[firstFailing],
    }
  }
  return {
    stateKey: 'unknown',
    label: 'Posture unknown',
    tone: 'neutral',
    iconTone: 'neutral',
    Icon: PostureIcon,
    feedback: UNKNOWN_FEEDBACK[view.reason] ?? UNKNOWN_FEEDBACK[UNKNOWN_REASON.WAITING],
  }
}

// Short text for a measurement that cannot be shown right now.
export function getUnavailableText(view, metricId) {
  if (metricId === 'spine' && view.metrics.spine.value === null && view.state !== 'UNKNOWN') {
    return 'Hips not visible, so spine lean is not measured'
  }
  return UNKNOWN_SHORT[view.reason] ?? 'Not visible in this frame'
}

// Badge tone and label for a checklist or metric result. onTarget: true, false, 'borderline', or null.
export function getTargetBadge(onTarget) {
  if (onTarget === true) return { tone: 'success', label: 'On target' }
  if (onTarget === false) return { tone: 'danger', label: 'Adjust' }
  if (onTarget === 'borderline') return { tone: 'amber', label: 'Borderline' }
  return { tone: 'neutral', label: 'Not measured' }
}

const toOnTarget = (status) => {
  if (status === 'good') return true
  if (status === 'bad') return false
  if (status === 'hold') return 'borderline'
  return null
}

// Checklist rows for live data. Each row carries the measured value, or a reason when it is unavailable.
export function getLiveChecks(view) {
  const { shoulders, head, spine } = view.metrics
  const { shoulderTiltDegrees, headOffsetRatio, spineLeanDegrees } = POSTURE_THRESHOLDS

  return [
    {
      id: 'spine',
      label: 'Spine',
      onTarget: toOnTarget(spine.status),
      detail:
        spine.value === null
          ? getUnavailableText(view, 'spine')
          : `Lean ${spine.value.toFixed(1)}° from vertical (limit ${spineLeanDegrees.good}°)`,
    },
    {
      id: 'head',
      label: 'Head position',
      onTarget: toOnTarget(head.status),
      detail:
        head.value === null
          ? getUnavailableText(view, 'head')
          : `Offset ${Math.round(Math.abs(head.value) * 100)}% of shoulder width (limit ${Math.round(headOffsetRatio.good * 100)}%)`,
    },
    {
      id: 'shoulders',
      label: 'Shoulders',
      onTarget: toOnTarget(shoulders.status),
      detail:
        shoulders.value === null
          ? getUnavailableText(view, 'shoulders')
          : `Tilt ${shoulders.value.toFixed(1)}° (limit ${shoulderTiltDegrees.good}°)`,
    },
  ]
}
