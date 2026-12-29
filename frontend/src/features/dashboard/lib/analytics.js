// Summarizes a weekly series. preference: 'higher' (posture score) or 'lower' (strain index).
export function summarizeSeries(points, preference) {
  const total = points.reduce((sum, point) => sum + point.value, 0)
  const average = Math.round(total / points.length)
  const best = points.reduce((current, point) => {
    const isBetter = preference === 'higher' ? point.value > current.value : point.value < current.value
    return isBetter ? point : current
  })
  return { average, best }
}

// Pairs day labels with values for charting: [{ label: 'Mon', value: 86 }, ...]
export function toSeries(labels, values) {
  return labels.map((label, index) => ({ label, value: values[index] }))
}

// Plain-language summary of a series, used as the chart's accessible name.
export function describeSeries(points, seriesName, unit = '%') {
  return `${seriesName} by day: ${points.map((point) => `${point.label} ${point.value}${unit}`).join(', ')}`
}
