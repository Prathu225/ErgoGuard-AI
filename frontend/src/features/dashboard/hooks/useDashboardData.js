import { useCallback, useEffect, useState } from 'react'
import {
  getDashboardOverview,
  getRecentActivity,
  getWeeklyAnalytics,
} from '../services/dashboardService'

export function useDashboardData() {
  const [state, setState] = useState({ status: 'loading', data: null, error: null })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let cancelled = false

    Promise.all([getDashboardOverview(), getWeeklyAnalytics(), getRecentActivity()])
      .then(([overview, weekly, activity]) => {
        if (!cancelled) setState({ status: 'ready', data: { overview, weekly, activity }, error: null })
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
