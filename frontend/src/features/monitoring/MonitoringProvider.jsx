import { useCallback, useMemo, useState } from 'react'
import { ACTIVITY_TYPE } from '../../config/activity'
import { MONITORING_STATUS } from '../../config/app'
import { formatMinutes } from '../../lib/formatters'
import { MonitoringContext } from './MonitoringContext'

// Simulated monitoring state. It never accesses the camera or runs any detection.
const INITIAL_STATE = { status: MONITORING_STATUS.inactive, startedAt: null, events: [] }

function createEvent(type, timestamp, description) {
  return { id: `local-${type}-${timestamp}`, type, timestamp, description }
}

function startSession(state, timestamp) {
  if (state.status === MONITORING_STATUS.active) return state
  const event = createEvent(
    ACTIVITY_TYPE.MONITORING_STARTED,
    timestamp,
    'Mock session started. No camera or detection is running.',
  )
  return { status: MONITORING_STATUS.active, startedAt: timestamp, events: [event, ...state.events] }
}

function stopSession(state, timestamp) {
  if (state.status !== MONITORING_STATUS.active) return state
  const elapsedMinutes = Math.max(
    0,
    Math.round((new Date(timestamp) - new Date(state.startedAt)) / 60_000),
  )
  const duration = elapsedMinutes < 1 ? 'less than a minute' : formatMinutes(elapsedMinutes)
  const event = createEvent(
    ACTIVITY_TYPE.MONITORING_STOPPED,
    timestamp,
    `Mock session ended after ${duration}.`,
  )
  return { status: MONITORING_STATUS.inactive, startedAt: null, events: [event, ...state.events] }
}

export default function MonitoringProvider({ children }) {
  const [state, setState] = useState(INITIAL_STATE)

  const start = useCallback(() => {
    const timestamp = new Date().toISOString()
    setState((previous) => startSession(previous, timestamp))
  }, [])

  const stop = useCallback(() => {
    const timestamp = new Date().toISOString()
    setState((previous) => stopSession(previous, timestamp))
  }, [])

  const toggle = useCallback(() => {
    const timestamp = new Date().toISOString()
    setState((previous) =>
      previous.status === MONITORING_STATUS.active
        ? stopSession(previous, timestamp)
        : startSession(previous, timestamp),
    )
  }, [])

  const value = useMemo(
    () => ({
      status: state.status,
      isActive: state.status === MONITORING_STATUS.active,
      startedAt: state.startedAt,
      events: state.events,
      start,
      stop,
      toggle,
    }),
    [state, start, stop, toggle],
  )

  return <MonitoringContext.Provider value={value}>{children}</MonitoringContext.Provider>
}
