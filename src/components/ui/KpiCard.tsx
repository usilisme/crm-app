import { cn } from '../../lib/utils'

interface KpiCardProps {
  label: string
  main: string
  sub?: string
  trendPct?: number
  icon?: string
}

export function KpiCard({ label, main, sub, trendPct, icon }: KpiCardProps) {
  const up = trendPct !== undefined && trendPct >= 0

  return (
    <div className="relative bg-white rounded-xl border border-slate-200 shadow-sm p-5 overflow-hidden">
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-orange-500 rounded-l-xl" />
      <div className="flex justify-between items-start">
        <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">{label}</p>
        {icon && (
          <span className="text-xl w-9 h-9 flex items-center justify-center bg-slate-100 rounded-lg">
            {icon}
          </span>
        )}
      </div>
      <p className="mt-2 text-2xl font-bold text-slate-800 leading-tight">{main}</p>
      <div className="mt-1 flex items-center gap-2">
        {sub && <span className="text-xs text-slate-500">{sub}</span>}
        {trendPct !== undefined && (
          <span className={cn(
            'text-xs font-medium px-1.5 py-0.5 rounded-full',
            up ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
          )}>
            {up ? '▲' : '▼'} {Math.abs(trendPct)}%
          </span>
        )}
      </div>
    </div>
  )
}
