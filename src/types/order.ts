// Типы по структуре src/data/order.json. Все суммы — в копейках.

export type ItemStatus = 'matched' | 'pending'

/** Статус оплаты — отдельная ось, независимая от обработки заявки. */
export type PaymentStatus = 'unpaid' | 'partial' | 'paid'

/** Ключи демо-состояний (переключатель для проверяющего, query `?state=`). */
export type DemoStateKey = 'matching' | 'invoice_ready' | 'paid' | 'completed'

export interface Payer {
  name: string
  inn: string
  kpp: string
  address: string
  email: string
  isFictional: boolean
  note: string
}

export interface Invoice {
  number: string
  filename: string
  url: string
  isTraining: boolean
  note: string
}

export interface OrderItem {
  id: number
  /** Название, как его написал покупатель в заявке */
  clientName: string
  /** Название предложенного товара поставщика (null, пока не подобран) */
  supplierName: string | null
  supplierSku: string | null
  quantity: number
  unit: string
  unitPriceKopecks: number | null
  lineTotalKopecks: number | null
  shippingEta: string | null
  status: ItemStatus
}

export interface Order {
  number: string
  paymentStatus: PaymentStatus
  processedCount: number
  totalCount: number
  currency: 'RUB'
  totalKopecks: number
  payer: Payer
  invoice: Invoice
  items: OrderItem[]
  processingNote: string
}
