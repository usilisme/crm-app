const SCREEN_LABELS: Record<string, string> = {
  dashboard:    'Dashboard',
  clients:      'Clients',
  'client-detail': 'Client Detail',
  transactions: 'Transactions',
  products:     'Products',
}

interface TopbarProps {
  screen: string
  onNavigate: (id: string) => void
}

export function Topbar({ screen, onNavigate }: TopbarProps) {
  return (
    <div className="h-12 bg-white border-b border-slate-200 flex items-center justify-between px-5 flex-shrink-0">
      <div className="flex items-center gap-2 text-sm text-slate-500">
        <span>MarineFuel CRM</span>
        <span>›</span>
        <span className="font-medium text-slate-800">{SCREEN_LABELS[screen] ?? screen}</span>
      </div>
      <div className="flex items-center gap-3">
        <input
          type="text"
          placeholder="Search clients, vessels..."
          className="text-sm border border-slate-200 rounded-lg px-3 py-1.5 w-52 focus:outline-none focus:border-orange-400 bg-slate-50"
        />
        <button
          onClick={() => onNavigate('new-transaction')}
          className="flex items-center gap-1.5 px-4 py-1.5 bg-orange-500 text-white text-sm font-medium rounded-lg hover:bg-orange-600 transition-colors"
        >
          <span className="text-base leading-none">＋</span> New Transaction
        </button>
      </div>
    </div>
  )
}
