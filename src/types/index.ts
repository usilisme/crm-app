export type Region = 'Dubai' | 'Abu Dhabi' | 'Fujairah' | 'Sharjah' | 'Oman' | 'Qatar' | 'Bahrain'

export type VesselType =
  | 'Superyacht' | 'Motor Yacht' | 'Sailing Yacht'
  | 'Fishing Boat' | 'Commercial Vessel' | 'Speed Boat' | 'Other'

export type ProductType = 'diesel' | 'lubricant'
export type UnitType    = 'liters' | 'gallons'
export type Currency    = 'AED' | 'USD'
export type TxStatus    = 'completed' | 'pending' | 'invoiced' | 'paid'
export type CommType    = 'call' | 'email' | 'whatsapp' | 'meeting' | 'note'

export interface Client {
  id: string
  name: string
  company: string
  email: string
  phone: string
  whatsapp: string
  region: Region
  address: string
  notes: string
  createdAt: string
}

export interface Vessel {
  id: string
  clientId: string
  name: string
  type: VesselType
  registration: string
  flag: string
  lengthFt: number
  homePort: string
  notes: string
}

export interface TransactionProduct {
  productId: string
  quantity: number
  unit: UnitType
  unitPrice: number
}

export interface Transaction {
  id: string
  clientId: string
  vesselId: string
  date: string
  port: string
  region: Region
  products: TransactionProduct[]
  totalAmount: number
  currency: Currency
  status: TxStatus
  invoiceNumber: string
  notes: string
}

export interface Product {
  id: string
  name: string
  type: ProductType
  description: string
  unit: UnitType
  unitPrice: number
  currency: Currency
}

export interface Communication {
  id: string
  clientId: string
  date: string
  type: CommType
  subject: string
  content: string
  followUpDate: string
  followUpDone: boolean
}

export interface RegionSalesPoint { region: Region; amount: number; txCount: number }
export interface MonthlyRevPoint  { month: string; aed: number }
export interface TopClient        { clientId: string; name: string; company: string; totalSpent: number; txCount: number }
