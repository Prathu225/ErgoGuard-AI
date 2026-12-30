import Badge from '../../../components/ui/Badge'
import Button from '../../../components/ui/Button'
import Select from '../../../components/ui/Select'
import { ShieldIcon } from '../../../components/icons/SettingsIcons'
import SettingRow from './SettingRow'
import SettingsSection from './SettingsSection'
import { RETENTION_OPTIONS } from '../config/settingsOptions'

export default function PrivacySection({ draft, update, onResetToDefaults }) {
  const { privacy } = draft

  return (
    <SettingsSection
      id="privacy"
      title="Privacy and data"
      description="Control how long history is kept and manage your data."
      icon={ShieldIcon}
    >
      <SettingRow
        id="privacy-retention"
        labelFor="privacy-retention-select"
        title="Keep history for"
        description="Older dashboard, posture, and eye-strain history is removed after this period."
      >
        <Select
          id="privacy-retention-select"
          value={privacy.historyRetentionDays}
          options={RETENTION_OPTIONS}
          onChange={(value) => update('privacy', 'historyRetentionDays', value)}
          describedBy="privacy-retention-description"
        />
      </SettingRow>

      <SettingRow
        id="privacy-export"
        title="Export my data"
        description="Download a copy of your settings and history."
      >
        <div className="flex items-center gap-3">
          <Button variant="secondary" disabled aria-describedby="privacy-export-description">Export</Button>
          <Badge tone="neutral">Not available yet</Badge>
        </div>
      </SettingRow>

      <SettingRow
        id="privacy-reset"
        title="Reset settings to defaults"
        description="Replaces every value on this page with the default. Save to keep the change."
      >
        <Button variant="secondary" onClick={onResetToDefaults} aria-describedby="privacy-reset-description">
          Reset to defaults
        </Button>
      </SettingRow>
    </SettingsSection>
  )
}
