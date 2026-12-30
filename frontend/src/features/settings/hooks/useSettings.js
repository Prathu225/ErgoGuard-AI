import { useCallback, useEffect, useMemo, useState } from 'react'
import { DEFAULT_SETTINGS } from '../data/settingsMock'
import { getSettings, saveSettings } from '../services/settingsService'
import { hasErrors, validateSettings } from '../lib/settingsValidation'

// Holds the saved settings, an editable draft, and the save state for the Settings page.
export function useSettings() {
  const [state, setState] = useState({
    status: 'loading',
    saved: null,
    draft: null,
    saving: false,
    message: null,
    attempt: 0,
  })

  useEffect(() => {
    let cancelled = false

    getSettings()
      .then((settings) => {
        if (!cancelled) setState((previous) => ({ ...previous, status: 'ready', saved: settings, draft: settings }))
      })
      .catch(() => {
        if (!cancelled) setState((previous) => ({ ...previous, status: 'error' }))
      })

    return () => {
      cancelled = true
    }
  }, [state.attempt])

  const isDirty = useMemo(
    () => state.draft !== null && JSON.stringify(state.draft) !== JSON.stringify(state.saved),
    [state.draft, state.saved],
  )

  const errors = useMemo(() => (state.draft ? validateSettings(state.draft) : {}), [state.draft])

  const update = useCallback((section, field, value) => {
    setState((previous) => ({
      ...previous,
      message: null,
      draft: { ...previous.draft, [section]: { ...previous.draft[section], [field]: value } },
    }))
  }, [])

  const save = useCallback(async () => {
    if (!state.draft || hasErrors(validateSettings(state.draft))) return
    const submitted = state.draft
    setState((previous) => ({ ...previous, saving: true, message: null }))
    try {
      const saved = await saveSettings(submitted)
      setState((previous) => ({
        ...previous,
        saving: false,
        saved,
        draft: previous.draft === submitted ? saved : previous.draft,
        message: 'Settings saved for this session.',
      }))
    } catch {
      setState((previous) => ({
        ...previous,
        saving: false,
        message: 'Settings could not be saved. Try again.',
      }))
    }
  }, [state.draft])

  const discard = useCallback(() => {
    setState((previous) => ({ ...previous, message: null, draft: previous.saved }))
  }, [])

  const resetToDefaults = useCallback(() => {
    setState((previous) => ({
      ...previous,
      message: null,
      draft: structuredClone(DEFAULT_SETTINGS),
    }))
  }, [])

  const reload = useCallback(() => {
    setState((previous) => ({ ...previous, status: 'loading', attempt: previous.attempt + 1 }))
  }, [])

  return {
    status: state.status,
    draft: state.draft,
    errors,
    isDirty,
    isValid: !hasErrors(errors),
    saving: state.saving,
    message: state.message,
    update,
    save,
    discard,
    resetToDefaults,
    reload,
  }
}
