import Select from '../../../components/ui/Select'
import { PaletteIcon } from '../../../components/icons/SettingsIcons'
import SettingRow from './SettingRow'
import SettingsSection from './SettingsSection'
import { DISTANCE_UNIT_OPTIONS, LANGUAGE_OPTIONS, THEME_OPTIONS } from '../config/settingsOptions'

export default function AppearanceSection({ draft, update }) {
  const { appearance } = draft

  return (
    <SettingsSection
      id="appearance"
      title="Appearance and units"
      description="How the app looks and which units it uses."
      icon={PaletteIcon}
    >
      <SettingRow
        id="appearance-theme"
        labelFor="appearance-theme-select"
        title="Theme"
        description="Light mode is the only option in this phase."
      >
        <Select
          id="appearance-theme-select"
          value={appearance.theme}
          options={THEME_OPTIONS}
          disabled
          onChange={(value) => update('appearance', 'theme', value)}
          describedBy="appearance-theme-description"
        />
      </SettingRow>

      <SettingRow
        id="appearance-language"
        labelFor="appearance-language-select"
        title="Language"
        description="More languages will be added in a later phase."
      >
        <Select
          id="appearance-language-select"
          value={appearance.language}
          options={LANGUAGE_OPTIONS}
          onChange={(value) => update('appearance', 'language', value)}
          describedBy="appearance-language-description"
        />
      </SettingRow>

      <SettingRow
        id="appearance-distance-unit"
        labelFor="appearance-distance-unit-select"
        title="Screen distance units"
        description="Used when the app suggests how far your eyes should be from the screen."
      >
        <Select
          id="appearance-distance-unit-select"
          value={appearance.distanceUnit}
          options={DISTANCE_UNIT_OPTIONS}
          onChange={(value) => update('appearance', 'distanceUnit', value)}
          describedBy="appearance-distance-unit-description"
        />
      </SettingRow>
    </SettingsSection>
  )
}
