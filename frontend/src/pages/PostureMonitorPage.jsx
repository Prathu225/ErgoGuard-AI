import { useState } from 'react'
import ContentGrid from '../components/layout/ContentGrid'
import PageContainer from '../components/layout/PageContainer'
import CameraPanel from '../features/camera/components/CameraPanel'
import PoseModelPanel from '../features/pose/components/PoseModelPanel'
import { usePoseLandmarker } from '../features/pose/hooks/usePoseLandmarker'
import PostureChecklist from '../features/posture/components/PostureChecklist'
import PostureMetricsRow from '../features/posture/components/PostureMetricsRow'
import PostureSimulationControl from '../features/posture/components/PostureSimulationControl'
import PostureStatusCard from '../features/posture/components/PostureStatusCard'
import SimulationNotice from '../features/posture/components/SimulationNotice'
import { usePostureClassification } from '../features/posture/hooks/usePostureClassification'
import { usePostureSimulation } from '../features/posture/hooks/usePostureSimulation'
import { getLiveChecks, getLivePresentation } from '../features/posture/lib/livePosture'

const SOURCE = { LIVE: 'live', SIMULATED: 'simulated' }

export default function PostureMonitorPage() {
  const [source, setSource] = useState(SOURCE.LIVE)
  const simulation = usePostureSimulation()
  const classification = usePostureClassification()
  const pose = usePoseLandmarker()

  const isLive = source === SOURCE.LIVE
  const presentation = isLive ? getLivePresentation(classification.view) : simulation.presentation
  const checks = isLive ? getLiveChecks(classification.view) : simulation.snapshot.checks
  const stateKey = isLive ? presentation.stateKey : simulation.simulatedState

  return (
    <PageContainer>
      <div className="flex flex-col gap-6 lg:gap-8">
        <SimulationNotice variant={source} />

        <CameraPanel
          pose={pose}
          onLandmarks={classification.onLandmarks}
          onDetectionPhase={classification.onDetectionPhase}
          analysisEnabled={isLive}
        />

        <PoseModelPanel pose={pose} />

        <ContentGrid className="items-stretch">
          <div className="col-span-full xl:col-span-8">
            <PostureStatusCard
              presentation={presentation}
              simulatedState={stateKey}
              caption={isLive ? 'Live camera analysis' : 'Simulated state, no camera input'}
            />
          </div>
          <div className="col-span-full xl:col-span-4">
            <PostureChecklist
              checks={checks}
              caption={isLive ? 'Live result for each body area' : 'Simulated result for each body area'}
            />
          </div>
        </ContentGrid>

        <PostureMetricsRow
          source={source}
          view={isLive ? classification.view : null}
          snapshot={simulation.snapshot}
          presentation={presentation}
        />

        <PostureSimulationControl
          source={source}
          onSourceChange={setSource}
          simulatedState={simulation.simulatedState}
          onChange={simulation.setSimulatedState}
        />
      </div>
    </PageContainer>
  )
}
