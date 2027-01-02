import Select from '../../../components/ui/Select'
import Switch from '../../../components/ui/Switch'
import Badge from '../../../components/ui/Badge'
import { PostureIcon } from '../../../components/icons/Icons'
import { CameraIcon } from '../../../components/icons/SettingsIcons'
import SettingRow from './SettingRow'
import SettingsSection from './SettingsSection'
import { ALERT_DELAY_OPTIONS, SENSITIVITY_OPTIONS } from '../config/settingsOptions'

export default function MonitoringSection({ draft, update }) {
  const { monitoring } = draft

  return (
    <SettingsSection
      id="monitoring"
      title="Monitoring"
      description="How posture and eye monitoring behaves once detection is available."
      icon={PostureIcon}
    >
      <SettingRow
        id="monitoring-start-on-launch"
        title="Start monitoring when the app opens"
        description="Begin a monitoring session automatically each time you open ErgoGuard."
      >
        <Switch
          checked={monitoring.startOnLaunch}
          onChange={(value) => update('monitoring', 'startOnLaunch', value)}
          labelledBy="monitoring-start-on-launch"
          describedBy="monitoring-start-on-launch-description"
        />
      </SettingRow>

      <SettingRow
        id="monitoring-sensitivity"
        labelFor="monitoring-sensitivity-select"
        title="Posture alert sensitivity"
        description="Relaxed alerts less often. Strict alerts sooner for smaller slouches."
      >
        <Select
          id="monitoring-sensitivity-select"
          value={monitoring.postureSensitivity}
          options={SENSITIVITY_OPTIONS}
          onChange={(value) => update('monitoring', 'postureSensitivity', value)}
          describedBy="monitoring-sensitivity-description"
        />
      </SettingRow>

      <SettingRow
        id="monitoring-alert-delay"
        labelFor="monitoring-alert-delay-select"
        title="Alert delay"
        description="How long a bad posture must last before an alert appears."
      >
        <Select
          id="monitoring-alert-delay-select"
          value={monitoring.alertDelaySeconds}
          options={ALERT_DELAY_OPTIONS}
          onChange={(value) => update('monitoring', 'alertDelaySeconds', value)}
          describedBy="monitoring-alert-delay-description"
        />
      </SettingRow>

      <SettingRow
        id="monitoring-camera"
        title="Camera"
        description="The live preview on the Posture Monitor page runs only when you start it. Video is not recorded or uploaded."
      >
        <div className="flex items-center gap-3 text-ui text-body">
          <CameraIcon className="size-5 shrink-0" />
          <Badge tone="neutral">Preview only</Badge>
        </div>
      </SettingRow>
    </SettingsSection>
  )
}
