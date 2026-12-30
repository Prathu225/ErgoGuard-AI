import Button from './Button'
import Card from './Card'

// Generic load-error panel with a retry action. Announced as an alert.
export default function ErrorPanel({ title, message, onRetry }) {
  return (
    <Card as="div" role="alert" className="flex flex-col items-start gap-3">
      <h2 className="font-heading text-title font-bold text-ink">{title}</h2>
      <p className="text-caption text-body">{message}</p>
      <Button onClick={onRetry}>Try again</Button>
    </Card>
  )
}
