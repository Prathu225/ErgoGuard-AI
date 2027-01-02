import Badge from '../../../components/ui/Badge'
import Card from '../../../components/ui/Card'

// Tells visitors what the figures on this page are. The live variant describes camera analysis;
// the simulated variant describes mock data.
export default function SimulationNotice({ variant = 'simulated' }) {
  if (variant === 'live') {
    return (
      <Card as="aside" role="note" aria-label="Live analysis notice" className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <p className="text-ui font-semibold text-ink">Live posture analysis (rule-based)</p>
          <p className="mt-1 text-caption text-body">
            Status is a rule-based estimate calculated from the camera's body landmarks. It is not a medical
            assessment and has not been clinically validated. Accuracy depends on lighting, camera angle, and how much
            of your body is in view.
          </p>
        </div>
        <Badge tone="success" showDot className="self-start sm:self-center">Live camera</Badge>
      </Card>
    )
  }

  return (
    <Card as="aside" role="note" aria-label="Simulation notice" className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <p className="text-ui font-semibold text-ink">Simulated posture data</p>
        <p className="mt-1 text-caption text-body">
          This view shows mock posture data for UI testing. It is not connected to your camera. Choose Live camera to
          use the rule-based analysis of your camera feed.
        </p>
      </div>
      <Badge tone="amber" className="self-start sm:self-center">Mock data</Badge>
    </Card>
  )
}
