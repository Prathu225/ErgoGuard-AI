// Initials from the first and last words of a name, for example "Grace Brewster Hopper" -> "GH".
// Returns "?" when there is no usable name.
export function getInitials(name) {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return '?'
  const first = parts[0][0]
  const last = parts.length > 1 ? parts[parts.length - 1][0] : ''
  return `${first}${last}`.toUpperCase()
}
