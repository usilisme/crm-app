import { PRODUCTS } from '../data/products'
import { Badge, PRODUCT_TYPE_COLORS } from '../components/ui/Badge'

export function Products() {
  const diesel = PRODUCTS.filter(p => p.type === 'diesel')
  const lubes  = PRODUCTS.filter(p => p.type === 'lubricant')

  return (
    <div className="flex-1 overflow-y-auto bg-slate-50 p-6">
      <div className="mb-6">
        <h1 className="text-xl font-bold text-slate-800">Products</h1>
        <p className="text-sm text-slate-500 mt-0.5">{PRODUCTS.length} products in catalog</p>
      </div>

      <Section title="Diesel & Fuel Oils" products={diesel} />
      <Section title="Marine Lubricants" products={lubes} />
    </div>
  )
}

function Section({ title, products }: { title: string; products: typeof PRODUCTS }) {
  return (
    <div className="mb-8">
      <p className="text-sm font-semibold text-slate-600 uppercase tracking-wide mb-3">{title}</p>
      <div className="grid grid-cols-2 gap-4">
        {products.map(p => (
          <div key={p.id} className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
            <div className="flex items-start justify-between mb-3">
              <Badge label={p.type} colorClass={PRODUCT_TYPE_COLORS[p.type]} />
              <span className="text-xs font-mono text-slate-400">{p.id}</span>
            </div>
            <p className="font-bold text-slate-800 text-base mb-1">{p.name}</p>
            <p className="text-sm text-slate-500 mb-4 leading-relaxed">{p.description}</p>
            <div className="flex items-center justify-between pt-3 border-t border-slate-100">
              <div>
                <span className="text-lg font-bold text-slate-800">{p.currency} {p.unitPrice.toFixed(2)}</span>
                <span className="text-sm text-slate-400 ml-1">/ {p.unit.slice(0, -1)}</span>
              </div>
              <div className="flex gap-2">
                <span className="text-xs bg-slate-100 text-slate-500 px-2 py-1 rounded">{p.unit}</span>
                <span className="text-xs bg-slate-100 text-slate-500 px-2 py-1 rounded">{p.currency}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
