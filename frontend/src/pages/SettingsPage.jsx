import PageContainer from '../components/layout/PageContainer'
import ErrorPanel from '../components/ui/ErrorPanel'
import SimulatedDataNotice from '../components/ui/SimulatedDataNotice'
import AboutSection from '../features/settings/components/AboutSection'
import AppearanceSection from '../features/settings/components/AppearanceSection'
import MonitoringSection from '../features/settings/components/MonitoringSection'
import NotificationsSection from '../features/settings/components/NotificationsSection'
import PrivacySection from '../features/settings/components/PrivacySection'
import ProfileSection from '../features/settings/components/ProfileSection'
import SaveBar from '../features/settings/components/SaveBar'
import SettingsSectionNav from '../features/settings/components/SettingsSectionNav'
import SettingsSkeleton from '../features/settings/components/SettingsSkeleton'
import { SETTINGS_SECTIONS } from '../features/settings/config/settingsSections'
import { useSettings } from '../features/settings/hooks/useSettings'

export default function SettingsPage() {
  const settings = useSettings()

  if (settings.status === 'loading') {
    return <PageContainer><SettingsSkeleton /></PageContainer>
  }

  if (settings.status === 'error') {
    return (
      <PageContainer>
        <ErrorPanel
          title="Settings could not load"
          message="Check that the app is running, then try again."
          onRetry={settings.reload}
        />
      </PageContainer>
    )
  }

  const { draft, errors, update } = settings

  return (
    <PageContainer>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-6 xl:grid-cols-[14rem_minmax(0,1fr)] xl:gap-8">
        <aside className="min-w-0 xl:sticky xl:top-24 xl:self-start">
          <SettingsSectionNav sections={SETTINGS_SECTIONS} />
        </aside>

        <div className="flex min-w-0 flex-col gap-6">
          <SimulatedDataNotice
            title="Settings are kept for this session"
            message="Changes stay in memory while you use the app and reset when the page reloads. Saving to the server is not connected yet."
          />

          <ProfileSection draft={draft} errors={errors} update={update} />
          <MonitoringSection draft={draft} update={update} />
          <NotificationsSection draft={draft} errors={errors} update={update} />
          <AppearanceSection draft={draft} update={update} />
          <PrivacySection draft={draft} update={update} onResetToDefaults={settings.resetToDefaults} />
          <AboutSection />

          <SaveBar
            isDirty={settings.isDirty}
            isValid={settings.isValid}
            saving={settings.saving}
            message={settings.message}
            onSave={settings.save}
            onDiscard={settings.discard}
          />
        </div>
      </div>
    </PageContainer>
  )
}
