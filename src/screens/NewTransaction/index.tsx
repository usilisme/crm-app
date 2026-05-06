import { useState } from 'react'
import { TRANSACTIONS } from '../../data/transactions'
import { StepClient } from './StepClient'
import { StepVessel } from './StepVessel'
import { StepPort } from './StepPort'
import { StepProducts } from './StepProducts'
import { StepConfirm } from './StepConfirm'
import type { TransactionProduct, Currency, Region } from '../../types'

export interface TxDraft {
  clientId: string
  vesselId: string
  port: string
  region: Region
  date: string
  invoiceNumber: string
  products: TransactionProduct[]
  currency: Currency
}

interface Props {
  defaultClientId?: string | null
  onClose: () => void
}

const STEPS = ['Client', 'Vessel', 'Port & Date', 'Products', 'Review']

const nextInvoice = () => {
  const nums = TRANSACTIONS.map(t => parseInt(t.invoiceNumber.split('-')[2] ?? '0')).filter(Boolean)
  const next = Math.max(...nums, 0) + 1
  return `INV-2026-${String(next).padStart(4, '0')}`
}

export function NewTransaction({ defaultClientId, onClose }: Props) {
  const [step, setStep] = useState(defaultClientId ? 1 : 0)
  const [notes, setNotes] = useState('')
  const [saved, setSaved] = useState(false)
  const [draft, setDraft] = useState<TxDraft>({
    clientId: defaultClientId ?? '',
    vesselId: '',
    port: '',
    region: 'Dubai',
    date: new Date().toISOString().slice(0, 10),
    invoiceNumber: nextInvoice(),
    products: [{ productId: 'P-001', quantity: 5000, unit: 'liters', unitPrice: 0.92 }],
    currency: 'AED',
  })

  function canProceed(): boolean {
    if (step === 0) return !!draft.clientId
    if (step === 1) return !!draft.vesselId
    if (step === 2) return !!draft.port && !!draft.date
    if (step === 3) return draft.products.length > 0 && draft.products.every(p => p.quantity > 0)
    return true
  }

  function handleConfirm() {
    const total = draft.products.reduce((s, p) => s + p.quantity * p.unitPrice, 0)
    const newTx = {
      id: `T-NEW-${Date.now()}`,
      ...draft,
      totalAmount: Math.round(total),
      status: 'pending' as const,
      notes,
    }
    TRANSACTIONS.push(newTx)
    setSaved(true)
  }

  if (saved) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8 text-center">
          <div className="text-5xl mb-4">✅</div>
          <h2 className="text-xl font-bold text-slate-800 mb-2">Transaction Saved</h2>
          <p className="text-slate-500 text-sm mb-1">Invoice <span className="font-mono font-semibold text-orange-500">{draft.invoiceNumber}</span></p>
          <p className="text-slate-400 text-xs mb-6">Added to transactions list</p>
          <button onClick={onClose} className="px-6 py-2.5 bg-orange-500 text-white font-medium rounded-lg hover:bg-orange-600 transition-colors">
            Done
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <h2 className="font-bold text-slate-800">New Transaction</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 text-xl leading-none">×</button>
        </div>

        {/* Progress */}
        <div className="px-6 pt-5 pb-4">
          <div className="flex items-center gap-1">
            {STEPS.map((s, i) => (
              <div key={i} className="flex items-center gap-1 flex-1 last:flex-none">
                <div className={`flex items-center gap-1.5 ${i <= step ? 'cursor-pointer' : ''}`}
                  onClick={() => i < step && setStep(i)}>
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                    i < step ? 'bg-orange-500 text-white' : i === step ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-400'
                  }`}>
                    {i < step ? '✓' : i + 1}
                  </div>
                  <span className={`text-xs whitespace-nowrap hidden sm:block ${i === step ? 'text-slate-800 font-medium' : i < step ? 'text-orange-500' : 'text-slate-400'}`}>
                    {s}
                  </span>
                </div>
                {i < STEPS.length - 1 && (
                  <div className={`flex-1 h-px mx-1 ${i < step ? 'bg-orange-300' : 'bg-slate-200'}`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step content */}
        <div className="flex-1 overflow-y-auto px-6 pb-4">
          {step === 0 && <StepClient selected={draft.clientId} onSelect={id => setDraft(d => ({ ...d, clientId: id, vesselId: '' }))} />}
          {step === 1 && <StepVessel clientId={draft.clientId} selected={draft.vesselId} onSelect={id => setDraft(d => ({ ...d, vesselId: id }))} />}
          {step === 2 && <StepPort port={draft.port} date={draft.date} invoiceNumber={draft.invoiceNumber}
            onChange={(field, value) => setDraft(d => ({ ...d, [field]: value }))} />}
          {step === 3 && <StepProducts products={draft.products} currency={draft.currency}
            onChange={(products, currency) => setDraft(d => ({ ...d, products, currency }))} />}
          {step === 4 && <StepConfirm draft={draft} notes={notes} onNotesChange={setNotes} />}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-slate-100">
          <button
            onClick={() => step > 0 ? setStep(s => s - 1) : onClose()}
            className="px-4 py-2 border border-slate-200 text-slate-600 text-sm rounded-lg hover:bg-slate-50 transition-colors"
          >
            {step === 0 ? 'Cancel' : '← Back'}
          </button>

          {step < STEPS.length - 1 ? (
            <button
              onClick={() => setStep(s => s + 1)}
              disabled={!canProceed()}
              className="px-5 py-2 bg-orange-500 text-white text-sm font-medium rounded-lg hover:bg-orange-600 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Next →
            </button>
          ) : (
            <button
              onClick={handleConfirm}
              className="px-5 py-2 bg-emerald-600 text-white text-sm font-medium rounded-lg hover:bg-emerald-700 transition-colors"
            >
              ✓ Confirm & Save
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
