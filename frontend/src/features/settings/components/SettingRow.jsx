// One setting: title and description on the left, the control on the right (stacked on mobile).
// Pass labelFor when the control is a native form field, so the title becomes its label.
export default function SettingRow({ id, title, description, labelFor, children }) {
  const TitleTag = labelFor ? 'label' : 'p'

  return (
    <div className="flex flex-col gap-3 py-5 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
      <div className="min-w-0 max-w-prose">
        <TitleTag id={id} htmlFor={labelFor} className="block text-ui font-semibold text-ink">
          {title}
        </TitleTag>
        {description && (
          <p id={`${id}-description`} className="mt-1 text-caption text-body">
            {description}
          </p>
        )}
      </div>
      <div className="w-full shrink-0 sm:w-64">{children}</div>
    </div>
  )
}
