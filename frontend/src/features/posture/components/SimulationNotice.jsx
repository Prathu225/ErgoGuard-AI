import Badge from '../../../components/ui/Badge'
import Card from '../../../components/ui/Card'

// Makes clear to every visitor that this page is not showing real measurements.
export default function SimulationNotice() {
  return (
    <Card as="aside" role="note" aria-label="Simulation notice" className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <p className="text-ui font-semibold text-ink">Simulated posture data</p>
        <p className="mt-1 text-caption text-body">
          This page shows mock data for UI testing. Actual AI posture detection is not implemented yet,
          and the camera is not accessed.
        </p>
      </div>
      <Badge tone="amber" className="self-start sm:self-center">Mock data</Badge>
    </Card>
  )
}
