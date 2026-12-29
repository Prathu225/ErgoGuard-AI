import ContentGrid from '../components/layout/ContentGrid'
import PageContainer from '../components/layout/PageContainer'
import PlaceholderPanel from '../components/layout/PlaceholderPanel'

export default function EyeHealthPage() {
  return (
    <PageContainer>
      <ContentGrid>
        <PlaceholderPanel
          title="Eye health"
          description="Eye health content will be placed here in a later phase."
          className="md:col-span-2 lg:col-span-12"
        />
      </ContentGrid>
    </PageContainer>
  )
}
