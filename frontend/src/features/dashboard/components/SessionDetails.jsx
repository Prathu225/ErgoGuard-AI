export default function SessionDetails({ rows }) {
  return (
    <div className="flex flex-col rounded-tile border border-line bg-surface p-4">
      <h4 className="text-ui font-semibold text-ink">Session details</h4>
      <dl className="mt-3 divide-y divide-line">
        {rows.map((row) => (
          <div key={row.label} className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
            <dt className="text-caption text-body">{row.label}</dt>
            <dd className="text-ui font-semibold text-ink">{row.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
