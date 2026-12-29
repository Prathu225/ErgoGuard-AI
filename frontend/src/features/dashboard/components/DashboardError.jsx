import Button from '../../../components/ui/Button'
import Card from '../../../components/ui/Card'

export default function DashboardError({ onRetry }) {
  return (
    <Card as="div" role="alert" className="flex flex-col items-start gap-3">
      <h2 className="font-heading text-title font-bold text-ink">Dashboard could not load</h2>
      <p className="text-caption text-body">Check that the app is running, then try again.</p>
      <Button onClick={onRetry}>Try again</Button>
    </Card>
  )
}
