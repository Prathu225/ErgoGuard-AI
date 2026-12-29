// Temporary stand-in for content that will be built in later phases.
export default function PlaceholderPanel({ title, description, className = '' }) {
  return (
    <section
      className={`flex min-h-48 flex-col items-center justify-center gap-2 rounded-card border border-dashed border-line bg-surface-subtle p-6 text-center ${className}`}
    >
      <h2 className="font-heading text-heading font-bold text-ink">{title}</h2>
      <p className="max-w-md text-caption text-body">{description}</p>
    </section>
  )
}
