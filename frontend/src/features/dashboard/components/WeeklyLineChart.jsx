import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { useMediaQuery } from '../../../hooks/useMediaQuery'
import { CHART_COLORS } from '../lib/chartTheme'

// Recharts line chart with a screen-reader summary and a visually hidden data table.
export default function WeeklyLineChart({ data, color, seriesName, unit = '%', domain = [0, 100], summaryLabel }) {
  const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)')

  return (
    <>
      <div role="img" aria-label={summaryLabel} className="h-full w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 8, right: 12, bottom: 0, left: 0 }}>
            <CartesianGrid vertical={false} stroke={CHART_COLORS.grid} />
            <XAxis
              dataKey="label"
              tickLine={false}
              axisLine={false}
              tick={{ fill: CHART_COLORS.axis, fontSize: 12 }}
            />
            <YAxis
              domain={domain}
              tickLine={false}
              axisLine={false}
              width={36}
              tick={{ fill: CHART_COLORS.axis, fontSize: 12 }}
            />
            <Tooltip formatter={(value) => [`${value}${unit}`, seriesName]} />
            <Line
              type="monotone"
              dataKey="value"
              name={seriesName}
              stroke={color}
              strokeWidth={2.5}
              dot={{ r: 3.5, fill: color, strokeWidth: 0 }}
              activeDot={{ r: 6 }}
              isAnimationActive={!reduceMotion}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <table className="sr-only">
        <caption>{`${seriesName}, Monday to Sunday`}</caption>
        <thead>
          <tr>
            <th scope="col">Day</th>
            <th scope="col">{seriesName}</th>
          </tr>
        </thead>
        <tbody>
          {data.map((point) => (
            <tr key={point.label}>
              <th scope="row">{point.label}</th>
              <td>{`${point.value}${unit}`}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}
