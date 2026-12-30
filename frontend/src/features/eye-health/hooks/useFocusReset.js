import { useCallback, useEffect, useState } from 'react'

// Countdown for the 20-20-20 focus reset. Time is measured against a fixed end timestamp,
// so the countdown stays accurate even when the browser throttles timers in the background.
export function useFocusReset(durationSeconds) {
  const [phase, setPhase] = useState('idle') // 'idle' | 'running' | 'complete'
  const [endsAt, setEndsAt] = useState(null)
  const [remaining, setRemaining] = useState(durationSeconds)
  const [completedCount, setCompletedCount] = useState(0)

  useEffect(() => {
    if (phase !== 'running') return undefined

    const tick = () => {
      const secondsLeft = Math.max(0, Math.ceil((endsAt - Date.now()) / 1000))
      setRemaining(secondsLeft)
      if (secondsLeft === 0) {
        setPhase('complete')
        setCompletedCount((count) => count + 1)
      }
    }

    const intervalId = setInterval(tick, 250)
    return () => clearInterval(intervalId)
  }, [phase, endsAt])

  // Starts a fresh countdown. Also used by "Restart" while a countdown is running.
  const start = useCallback(() => {
    setEndsAt(Date.now() + durationSeconds * 1000)
    setRemaining(durationSeconds)
    setPhase('running')
  }, [durationSeconds])

  const stop = useCallback(() => {
    setPhase('idle')
    setRemaining(durationSeconds)
  }, [durationSeconds])

  return { phase, remaining, completedCount, start, stop }
}
