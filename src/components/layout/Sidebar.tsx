import { cn } from '../../lib/utils'

const NAV = [
  { id: 'dashboard',    label: 'Dashboard',     icon: '⊞', group: null },
  { id: 'clients',      label: 'Clients',        icon: '👤', group: 'CLIENTS & FLEET' },
  { id: 'transactions', label: 'Transactions',   icon: '💳', group: 'OPERATIONS' },
  { id: 'products',     label: 'Products',       icon: '🧴', group: 'OPERATIONS' },
]

interface SidebarProps {
  active: string
  onNavigate: (id: string) => void
}

export function Sidebar({ active, onNavigate }: SidebarProps) {
  let lastGroup: string | null = null

  return (
    <div className="w-56 flex-shrink-0 bg-slate-950 flex flex-col h-full">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <span className="text-orange-500 text-2xl">⚓</span>
          <div>
            <p className="text-white font-bold text-sm leading-tight">MarineFuel CRM</p>
            <p className="text-slate-500 text-xs">Gulf Operations</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-4 px-3">
        {NAV.map(item => {
          const showGroup = item.group !== null && item.group !== lastGroup
          lastGroup = item.group
          const isActive = active === item.id

          return (
            <div key={item.id}>
              {showGroup && (
                <p className="text-slate-500 text-xs uppercase tracking-widest px-2 pt-4 pb-1">
                  {item.group}
                </p>
              )}
              <button
                onClick={() => onNavigate(item.id)}
                className={cn(
                  'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors mb-0.5',
                  isActive
                    ? 'bg-orange-500 text-white'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                )}
              >
                <span className="text-base">{item.icon}</span>
                {item.label}
              </button>
            </div>
          )
        })}
      </nav>

      {/* User footer */}
      <div className="px-4 py-4 border-t border-slate-800 flex items-center gap-3">
        <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
          AA
        </div>
        <div className="overflow-hidden">
          <p className="text-white text-xs font-medium truncate">Ahmed Al Rashidi</p>
          <p className="text-slate-500 text-xs">Sales Manager</p>
        </div>
      </div>
    </div>
  )
}
