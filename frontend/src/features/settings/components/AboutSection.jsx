import Badge from '../../../components/ui/Badge'
import { InfoIcon } from '../../../components/icons/SettingsIcons'
import SettingsSection from './SettingsSection'
import { APP_INFO } from '../data/settingsMock'

// Read-only facts about the app and the current state of its features.
const ROWS = [
  { label: 'Application', value: APP_INFO.name },
  { label: 'Version', value: APP_INFO.version },
  { label: 'Build', value: APP_INFO.build },
]

export default function AboutSection() {
  return (
    <SettingsSection
      id="about"
      title="About"
      description="Version details and the status of features in this build."
      icon={InfoIcon}
    >
      <dl className="divide-y divide-line">
        {ROWS.map((row) => (
          <div key={row.label} className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0">
            <dt className="text-caption text-body">{row.label}</dt>
            <dd className="text-ui font-semibold text-ink">{row.value}</dd>
          </div>
        ))}
        <div className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0">
          <dt className="text-caption text-body">Dashboard and charts</dt>
          <dd><Badge tone="amber">Mock data</Badge></dd>
        </div>
        <div className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0">
          <dt className="text-caption text-body">Posture and eye detection</dt>
          <dd><Badge tone="amber">Not implemented yet</Badge></dd>
        </div>
      </dl>
    </SettingsSection>
  )
}
