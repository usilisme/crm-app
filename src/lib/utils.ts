import type { Currency, Region } from '../types'

export const USD_TO_AED = 3.672
export const AED_TO_USD = 0.2723

export function formatAED(n: number): string {
  return 'AED ' + Math.round(n).toLocaleString('en-US')
}

export function formatUSD(n: number): string {
  return 'USD ' + n.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })
}

export function formatCurrency(n: number, currency: Currency): string {
  return currency === 'AED' ? formatAED(n) : formatUSD(n)
}

export function toAED(n: number, currency: Currency): number {
  return currency === 'AED' ? n : n * USD_TO_AED
}

export function formatDate(iso: string): string {
  const d = new Date(iso)
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
}

export function formatDateShort(iso: string): string {
  const d = new Date(iso)
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })
}

export function cn(...classes: (string | undefined | false | null)[]): string {
  return classes.filter(Boolean).join(' ')
}

export function getInitials(name: string): string {
  return name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase()
}

export const PORTS: { name: string; region: Region }[] = [
  { name: 'Dubai Marina', region: 'Dubai' },
  { name: 'Port Rashid', region: 'Dubai' },
  { name: 'Mina Zayed', region: 'Abu Dhabi' },
  { name: 'Khalifa Port', region: 'Abu Dhabi' },
  { name: 'Fujairah Port', region: 'Fujairah' },
  { name: 'Khor Fakkan', region: 'Fujairah' },
  { name: 'Sharjah Port', region: 'Sharjah' },
  { name: 'Muscat Port Sultan Qaboos', region: 'Oman' },
]
