import { useState } from 'react'
import { CLIENTS } from '../data/clients'
import { VESSELS } from '../data/vessels'
import { TRANSACTIONS } from '../data/transactions'
import { Badge, REGION_COLORS } from '../components/ui/Badge'
import { formatAED, formatDateShort, getInitials, toAED } from '../lib/utils'
import type { Region } from '../types'

interface Props { onNavigate: (id: string, clientId?: string) => void }

const REGIONS: Region[] = ['Dubai', 'Abu Dhabi', 'Fujairah', 'Sharjah', 'Oman']

export function Clients({ onNavigate }: Props) {
  const [search, setSearch] = useState('')
  const [regionFilter, setRegionFilter] = useState<Region | 'All'>('All')

  const filtered = CLIENTS.filter(c => {
    const q = search.toLowerCase()
    const matchSearch = !q || c.name.toLowerCase().includes(q) || c.company.toLowerCase().includes(q) || c.phone.includes(q)
    const matchRegion = regionFilter === 'All' || c.region === regionFilter
    return matchSearch && matchRegion
  })

  return (
    <div className="flex-1 overflow-y-auto bg-slate-50 p-6">
      {/* Header */}
      <div className="flex items-start justify-between mb-5">
        <div>
          <h1 className="text-xl font-bold text-slate-800">Clients</h1>
          <p className="text-sm text-slate-500 mt-0.5">{CLIENTS.length} clients across 5 regions</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 mb-5">
        <input
          type="text"
          placeholder="Search name, company, phone..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="border border-slate-200 rounded-lg px-3 py-2 text-sm w-64 focus:outline-none focus:border-orange-400 bg-white"
        />
        <select
          value={regionFilter}
          onChange={e => setRegionFilter(e.target.value as Region | 'All')}
          className="border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-orange-400 bg-white"
        >
          <option value="All">All Regions</option>
          {REGIONS.map(r => <option key={r} value={r}>{r}</option>)}
        </select>
        <span className="text-sm text-slate-500">Showing {filtered.length} of {CLIENTS.length}</span>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-xs text-slate-400 border-b border-slate-200 bg-slate-50">
              <th className="text-left px-5 py-3 font-medium">Client</th>
              <th className="text-left px-3 py-3 font-medium">Region</th>
              <th className="text-left px-3 py-3 font-medium">Phone</th>
              <th className="text-center px-3 py-3 font-medium">Vessels</th>
              <th className="text-left px-3 py-3 font-medium">Last Transaction</th>
              <th className="text-right px-3 py-3 font-medium">Total Spent</th>
              <th className="text-left px-3 py-3 font-medium">Status</th>
              <th className="px-3 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(client => {
              const vesselCount = VESSELS.filter(v => v.clientId === client.id).length
              const txs = TRANSACTIONS.filter(t => t.clientId === client.id).sort((a, b) => b.date.localeCompare(a.date))
              const lastTx = txs[0]
              const totalSpentAED = txs.reduce((s, t) => s + toAED(t.totalAmount, t.currency), 0)
              const since90 = new Date(); since90.setDate(since90.getDate() - 90)
              const isActive = lastTx && new Date(lastTx.date) >= since90

              return (
                <tr
                  key={client.id}
                  className="border-b border-slate-100 hover:bg-slate-50 cursor-pointer"
                  onClick={() => onNavigate('client-detail', client.id)}
                >
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-slate-800 rounded-full flex items-center justify-center text-orange-400 text-xs font-bold flex-shrink-0">
                        {getInitials(client.name)}
                      </div>
                      <div>
                        <p className="font-semibold text-slate-800">{client.name}</p>
                        <p className="text-xs text-slate-400">{client.company}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-3.5">
                    <Badge label={client.region} colorClass={REGION_COLORS[client.region]} />
                  </td>
                  <td className="px-3 py-3.5 text-xs font-mono text-slate-600">
                    {client.phone}
                    {client.whatsapp && <span className="ml-1 text-green-600" title="WhatsApp">💬</span>}
                  </td>
                  <td className="px-3 py-3.5 text-center">
                    <span className="inline-flex items-center justify-center w-7 h-7 bg-slate-100 text-slate-600 text-xs font-semibold rounded-full">
                      {vesselCount}
                    </span>
                  </td>
                  <td className="px-3 py-3.5 text-xs text-slate-500">
                    {lastTx ? <><span className="font-medium text-slate-700">{formatDateShort(lastTx.date)}</span><br />{lastTx.port}</> : '—'}
                  </td>
                  <td className="px-3 py-3.5 text-right font-bold text-slate-800 text-sm">
                    {formatAED(totalSpentAED)}
                  </td>
                  <td className="px-3 py-3.5">
                    <Badge
                      label={isActive ? 'Active' : 'Inactive'}
                      colorClass={isActive ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'}
                    />
                  </td>
                  <td className="px-3 py-3.5">
                    <span className="text-orange-500 font-medium text-xs">View →</span>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
