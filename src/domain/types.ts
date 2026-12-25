/**
 * Предложение поставщика. Существует только целиком: если цены нет,
 * нет и предложения, поэтому показать его как «0 ₽» невозможно.
 */
export interface Offer {
  name: string
  sku: string
  unitPriceKopecks: number
  lineTotalKopecks: number
  /** Срок может быть неизвестен, даже если товар уже подобран. */
  shippingEta: string | null
}

export interface OrderItem {
  id: number
  clientName: string
  quantity: number
  unit: string
  offer: Offer | null
  /** Чем предложение отличается от заявки. */
  note: string | null
}

export interface Payer {
  name: string
  inn: string
  kpp: string
  address: string
  email: string
  note: string
}

export interface Invoice {
  number: string
  url: string
  note: string
}

export interface Order {
  number: string
  payer: Payer
  invoice: Invoice
  items: OrderItem[]
}
