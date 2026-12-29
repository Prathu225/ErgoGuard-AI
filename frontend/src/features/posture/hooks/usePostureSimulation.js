import { useState } from 'react'
import { POSTURE_STATE, POSTURE_STATES } from '../config/postureStates'
import { MOCK_POSTURE_SNAPSHOTS } from '../data/postureMock'

// Local UI state for the posture simulator. It is not connected to the camera or any detector.
export function usePostureSimulation(initialState = POSTURE_STATE.GOOD) {
  const [simulatedState, setSimulatedState] = useState(initialState)

  return {
    simulatedState,
    setSimulatedState,
    presentation: POSTURE_STATES[simulatedState],
    snapshot: MOCK_POSTURE_SNAPSHOTS[simulatedState],
  }
}
