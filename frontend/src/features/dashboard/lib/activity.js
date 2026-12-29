// Combines fetched activity with locally created monitoring events, newest first.
export function mergeActivity(fetchedEvents = [], localEvents = []) {
  return [...localEvents, ...fetchedEvents].sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
  )
}
