import Select from '../../../components/ui/Select'
import Switch from '../../../components/ui/Switch'
import TextField from '../../../components/ui/TextField'
import { BellIcon } from '../../../components/icons/SettingsIcons'
import SettingRow from './SettingRow'
import SettingsSection from './SettingsSection'
import { BREAK_DURATION_OPTIONS, BREAK_INTERVAL_OPTIONS } from '../config/settingsOptions'

export default function NotificationsSection({ draft, errors, update }) {
  const { notifications } = draft
  const breaksOn = notifications.breakRemindersEnabled

  return (
    <SettingsSection
      id="notifications"
      title="Notifications"
      description="Break reminders and alerts. Quiet hours pause everything except reminders you start yourself."
      icon={BellIcon}
    >
      <SettingRow
        id="notifications-break-reminders"
        title="Break reminders"
        description="Remind me to stand up and rest my eyes during the day."
      >
        <Switch
          checked={breaksOn}
          onChange={(value) => update('notifications', 'breakRemindersEnabled', value)}
          labelledBy="notifications-break-reminders"
          describedBy="notifications-break-reminders-description"
        />
      </SettingRow>

      <SettingRow
        id="notifications-break-interval"
        labelFor="notifications-break-interval-select"
        title="Break interval"
        description="How often a break reminder appears."
      >
        <Select
          id="notifications-break-interval-select"
          value={notifications.breakIntervalMinutes}
          options={BREAK_INTERVAL_OPTIONS}
          disabled={!breaksOn}
          onChange={(value) => update('notifications', 'breakIntervalMinutes', value)}
          describedBy="notifications-break-interval-description"
        />
      </SettingRow>

      <SettingRow
        id="notifications-break-duration"
        labelFor="notifications-break-duration-select"
        title="Break length"
        description="How long each break suggestion lasts."
      >
        <Select
          id="notifications-break-duration-select"
          value={notifications.breakDurationMinutes}
          options={BREAK_DURATION_OPTIONS}
          disabled={!breaksOn}
          onChange={(value) => update('notifications', 'breakDurationMinutes', value)}
          describedBy="notifications-break-duration-description"
        />
      </SettingRow>

      <SettingRow
        id="notifications-posture-alerts"
        title="Posture alerts"
        description="Show a message when sustained bad posture is detected."
      >
        <Switch
          checked={notifications.postureAlertsEnabled}
          onChange={(value) => update('notifications', 'postureAlertsEnabled', value)}
          labelledBy="notifications-posture-alerts"
          describedBy="notifications-posture-alerts-description"
        />
      </SettingRow>

      <SettingRow
        id="notifications-eye-strain-alerts"
        title="Eye-strain alerts"
        description="Show a message when the eye strain index rises above the moderate level."
      >
        <Switch
          checked={notifications.eyeStrainAlertsEnabled}
          onChange={(value) => update('notifications', 'eyeStrainAlertsEnabled', value)}
          labelledBy="notifications-eye-strain-alerts"
          describedBy="notifications-eye-strain-alerts-description"
        />
      </SettingRow>

      <SettingRow
        id="notifications-quiet-hours"
        title="Quiet hours"
        description="Pause posture and eye-strain alerts during the hours you choose."
      >
        <Switch
          checked={notifications.quietHoursEnabled}
          onChange={(value) => update('notifications', 'quietHoursEnabled', value)}
          labelledBy="notifications-quiet-hours"
          describedBy="notifications-quiet-hours-description"
        />
      </SettingRow>

      {notifications.quietHoursEnabled && (
        <div className="grid gap-5 py-5 sm:grid-cols-2">
          <TextField
            id="notifications-quiet-start"
            label="Quiet hours start"
            type="time"
            value={notifications.quietHoursStart}
            onChange={(value) => update('notifications', 'quietHoursStart', value)}
            error={errors['notifications.quietHoursStart']}
          />
          <TextField
            id="notifications-quiet-end"
            label="Quiet hours end"
            type="time"
            value={notifications.quietHoursEnd}
            onChange={(value) => update('notifications', 'quietHoursEnd', value)}
            error={errors['notifications.quietHoursEnd']}
          />
        </div>
      )}
    </SettingsSection>
  )
}
