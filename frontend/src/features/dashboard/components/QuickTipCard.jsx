import { useId } from 'react'
import { Link } from 'react-router'
import Badge from '../../../components/ui/Badge'
import Card from '../../../components/ui/Card'
import IconTile from '../../../components/ui/IconTile'
import { FOCUS_RING } from '../../../components/ui/focusRing'
import { ArrowRightIcon, CoffeeIcon, LightbulbIcon } from '../../../components/icons/Icons'

// The Figma photo is not imported yet, so a decorative illustration stands in for it.
export default function QuickTipCard({ tip }) {
  const titleId = useId()

  return (
    <Card as="section" aria-labelledby={titleId} className="flex h-full flex-col">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <IconTile tone="teal" size="sm">
            <LightbulbIcon className="size-4" />
          </IconTile>
          <h3 id={titleId} className="font-heading text-heading font-bold text-ink">Quick tips</h3>
        </div>
        <Badge tone="teal">{tip.tag}</Badge>
      </div>

      <div aria-hidden="true" className="mt-5 grid h-44 place-items-center rounded-tile bg-teal-bg text-teal-text">
        <CoffeeIcon className="size-14" />
      </div>

      <blockquote className="mt-5 text-lead text-ink">{`“${tip.text}”`}</blockquote>

      <Link
        to={tip.linkTo}
        className={`mt-auto inline-flex min-h-11 items-center gap-2 self-start pt-5 text-ui font-semibold text-brand underline-offset-4 hover:underline md:min-h-0 ${FOCUS_RING} rounded-control`}
      >
        {tip.linkLabel}
        <ArrowRightIcon className="size-4" />
      </Link>
    </Card>
  )
}
