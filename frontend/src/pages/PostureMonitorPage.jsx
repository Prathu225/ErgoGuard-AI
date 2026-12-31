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
import { usePostureSimulation } from '../features/posture/hooks/usePostureSimulation'

export default function PostureMonitorPage() {
  const { simulatedState, setSimulatedState, presentation, snapshot } = usePostureSimulation()
  const pose = usePoseLandmarker()

  return (
    <PageContainer>
      <div className="flex flex-col gap-6 lg:gap-8">
        <SimulationNotice />

        <CameraPanel pose={pose} />

        <PoseModelPanel pose={pose} />

        <ContentGrid className="items-stretch">
          <div className="col-span-full xl:col-span-8">
            <PostureStatusCard presentation={presentation} simulatedState={simulatedState} />
          </div>
          <div className="col-span-full xl:col-span-4">
            <PostureChecklist checks={snapshot.checks} />
          </div>
        </ContentGrid>

        <PostureMetricsRow snapshot={snapshot} presentation={presentation} />

        <PostureSimulationControl simulatedState={simulatedState} onChange={setSimulatedState} />
      </div>
    </PageContainer>
  )
}
