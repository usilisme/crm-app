import { PRODUCTS } from '../../data/products'
import type { TransactionProduct, Currency } from '../../types'

interface Props {
  products: TransactionProduct[]
  currency: Currency
  onChange: (products: TransactionProduct[], currency: Currency) => void
}

export function StepProducts({ products, currency, onChange }: Props) {
  function addLine() {
    const first = PRODUCTS[0]
    onChange([...products, { productId: first.id, quantity: 1000, unit: 'liters', unitPrice: first.unitPrice }], currency)
  }

  function removeLine(i: number) {
    onChange(products.filter((_, idx) => idx !== i), currency)
  }

  function updateLine(i: number, field: keyof TransactionProduct, value: string | number) {
    const updated = products.map((p, idx) => {
      if (idx !== i) return p
      if (field === 'productId') {
        const prod = PRODUCTS.find(pr => pr.id === value)
        return { ...p, productId: value as string, unitPrice: prod?.unitPrice ?? p.unitPrice, unit: prod?.unit ?? p.unit }
      }
      return { ...p, [field]: field === 'quantity' || field === 'unitPrice' ? Number(value) : value }
    })
    onChange(updated, currency)
  }

  const total = products.reduce((s, p) => s + p.quantity * p.unitPrice, 0)

  return (
    <div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm mb-3">
          <thead>
            <tr className="text-xs text-slate-400 border-b border-slate-200">
              <th className="text-left pb-2 font-medium">Product</th>
              <th className="text-right pb-2 font-medium w-28">Quantity</th>
              <th className="text-right pb-2 font-medium w-24">Unit Price</th>
              <th className="text-right pb-2 font-medium w-28">Line Total</th>
              <th className="w-8"></th>
            </tr>
          </thead>
          <tbody>
            {products.map((p, i) => {
              const lineTotal = p.quantity * p.unitPrice
              return (
                <tr key={i} className="border-b border-slate-100">
                  <td className="py-2 pr-3">
                    <select
                      value={p.productId}
                      onChange={e => updateLine(i, 'productId', e.target.value)}
                      className="w-full border border-slate-200 rounded-lg px-2 py-1.5 text-xs focus:outline-none focus:border-orange-400"
                    >
                      {PRODUCTS.map(pr => (
                        <option key={pr.id} value={pr.id}>{pr.name}</option>
                      ))}
                    </select>
                  </td>
                  <td className="py-2 px-2">
                    <input type="number" min={1}
                      value={p.quantity}
                      onChange={e => updateLine(i, 'quantity', e.target.value)}
                      className="w-full border border-slate-200 rounded-lg px-2 py-1.5 text-xs text-right focus:outline-none focus:border-orange-400"
                    />
                  </td>
                  <td className="py-2 px-2">
                    <input type="number" step={0.01} min={0}
                      value={p.unitPrice}
                      onChange={e => updateLine(i, 'unitPrice', e.target.value)}
                      className="w-full border border-slate-200 rounded-lg px-2 py-1.5 text-xs text-right focus:outline-none focus:border-orange-400"
                    />
                  </td>
                  <td className="py-2 px-2 text-right font-semibold text-slate-700 text-xs whitespace-nowrap">
                    ${lineTotal.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                  </td>
                  <td className="py-2 pl-2">
                    {products.length > 1 && (
                      <button onClick={() => removeLine(i)} className="text-slate-300 hover:text-rose-500 text-lg leading-none">×</button>
                    )}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <button onClick={addLine}
        className="text-xs text-orange-500 hover:text-orange-600 font-medium mb-5">
        + Add Product Line
      </button>

      <div className="flex items-center justify-between pt-4 border-t border-slate-200">
        <div className="flex items-center gap-2">
          <span className="text-sm text-slate-500">Currency:</span>
          {(['AED','USD'] as Currency[]).map(c => (
            <button key={c} onClick={() => onChange(products, c)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${currency === c ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}>
              {c}
            </button>
          ))}
        </div>
        <div className="text-right">
          <p className="text-xs text-slate-400">Grand Total</p>
          <p className="text-2xl font-bold text-orange-500">{currency} {total.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
        </div>
      </div>
    </div>
  )
}
