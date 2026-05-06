interface LineChartProps {
  data: { label: string; value: number }[]
  height?: number
  color?: string
}

export function LineChart({ data, height = 180, color = '#f97316' }: LineChartProps) {
  const max = Math.max(...data.map(d => d.value), 1)
  const w = 500
  const h = height
  const padL = 14
  const padR = 14
  const padT = 20
  const padB = 28
  const chartW = w - padL - padR
  const chartH = h - padT - padB
  const n = data.length

  const pts = data.map((d, i) => ({
    x: padL + (chartW / (n - 1)) * i,
    y: padT + chartH * (1 - d.value / max),
  }))

  const linePath = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')
  const areaPath = `${linePath} L${pts[pts.length - 1].x},${padT + chartH} L${pts[0].x},${padT + chartH} Z`

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-full">
      <defs>
        <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.25" />
          <stop offset="100%" stopColor={color} stopOpacity="0.03" />
        </linearGradient>
      </defs>
      {/* Gridlines */}
      {[0, 0.25, 0.5, 0.75, 1].map(p => {
        const y = padT + chartH * p
        const val = max * (1 - p)
        const label = val >= 1_000_000 ? (val / 1_000_000).toFixed(1) + 'M'
          : val >= 1_000 ? (val / 1_000).toFixed(0) + 'K' : ''
        return (
          <g key={p}>
            <line x1={padL} x2={w - padR} y1={y} y2={y} stroke="#f1f5f9" strokeWidth="1" />
            {p < 1 && <text x={padL} y={y - 3} fontSize="8" fill="#cbd5e1">{label}</text>}
          </g>
        )
      })}
      {/* Area */}
      <path d={areaPath} fill="url(#lineGrad)" />
      {/* Line */}
      <path d={linePath} fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
      {/* Points & labels */}
      {pts.map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y} r="3" fill={color} />
          <text x={p.x} y={padT + chartH + 16} textAnchor="middle" fontSize="9" fill="#94a3b8">
            {data[i].label}
          </text>
        </g>
      ))}
    </svg>
  )
}
