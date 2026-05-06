import { useState } from 'react'
import { TRANSACTIONS } from '../data/transactions'
import { CLIENTS } from '../data/clients'
import { VESSELS } from '../data/vessels'
import { PRODUCTS } from '../data/products'
import { Badge, TX_STATUS_COLORS, REGION_COLORS } from '../components/ui/Badge'
import { formatDate, formatCurrency, toAED, formatAED, PORTS } from '../lib/utils'
import type { Region, TxStatus } from '../types'

interface Props { onNavigate: (id: string, clientId?: string) => void }

type DateRange = 'today' | 'week' | 'month' | '3months' | 'all'

const REGIONS: Region[] = ['Dubai', 'Abu Dhabi', 'Fujairah', 'Sharjah', 'Oman']

function cutoffForRange(r: DateRange): string {
  const now = new Date()
  if (r === 'today')   return now.toISOString().slice(0, 10)
  if (r === 'week')    { now.setDate(now.getDate() - 7);   return now.toISOString().slice(0, 10) }
  if (r === 'month')   { now.setDate(now.getDate() - 30);  return now.toISOString().slice(0, 10) }
  if (r === '3months') { now.setDate(now.getDate() - 90);  return now.toISOString().slice(0, 10) }
  return '2000-01-01'
}

export function Transactions({ onNavigate }: Props) {
  const [dateRange, setDateRange] = useState<DateRange>('all')
  const [region, setRegion] = useState<Region | 'All'>('All')
  const [port, setPort] = useState('All')
  const [productType, setProductType] = useState<'all' | 'diesel' | 'lubricant'>('all')
  const [status, setStatus] = useState<TxStatus | 'all'>('all')
  const [expanded, setExpanded] = useState<string | null>(null)

  const availablePorts = region === 'All'
    ? PORTS
    : PORTS.filter(p => p.region === region)

  const cutoff = cutoffForRange(dateRange)

  const filtered = TRANSACTIONS
    .filter(t => dateRange === 'today' ? t.date === cutoff : t.date >= cutoff)
    .filter(t => region === 'All' || t.region === region)
    .filter(t => port === 'All' || t.port === port)
    .filter(t => {
      if (productType === 'all') return true
      return t.products.some(p => {
        const prod = PRODUCTS.find(pr => pr.id === p.productId)
        return prod?.type === productType
      })
    })
    .filter(t => status === 'all' || t.status === status)
    .sort((a, b) => b.date.localeCompare(a.date))

  const totalAED = filtered.reduce((s, t) => s + toAED(t.totalAmount, t.currency), 0)
  const dieselLiters = filtered.reduce((s, t) => s + t.products.filter(p => PRODUCTS.find(pr => pr.id === p.productId)?.type === 'diesel').reduce((ps, p) => ps + p.quantity, 0), 0)
  const lubLiters = filtered.reduce((s, t) => s + t.products.filter(p => PRODUCTS.find(pr => pr.id === p.productId)?.type === 'lubricant').reduce((ps, p) => ps + p.quantity, 0), 0)

  return (
    <div className="flex-1 overflow-y-auto bg-slate-50 p-6">
      <div className="flex items-start justify-between mb-5">
        <div>
          <h1 className="text-xl font-bold text-slate-800">Transactions</h1>
          <p className="text-sm text-slate-500 mt-0.5">{TRANSACTIONS.length} total transactions</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 mb-4">
        <div className="flex gap-1 bg-white border border-slate-200 rounded-lg p-1">
          {(['today','week','month','3months','all'] as DateRange[]).map(r => (
            <button key={r} onClick={() => setDateRange(r)}
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${dateRange === r ? 'bg-orange-500 text-white' : 'text-slate-500 hover:text-slate-700'}`}>
              {r === 'today' ? 'Today' : r === 'week' ? '7d' : r === 'month' ? '30d' : r === '3months' ? '90d' : 'All'}
            </button>
          ))}
        </div>

        <select value={region} onChange={e => { setRegion(e.target.value as Region | 'All'); setPort('All') }}
          className="border border-slate-200 rounded-lg px-3 py-1.5 text-xs bg-white focus:outline-none focus:border-orange-400">
          <option value="All">All Regions</option>
          {REGIONS.map(r => <option key={r} value={r}>{r}</option>)}
        </select>

        <select value={port} onChange={e => setPort(e.target.value)}
          className="border border-slate-200 rounded-lg px-3 py-1.5 text-xs bg-white focus:outline-none focus:border-orange-400">
          <option value="All">All Ports</option>
          {availablePorts.map(p => <option key={p.name} value={p.name}>{p.name}</option>)}
        </select>

        <select value={productType} onChange={e => setProductType(e.target.value as 'all' | 'diesel' | 'lubricant')}
          className="border border-slate-200 rounded-lg px-3 py-1.5 text-xs bg-white focus:outline-none focus:border-orange-400">
          <option value="all">All Products</option>
          <option value="diesel">Diesel</option>
          <option value="lubricant">Lubricant</option>
        </select>

        <select value={status} onChange={e => setStatus(e.target.value as TxStatus | 'all')}
          className="border border-slate-200 rounded-lg px-3 py-1.5 text-xs bg-white focus:outline-none focus:border-orange-400">
          <option value="all">All Status</option>
          <option value="paid">Paid</option>
          <option value="invoiced">Invoiced</option>
          <option value="completed">Completed</option>
          <option value="pending">Pending</option>
        </select>

        {(region !== 'All' || port !== 'All' || productType !== 'all' || status !== 'all' || dateRange !== 'all') && (
          <button onClick={() => { setRegion('All'); setPort('All'); setProductType('all'); setStatus('all'); setDateRange('all') }}
            className="text-xs text-orange-500 hover:text-orange-600 underline">Clear filters</button>
        )}
      </div>

      {/* Stats strip */}
      <div className="grid grid-cols-4 gap-3 mb-4">
        {[
          { label: 'Transactions', value: String(filtered.length) },
          { label: 'Total Value', value: formatAED(totalAED) },
          { label: 'Diesel Volume', value: `${dieselLiters.toLocaleString()} L` },
          { label: 'Lubricant Volume', value: `${lubLiters.toLocaleString()} L` },
        ].map(s => (
          <div key={s.label} className="bg-white rounded-lg border border-slate-200 px-4 py-2.5">
            <p className="text-xs text-slate-400">{s.label}</p>
            <p className="text-sm font-bold text-slate-800">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-xs text-slate-400 border-b border-slate-200 bg-slate-50">
              <th className="text-left px-4 py-3 font-medium">Date</th>
              <th className="text-left px-3 py-3 font-medium">Invoice</th>
              <th className="text-left px-3 py-3 font-medium">Client</th>
              <th className="text-left px-3 py-3 font-medium">Vessel</th>
              <th className="text-left px-3 py-3 font-medium">Port</th>
              <th className="text-left px-3 py-3 font-medium">Products</th>
              <th className="text-right px-3 py-3 font-medium">Amount</th>
              <th className="text-left px-3 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(tx => {
              const client = CLIENTS.find(c => c.id === tx.clientId)
              const vessel = VESSELS.find(v => v.id === tx.vesselId)
              const prodSummary = tx.products.map(p => {
                const prod = PRODUCTS.find(pr => pr.id === p.productId)
                return `${prod?.name?.split('(')[0]?.trim() ?? '?'} ${p.quantity.toLocaleString()}L`
              }).join(' · ')
              const isExpanded = expanded === tx.id

              return [
                <tr
                  key={tx.id}
                  onClick={() => setExpanded(isExpanded ? null : tx.id)}
                  className="border-b border-slate-100 hover:bg-slate-50 cursor-pointer"
                >
                  <td className="px-4 py-3 text-xs text-slate-500 whitespace-nowrap">{formatDate(tx.date)}</td>
                  <td className="px-3 py-3 text-xs font-mono text-orange-500">{tx.invoiceNumber}</td>
                  <td className="px-3 py-3">
                    <button className="text-xs font-semibold text-slate-800 hover:text-orange-500 text-left"
                      onClick={e => { e.stopPropagation(); onNavigate('client-detail', tx.clientId) }}>
                      {client?.name}
                    </button>
                    <p className="text-xs text-slate-400">{client?.company?.split(' ').slice(0, 3).join(' ')}</p>
                  </td>
                  <td className="px-3 py-3 text-xs text-slate-600">{vessel?.name}</td>
                  <td className="px-3 py-3 text-xs text-slate-500">
                    <p>{tx.port}</p>
                    <Badge label={tx.region} colorClass={REGION_COLORS[tx.region]} className="mt-0.5" />
                  </td>
                  <td className="px-3 py-3 text-xs text-slate-600 max-w-[200px] truncate">{prodSummary}</td>
                  <td className="px-3 py-3 text-right font-bold text-slate-800 text-xs whitespace-nowrap">
                    {formatCurrency(tx.totalAmount, tx.currency)}
                  </td>
                  <td className="px-3 py-3">
                    <Badge label={tx.status} colorClass={TX_STATUS_COLORS[tx.status]} />
                  </td>
                </tr>,
                isExpanded && (
                  <tr key={`${tx.id}-expand`} className="bg-slate-50 border-b border-slate-200">
                    <td colSpan={8} className="px-6 py-4">
                      <div className="grid grid-cols-2 gap-6">
                        <div>
                          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Product Lines</p>
                          <table className="w-full text-xs">
                            <thead>
                              <tr className="text-slate-400">
                                <th className="text-left pb-1 font-medium">Product</th>
                                <th className="text-right pb-1 font-medium">Qty</th>
                                <th className="text-right pb-1 font-medium">Unit Price</th>
                                <th className="text-right pb-1 font-medium">Line Total</th>
                              </tr>
                            </thead>
                            <tbody>
                              {tx.products.map((p, i) => {
                                const prod = PRODUCTS.find(pr => pr.id === p.productId)
                                return (
                                  <tr key={i} className="border-t border-slate-200">
                                    <td className="py-1 text-slate-700">{prod?.name}</td>
                                    <td className="py-1 text-right text-slate-600">{p.quantity.toLocaleString()} {p.unit}</td>
                                    <td className="py-1 text-right text-slate-600">${p.unitPrice}/{p.unit.slice(0,1)}</td>
                                    <td className="py-1 text-right font-semibold text-slate-700">
                                      ${(p.quantity * p.unitPrice).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                                    </td>
                                  </tr>
                                )
                              })}
                            </tbody>
                          </table>
                        </div>
                        <div className="text-xs text-slate-600 space-y-1">
                          <p><span className="text-slate-400">Invoice: </span><span className="font-mono">{tx.invoiceNumber}</span></p>
                          <p><span className="text-slate-400">Currency: </span>{tx.currency}</p>
                          {tx.notes && <p><span className="text-slate-400">Notes: </span>{tx.notes}</p>}
                        </div>
                      </div>
                    </td>
                  </tr>
                ),
              ]
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
