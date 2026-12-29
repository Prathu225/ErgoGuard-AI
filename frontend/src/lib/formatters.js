// Shared display formatters. Pure functions, no side effects.

export function formatMinutes(totalMinutes) {
  const hours = Math.floor(totalMinutes / 60)
  const minutes = totalMinutes % 60
  if (hours === 0) return `${minutes} min`
  if (minutes === 0) return `${hours} h`
  return `${hours} h ${minutes} min`
}

export function formatRelativeTime(isoTimestamp, now = Date.now()) {
  const diffMinutes = Math.round((now - new Date(isoTimestamp).getTime()) / 60_000)
  if (diffMinutes < 1) return 'Just now'
  if (diffMinutes < 60) return `${diffMinutes} min ago`
  const diffHours = Math.round(diffMinutes / 60)
  if (diffHours < 24) return `${diffHours} h ago`
  return `${Math.round(diffHours / 24)} d ago`
}

export function formatClockTime(isoTimestamp) {
  return new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit' }).format(
    new Date(isoTimestamp),
  )
}
