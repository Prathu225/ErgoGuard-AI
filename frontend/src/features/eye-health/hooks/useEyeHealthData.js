import { useCallback, useEffect, useState } from 'react'
import { getEyeHealthSummary, getEyeStrainHistory } from '../services/eyeHealthService'

export function useEyeHealthData() {
  const [state, setState] = useState({ status: 'loading', data: null, error: null })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let cancelled = false

    Promise.all([getEyeHealthSummary(), getEyeStrainHistory()])
      .then(([summary, history]) => {
        if (!cancelled) setState({ status: 'ready', data: { summary, history }, error: null })
      })
      .catch((error) => {
        if (!cancelled) setState({ status: 'error', data: null, error })
      })

    return () => {
      cancelled = true
    }
  }, [attempt])

  const reload = useCallback(() => {
    setState({ status: 'loading', data: null, error: null })
    setAttempt((count) => count + 1)
  }, [])

  return { ...state, reload }
}
