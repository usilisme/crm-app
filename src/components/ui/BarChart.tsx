interface BarChartProps {
  data: { label: string; value: number }[]
  height?: number
  color?: string
}

export function BarChart({ data, height = 180, color = '#f97316' }: BarChartProps) {
  const max = Math.max(...data.map(d => d.value), 1)
  const w = 400
  const h = height
  const padL = 10
  const padR = 10
  const padT = 24
  const padB = 36
  const chartW = w - padL - padR
  const chartH = h - padT - padB
  const barW = (chartW / data.length) * 0.55
  const gap  = chartW / data.length

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-full">
      {/* Gridlines */}
      {[0.25, 0.5, 0.75, 1].map(p => {
        const y = padT + chartH * (1 - p)
        return <line key={p} x1={padL} x2={w - padR} y1={y} y2={y} stroke="#f1f5f9" strokeWidth="1" />
      })}
      {/* Bars */}
      {data.map((d, i) => {
        const bh = (d.value / max) * chartH
        const x = padL + gap * i + (gap - barW) / 2
        const y = padT + chartH - bh
        const label = d.value >= 1_000_000
          ? (d.value / 1_000_000).toFixed(1) + 'M'
          : d.value >= 1_000
          ? (d.value / 1_000).toFixed(0) + 'K'
          : String(d.value)
        return (
          <g key={i}>
            <rect x={x} y={y} width={barW} height={bh} fill={color} rx="3" opacity="0.85" />
            <text x={x + barW / 2} y={y - 4} textAnchor="middle" fontSize="9" fill="#64748b">{label}</text>
            <text x={x + barW / 2} y={padT + chartH + 14} textAnchor="middle" fontSize="9" fill="#94a3b8">
              {d.label}
            </text>
          </g>
        )
      })}
    </svg>
  )
}
