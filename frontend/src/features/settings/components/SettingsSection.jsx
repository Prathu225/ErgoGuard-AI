import Card from '../../../components/ui/Card'
import IconTile from '../../../components/ui/IconTile'

// Shared wrapper for each Settings section: icon, heading, description, and body.
export default function SettingsSection({ id, title, description, icon: Icon, children }) {
  const headingId = `${id}-heading`

  return (
    <Card as="section" id={id} aria-labelledby={headingId} className="scroll-mt-28">
      <header className="flex items-start gap-4">
        <IconTile tone="brand">
          <Icon className="size-5" />
        </IconTile>
        <div className="min-w-0">
          <h2 id={headingId} className="font-heading text-heading font-bold text-ink">{title}</h2>
          <p className="mt-1 text-caption text-body">{description}</p>
        </div>
      </header>
      <div className="mt-5 divide-y divide-line">{children}</div>
    </Card>
  )
}
