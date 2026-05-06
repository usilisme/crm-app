import { useState } from 'react'
import './index.css'
import { Sidebar } from './components/layout/Sidebar'
import { Topbar } from './components/layout/Topbar'
import { Dashboard } from './screens/Dashboard'
import { Clients } from './screens/Clients'
import { ClientDetail } from './screens/ClientDetail'
import { Transactions } from './screens/Transactions'
import { Products } from './screens/Products'
import { NewTransaction } from './screens/NewTransaction'

type ScreenId = 'dashboard' | 'clients' | 'client-detail' | 'transactions' | 'products'

export default function App() {
  const [screen, setScreen] = useState<ScreenId>('dashboard')
  const [selectedClientId, setSelectedClientId] = useState<string | null>(null)
  const [showNewTx, setShowNewTx] = useState(false)

  function navigate(id: string, clientId?: string) {
    if (id === 'new-transaction') {
      setShowNewTx(true)
      return
    }
    if (id === 'client-detail' && clientId) {
      setSelectedClientId(clientId)
    }
    setScreen(id as ScreenId)
  }

  return (
    <div style={{ display: 'flex', width: '100%', height: '100vh', overflow: 'hidden' }}>
      <Sidebar active={screen} onNavigate={navigate} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <Topbar screen={screen} onNavigate={navigate} />
        <div style={{ flex: 1, overflow: 'hidden', display: 'flex' }}>
          {screen === 'dashboard'    && <Dashboard onNavigate={navigate} />}
          {screen === 'clients'      && <Clients onNavigate={navigate} />}
          {screen === 'client-detail' && selectedClientId && <ClientDetail clientId={selectedClientId} onNavigate={navigate} />}
          {screen === 'transactions' && <Transactions onNavigate={navigate} />}
          {screen === 'products'     && <Products />}
        </div>
      </div>
      {showNewTx && (
        <NewTransaction
          defaultClientId={screen === 'client-detail' ? selectedClientId : null}
          onClose={() => setShowNewTx(false)}
        />
      )}
    </div>
  )
}
