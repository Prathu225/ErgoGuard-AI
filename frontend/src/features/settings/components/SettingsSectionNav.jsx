import { FOCUS_RING } from '../../../components/ui/focusRing'

// Jump links to each section. Horizontal scroll on small screens, a vertical list on wide screens.
export default function SettingsSectionNav({ sections }) {
  return (
    <nav aria-label="Settings sections">
      <ul role="list" className="flex gap-2 overflow-x-auto pb-1 xl:flex-col xl:overflow-visible xl:pb-0">
        {sections.map((section) => (
          <li key={section.id} className="shrink-0">
            <a
              href={`#${section.id}`}
              className={`inline-flex h-11 items-center rounded-control px-3 md:h-9 text-ui font-semibold text-body transition-colors hover:bg-chip hover:text-ink motion-reduce:transition-none ${FOCUS_RING}`}
            >
              {section.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
