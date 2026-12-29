import ContentGrid from '../components/layout/ContentGrid'
import PageContainer from '../components/layout/PageContainer'
import PlaceholderPanel from '../components/layout/PlaceholderPanel'

export default function DashboardPage() {
  return (
    <PageContainer>
      <ContentGrid>
        <PlaceholderPanel
          title="Summary metrics"
          description="Dashboard cards will be placed here."
          className="md:col-span-2 lg:col-span-12"
        />
        <PlaceholderPanel
          title="Trend chart"
          description="Charts will be placed here."
          className="md:col-span-2 lg:col-span-8"
        />
        <PlaceholderPanel
          title="Live status"
          description="Status panels will be placed here."
          className="lg:col-span-4"
        />
      </ContentGrid>
    </PageContainer>
  )
}
