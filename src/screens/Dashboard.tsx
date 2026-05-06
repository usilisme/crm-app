import { KPI, MONTHLY_REVENUE, SALES_BY_REGION, TOP_CLIENTS, RECENT_TRANSACTIONS } from '../data/dashboard'
import { CLIENTS } from '../data/clients'
import { VESSELS } from '../data/vessels'
import { KpiCard } from '../components/ui/KpiCard'
import { BarChart } from '../components/ui/BarChart'
import { LineChart } from '../components/ui/LineChart'
import { Badge, TX_STATUS_COLORS } from '../components/ui/Badge'
import { formatAED, formatDateShort } from '../lib/utils'

interface Props { onNavigate: (id: string, clientId?: string) => void }

export function Dashboard({ onNavigate }: Props) {
  const trendPct = KPI.revenueLastMonthAED
    ? Math.round(((KPI.revenueThisMonthAED - KPI.revenueLastMonthAED) / KPI.revenueLastMonthAED) * 100)
    : 0

  return (
    <div className="flex-1 overflow-y-auto bg-slate-50 p-6">
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-slate-800">Sales Dashboard</h1>
          <p className="text-sm text-slate-500 mt-0.5">Gulf Marine Fuel Operations · May 2026</p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <KpiCard
          label="Total Revenue"
          main={formatAED(KPI.totalRevenueAED)}
          sub="All time"
          icon="💰"
        />
        <KpiCard
          label="This Month"
          main={formatAED(KPI.revenueThisMonthAED)}
          sub="vs last month"
          trendPct={trendPct}
          icon="📈"
        />
        <KpiCard
          label="Active Clients"
          main={String(KPI.activeClients)}
          sub={`of ${KPI.totalClients} total`}
          icon="👥"
        />
        <KpiCard
          label="Pending Amount"
          main={formatAED(KPI.pendingAmountAED)}
          sub={`${KPI.pendingInvoices} invoices`}
          icon="⏳"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-5 gap-4 mb-6">
        <div className="col-span-3 bg-white rounded-xl border border-slate-200 shadow-sm p-5">
          <p className="text-sm font-semibold text-slate-700 mb-1">Revenue Trend</p>
          <p className="text-xs text-slate-400 mb-3">Last 7 months (AED)</p>
          <div className="h-44">
            <LineChart data={MONTHLY_REVENUE.map(r => ({ label: r.month, value: r.aed }))} height={176} />
          </div>
        </div>
        <div className="col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm p-5">
          <p className="text-sm font-semibold text-slate-700 mb-1">Sales by Region</p>
          <p className="text-xs text-slate-400 mb-3">Total AED value</p>
          <div className="h-44">
            <BarChart data={SALES_BY_REGION.map(r => ({ label: r.region.split(' ')[0], value: r.amount }))} height={176} />
          </div>
        </div>
      </div>

      {/* Tables */}
      <div className="grid grid-cols-5 gap-4">
        {/* Recent Transactions */}
        <div className="col-span-3 bg-white rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-100">
            <p className="text-sm font-semibold text-slate-700">Recent Transactions</p>
            <button onClick={() => onNavigate('transactions')} className="text-xs text-orange-500 hover:text-orange-600 font-medium">
              View all →
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-xs text-slate-400 border-b border-slate-100">
                  <th className="text-left px-5 py-2 font-medium">Date</th>
                  <th className="text-left px-3 py-2 font-medium">Client</th>
                  <th className="text-left px-3 py-2 font-medium">Port</th>
                  <th className="text-right px-3 py-2 font-medium">Amount</th>
                  <th className="text-left px-3 py-2 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {RECENT_TRANSACTIONS.map(tx => {
                  const client = CLIENTS.find(c => c.id === tx.clientId)
                  const vessel = VESSELS.find(v => v.id === tx.vesselId)
                  return (
                    <tr key={tx.id} className="border-b border-slate-50 hover:bg-slate-50 cursor-pointer" onClick={() => onNavigate('transactions')}>
                      <td className="px-5 py-2.5 text-slate-500 text-xs whitespace-nowrap">{formatDateShort(tx.date)}</td>
                      <td className="px-3 py-2.5">
                        <p className="font-medium text-slate-800 text-xs">{client?.name}</p>
                        <p className="text-slate-400 text-xs">{vessel?.name}</p>
                      </td>
                      <td className="px-3 py-2.5 text-xs text-slate-500 whitespace-nowrap">{tx.port}</td>
                      <td className="px-3 py-2.5 text-right font-semibold text-slate-800 text-xs whitespace-nowrap">
                        {tx.currency} {tx.totalAmount.toLocaleString()}
                      </td>
                      <td className="px-3 py-2.5">
                        <Badge label={tx.status} colorClass={TX_STATUS_COLORS[tx.status]} />
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Clients */}
        <div className="col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-100">
            <p className="text-sm font-semibold text-slate-700">Top Clients</p>
            <button onClick={() => onNavigate('clients')} className="text-xs text-orange-500 hover:text-orange-600 font-medium">
              View all →
            </button>
          </div>
          <div className="p-3 space-y-1">
            {TOP_CLIENTS.map((tc, i) => {
              return (
                <div
                  key={tc.clientId}
                  className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-slate-50 cursor-pointer"
                  onClick={() => onNavigate('client-detail', tc.clientId)}
                >
                  <span className="text-xs font-bold text-slate-400 w-4">{i + 1}</span>
                  <div className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center text-orange-400 text-xs font-bold flex-shrink-0">
                    {tc.name.split(' ').slice(0, 2).map(w => w[0]).join('')}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-slate-800 truncate">{tc.name}</p>
                    <p className="text-xs text-slate-400 truncate">{tc.company}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-xs font-bold text-slate-800">{formatAED(tc.totalSpent)}</p>
                    <p className="text-xs text-slate-400">{tc.txCount} tx</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
