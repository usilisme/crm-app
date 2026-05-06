import { cn } from '../../lib/utils'
import type { TxStatus, VesselType, CommType, ProductType, Region } from '../../types'

interface BadgeProps {
  label: string
  colorClass?: string
  className?: string
}

export function Badge({ label, colorClass = 'bg-slate-100 text-slate-600', className }: BadgeProps) {
  return (
    <span className={cn('inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium', colorClass, className)}>
      {label}
    </span>
  )
}

export const TX_STATUS_COLORS: Record<TxStatus, string> = {
  completed: 'bg-emerald-100 text-emerald-700',
  pending:   'bg-amber-100 text-amber-700',
  invoiced:  'bg-sky-100 text-sky-700',
  paid:      'bg-violet-100 text-violet-700',
}

export const REGION_COLORS: Record<Region, string> = {
  'Dubai':     'bg-orange-100 text-orange-700',
  'Abu Dhabi': 'bg-blue-100 text-blue-700',
  'Fujairah':  'bg-teal-100 text-teal-700',
  'Sharjah':   'bg-purple-100 text-purple-700',
  'Oman':      'bg-green-100 text-green-700',
  'Qatar':     'bg-rose-100 text-rose-700',
  'Bahrain':   'bg-indigo-100 text-indigo-700',
}

export const VESSEL_TYPE_COLORS: Record<VesselType, string> = {
  'Superyacht':        'bg-yellow-100 text-yellow-700',
  'Motor Yacht':       'bg-sky-100 text-sky-700',
  'Sailing Yacht':     'bg-cyan-100 text-cyan-700',
  'Fishing Boat':      'bg-teal-100 text-teal-700',
  'Commercial Vessel': 'bg-slate-100 text-slate-600',
  'Speed Boat':        'bg-orange-100 text-orange-700',
  'Other':             'bg-gray-100 text-gray-600',
}

export const COMM_TYPE_COLORS: Record<CommType, string> = {
  whatsapp: 'bg-green-100 text-green-700',
  call:     'bg-sky-100 text-sky-700',
  email:    'bg-indigo-100 text-indigo-700',
  meeting:  'bg-orange-100 text-orange-700',
  note:     'bg-slate-100 text-slate-600',
}

export const PRODUCT_TYPE_COLORS: Record<ProductType, string> = {
  diesel:    'bg-amber-100 text-amber-700',
  lubricant: 'bg-blue-100 text-blue-700',
}
