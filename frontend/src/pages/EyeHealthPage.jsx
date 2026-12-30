import { useMemo } from 'react'
import ContentGrid from '../components/layout/ContentGrid'
import PageContainer from '../components/layout/PageContainer'
import ErrorPanel from '../components/ui/ErrorPanel'
import SimulatedDataNotice from '../components/ui/SimulatedDataNotice'
import BlinkRateCard from '../features/eye-health/components/BlinkRateCard'
import ComplianceCard from '../features/eye-health/components/ComplianceCard'
import EyeHealthSkeleton from '../features/eye-health/components/EyeHealthSkeleton'
import FocusResetCard from '../features/eye-health/components/FocusResetCard'
import GlareContrastCard from '../features/eye-health/components/GlareContrastCard'
import StrainHistoryCard from '../features/eye-health/components/StrainHistoryCard'
import StrainIndexCard from '../features/eye-health/components/StrainIndexCard'
import { useEyeHealthData } from '../features/eye-health/hooks/useEyeHealthData'
import { summarizeHistory, toHistoryPoints } from '../features/eye-health/lib/historyChart'

export default function EyeHealthPage() {
  const { status, data, reload } = useEyeHealthData()

  const history = useMemo(() => {
    if (!data) return null
    const points = toHistoryPoints(data.history.history)
    return { points, ...summarizeHistory(points) }
  }, [data])

  if (status === 'loading') {
    return <PageContainer><EyeHealthSkeleton /></PageContainer>
  }

  if (status === 'error') {
    return (
      <PageContainer>
        <ErrorPanel
          title="Eye health data could not load"
          message="Check that the app is running, then try again."
          onRetry={reload}
        />
      </PageContainer>
    )
  }

  const { summary } = data

  return (
    <PageContainer>
      <div className="flex flex-col gap-6 lg:gap-8">
        <SimulatedDataNotice
          title="Simulated eye health data"
          message="Figures on this page are mock data for UI testing. Camera-based eye detection is not implemented yet, and the camera is not accessed."
        />

        <ContentGrid className="items-stretch">
          <div className="col-span-full md:col-span-1 lg:col-span-4">
            <StrainIndexCard strainIndex={summary.strainIndex} />
          </div>
          <div className="col-span-full md:col-span-1 lg:col-span-4">
            <BlinkRateCard ratePerMinute={summary.blinkRatePerMinute} />
          </div>
          <div className="col-span-full md:col-span-2 lg:col-span-4">
            <ComplianceCard
              completed={summary.twentyTwentyTwenty.completed}
              target={summary.twentyTwentyTwenty.target}
            />
          </div>
        </ContentGrid>

        <ContentGrid className="items-stretch">
          <div className="col-span-full md:col-span-2 lg:col-span-8">
            <StrainHistoryCard points={history.points} average={history.average} peak={history.peak} />
          </div>
          <div className="col-span-full md:col-span-2 lg:col-span-4">
            <FocusResetCard />
          </div>
        </ContentGrid>

        <ContentGrid>
          <div className="col-span-full">
            <GlareContrastCard glare={summary.glare} contrast={summary.contrast} />
          </div>
        </ContentGrid>
      </div>
    </PageContainer>
  )
}
