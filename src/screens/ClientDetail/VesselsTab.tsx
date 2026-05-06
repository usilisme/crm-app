import { useState } from 'react'
import { VESSELS } from '../../data/vessels'
import { Badge, VESSEL_TYPE_COLORS } from '../../components/ui/Badge'
import { EmptyState } from '../../components/ui/EmptyState'
import type { Vessel, VesselType } from '../../types'

const FLAG_EMOJI: Record<string, string> = {
  'UAE': '🇦🇪',
  'Cayman Islands': '🇰🇾',
  'Panama': '🇵🇦',
  'Marshall Islands': '🇲🇭',
  'Oman': '🇴🇲',
}

interface Props { clientId: string }

export function VesselsTab({ clientId }: Props) {
  const [vessels, setVessels] = useState<Vessel[]>(VESSELS.filter(v => v.clientId === clientId))
  const [adding, setAdding] = useState(false)
  const [form, setForm] = useState({ name: '', type: 'Motor Yacht' as VesselType, registration: '', flag: 'UAE', lengthFt: '', homePort: '', notes: '' })

  function handleAdd() {
    if (!form.name) return
    const newVessel: Vessel = {
      id: `V-NEW-${Date.now()}`,
      clientId,
      name: form.name,
      type: form.type,
      registration: form.registration,
      flag: form.flag,
      lengthFt: Number(form.lengthFt) || 0,
      homePort: form.homePort,
      notes: form.notes,
    }
    setVessels(prev => [...prev, newVessel])
    setAdding(false)
    setForm({ name: '', type: 'Motor Yacht', registration: '', flag: 'UAE', lengthFt: '', homePort: '', notes: '' })
  }

  return (
    <div>
      {vessels.length === 0 && !adding ? (
        <EmptyState icon="⛵" title="No vessels registered" message="Add the client's first vessel to start tracking fuel deliveries." action={{ label: '+ Add Vessel', onClick: () => setAdding(true) }} />
      ) : (
        <div className="space-y-3">
          {vessels.map(v => (
            <div key={v.id} className="bg-white rounded-xl border border-slate-200 p-5">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{FLAG_EMOJI[v.flag] ?? '🚢'}</span>
                  <div>
                    <p className="font-bold text-slate-800 text-base">{v.name}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge label={v.type} colorClass={VESSEL_TYPE_COLORS[v.type]} />
                      <span className="text-xs text-slate-400">🏁 {v.flag}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right text-xs text-slate-500">
                  <p className="font-mono">{v.registration}</p>
                  {v.lengthFt > 0 && <p>{v.lengthFt}ft</p>}
                </div>
              </div>
              {(v.homePort || v.notes) && (
                <div className="mt-3 pt-3 border-t border-slate-100 flex gap-6 text-xs text-slate-500">
                  {v.homePort && <span>⚓ {v.homePort}</span>}
                  {v.notes && <span className="italic">{v.notes}</span>}
                </div>
              )}
            </div>
          ))}

          {!adding && (
            <button onClick={() => setAdding(true)} className="w-full py-3 border-2 border-dashed border-slate-200 rounded-xl text-sm text-slate-400 hover:border-orange-300 hover:text-orange-500 transition-colors">
              + Add Vessel
            </button>
          )}
        </div>
      )}

      {/* Inline add form */}
      {adding && (
        <div className="mt-3 bg-white rounded-xl border border-orange-200 p-5">
          <p className="font-semibold text-slate-700 mb-4 text-sm">New Vessel</p>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Vessel Name *" value={form.name} onChange={v => setForm(f => ({ ...f, name: v }))} />
            <div>
              <label className="text-xs text-slate-500 block mb-1">Type</label>
              <select className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-orange-400"
                value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value as VesselType }))}>
                {(['Superyacht','Motor Yacht','Sailing Yacht','Fishing Boat','Commercial Vessel','Speed Boat','Other'] as VesselType[]).map(t => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
            <Field label="Registration" value={form.registration} onChange={v => setForm(f => ({ ...f, registration: v }))} />
            <Field label="Flag" value={form.flag} onChange={v => setForm(f => ({ ...f, flag: v }))} />
            <Field label="Length (ft)" value={form.lengthFt} onChange={v => setForm(f => ({ ...f, lengthFt: v }))} type="number" />
            <Field label="Home Port" value={form.homePort} onChange={v => setForm(f => ({ ...f, homePort: v }))} />
            <div className="col-span-2">
              <label className="text-xs text-slate-500 block mb-1">Notes</label>
              <input className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-orange-400"
                value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))} />
            </div>
          </div>
          <div className="flex gap-2 mt-4">
            <button onClick={handleAdd} className="px-4 py-2 bg-orange-500 text-white text-sm rounded-lg hover:bg-orange-600 transition-colors">Add Vessel</button>
            <button onClick={() => setAdding(false)} className="px-4 py-2 border border-slate-200 text-slate-600 text-sm rounded-lg hover:bg-slate-50">Cancel</button>
          </div>
        </div>
      )}
    </div>
  )
}

function Field({ label, value, onChange, type = 'text' }: { label: string; value: string; onChange: (v: string) => void; type?: string }) {
  return (
    <div>
      <label className="text-xs text-slate-500 block mb-1">{label}</label>
      <input type={type} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-orange-400"
        value={value} onChange={e => onChange(e.target.value)} />
    </div>
  )
}
