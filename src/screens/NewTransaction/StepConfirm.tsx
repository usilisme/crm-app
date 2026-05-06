import { CLIENTS } from '../../data/clients'
import { VESSELS } from '../../data/vessels'
import { PRODUCTS } from '../../data/products'
import { Badge, REGION_COLORS } from '../../components/ui/Badge'
import { formatDate } from '../../lib/utils'
import type { TxDraft } from './index'

interface Props {
  draft: TxDraft
  notes: string
  onNotesChange: (n: string) => void
}

export function StepConfirm({ draft, notes, onNotesChange }: Props) {
  const client = CLIENTS.find(c => c.id === draft.clientId)
  const vessel = VESSELS.find(v => v.id === draft.vesselId)
  const total = draft.products.reduce((s, p) => s + p.quantity * p.unitPrice, 0)

  return (
    <div className="space-y-5">
      {/* Summary card */}
      <div className="bg-slate-50 rounded-xl border border-slate-200 p-5 space-y-4">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-xs text-slate-400 mb-0.5">Client</p>
            <p className="font-semibold text-slate-800">{client?.name}</p>
            <p className="text-xs text-slate-500">{client?.company}</p>
          </div>
          <div>
            <p className="text-xs text-slate-400 mb-0.5">Vessel</p>
            <p className="font-semibold text-slate-800">{vessel?.name}</p>
            <p className="text-xs text-slate-500">{vessel?.type}</p>
          </div>
          <div>
            <p className="text-xs text-slate-400 mb-0.5">Port</p>
            <p className="font-semibold text-slate-800">{draft.port}</p>
            <Badge label={draft.region} colorClass={REGION_COLORS[draft.region]} />
          </div>
          <div>
            <p className="text-xs text-slate-400 mb-0.5">Date & Invoice</p>
            <p className="font-semibold text-slate-800">{formatDate(draft.date)}</p>
            <p className="text-xs font-mono text-slate-500">{draft.invoiceNumber}</p>
          </div>
        </div>

        <div className="border-t border-slate-200 pt-4">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Products</p>
          <table className="w-full text-xs">
            <thead>
              <tr className="text-slate-400">
                <th className="text-left pb-1 font-medium">Product</th>
                <th className="text-right pb-1 font-medium">Qty</th>
                <th className="text-right pb-1 font-medium">Unit Price</th>
                <th className="text-right pb-1 font-medium">Total</th>
              </tr>
            </thead>
            <tbody>
              {draft.products.map((p, i) => {
                const prod = PRODUCTS.find(pr => pr.id === p.productId)
                return (
                  <tr key={i} className="border-t border-slate-100">
                    <td className="py-1.5 text-slate-700">{prod?.name}</td>
                    <td className="py-1.5 text-right text-slate-600">{p.quantity.toLocaleString()} L</td>
                    <td className="py-1.5 text-right text-slate-600">${p.unitPrice}/{p.unit.slice(0, 1)}</td>
                    <td className="py-1.5 text-right font-semibold text-slate-700">
                      ${(p.quantity * p.unitPrice).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        <div className="border-t border-slate-200 pt-4 flex justify-end">
          <div className="text-right">
            <p className="text-xs text-slate-400">Grand Total</p>
            <p className="text-3xl font-bold text-orange-500">
              {draft.currency} {total.toLocaleString(undefined, { maximumFractionDigits: 0 })}
            </p>
          </div>
        </div>
      </div>

      {/* Notes */}
      <div>
        <label className="text-xs text-slate-500 block mb-1.5">Notes (optional)</label>
        <textarea
          rows={3}
          value={notes}
          onChange={e => onNotesChange(e.target.value)}
          placeholder="Any special instructions or delivery notes..."
          className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-orange-400 resize-none"
        />
      </div>
    </div>
  )
}
