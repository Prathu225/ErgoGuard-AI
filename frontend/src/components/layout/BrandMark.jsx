// Placeholder mark. Replace with the official logo from Figma.
export default function BrandMark({ className = '' }) {
  return (
    <span
      aria-hidden="true"
      className={`grid size-8 shrink-0 place-items-center rounded-tile bg-brand font-heading text-subheading font-bold text-white ${className}`}
    >
      E
    </span>
  )
}
