import { useEffect } from 'react'
import { VESSELS } from '../../data/vessels'
import { Badge, VESSEL_TYPE_COLORS } from '../../components/ui/Badge'
import { EmptyState } from '../../components/ui/EmptyState'

const FLAG_EMOJI: Record<string, string> = {
  'UAE': '🇦🇪', 'Cayman Islands': '🇰🇾', 'Panama': '🇵🇦', 'Marshall Islands': '🇲🇭', 'Oman': '🇴🇲',
}

interface Props { clientId: string; selected: string; onSelect: (id: string) => void }

export function StepVessel({ clientId, selected, onSelect }: Props) {
  const vessels = VESSELS.filter(v => v.clientId === clientId)

  useEffect(() => {
    if (vessels.length === 1 && !selected) onSelect(vessels[0].id)
  }, [clientId])

  if (vessels.length === 0) {
    return <EmptyState icon="⛵" title="No vessels registered" message="This client has no registered vessels. Go back and add vessels first from the Client Detail screen." />
  }

  return (
    <div className="grid grid-cols-1 gap-3 max-h-80 overflow-y-auto pr-1">
      {vessels.map(v => {
        const isSelected = v.id === selected
        return (
          <button
            key={v.id}
            onClick={() => onSelect(v.id)}
            className={`text-left p-4 rounded-xl border-2 transition-all ${
              isSelected ? 'border-orange-500 bg-orange-50' : 'border-slate-200 bg-white hover:border-orange-300'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{FLAG_EMOJI[v.flag] ?? '🚢'}</span>
                <div>
                  <p className="font-bold text-slate-800">{v.name}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge label={v.type} colorClass={VESSEL_TYPE_COLORS[v.type]} />
                    {v.lengthFt > 0 && <span className="text-xs text-slate-400">{v.lengthFt}ft</span>}
                  </div>
                </div>
              </div>
              <div className="text-right text-xs text-slate-400">
                <p className="font-mono">{v.registration}</p>
                <p>{v.homePort}</p>
              </div>
            </div>
          </button>
        )
      })}
    </div>
  )
}
