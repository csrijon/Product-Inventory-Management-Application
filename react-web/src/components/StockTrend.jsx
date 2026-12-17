import palette from '../../../shared/colors.json'
import { useState } from 'react'

export default function StockTrend({ history }) {
  const [period, setPeriod] = useState(7)
  const days = Array.from({ length: period }, (_, index) => {
    const date = new Date()
    date.setDate(date.getDate() - period + 1 + index)
    return { date, units: 0 }
  })
  const byDate = new Map(days.map((day) => [day.date.toDateString(), day]))
  for (const move of history) {
    const day = byDate.get(new Date(move.date).toDateString())
    if (day) day.units += Math.abs(move.delta)
  }
  const peak = Math.max(4, ...days.map((day) => day.units))
  const step = 10 ** Math.floor(Math.log10(peak / 4))
  const scale = Math.ceil(peak / (4 * step)) * step * 4
  const points = days.map(({ units }, index) => [
    (index * 500) / (period - 1),
    210 - (units * 195) / scale,
  ])
  let curve = 'M ' + points[0].join(' ')
  for (let i = 1; i < points.length; i++) {
    const [x, y] = points[i],
      [lastX, lastY] = points[i - 1]
    const mid = (lastX + x) / 2
    curve += ' C ' + [mid, lastY, mid, y, x, y].join(' ')
  }
  return (
    <section className="trend">
      <div className="heading">
        <h2>Stock movement</h2>
        <select
          aria-label="Chart period"
          value={period}
          onChange={(e) => setPeriod(Number(e.target.value))}
        >
          {[7, 14].map((n) => (
            <option key={n} value={n}>
              Last {n} days
            </option>
          ))}
        </select>
      </div>
      <p>Units added and removed per day</p>
      <div className="plot">
        <div className="scale">
          {[4, 3, 2, 1, 0].map((n) => (
            <span key={n}>{((n * scale) / 4).toLocaleString('en-IN')}</span>
          ))}
        </div>
        <svg
          preserveAspectRatio="none"
          viewBox="-6 0 512 225"
          role="img"
          aria-label={days
            .map((d) => d.date.toDateString() + ': ' + d.units + ' units')
            .join(', ')}
        >
          <defs>
            <linearGradient id="area" x2="0" y2="1">
              <stop stopColor={palette.chartLine} stopOpacity=".15" />
              <stop offset="1" stopColor={palette.chartLine} stopOpacity="0" />
            </linearGradient>
          </defs>
          {[15, 64, 113, 162, 211].map((y) => (
            <path key={y} d={'M0 ' + y + 'H500'} stroke={palette.chartGrid} />
          ))}
          <path d={curve + ' L500 216 H0Z'} fill="url(#area)" />
          <path
            d={curve}
            fill="none"
            stroke={palette.chartLine}
            vectorEffect="non-scaling-stroke"
            strokeWidth="2"
          />
          {points.map(([x, y], i) => (
            <g key={i}>
              <circle
                cx={x}
                cy={y}
                r="4"
                fill={palette.chartLine}
                stroke={palette.onPrimary}
              >
                <title>
                  {days[i].date.toDateString()} · {days[i].units} units
                </title>
              </circle>
            </g>
          ))}
        </svg>
        <div className="dates">
          {days.map(({ date }) => (
            <span key={date.toDateString()}>
              {period === 7
                ? date.toLocaleDateString('en', { weekday: 'short' })
                : date.getDate()}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
