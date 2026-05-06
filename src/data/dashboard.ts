import { TRANSACTIONS } from './transactions'
import { CLIENTS } from './clients'
import type { MonthlyRevPoint, RegionSalesPoint, TopClient } from '../types'
import { toAED } from '../lib/utils'

// Pre-computed from TRANSACTIONS (Nov 2025 – May 2026)

export const MONTHLY_REVENUE: MonthlyRevPoint[] = [
  { month: 'Nov', aed: 447548 },
  { month: 'Dec', aed: 380113 },
  { month: 'Jan', aed: 373264 },
  { month: 'Feb', aed: 448760 },
  { month: 'Mar', aed: 502194 },
  { month: 'Apr', aed: 326440 },
  { month: 'May', aed: 397704 },
]

export const SALES_BY_REGION: RegionSalesPoint[] = [
  { region: 'Dubai', amount: 1052532, txCount: 18 },
  { region: 'Abu Dhabi', amount: 634880, txCount: 10 },
  { region: 'Fujairah', amount: 854728, txCount: 7 },
  { region: 'Sharjah', amount: 199024, txCount: 3 },
  { region: 'Oman', amount: 68419, txCount: 2 },
]

// Top 5 clients by total AED spend
export const TOP_CLIENTS: TopClient[] = [
  { clientId: 'C-001', name: 'Rashid Al Maktoum', company: 'Al Maktoum Marine Holdings LLC', totalSpent: 412633, txCount: 7 },
  { clientId: 'C-009', name: 'Tariq Al Suwaidi', company: 'Fujairah Bunkering LLC', totalSpent: 848728, txCount: 4 },
  { clientId: 'C-008', name: 'Omar Al Dhaheri', company: 'ADNOC Offshore Logistics', totalSpent: 600498, txCount: 3 },
  { clientId: 'C-004', name: 'Khalid Al Habtoor', company: 'Al Habtoor Marine Leisure LLC', totalSpent: 200238, txCount: 4 },
  { clientId: 'C-006', name: 'Abdullah Al Mazrouei', company: 'Mina Zayed Marine Services LLC', totalSpent: 275616, txCount: 4 },
]

export const RECENT_TRANSACTIONS = [...TRANSACTIONS]
  .sort((a, b) => b.date.localeCompare(a.date))
  .slice(0, 8)

// KPIs
const allAED = TRANSACTIONS.reduce((s, t) => s + toAED(t.totalAmount, t.currency), 0)
const thisMonth = TRANSACTIONS.filter(t => t.date >= '2026-05-01')
const lastMonth = TRANSACTIONS.filter(t => t.date >= '2026-04-01' && t.date < '2026-05-01')
const since90 = new Date(); since90.setDate(since90.getDate() - 90)
const since90Str = since90.toISOString().slice(0, 10)
const recentClientIds = new Set(TRANSACTIONS.filter(t => t.date >= since90Str).map(t => t.clientId))
const pending = TRANSACTIONS.filter(t => t.status === 'invoiced' || t.status === 'pending')

export const KPI = {
  totalRevenueAED: Math.round(allAED),
  revenueThisMonthAED: Math.round(thisMonth.reduce((s, t) => s + toAED(t.totalAmount, t.currency), 0)),
  revenueLastMonthAED: Math.round(lastMonth.reduce((s, t) => s + toAED(t.totalAmount, t.currency), 0)),
  activeClients: recentClientIds.size,
  txThisMonth: thisMonth.length,
  txLastMonth: lastMonth.length,
  pendingInvoices: pending.length,
  pendingAmountAED: Math.round(pending.reduce((s, t) => s + toAED(t.totalAmount, t.currency), 0)),
  totalClients: CLIENTS.length,
  totalTransactions: TRANSACTIONS.length,
}
