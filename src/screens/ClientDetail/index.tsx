import { useState } from 'react'
import { CLIENTS } from '../../data/clients'
import { TRANSACTIONS } from '../../data/transactions'
import { Badge, REGION_COLORS } from '../../components/ui/Badge'
import { formatAED, getInitials, toAED } from '../../lib/utils'
import { OverviewTab } from './OverviewTab'
import { VesselsTab } from './VesselsTab'
import { TransactionsTab } from './TransactionsTab'
import { CommunicationsTab } from './CommunicationsTab'

type Tab = 'overview' | 'vessels' | 'transactions' | 'communications'

interface Props {
  clientId: string
  onNavigate: (id: string, clientId?: string) => void
}

export function ClientDetail({ clientId, onNavigate }: Props) {
  const [activeClientId, setActiveClientId] = useState(clientId)
  const [tab, setTab] = useState<Tab>('overview')

  const client = CLIENTS.find(c => c.id === activeClientId)!

  return (
    <div className="flex-1 flex overflow-hidden">
      {/* Left panel: client list */}
      <div className="w-60 bg-white border-r border-slate-200 flex flex-col flex-shrink-0">
        <div className="p-3 border-b border-slate-100">
          <button onClick={() => onNavigate('clients')} className="text-xs text-slate-500 hover:text-orange-500 flex items-center gap-1">
            ← All Clients
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-2">
          {CLIENTS.map(c => {
            const txs = TRANSACTIONS.filter(t => t.clientId === c.id)
            const totalSpent = txs.reduce((s, t) => s + toAED(t.totalAmount, t.currency), 0)
            const isActive = c.id === activeClientId

            return (
              <button
                key={c.id}
                onClick={() => { setActiveClientId(c.id); setTab('overview') }}
                className={`w-full text-left p-2.5 rounded-lg mb-0.5 transition-colors border-l-2 ${
                  isActive ? 'bg-orange-50 border-orange-500' : 'border-transparent hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-2">
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${isActive ? 'bg-orange-500 text-white' : 'bg-slate-200 text-slate-600'}`}>
                    {getInitials(c.name)}
                  </div>
                  <div className="min-w-0">
                    <p className={`text-xs font-semibold truncate ${isActive ? 'text-orange-600' : 'text-slate-700'}`}>{c.name}</p>
                    <p className="text-xs text-slate-400 truncate">{formatAED(totalSpent)}</p>
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex flex-col overflow-hidden bg-slate-50">
        {/* Client header */}
        <div className="bg-white border-b border-slate-200 px-6 py-4">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center text-orange-400 font-bold text-sm">
                {getInitials(client.name)}
              </div>
              <div>
                <h1 className="text-lg font-bold text-slate-800">{client.name}</h1>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-sm text-slate-500">{client.company}</span>
                  <Badge label={client.region} colorClass={REGION_COLORS[client.region]} />
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span className="text-green-600 font-medium">💬 {client.whatsapp}</span>
              <span>·</span>
              <span>{client.phone}</span>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-1 mt-4">
            {(['overview','vessels','transactions','communications'] as Tab[]).map(t => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  tab === t ? 'bg-orange-500 text-white' : 'text-slate-500 hover:bg-slate-100'
                }`}
              >
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Tab content */}
        <div className="flex-1 overflow-y-auto p-6">
          {tab === 'overview'        && <OverviewTab client={client} />}
          {tab === 'vessels'         && <VesselsTab clientId={activeClientId} />}
          {tab === 'transactions'    && <TransactionsTab clientId={activeClientId} />}
          {tab === 'communications'  && <CommunicationsTab clientId={activeClientId} />}
        </div>
      </div>
    </div>
  )
}
