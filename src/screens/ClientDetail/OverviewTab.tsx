import type { Client } from '../../types'
import { TRANSACTIONS } from '../../data/transactions'
import { VESSELS } from '../../data/vessels'
import { formatDate, formatDateShort, formatAED, toAED } from '../../lib/utils'

interface Props { client: Client }

export function OverviewTab({ client }: Props) {
  const txs = TRANSACTIONS.filter(t => t.clientId === client.id).sort((a, b) => b.date.localeCompare(a.date))
  const lastTx = txs[0]
  const totalSpent = txs.reduce((s, t) => s + toAED(t.totalAmount, t.currency), 0)
  const vesselCount = VESSELS.filter(v => v.clientId === client.id).length

  return (
    <div className="grid grid-cols-2 gap-5">
      {/* Contact Info */}
      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">Contact Information</p>
        <div className="space-y-3">
          <Row label="Full Name" value={client.name} />
          <Row label="Company" value={client.company} />
          <Row label="Email" value={client.email} />
          <Row label="Phone" value={client.phone} />
          <Row label="WhatsApp" value={client.whatsapp} highlight />
          <Row label="Region" value={client.region} />
          <Row label="Address" value={client.address} />
          <Row label="Client Since" value={formatDate(client.createdAt)} />
        </div>
        {client.notes && (
          <div className="mt-4 pt-4 border-t border-slate-100">
            <p className="text-xs text-slate-400 mb-1">Notes</p>
            <p className="text-sm text-slate-600 italic">{client.notes}</p>
          </div>
        )}
      </div>

      {/* Account Summary */}
      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">Account Summary</p>
        <div className="grid grid-cols-2 gap-4">
          <StatBox label="Total Spent" value={formatAED(totalSpent)} accent />
          <StatBox label="Transactions" value={String(txs.length)} />
          <StatBox label="Vessels" value={String(vesselCount)} />
          <StatBox label="Last Transaction"
            value={lastTx ? formatDateShort(lastTx.date) : '—'}
            sub={lastTx?.port}
          />
        </div>
      </div>
    </div>
  )
}

function Row({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="flex gap-3">
      <span className="text-xs text-slate-400 w-28 flex-shrink-0 pt-0.5">{label}</span>
      <span className={`text-sm ${highlight ? 'text-green-600 font-medium' : 'text-slate-700'}`}>{value}</span>
    </div>
  )
}

function StatBox({ label, value, sub, accent }: { label: string; value: string; sub?: string; accent?: boolean }) {
  return (
    <div className="bg-slate-50 rounded-lg p-3">
      <p className="text-xs text-slate-500 mb-1">{label}</p>
      <p className={`text-lg font-bold ${accent ? 'text-orange-500' : 'text-slate-800'}`}>{value}</p>
      {sub && <p className="text-xs text-slate-400">{sub}</p>}
    </div>
  )
}
