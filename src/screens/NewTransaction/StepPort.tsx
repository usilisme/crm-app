import { PORTS } from '../../lib/utils'
import { Badge, REGION_COLORS } from '../../components/ui/Badge'
import type { Region as _Region } from '../../types'

interface Props {
  port: string
  date: string
  invoiceNumber: string
  onChange: (field: 'port' | 'region' | 'date' | 'invoiceNumber', value: string) => void
}

export function StepPort({ port, date, invoiceNumber, onChange }: Props) {
  return (
    <div>
      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">Select Port</p>
      <div className="grid grid-cols-2 gap-3 mb-5">
        {PORTS.map(p => {
          const isSelected = port === p.name
          return (
            <button
              key={p.name}
              onClick={() => { onChange('port', p.name); onChange('region', p.region) }}
              className={`text-left p-4 rounded-xl border-2 transition-all ${
                isSelected ? 'border-orange-500 bg-orange-50' : 'border-slate-200 bg-white hover:border-orange-300'
              }`}
            >
              <div className="text-2xl mb-2">⚓</div>
              <p className={`font-semibold text-sm ${isSelected ? 'text-orange-600' : 'text-slate-700'}`}>{p.name}</p>
              <Badge label={p.region} colorClass={REGION_COLORS[p.region]} className="mt-1" />
            </button>
          )
        })}
      </div>

      <div className="grid grid-cols-2 gap-4 border-t border-slate-100 pt-5">
        <div>
          <label className="text-xs text-slate-500 block mb-1.5">Delivery Date</label>
          <input
            type="date"
            value={date}
            max={new Date().toISOString().slice(0, 10)}
            onChange={e => onChange('date', e.target.value)}
            className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-orange-400"
          />
        </div>
        <div>
          <label className="text-xs text-slate-500 block mb-1.5">Invoice Number</label>
          <input
            type="text"
            value={invoiceNumber}
            onChange={e => onChange('invoiceNumber', e.target.value)}
            className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm font-mono focus:outline-none focus:border-orange-400"
          />
        </div>
      </div>
    </div>
  )
}
