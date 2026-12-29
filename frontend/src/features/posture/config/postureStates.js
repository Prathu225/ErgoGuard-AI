import { AlertIcon, CheckIcon } from '../../../components/icons/Icons'

export const POSTURE_STATE = {
  GOOD: 'good',
  BAD: 'bad',
}

// Presentation and feedback copy for each posture state. Colors come from existing tokens.
export const POSTURE_STATES = {
  [POSTURE_STATE.GOOD]: {
    label: 'Good posture',
    tone: 'success',
    iconTone: 'success',
    Icon: CheckIcon,
    feedback:
      'Nice work. Your spine is aligned, your head is centered, and your shoulders are level. Hold this position.',
  },
  [POSTURE_STATE.BAD]: {
    label: 'Bad posture',
    tone: 'danger',
    iconTone: 'danger',
    Icon: AlertIcon,
    feedback:
      'Forward lean detected. Sit back, relax your shoulders, and raise your screen so the top is near eye level.',
  },
}
