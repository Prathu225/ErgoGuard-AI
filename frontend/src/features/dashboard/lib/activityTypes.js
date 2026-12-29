import { ACTIVITY_TYPE } from '../../../config/activity'
import { AlertIcon, CoffeeIcon, EyeIcon, PlayIcon, StopIcon } from '../../../components/icons/Icons'

// Display metadata per activity type. Tones match IconTile tones.
export const ACTIVITY_META = {
  [ACTIVITY_TYPE.POSTURE_ALERT]: { label: 'Posture alert', icon: AlertIcon, tone: 'amber' },
  [ACTIVITY_TYPE.BREAK_TAKEN]: { label: 'Break taken', icon: CoffeeIcon, tone: 'success' },
  [ACTIVITY_TYPE.EYE_STRAIN_CHECK]: { label: 'Eye-strain check', icon: EyeIcon, tone: 'teal' },
  [ACTIVITY_TYPE.MONITORING_STARTED]: { label: 'Monitoring started', icon: PlayIcon, tone: 'success' },
  [ACTIVITY_TYPE.MONITORING_STOPPED]: { label: 'Monitoring stopped', icon: StopIcon, tone: 'neutral' },
}
