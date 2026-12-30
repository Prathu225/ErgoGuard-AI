import { useSyncExternalStore } from 'react'
import { getSettingsSnapshot, subscribeToSettings } from '../services/settingsService'

// Profile details from the saved settings. Components outside the Settings page (such as the
// top bar) use this, so they update only after a successful save, not while the user is typing.
export function useProfile() {
  const settings = useSyncExternalStore(subscribeToSettings, getSettingsSnapshot, getSettingsSnapshot)
  return settings.profile
}
