const AXIS_DATE = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' })
const FULL_DATE = new Intl.DateTimeFormat('en-US', { weekday: 'short', month: 'short', day: 'numeric' })

// Converts mock history entries ({ date, strainIndex }) into chart points.
// Noon local time avoids off-by-one day errors near midnight.
export function toHistoryPoints(entries) {
  return entries.map((entry) => {
    const date = new Date(`${entry.date}T12:00:00`)
    return {
      label: AXIS_DATE.format(date),
      fullLabel: FULL_DATE.format(date),
      value: entry.strainIndex,
    }
  })
}

// Average and peak across the history, used for the card's summary figures.
export function summarizeHistory(points) {
  const total = points.reduce((sum, point) => sum + point.value, 0)
  const peak = points.reduce((best, point) => (point.value > best.value ? point : best))
  return {
    average: Math.round(total / points.length),
    peak,
  }
}
