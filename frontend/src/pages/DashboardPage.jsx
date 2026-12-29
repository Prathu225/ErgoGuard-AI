import { lazy, Suspense, useMemo } from 'react'
import ContentGrid from '../components/layout/ContentGrid'
import PageContainer from '../components/layout/PageContainer'
import { useMonitoring } from '../features/monitoring/useMonitoring'
import DashboardError from '../features/dashboard/components/DashboardError'
import DashboardSkeleton from '../features/dashboard/components/DashboardSkeleton'
import HealthSummaryGrid from '../features/dashboard/components/HealthSummaryGrid'
import LiveMonitoringPanel from '../features/dashboard/components/LiveMonitoringPanel'
import QuickTipCard from '../features/dashboard/components/QuickTipCard'
import RecentActivityList from '../features/dashboard/components/RecentActivityList'
import WeeklyAnalyticsCard from '../features/dashboard/components/WeeklyAnalyticsCard'
import WelcomeHeader from '../features/dashboard/components/WelcomeHeader'
import { useDashboardData } from '../features/dashboard/hooks/useDashboardData'
import { mergeActivity } from '../features/dashboard/lib/activity'
import { summarizeSeries, toSeries, describeSeries } from '../features/dashboard/lib/analytics'
import { CHART_COLORS } from '../features/dashboard/lib/chartTheme'
import Skeleton from '../components/ui/Skeleton'

// Recharts is loaded only when the dashboard charts are needed, keeping other pages light.
const WeeklyLineChart = lazy(() => import('../features/dashboard/components/WeeklyLineChart'))
const chartFallback = <Skeleton className="h-full w-full" />

export default function DashboardPage() {
  const { status, data, reload } = useDashboardData()
  const { events: localEvents } = useMonitoring()

  // Locally simulated monitoring events are merged with the fetched activity feed.
  const activity = useMemo(
    () => (data ? mergeActivity(data.activity.events, localEvents) : []),
    [data, localEvents],
  )

  if (status === 'loading') {
    return <PageContainer><DashboardSkeleton /></PageContainer>
  }

  if (status === 'error') {
    return <PageContainer><DashboardError onRetry={reload} /></PageContainer>
  }

  const { overview, weekly } = data
  const isMock = overview.meta.source === 'mock'

  const postureSeries = toSeries(weekly.days, weekly.postureScore)
  const eyeSeries = toSeries(weekly.days, weekly.eyeStrainIndex)
  const posture = summarizeSeries(postureSeries, 'higher')
  const eye = summarizeSeries(eyeSeries, 'lower')

  return (
    <PageContainer>
      <div className="flex flex-col gap-6 lg:gap-8">
        <WelcomeHeader
          firstName={overview.user.firstName}
          monitoredMinutes={overview.today.monitoredMinutes}
          isMock={isMock}
        />

        <HealthSummaryGrid
          summary={overview.summary}
          monitoredMinutes={overview.today.monitoredMinutes}
          sessions={overview.today.sessions}
        />

        <section aria-labelledby="live-and-tips-heading">
          <h2 id="live-and-tips-heading" className="sr-only">Live monitoring and quick tips</h2>
          <ContentGrid className="items-stretch">
            <div className="col-span-full xl:col-span-8">
              <LiveMonitoringPanel
                postureAlertsToday={overview.today.postureAlerts}
                breaksTakenToday={overview.today.breaksTaken}
              />
            </div>
            <div className="col-span-full xl:col-span-4">
              <QuickTipCard tip={overview.quickTip} />
            </div>
          </ContentGrid>
        </section>

        <section aria-labelledby="weekly-analytics-heading">
          <h2 id="weekly-analytics-heading" className="sr-only">Weekly analytics</h2>
          <ContentGrid className="items-stretch">
            <div className="col-span-full md:col-span-1 lg:col-span-6">
              <WeeklyAnalyticsCard
                title="Posture history"
                subtitle="Weekly posture score, Monday to Sunday"
                rangeLabel="This week"
                stats={[
                  { label: 'Weekly average', value: `${posture.average}%` },
                  { label: 'Best day', value: `${posture.best.label} ${posture.best.value}%` },
                ]}
              >
                <Suspense fallback={chartFallback}>
                  <WeeklyLineChart
                    data={postureSeries}
                    color={CHART_COLORS.brand}
                    seriesName="Posture score"
                    domain={[0, 100]}
                    summaryLabel={describeSeries(postureSeries, 'Posture score')}
                  />
                </Suspense>
              </WeeklyAnalyticsCard>
            </div>
            <div className="col-span-full md:col-span-1 lg:col-span-6">
              <WeeklyAnalyticsCard
                title="Eye-strain history"
                subtitle="Weekly eye-strain index, Monday to Sunday"
                rangeLabel="This week"
                stats={[
                  { label: 'Average strain', value: `${eye.average}%` },
                  { label: 'Lowest day', value: `${eye.best.label} ${eye.best.value}%` },
                ]}
              >
                <Suspense fallback={chartFallback}>
                  <WeeklyLineChart
                    data={eyeSeries}
                    color={CHART_COLORS.teal}
                    seriesName="Eye-strain index"
                    domain={[0, 100]}
                    summaryLabel={describeSeries(eyeSeries, 'Eye-strain index')}
                  />
                </Suspense>
              </WeeklyAnalyticsCard>
            </div>
          </ContentGrid>
        </section>

        <RecentActivityList events={activity} />
      </div>
    </PageContainer>
  )
}
