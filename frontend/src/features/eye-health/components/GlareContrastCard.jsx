import { useId } from 'react'
import Badge from '../../../components/ui/Badge'
import Card from '../../../components/ui/Card'
import IconTile from '../../../components/ui/IconTile'
import { ContrastIcon, SunIcon } from '../../../components/icons/VisionIcons'
import { getContrastStatus, getGlareStatus } from '../lib/eyeHealthStatus'

function ScreenFactor({ icon: Icon, title, value, status, description }) {
  return (
    <div className="flex flex-col gap-3 rounded-tile border border-line bg-surface p-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <IconTile tone={status.tone} size="sm">
            <Icon className="size-4" />
          </IconTile>
          <h3 className="text-ui font-semibold text-ink">{title}</h3>
        </div>
        <Badge tone={status.tone} showDot>{status.label}</Badge>
      </div>
      <p className="font-heading text-subheading font-bold text-ink">{value}</p>
      <p className="text-caption text-body">{description}</p>
    </div>
  )
}

export default function GlareContrastCard({ glare, contrast }) {
  const titleId = useId()
  const glareStatus = getGlareStatus(glare.score)
  const contrastStatus = getContrastStatus(contrast.percent)

  return (
    <Card as="section" aria-labelledby={titleId} className="flex flex-col gap-5">
      <div>
        <h2 id={titleId} className="font-heading text-heading font-bold text-ink">Glare and contrast</h2>
        <p className="mt-1 text-caption text-body">Screen conditions that can add strain over a workday.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <ScreenFactor
          icon={SunIcon}
          title="Glare"
          value={`${glare.score} / ${glare.maxScore}`}
          status={glareStatus}
          description="Reflections and bright light on the screen. Lower is better."
        />
        <ScreenFactor
          icon={ContrastIcon}
          title="Contrast"
          value={`${contrast.percent}%`}
          status={contrastStatus}
          description="Screen contrast compared with the comfortable range of 40 to 70%."
        />
      </div>
    </Card>
  )
}
