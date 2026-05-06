import type { Transaction } from '../types'

export let TRANSACTIONS: Transaction[] = [
  // Nov 2025
  {
    id: 'T-001', clientId: 'C-001', vesselId: 'V-001', date: '2025-11-03',
    port: 'Dubai Marina', region: 'Dubai',
    products: [{ productId: 'P-001', quantity: 15000, unit: 'liters', unitPrice: 0.92 }],
    totalAmount: 50760, currency: 'AED', status: 'paid', invoiceNumber: 'INV-2025-0041', notes: '',
  },
  {
    id: 'T-002', clientId: 'C-002', vesselId: 'V-004', date: '2025-11-07',
    port: 'Port Rashid', region: 'Dubai',
    products: [
      { productId: 'P-002', quantity: 40000, unit: 'liters', unitPrice: 0.78 },
      { productId: 'P-007', quantity: 200, unit: 'liters', unitPrice: 11.80 },
    ],
    totalAmount: 42560, currency: 'USD', status: 'paid', invoiceNumber: 'INV-2025-0042', notes: 'COA provided.',
  },
  {
    id: 'T-003', clientId: 'C-006', vesselId: 'V-012', date: '2025-11-12',
    port: 'Mina Zayed', region: 'Abu Dhabi',
    products: [{ productId: 'P-003', quantity: 8000, unit: 'liters', unitPrice: 0.85 }],
    totalAmount: 25704, currency: 'AED', status: 'paid', invoiceNumber: 'INV-2025-0043', notes: '',
  },
  {
    id: 'T-004', clientId: 'C-004', vesselId: 'V-009', date: '2025-11-18',
    port: 'Dubai Marina', region: 'Dubai',
    products: [
      { productId: 'P-001', quantity: 12000, unit: 'liters', unitPrice: 0.92 },
      { productId: 'P-005', quantity: 60, unit: 'liters', unitPrice: 12.50 },
    ],
    totalAmount: 53148, currency: 'AED', status: 'paid', invoiceNumber: 'INV-2025-0044', notes: '',
  },
  {
    id: 'T-005', clientId: 'C-009', vesselId: 'V-016', date: '2025-11-22',
    port: 'Fujairah Port', region: 'Fujairah',
    products: [{ productId: 'P-004', quantity: 80000, unit: 'liters', unitPrice: 0.68 }],
    totalAmount: 199296, currency: 'AED', status: 'paid', invoiceNumber: 'INV-2025-0045', notes: 'Bulk order for resale.',
  },
  {
    id: 'T-006', clientId: 'C-011', vesselId: 'V-018', date: '2025-11-28',
    port: 'Sharjah Port', region: 'Sharjah',
    products: [
      { productId: 'P-004', quantity: 25000, unit: 'liters', unitPrice: 0.68 },
      { productId: 'P-008', quantity: 80, unit: 'liters', unitPrice: 14.20 },
    ],
    totalAmount: 74228, currency: 'AED', status: 'paid', invoiceNumber: 'INV-2025-0046', notes: '',
  },

  // Dec 2025
  {
    id: 'T-007', clientId: 'C-001', vesselId: 'V-001', date: '2025-12-02',
    port: 'Dubai Marina', region: 'Dubai',
    products: [
      { productId: 'P-001', quantity: 18000, unit: 'liters', unitPrice: 0.92 },
      { productId: 'P-006', quantity: 100, unit: 'liters', unitPrice: 18.00 },
    ],
    totalAmount: 74808, currency: 'AED', status: 'paid', invoiceNumber: 'INV-2025-0047', notes: '',
  },
  {
    id: 'T-008', clientId: 'C-008', vesselId: 'V-015', date: '2025-12-05',
    port: 'Khalifa Port', region: 'Abu Dhabi',
    products: [
      { productId: 'P-002', quantity: 60000, unit: 'liters', unitPrice: 0.78 },
      { productId: 'P-007', quantity: 400, unit: 'liters', unitPrice: 11.80 },
    ],
    totalAmount: 75000, currency: 'USD', status: 'invoiced', invoiceNumber: 'INV-2025-0048', notes: 'Awaiting ADNOC PO approval.',
  },
  {
    id: 'T-009', clientId: 'C-003', vesselId: 'V-006', date: '2025-12-10',
    port: 'Dubai Marina', region: 'Dubai',
    products: [{ productId: 'P-001', quantity: 5000, unit: 'liters', unitPrice: 0.92 }],
    totalAmount: 16928, currency: 'AED', status: 'paid', invoiceNumber: 'INV-2025-0049', notes: '',
  },
  {
    id: 'T-010', clientId: 'C-005', vesselId: 'V-010', date: '2025-12-14',
    port: 'Port Rashid', region: 'Dubai',
    products: [{ productId: 'P-003', quantity: 3500, unit: 'liters', unitPrice: 0.85 }],
    totalAmount: 10927, currency: 'AED', status: 'paid', invoiceNumber: 'INV-2025-0050', notes: '',
  },
  {
    id: 'T-011', clientId: 'C-012', vesselId: 'V-019', date: '2025-12-18',
    port: 'Muscat Port Sultan Qaboos', region: 'Oman',
    products: [
      { productId: 'P-001', quantity: 8000, unit: 'liters', unitPrice: 0.92 },
      { productId: 'P-005', quantity: 40, unit: 'liters', unitPrice: 12.50 },
    ],
    totalAmount: 8860, currency: 'USD', status: 'paid', invoiceNumber: 'INV-2025-0051', notes: '',
  },
  {
    id: 'T-012', clientId: 'C-007', vesselId: 'V-014', date: '2025-12-21',
    port: 'Khalifa Port', region: 'Abu Dhabi',
    products: [{ productId: 'P-001', quantity: 4000, unit: 'liters', unitPrice: 0.92 }],
    totalAmount: 13514, currency: 'AED', status: 'paid', invoiceNumber: 'INV-2025-0052', notes: '',
  },
  {
    id: 'T-013', clientId: 'C-002', vesselId: 'V-005', date: '2025-12-27',
    port: 'Port Rashid', region: 'Dubai',
    products: [
      { productId: 'P-002', quantity: 35000, unit: 'liters', unitPrice: 0.78 },
    ],
    totalAmount: 27300, currency: 'USD', status: 'paid', invoiceNumber: 'INV-2025-0053', notes: '',
  },

  // Jan 2026
  {
    id: 'T-014', clientId: 'C-001', vesselId: 'V-002', date: '2026-01-06',
    port: 'Dubai Marina', region: 'Dubai',
    products: [{ productId: 'P-001', quantity: 7000, unit: 'liters', unitPrice: 0.92 }],
    totalAmount: 23678, currency: 'AED', status: 'paid', invoiceNumber: 'INV-2026-0001', notes: '',
  },
  {
    id: 'T-015', clientId: 'C-006', vesselId: 'V-013', date: '2026-01-09',
    port: 'Mina Zayed', region: 'Abu Dhabi',
    products: [
      { productId: 'P-001', quantity: 20000, unit: 'liters', unitPrice: 0.92 },
      { productId: 'P-006', quantity: 120, unit: 'liters', unitPrice: 18.00 },
    ],
    totalAmount: 83616, currency: 'AED', status: 'paid', invoiceNumber: 'INV-2026-0002', notes: '',
  },
  {
    id: 'T-016', clientId: 'C-010', vesselId: 'V-017', date: '2026-01-14',
    port: 'Khor Fakkan', region: 'Fujairah',
    products: [{ productId: 'P-003', quantity: 1500, unit: 'liters', unitPrice: 0.85 }],
    totalAmount: 4685, currency: 'AED', status: 'paid', invoiceNumber: 'INV-2026-0003', notes: '',
  },
  {
    id: 'T-017', clientId: 'C-004', vesselId: 'V-008', date: '2026-01-19',
    port: 'Dubai Marina', region: 'Dubai',
    products: [
      { productId: 'P-001', quantity: 10000, unit: 'liters', unitPrice: 0.92 },
      { productId: 'P-005', quantity: 40, unit: 'liters', unitPrice: 12.50 },
    ],
    totalAmount: 39556, currency: 'AED', status: 'paid', invoiceNumber: 'INV-2026-0004', notes: '',
  },
  {
    id: 'T-018', clientId: 'C-009', vesselId: 'V-016', date: '2026-01-24',
    port: 'Fujairah Port', region: 'Fujairah',
    products: [{ productId: 'P-004', quantity: 70000, unit: 'liters', unitPrice: 0.68 }],
    totalAmount: 174888, currency: 'AED', status: 'paid', invoiceNumber: 'INV-2026-0005', notes: '',
  },
  {
    id: 'T-019', clientId: 'C-005', vesselId: 'V-011', date: '2026-01-28',
    port: 'Port Rashid', region: 'Dubai',
    products: [{ productId: 'P-003', quantity: 3200, unit: 'liters', unitPrice: 0.85 }],
    totalAmount: 9991, currency: 'AED', status: 'paid', invoiceNumber: 'INV-2026-0006', notes: '',
  },

  // Feb 2026
  {
    id: 'T-020', clientId: 'C-001', vesselId: 'V-001', date: '2026-02-04',
    port: 'Dubai Marina', region: 'Dubai',
    products: [
      { productId: 'P-001', quantity: 20000, unit: 'liters', unitPrice: 0.92 },
      { productId: 'P-006', quantity: 80, unit: 'liters', unitPrice: 18.00 },
    ],
    totalAmount: 90816, currency: 'AED', status: 'paid', invoiceNumber: 'INV-2026-0007', notes: '',
  },
  {
    id: 'T-021', clientId: 'C-011', vesselId: 'V-018', date: '2026-02-07',
    port: 'Sharjah Port', region: 'Sharjah',
    products: [{ productId: 'P-004', quantity: 30000, unit: 'liters', unitPrice: 0.68 }],
    totalAmount: 74844, currency: 'AED', status: 'invoiced', invoiceNumber: 'INV-2026-0008', notes: '',
  },
  {
    id: 'T-022', clientId: 'C-003', vesselId: 'V-007', date: '2026-02-12',
    port: 'Dubai Marina', region: 'Dubai',
    products: [
      { productId: 'P-007', quantity: 60, unit: 'liters', unitPrice: 11.80 },
      { productId: 'P-008', quantity: 40, unit: 'liters', unitPrice: 14.20 },
    ],
    totalAmount: 3276, currency: 'AED', status: 'paid', invoiceNumber: 'INV-2026-0009', notes: '',
  },
  {
    id: 'T-023', clientId: 'C-008', vesselId: 'V-015', date: '2026-02-17',
    port: 'Khalifa Port', region: 'Abu Dhabi',
    products: [{ productId: 'P-002', quantity: 50000, unit: 'liters', unitPrice: 0.78 }],
    totalAmount: 39000, currency: 'USD', status: 'paid', invoiceNumber: 'INV-2026-0010', notes: '',
  },
  {
    id: 'T-024', clientId: 'C-007', vesselId: 'V-014', date: '2026-02-22',
    port: 'Khalifa Port', region: 'Abu Dhabi',
    products: [{ productId: 'P-001', quantity: 3500, unit: 'liters', unitPrice: 0.92 }],
    totalAmount: 11830, currency: 'AED', status: 'paid', invoiceNumber: 'INV-2026-0011', notes: '',
  },
  {
    id: 'T-025', clientId: 'C-002', vesselId: 'V-004', date: '2026-02-26',
    port: 'Port Rashid', region: 'Dubai',
    products: [
      { productId: 'P-002', quantity: 45000, unit: 'liters', unitPrice: 0.78 },
      { productId: 'P-007', quantity: 300, unit: 'liters', unitPrice: 11.80 },
    ],
    totalAmount: 38640, currency: 'USD', status: 'invoiced', invoiceNumber: 'INV-2026-0012', notes: 'Awaiting COA sign-off.',
  },

  // Mar 2026
  {
    id: 'T-026', clientId: 'C-004', vesselId: 'V-009', date: '2026-03-03',
    port: 'Dubai Marina', region: 'Dubai',
    products: [
      { productId: 'P-001', quantity: 14000, unit: 'liters', unitPrice: 0.92 },
      { productId: 'P-005', quantity: 80, unit: 'liters', unitPrice: 12.50 },
    ],
    totalAmount: 62596, currency: 'AED', status: 'paid', invoiceNumber: 'INV-2026-0013', notes: '',
  },
  {
    id: 'T-027', clientId: 'C-009', vesselId: 'V-016', date: '2026-03-08',
    port: 'Fujairah Port', region: 'Fujairah',
    products: [{ productId: 'P-004', quantity: 100000, unit: 'liters', unitPrice: 0.68 }],
    totalAmount: 249760, currency: 'AED', status: 'paid', invoiceNumber: 'INV-2026-0014', notes: 'Largest order to date.',
  },
  {
    id: 'T-028', clientId: 'C-001', vesselId: 'V-001', date: '2026-03-12',
    port: 'Dubai Marina', region: 'Dubai',
    products: [
      { productId: 'P-001', quantity: 16000, unit: 'liters', unitPrice: 0.92 },
      { productId: 'P-006', quantity: 120, unit: 'liters', unitPrice: 18.00 },
    ],
    totalAmount: 70720, currency: 'AED', status: 'paid', invoiceNumber: 'INV-2026-0015', notes: '',
  },
  {
    id: 'T-029', clientId: 'C-012', vesselId: 'V-019', date: '2026-03-17',
    port: 'Muscat Port Sultan Qaboos', region: 'Oman',
    products: [
      { productId: 'P-001', quantity: 10000, unit: 'liters', unitPrice: 0.92 },
      { productId: 'P-008', quantity: 60, unit: 'liters', unitPrice: 14.20 },
    ],
    totalAmount: 10052, currency: 'USD', status: 'paid', invoiceNumber: 'INV-2026-0016', notes: '',
  },
  {
    id: 'T-030', clientId: 'C-006', vesselId: 'V-012', date: '2026-03-22',
    port: 'Mina Zayed', region: 'Abu Dhabi',
    products: [{ productId: 'P-003', quantity: 12000, unit: 'liters', unitPrice: 0.85 }],
    totalAmount: 37374, currency: 'AED', status: 'completed', invoiceNumber: 'INV-2026-0017', notes: '',
  },
  {
    id: 'T-031', clientId: 'C-010', vesselId: 'V-017', date: '2026-03-28',
    port: 'Khor Fakkan', region: 'Fujairah',
    products: [{ productId: 'P-003', quantity: 2000, unit: 'liters', unitPrice: 0.85 }],
    totalAmount: 6248, currency: 'AED', status: 'paid', invoiceNumber: 'INV-2026-0018', notes: '',
  },

  // Apr 2026
  {
    id: 'T-032', clientId: 'C-001', vesselId: 'V-002', date: '2026-04-02',
    port: 'Dubai Marina', region: 'Dubai',
    products: [{ productId: 'P-001', quantity: 8000, unit: 'liters', unitPrice: 0.92 }],
    totalAmount: 27055, currency: 'AED', status: 'paid', invoiceNumber: 'INV-2026-0019', notes: '',
  },
  {
    id: 'T-033', clientId: 'C-004', vesselId: 'V-008', date: '2026-04-07',
    port: 'Dubai Marina', region: 'Dubai',
    products: [
      { productId: 'P-001', quantity: 11000, unit: 'liters', unitPrice: 0.92 },
      { productId: 'P-005', quantity: 60, unit: 'liters', unitPrice: 12.50 },
    ],
    totalAmount: 44938, currency: 'AED', status: 'invoiced', invoiceNumber: 'INV-2026-0020', notes: '',
  },
  {
    id: 'T-034', clientId: 'C-008', vesselId: 'V-015', date: '2026-04-11',
    port: 'Khalifa Port', region: 'Abu Dhabi',
    products: [
      { productId: 'P-002', quantity: 55000, unit: 'liters', unitPrice: 0.78 },
      { productId: 'P-007', quantity: 500, unit: 'liters', unitPrice: 11.80 },
    ],
    totalAmount: 47800, currency: 'USD', status: 'invoiced', invoiceNumber: 'INV-2026-0021', notes: 'PO pending ADNOC finance.',
  },
  {
    id: 'T-035', clientId: 'C-003', vesselId: 'V-006', date: '2026-04-16',
    port: 'Dubai Marina', region: 'Dubai',
    products: [{ productId: 'P-001', quantity: 6000, unit: 'liters', unitPrice: 0.92 }],
    totalAmount: 20289, currency: 'AED', status: 'paid', invoiceNumber: 'INV-2026-0022', notes: '',
  },
  {
    id: 'T-036', clientId: 'C-011', vesselId: 'V-018', date: '2026-04-21',
    port: 'Sharjah Port', region: 'Sharjah',
    products: [{ productId: 'P-004', quantity: 20000, unit: 'liters', unitPrice: 0.68 }],
    totalAmount: 49952, currency: 'AED', status: 'paid', invoiceNumber: 'INV-2026-0023', notes: '',
  },
  {
    id: 'T-037', clientId: 'C-005', vesselId: 'V-010', date: '2026-04-26',
    port: 'Port Rashid', region: 'Dubai',
    products: [{ productId: 'P-003', quantity: 4000, unit: 'liters', unitPrice: 0.85 }],
    totalAmount: 12492, currency: 'AED', status: 'completed', invoiceNumber: 'INV-2026-0024', notes: '',
  },

  // May 2026
  {
    id: 'T-038', clientId: 'C-001', vesselId: 'V-001', date: '2026-05-02',
    port: 'Dubai Marina', region: 'Dubai',
    products: [
      { productId: 'P-001', quantity: 22000, unit: 'liters', unitPrice: 0.92 },
      { productId: 'P-006', quantity: 100, unit: 'liters', unitPrice: 18.00 },
    ],
    totalAmount: 94896, currency: 'AED', status: 'invoiced', invoiceNumber: 'INV-2026-0025', notes: '',
  },
  {
    id: 'T-039', clientId: 'C-009', vesselId: 'V-016', date: '2026-05-04',
    port: 'Fujairah Port', region: 'Fujairah',
    products: [{ productId: 'P-004', quantity: 90000, unit: 'liters', unitPrice: 0.68 }],
    totalAmount: 224784, currency: 'AED', status: 'pending', invoiceNumber: 'INV-2026-0026', notes: 'Awaiting delivery confirmation.',
  },
  {
    id: 'T-040', clientId: 'C-006', vesselId: 'V-013', date: '2026-05-05',
    port: 'Mina Zayed', region: 'Abu Dhabi',
    products: [
      { productId: 'P-001', quantity: 18000, unit: 'liters', unitPrice: 0.92 },
      { productId: 'P-005', quantity: 100, unit: 'liters', unitPrice: 12.50 },
    ],
    totalAmount: 78024, currency: 'AED', status: 'pending', invoiceNumber: 'INV-2026-0027', notes: '',
  },
]
