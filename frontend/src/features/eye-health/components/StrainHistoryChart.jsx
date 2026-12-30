import { CartesianGrid, Line, LineChart, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { useMediaQuery } from '../../../hooks/useMediaQuery'
import { CHART_COLORS } from '../../dashboard/lib/chartTheme'
import { STRAIN_THRESHOLDS } from '../config/eyeHealthThresholds'

// Eye-strain line chart. Loaded lazily from the card so Recharts stays off the first load.
const LINE_COLOR = CHART_COLORS.teal
const THRESHOLD_COLORS = { moderate: '#b45309', high: '#ba1a1a' }
const AXIS_TICK = { fill: CHART_COLORS.axis, fontSize: 12 }

export default function StrainHistoryChart({ points, summaryLabel }) {
  const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)')

  return (
    <>
      <div role="img" aria-label={summaryLabel} className="h-full w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={points} margin={{ top: 12, right: 16, bottom: 4, left: 4 }}>
            <CartesianGrid vertical={false} stroke={CHART_COLORS.grid} />
            <XAxis
              dataKey="label"
              tickLine={false}
              axisLine={false}
              tick={AXIS_TICK}
              minTickGap={18}
              label={{ value: 'Date', position: 'insideBottom', offset: -2, fill: CHART_COLORS.axis, fontSize: 12 }}
              height={44}
            />
            <YAxis
              domain={[0, 100]}
              ticks={[0, STRAIN_THRESHOLDS.moderateFrom, STRAIN_THRESHOLDS.highFrom, 100]}
              tickLine={false}
              axisLine={false}
              width={58}
              tick={AXIS_TICK}
              label={{ value: 'Strain index', angle: -90, position: 'insideLeft', offset: 4, fill: CHART_COLORS.axis, fontSize: 12 }}
            />
            <ReferenceLine
              y={STRAIN_THRESHOLDS.moderateFrom}
              stroke={THRESHOLD_COLORS.moderate}
              strokeDasharray="4 4"
            />
            <ReferenceLine
              y={STRAIN_THRESHOLDS.highFrom}
              stroke={THRESHOLD_COLORS.high}
              strokeDasharray="4 4"
            />
            <Tooltip
              formatter={(value) => [`${value} / 100`, 'Strain index']}
              labelFormatter={(label, payload) => payload?.[0]?.payload?.fullLabel ?? label}
            />
            <Line
              type="monotone"
              dataKey="value"
              name="Strain index"
              stroke={LINE_COLOR}
              strokeWidth={2.5}
              dot={{ r: 3.5, fill: LINE_COLOR, strokeWidth: 0 }}
              activeDot={{ r: 6 }}
              isAnimationActive={!reduceMotion}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <table className="sr-only">
        <caption>Eye strain index, last 14 days</caption>
        <thead>
          <tr>
            <th scope="col">Date</th>
            <th scope="col">Strain index</th>
          </tr>
        </thead>
        <tbody>
          {points.map((point) => (
            <tr key={point.fullLabel}>
              <th scope="row">{point.fullLabel}</th>
              <td>{point.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}
