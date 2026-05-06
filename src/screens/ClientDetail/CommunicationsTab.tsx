import { useState } from 'react'
import { COMMUNICATIONS } from '../../data/communications'
import { Badge, COMM_TYPE_COLORS } from '../../components/ui/Badge'
import { EmptyState } from '../../components/ui/EmptyState'
import { formatDate } from '../../lib/utils'
import type { Communication, CommType } from '../../types'

interface Props { clientId: string }

const COMM_ICONS: Record<CommType, string> = {
  whatsapp: '💬',
  call:     '📞',
  email:    '📧',
  meeting:  '🤝',
  note:     '📝',
}

export function CommunicationsTab({ clientId }: Props) {
  const [comms, setComms] = useState<Communication[]>(
    COMMUNICATIONS.filter(c => c.clientId === clientId).sort((a, b) => b.date.localeCompare(a.date))
  )
  const [adding, setAdding] = useState(false)
  const [form, setForm] = useState({ type: 'whatsapp' as CommType, subject: '', content: '', followUpDate: '' })

  function handleAdd() {
    if (!form.subject || !form.content) return
    const entry: Communication = {
      id: `CM-NEW-${Date.now()}`,
      clientId,
      date: new Date().toISOString().slice(0, 10),
      type: form.type,
      subject: form.subject,
      content: form.content,
      followUpDate: form.followUpDate,
      followUpDone: false,
    }
    setComms(prev => [entry, ...prev])
    setAdding(false)
    setForm({ type: 'whatsapp', subject: '', content: '', followUpDate: '' })
  }

  return (
    <div>
      {/* Add button */}
      {!adding && (
        <button onClick={() => setAdding(true)}
          className="mb-4 flex items-center gap-2 px-4 py-2 bg-orange-500 text-white text-sm font-medium rounded-lg hover:bg-orange-600 transition-colors">
          + Log Communication
        </button>
      )}

      {/* Add form */}
      {adding && (
        <div className="mb-4 bg-white rounded-xl border border-orange-200 p-5">
          <p className="font-semibold text-slate-700 mb-4 text-sm">Log Communication</p>
          <div className="mb-3">
            <label className="text-xs text-slate-500 block mb-2">Type</label>
            <div className="flex gap-2 flex-wrap">
              {(['whatsapp','call','email','meeting','note'] as CommType[]).map(t => (
                <button key={t} onClick={() => setForm(f => ({ ...f, type: t }))}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${form.type === t ? 'bg-orange-500 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
                  {COMM_ICONS[t]} {t.charAt(0).toUpperCase() + t.slice(1)}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-3">
            <div>
              <label className="text-xs text-slate-500 block mb-1">Subject *</label>
              <input className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-orange-400"
                value={form.subject} onChange={e => setForm(f => ({ ...f, subject: e.target.value }))} />
            </div>
            <div>
              <label className="text-xs text-slate-500 block mb-1">Notes *</label>
              <textarea rows={3} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-orange-400 resize-none"
                value={form.content} onChange={e => setForm(f => ({ ...f, content: e.target.value }))} />
            </div>
            <div>
              <label className="text-xs text-slate-500 block mb-1">Follow-up Date (optional)</label>
              <input type="date" className="border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-orange-400"
                value={form.followUpDate} onChange={e => setForm(f => ({ ...f, followUpDate: e.target.value }))} />
            </div>
          </div>
          <div className="flex gap-2 mt-4">
            <button onClick={handleAdd} className="px-4 py-2 bg-orange-500 text-white text-sm rounded-lg hover:bg-orange-600 transition-colors">Save</button>
            <button onClick={() => setAdding(false)} className="px-4 py-2 border border-slate-200 text-slate-600 text-sm rounded-lg hover:bg-slate-50">Cancel</button>
          </div>
        </div>
      )}

      {/* Timeline */}
      {comms.length === 0 ? (
        <EmptyState icon="💬" title="No communications logged" message="Log your first call, email, or WhatsApp message with this client." />
      ) : (
        <div className="space-y-3">
          {comms.map(c => (
            <div key={c.id} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className={`w-9 h-9 rounded-full flex items-center justify-center text-lg flex-shrink-0 ${COMM_TYPE_COLORS[c.type].replace('text-', 'bg-').replace('-700', '-100')}`}>
                  {COMM_ICONS[c.type]}
                </div>
                <div className="w-px flex-1 bg-slate-100 mt-1" />
              </div>
              <div className="pb-4 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-semibold text-slate-800 text-sm">{c.subject}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <Badge label={c.type} colorClass={COMM_TYPE_COLORS[c.type]} />
                      <span className="text-xs text-slate-400">{formatDate(c.date)}</span>
                    </div>
                  </div>
                  {c.followUpDate && (
                    <span className={`text-xs px-2 py-0.5 rounded-full flex-shrink-0 ${c.followUpDone ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-700'}`}>
                      {c.followUpDone ? '✓ Done' : `⚠ Follow-up ${formatDate(c.followUpDate)}`}
                    </span>
                  )}
                </div>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">{c.content}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
