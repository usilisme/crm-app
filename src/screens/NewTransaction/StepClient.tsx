import { useState } from 'react'
import { CLIENTS } from '../../data/clients'
import { Badge, REGION_COLORS } from '../../components/ui/Badge'
import { getInitials } from '../../lib/utils'
import { VESSELS } from '../../data/vessels'

interface Props { selected: string; onSelect: (id: string) => void }

export function StepClient({ selected, onSelect }: Props) {
  const [search, setSearch] = useState('')
  const filtered = CLIENTS.filter(c => {
    const q = search.toLowerCase()
    return !q || c.name.toLowerCase().includes(q) || c.company.toLowerCase().includes(q)
  })

  return (
    <div>
      <input
        autoFocus
        type="text"
        placeholder="Search client..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm mb-4 focus:outline-none focus:border-orange-400"
      />
      <div className="grid grid-cols-2 gap-3 max-h-80 overflow-y-auto pr-1">
        {filtered.map(c => {
          const vesselCount = VESSELS.filter(v => v.clientId === c.id).length
          const isSelected = c.id === selected
          return (
            <button
              key={c.id}
              onClick={() => onSelect(c.id)}
              className={`text-left p-4 rounded-xl border-2 transition-all ${
                isSelected ? 'border-orange-500 bg-orange-50' : 'border-slate-200 bg-white hover:border-orange-300'
              }`}
            >
              <div className="flex items-center gap-3 mb-2">
                <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${isSelected ? 'bg-orange-500 text-white' : 'bg-slate-200 text-slate-600'}`}>
                  {getInitials(c.name)}
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-slate-800 text-sm truncate">{c.name}</p>
                  <p className="text-xs text-slate-400 truncate">{c.company.split(' ').slice(0,3).join(' ')}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge label={c.region} colorClass={REGION_COLORS[c.region]} />
                <span className="text-xs text-slate-400">{vesselCount} vessel{vesselCount !== 1 ? 's' : ''}</span>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
