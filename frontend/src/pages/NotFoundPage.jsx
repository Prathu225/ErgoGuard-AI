import { Link } from 'react-router'
import ContentGrid from '../components/layout/ContentGrid'
import PageContainer from '../components/layout/PageContainer'
import PlaceholderPanel from '../components/layout/PlaceholderPanel'

export default function NotFoundPage() {
  return (
    <PageContainer>
      <ContentGrid>
        <PlaceholderPanel
          title="This page does not exist"
          description="Use the navigation to return to a page."
          className="md:col-span-2 lg:col-span-12"
        />
      </ContentGrid>
      <p className="mt-6 text-center">
        <Link
          to="/dashboard"
          className="text-ui font-semibold text-brand underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          Go to Dashboard
        </Link>
      </p>
    </PageContainer>
  )
}
