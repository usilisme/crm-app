import { useState } from 'react'
import { TRANSACTIONS } from '../../data/transactions'
import { VESSELS } from '../../data/vessels'
import { PRODUCTS } from '../../data/products'
import { Badge, TX_STATUS_COLORS } from '../../components/ui/Badge'
import { EmptyState } from '../../components/ui/EmptyState'
import { formatDate, formatCurrency } from '../../lib/utils'
import type { TxStatus } from '../../types'

interface Props { clientId: string }

type Range = '30d' | '90d' | 'all'

export function TransactionsTab({ clientId }: Props) {
  const [range, setRange] = useState<Range>('all')
  const [statusFilter, setStatusFilter] = useState<TxStatus | 'all'>('all')

  const cutoff: Record<Range, string> = {
    '30d': new Date(Date.now() - 30 * 86400000).toISOString().slice(0, 10),
    '90d': new Date(Date.now() - 90 * 86400000).toISOString().slice(0, 10),
    'all': '2000-01-01',
  }

  const txs = TRANSACTIONS
    .filter(t => t.clientId === clientId)
    .filter(t => t.date >= cutoff[range])
    .filter(t => statusFilter === 'all' || t.status === statusFilter)
    .sort((a, b) => b.date.localeCompare(a.date))

  return (
    <div>
      {/* Filters */}
      <div className="flex items-center gap-3 mb-4">
        <div className="flex gap-1 bg-slate-100 rounded-lg p-1">
          {(['30d','90d','all'] as Range[]).map(r => (
            <button key={r} onClick={() => setRange(r)}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${range === r ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>
              {r === 'all' ? 'All time' : `Last ${r}`}
            </button>
          ))}
        </div>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value as TxStatus | 'all')}
          className="border border-slate-200 rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:border-orange-400 bg-white">
          <option value="all">All Status</option>
          <option value="paid">Paid</option>
          <option value="invoiced">Invoiced</option>
          <option value="completed">Completed</option>
          <option value="pending">Pending</option>
        </select>
        <span className="text-xs text-slate-400">{txs.length} transaction{txs.length !== 1 ? 's' : ''}</span>
      </div>

      {txs.length === 0 ? (
        <EmptyState icon="📄" title="No transactions" message="No transactions match the current filters." />
      ) : (
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs text-slate-400 border-b border-slate-200 bg-slate-50">
                <th className="text-left px-4 py-2.5 font-medium">Date</th>
                <th className="text-left px-3 py-2.5 font-medium">Vessel</th>
                <th className="text-left px-3 py-2.5 font-medium">Port</th>
                <th className="text-left px-3 py-2.5 font-medium">Products</th>
                <th className="text-right px-3 py-2.5 font-medium">Amount</th>
                <th className="text-left px-3 py-2.5 font-medium">Status</th>
                <th className="text-left px-3 py-2.5 font-medium">Invoice</th>
              </tr>
            </thead>
            <tbody>
              {txs.map(tx => {
                const vessel = VESSELS.find(v => v.id === tx.vesselId)
                const prodSummary = tx.products.map(p => {
                  const prod = PRODUCTS.find(pr => pr.id === p.productId)
                  return `${prod?.name?.split(' ')[0] ?? '?'} ${p.quantity.toLocaleString()}L`
                }).join(' · ')

                return (
                  <tr key={tx.id} className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="px-4 py-3 text-xs text-slate-600 whitespace-nowrap">{formatDate(tx.date)}</td>
                    <td className="px-3 py-3 text-xs">
                      <p className="font-medium text-slate-800">{vessel?.name}</p>
                      <p className="text-slate-400">{vessel?.type}</p>
                    </td>
                    <td className="px-3 py-3 text-xs text-slate-500 whitespace-nowrap">{tx.port}</td>
                    <td className="px-3 py-3 text-xs text-slate-600 max-w-[180px] truncate">{prodSummary}</td>
                    <td className="px-3 py-3 text-right text-xs font-bold text-slate-800 whitespace-nowrap">
                      {formatCurrency(tx.totalAmount, tx.currency)}
                    </td>
                    <td className="px-3 py-3">
                      <Badge label={tx.status} colorClass={TX_STATUS_COLORS[tx.status]} />
                    </td>
                    <td className="px-3 py-3 text-xs font-mono text-slate-400">{tx.invoiceNumber}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
